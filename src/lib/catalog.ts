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
import { cognitiveTermsById, remarkGlossary } from './terms';

const conceptIndex = '/src/concepts/overview.md';
const roleIndex = '/src/user-stories/overview.md';
const importanceIndex = '/src/competence-matrices/overview.md';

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
  ['/src/{concepts,competence-matrices}/*.md', '/src/user-stories/overview.md'],
  { eager: true, query: '?raw', import: 'default' },
);

function document(file: string) {
  const { meta, body } = readFrontmatter(sources[file], file);
  return { file, meta, tree: markdown.parse(body) };
}

type Document = ReturnType<typeof document>;

const routes = new Map([
  [conceptIndex, '/#concepts'],
  [roleIndex, '/#user-types'],
  [importanceIndex, '/#concepts'],
  ['/src/matrix.md', '/#concepts'],
]);

const definitions = new Map<string, Document>();
const matrices = new Map<string, Document>();

function heading(doc: Document): Heading {
  const title = doc.tree.children.find((node): node is Heading => node.type === 'heading' && node.depth === 1);
  if (!title) throw new Error(`Missing title in ${doc.file}`);
  return title;
}

for (const file of Object.keys(sources)) {
  if (routes.has(file) || path.basename(file).startsWith('_')) continue;
  const doc = document(file);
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

function siteLink(href: string, file: string): string {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(href)) return href;
  const target = new URL(href, 'https://repo.invalid' + file);
  const sourcePath = decodeURIComponent(target.pathname);
  const route = routes.get(sourcePath);
  if (!route && /\.md$/i.test(sourcePath)) throw new Error(`Unmapped Markdown link ${href} in ${file}`);
  const [page, anchor] = (route ?? sourcePath).split('#');
  return page + target.search + (target.hash || (anchor ? '#' + anchor : ''));
}

function render(file: string, children: RootContent[]): string {
  const tree: Root = { type: 'root', children };
  const slugs = new GithubSlugger();
  visit(tree, 'heading', (node) => {
    node.data ??= {};
    node.data.hProperties ??= {};
    node.data.hProperties.id ??= slugs.slug(toString(node));
  });
  visit(tree, 'link', (link) => {
    link.url = siteLink(link.url, file);
  });
  visit(tree, 'table', (table) => {
    table.children.forEach((row, i) => {
      row.children.forEach((cell, j) => {
        if (i === 0 || j === 0) {
          cell.data = { hName: 'th', hProperties: { scope: i === 0 ? 'col' : 'row' } };
        }
        if (i === 0 && j > 0) {
          visit(cell, 'link', (link) => {
            if (!link.url.startsWith('/#role-')) return;
            const role = userTypes.get(link.url.slice(2));
            if (!role) throw new Error(`Unknown user type ${link.url} in ${file}`);
            link.children = [{ type: 'text', value: role.name }];
          });
        }
      });
    });
  });
  return markdown.stringify(markdown.runSync(tree));
}

function firstTable(doc: Document): Table {
  const table = doc.tree.children.find((node): node is Table => node.type === 'table');
  if (!table) throw new Error(`Missing table in ${doc.file}`);
  return table;
}

function legacyMatrixTable(doc: Document): Table {
  for (const node of doc.tree.children) {
    if (node.type === 'table' && node.children[0].children.slice(1).some(roleIdFromHeader)) return node;
  }
  throw new Error(`Missing matrix rows in the YAML frontmatter of ${doc.file}`);
}

const userTypes = readUserTypes();

export interface MatrixRole {
  id: string;
  name: string;
  abbreviation?: string;
}

const matrixRolePriority: Record<string, number> = { 'role-wu': 0, 'role-ds': 1 };
export const matrixRoles: MatrixRole[] = Array.from(userTypes, ([id, { name, abbreviation }]) => ({ id, name, abbreviation }))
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
    cognitiveDemandByRole,
    mediansByRole,
    coverageByRole,
    html: render(doc.file, doc.tree.children.filter((node) => node !== title)),
    matrixHtml: render(matrix.file, [table]),
    matrixNotesHtml: hasRows && matrix.tree.children.length ? render(matrix.file, matrix.tree.children) : '',
    hasObjectives: table.children.length > 1,
  };
});

// Each explicit Markdown anchor belongs to the role heading that follows it.
// Assign it to the HTML heading so the same link works on GitHub and on the site.
function readUserTypes() {
  const roles = document(roleIndex).tree.children;
  const directory = new Map<string, { name: string; abbreviation?: string; section: RootContent[] }>();
  let section: RootContent[] | undefined;
  for (let i = 0; i < roles.length; i++) {
    const node = roles[i];
    const anchor = /^<a id="(role-[a-z0-9-]+)"><\/a>$/.exec(toString(node));
    if (anchor) {
      const title = roles[++i];
      if (title?.type !== 'heading' || title.depth !== 2 || directory.has(anchor[1])) {
        throw new Error(`Invalid user type heading at ${anchor[1]}`);
      }
      const label = toString(title);
      const abbreviation = /\s+\(([^()]+)\)$/.exec(label);
      const name = abbreviation ? label.slice(0, abbreviation.index) : label;
      section = [{ ...title, depth: 3, data: { hProperties: { id: anchor[1] } } }];
      directory.set(anchor[1], { name, abbreviation: abbreviation?.[1], section });
    } else if (node.type === 'heading' && node.depth === 2) {
      throw new Error(`Missing stable user type anchor before ${toString(node)}`);
    } else {
      section?.push(node);
    }
  }
  return directory;
}

export const rolesHtml = Array.from(userTypes.values(), ({ section }) => `<section>${render(roleIndex, section)}</section>`).join('\n');

const overviewConcepts = new Map(concepts.map(({ id, mediansByRole }) => [
  routes.get(definitions.get(id)!.file)!,
  { id, matrixUrl: routes.get(matrices.get(id)!.file)!, mediansByRole },
]));

const overview = document(importanceIndex);
const [overviewHeader, ...overviewRows] = firstTable(overview).children;
export const overviewRoles: MatrixRole[] = overviewHeader.children.slice(1).map((cell) => {
  const id = roleIdFromHeader(cell);
  if (!id) throw new Error(`Missing linked role ID in overview header "${toString(cell)}"`);
  const role = userTypes.get(id);
  if (!role) throw new Error(`Unknown user type ${id} in ${importanceIndex}`);
  return { id, name: role.name, abbreviation: role.abbreviation };
});

function overviewGroups(metric: 'demand' | 'importance') {
  const rows = overviewRows.map((row) => {
    const heading = row.children[0];
    const title = toString(heading);
    const definition = heading.children.find((node) => node.type === 'link');
    const url = definition && siteLink(definition.url, importanceIndex);
    const concept = url && overviewConcepts.get(url);
    if (!url || !concept) throw new Error(`Expected a concept definition link for "${title}" in ${importanceIndex}`);
    const cells = overviewRoles.map((role, index) => {
      const link = row.children[index + 1]?.children.find((node) => node.type === 'link');
      if (!link) throw new Error(`Missing overview matrix link for ${title}, ${role.id}`);
      if (siteLink(link.url, importanceIndex) !== concept.matrixUrl) {
        throw new Error(`Expected the ${title} matrix for ${role.id} in ${importanceIndex}, found "${link.url}"`);
      }
      let value = toString(link);
      let description = value === '—' ? 'importance pending' : `importance ${value} out of 10`;
      let low: number | undefined;
      let high: number | undefined;
      if (metric === 'demand') {
        const median = concept.mediansByRole[role.id];
        if (median === undefined) throw new Error(`Missing cognitive demand entry for ${title}, ${role.id}`);
        value = median?.label ?? '—';
        description = median === null ? 'no assigned objectives' : `median cognitive demand ${value}`;
        low = median?.lower;
        if (median && median.upper !== median.lower) high = median.upper;
      } else if (value !== '—') {
        const importance = Number(value);
        if (!value.trim() || !Number.isFinite(importance) || importance < 0 || importance > 10) {
          throw new Error(`Invalid importance "${value}" for ${title}, ${role.id} in ${importanceIndex}. Use 0–10 or —.`);
        }
        low = importance;
      }
      return { value, url: sitePath(concept.matrixUrl), description: `${title} matrix, ${role.name}, ${description}`, low, high };
    });
    return { id: concept.id, title, url: sitePath(url), cells };
  });
  return groupOverviewRows(overview.meta.groups, rows, importanceIndex);
}

export const demandGroups = overviewGroups('demand');
export const importanceGroups = overviewGroups('importance');
