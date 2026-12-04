import { posix as path } from 'node:path';
import GithubSlugger from 'github-slugger';
import type { Heading, Root, RootContent, Table } from 'mdast';
import { toString } from 'mdast-util-to-string';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';
import { SKIP, visit } from 'unist-util-visit';
import { parse as parseYaml } from 'yaml';
import { remarkGlossary } from './terms';

const conceptIndex = '/src/concepts/overview.md';
const roleIndex = '/src/user-stories/overview.md';
const importanceIndex = '/src/competence-matrices/overview.md';

const markdown = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkGlossary)
  .use(remarkRehype)
  .use(rehypeStringify);

const sources = import.meta.glob<string>(
  ['/src/{concepts,competence-matrices}/*.md', '/src/user-stories/overview.md'],
  { eager: true, query: '?raw', import: 'default' },
);

function document(file: string) {
  const source = sources[file];
  const header = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source);
  const meta = header ? parseYaml(header[1]) : {};
  const tree = markdown.parse(source.slice(header?.[0].length ?? 0));
  return { file, meta, tree };
}

type Document = ReturnType<typeof document>;

const routes = new Map([
  [conceptIndex, '/#concepts'],
  [roleIndex, '/#user-types'],
  [importanceIndex, '/importance/'],
  ['/src/matrix.md', '/importance/'],
]);

const definitions = new Map<string, Document>();
const matrices = new Map<string, Document>();
const conceptTitles = new Map<string, string>();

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
  if (!matrix) conceptTitles.set(route, toString(heading(doc)));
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
  visit(tree, 'link', (link, index, parent) => {
    link.url = siteLink(link.url, file);
    const title = conceptTitles.get(link.url);
    if (file === conceptIndex && title && parent && index !== undefined) {
      parent.children.splice(index + 1, 0,
        { type: 'text', value: ' ' },
        { type: 'link', url: link.url + '#competence-matrix',
          data: { hProperties: { className: ['matrix-shortcut'], ariaLabel: `Competence matrix for ${title}` } },
          children: [{ type: 'text', value: 'Matrix' }] },
      );
      return [SKIP, index + 3];
    }
  });
  visit(tree, 'table', (table) => {
    const [headers] = table.children;
    table.children.forEach((row, i) => {
      row.children.forEach((cell, j) => {
        if (i === 0 || j === 0) {
          cell.data = { hName: 'th', hProperties: { scope: i === 0 ? 'col' : 'row' } };
        } else if (file === importanceIndex) {
          const value = toString(cell);
          const estimate = value === '—' ? 'importance pending' : `importance ${value}`;
          const label = `${toString(row.children[0])} matrix, ${toString(headers.children[j])}, ${estimate}`;
          visit(cell, 'link', (link) => { link.data = { hProperties: { ariaLabel: label } }; });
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

export const concepts = Array.from(definitions, ([id, doc]) => {
  const matrix = matrices.get(id);
  if (!matrix) throw new Error(`Missing competence matrix for ${id}`);
  const title = heading(doc);
  const table = firstTable(matrix);
  return {
    id,
    title: toString(title),
    html: render(doc.file, doc.tree.children.filter((node) => node !== title)),
    matrixHtml: render(matrix.file, [table]),
    hasObjectives: table.children.length > 1,
  };
});

const overview = document(conceptIndex);
const groups = overview.tree.children.filter((node) => {
  if (node.type === 'heading') return node.depth > 1;
  if (node.type === 'paragraph' && node.children.length === 1) {
    const child = node.children[0];
    if (child.type === 'link' && siteLink(child.url, conceptIndex) === '/importance/') return false;
  }
  return true;
});
for (const node of groups) {
  if (node.type === 'heading' && node.depth < 6) node.depth++;
}
export const homeConceptsHtml = render(conceptIndex, groups);

// Each explicit Markdown anchor belongs to the role heading that follows it.
// Assign it to the HTML heading so the same link works on GitHub and on the site.
function roleSections(): string {
  const roles = document(roleIndex).tree.children;
  const sections: RootContent[][] = [];
  const ids = new Set<string>();
  for (let i = 0; i < roles.length; i++) {
    const node = roles[i];
    const anchor = /^<a id="(role-[a-z0-9-]+)"><\/a>$/.exec(toString(node));
    if (anchor) {
      const title = roles[++i];
      if (title?.type !== 'heading' || title.depth !== 2 || ids.has(anchor[1])) {
        throw new Error(`Invalid user type heading at ${anchor[1]}`);
      }
      ids.add(anchor[1]);
      sections.push([{ ...title, depth: 3, data: { hProperties: { id: anchor[1] } } }]);
    } else if (node.type === 'heading' && node.depth === 2) {
      throw new Error(`Missing stable user type anchor before ${toString(node)}`);
    } else {
      sections.at(-1)?.push(node);
    }
  }
  return sections.map((section) => `<section>${render(roleIndex, section)}</section>`).join('\n');
}

export const rolesHtml = roleSections();
export const importanceHtml = render(importanceIndex, [firstTable(document(importanceIndex))]);
