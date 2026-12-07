import { posix as path } from 'node:path';
import GithubSlugger from 'github-slugger';
import type { Heading, Root, RootContent, Table } from 'mdast';
import { toString } from 'mdast-util-to-string';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';
import { prepareCompetenceMatrix, roleIdFromHeader } from './cognitive-demand';
import { groupOverviewRows } from './concept-groups';
import { readFrontmatter } from './frontmatter';
import { tableFromMatrixRows } from './matrix-frontmatter';
import { sitePath } from './site-path';
import { readAudienceRoles } from './target-audience';
import { cognitiveTermsById, remarkGlossary } from './terms';

const conceptIndex = '/src/concepts/overview.md';
const matrixIndex = '/src/competence-matrices/overview.md';

const markdown = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkGlossary)
  .use(() => (tree: Root) => {
    visit(tree, 'link', (link) => { link.url = sitePath(link.url); });
  })
  .use(remarkRehype)
  .use(rehypeStringify);

const sources = import.meta.glob<string>(
  '/src/{concepts,competence-matrices,target-audience}/*.md',
  { eager: true, query: '?raw', import: 'default' },
);

function document(file: string) {
  const { meta, body } = readFrontmatter(sources[file], file);
  return { file, meta, tree: markdown.parse(body) };
}

type Document = ReturnType<typeof document>;

const routes = new Map([
  [conceptIndex, '/#concepts'],
  ['/src/target-audience/', '/target-audience/'],
  ['/src/user-stories/overview.md', '/target-audience/'],
  [matrixIndex, '/#concepts'],
  ['/src/matrix.md', '/#concepts'],
]);

const definitions = new Map<string, Document>();
const matrices = new Map<string, Document>();
const roleDocuments: Document[] = [];

function heading(doc: Document): Heading {
  const title = doc.tree.children.find((node): node is Heading => node.type === 'heading' && node.depth === 1);
  if (!title) throw new Error(`Missing title in ${doc.file}`);
  return title;
}

for (const file of Object.keys(sources)) {
  if (routes.has(file) || path.basename(file).startsWith('_')) continue;
  const doc = document(file);
  if (file.startsWith('/src/target-audience/')) {
    roleDocuments.push(doc);
    continue;
  }
  const matrix = file.startsWith('/src/competence-matrices/');
  const id = matrix ? doc.meta.concept : doc.meta.id;
  const collection = matrix ? matrices : definitions;
  if (typeof id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || collection.has(id)) {
    throw new Error(`Missing, invalid or duplicate concept ID in ${file}`);
  }
  collection.set(id, doc);
  const route = `/concepts/${id}/`;
  routes.set(file, matrix ? route + '#competence-matrix' : route);
}

const userTypes = readAudienceRoles(roleDocuments);
for (const { id, doc } of userTypes.values()) routes.set(doc.file, '/target-audience/#' + id);

function siteLink(href: string, file: string): string {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(href)) return href;
  const target = new URL(href, 'https://repo.invalid' + file);
  const sourcePath = decodeURIComponent(target.pathname);
  const route = routes.get(sourcePath);
  if (!route && /\.md$/i.test(sourcePath)) throw new Error(`Unmapped Markdown link ${href} in ${file}`);
  const [page, anchor] = (route ?? sourcePath).split('#');
  return page + target.search + (target.hash || (anchor ? '#' + anchor : ''));
}

function resolveLinks(node: Root | RootContent, file: string) {
  visit(node, 'link', (link) => { link.url = siteLink(link.url, file); });
}

function render(file: string, children: RootContent[]): string {
  const tree: Root = { type: 'root', children };
  const slugs = new GithubSlugger();
  visit(tree, 'heading', (node) => {
    node.data ??= {};
    node.data.hProperties ??= {};
    node.data.hProperties.id ??= slugs.slug(toString(node));
  });
  resolveLinks(tree, file);
  visit(tree, 'table', (table) => {
    table.children.forEach((row, i) => {
      row.children.forEach((cell, j) => {
        if (i === 0 || j === 0) {
          cell.data = { hName: 'th', hProperties: { scope: i === 0 ? 'col' : 'row' } };
        }
        if (i === 0 && j > 0) {
          visit(cell, 'link', (link) => {
            if (!link.url.startsWith('/target-audience/#role-')) return;
            const role = userTypes.get(link.url.split('#')[1]);
            if (!role) throw new Error(`Unknown user type ${link.url} in ${file}`);
            link.children = [{ type: 'text', value: role.name }];
          });
        }
      });
    });
  });
  return markdown.stringify(markdown.runSync(tree));
}

function legacyMatrixTable(doc: Document): Table {
  for (const node of doc.tree.children) {
    if (node.type !== 'table') continue;
    resolveLinks(node.children[0], doc.file);
    if (node.children[0].children.slice(1).some(roleIdFromHeader)) return node;
  }
  throw new Error(`Missing matrix rows in the YAML frontmatter of ${doc.file}`);
}

export const audienceRoles = Array.from(userTypes.values())
  .map(({ id, name, abbreviation, goals, doc }) => ({
    id, name, abbreviation, goals, descriptionHtml: render(doc.file, doc.tree.children),
  }));

export interface MatrixRole {
  id: string;
  name: string;
  abbreviation?: string;
}

const matrixRolePriority: Record<string, number> = { 'role-wu': 0, 'role-ds': 1 };
export const matrixRoles: MatrixRole[] = audienceRoles.map(({ id, name, abbreviation }) => ({ id, name, abbreviation }))
  .sort((a, b) => (matrixRolePriority[a.id] ?? 2) - (matrixRolePriority[b.id] ?? 2));

export const concepts = Array.from(definitions, ([id, doc]) => {
  const matrix = matrices.get(id);
  if (!matrix) throw new Error(`Missing competence matrix for ${id}`);
  const title = heading(doc);
  const hasRows = Object.hasOwn(matrix.meta, 'rows');
  const source = hasRows
    ? tableFromMatrixRows(matrix.meta.rows, matrixRoles, matrix.file, cognitiveTermsById)
    : legacyMatrixTable(matrix);
  const { table, cognitiveDemandByRole, mediansByRole, coverageByRole } = prepareCompetenceMatrix(source, matrix.file);
  return {
    id,
    title: toString(title),
    url: sitePath(routes.get(doc.file)!),
    matrixUrl: sitePath(routes.get(matrix.file)!),
    cognitiveDemandByRole,
    mediansByRole,
    coverageByRole,
    html: render(doc.file, doc.tree.children.filter((node) => node !== title)),
    matrixHtml: render(matrix.file, [table]),
    matrixNotesHtml: hasRows && matrix.tree.children.length ? render(matrix.file, matrix.tree.children) : '',
    hasObjectives: table.children.length > 1,
  };
});

const overviewRows = concepts.map(({ id, title, url, matrixUrl, mediansByRole }) => {
  const cells = matrixRoles.map(role => {
    const median = mediansByRole[role.id];
    if (median === undefined) throw new Error(`Missing cognitive demand entry for ${title}, ${role.id}`);
    const value = median?.label ?? '—';
    const demand = median ? `median cognitive demand ${value}` : 'no assigned objectives';
    return {
      value, url: matrixUrl, description: `${title} matrix, ${role.name}, ${demand}`,
      low: median?.lower, high: median && median.upper !== median.lower ? median.upper : undefined,
    };
  });
  return { id, title, url, cells };
}).sort((a, b) => a.title.localeCompare(b.title, 'en'));

export const demandGroups = groupOverviewRows(document(matrixIndex).meta.groups, overviewRows, matrixIndex);
