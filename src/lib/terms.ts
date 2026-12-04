import type { Link, Root, TableCell } from 'mdast';
import { findAndReplace, type FindAndReplaceList } from 'mdast-util-find-and-replace';
import { toString } from 'mdast-util-to-string';
import type { Plugin } from 'unified';
import { visit } from 'unist-util-visit';
import { parse } from 'yaml';
import source from '../glossary/terms.yml?raw';

interface OntologyReference {
  id: string;
  url: string;
}

interface GlossaryEntry {
  id: string;
  title: string;
  keyword: string;
  definition: string;
  source: string;
  url: string;
  ontology?: OntologyReference;
}

export interface CognitiveTerm extends GlossaryEntry {
  scope: 'bloom-category';
  rank: 1 | 2 | 3 | 4 | 5 | 6;
  ontology: OntologyReference;
}

type Term = CognitiveTerm | (GlossaryEntry & { scope?: undefined });

export const terms: Term[] = parse(source);

const cognitiveTerms = terms.filter((term) => term.scope === 'bloom-category').sort((a, b) => a.rank - b.rank);
export const cognitiveTermsByLabel: ReadonlyMap<string, CognitiveTerm> = new Map(
  cognitiveTerms.map((term) => [term.keyword, term]),
);

if (cognitiveTerms.length !== 6 || cognitiveTermsByLabel.size !== 6) {
  throw new Error('The glossary must define six Bloom categories with distinct labels.');
}
for (const [index, term] of cognitiveTerms.entries()) {
  if (term.rank !== index + 1 || !term.keyword?.trim() || !term.ontology?.id || !term.ontology?.url) {
    throw new Error(`Invalid Bloom category ${term.id}. Check its label, rank (1–6), and ontology reference.`);
  }
}

export function cognitiveTargetForCell(text: string): CognitiveTerm | undefined {
  const separator = ' — ';
  const end = text.indexOf(separator);
  if (end < 0) return cognitiveTermsByLabel.get(text);
  if (!text.slice(end + separator.length).trim()) return undefined;
  return cognitiveTermsByLabel.get(text.slice(0, end));
}

function glossaryLink(term: Term, text: string): Link {
  return {
    type: 'link',
    url: `/glossary/#${term.id}`,
    data: { hProperties: { className: ['glossary-term'], 'data-definition': term.definition } },
    children: [{ type: 'text', value: text }],
  };
}

function linkCognitiveTarget(cell: TableCell) {
  const term = cognitiveTargetForCell(toString(cell));
  if (!term) return;

  // Keep the outcome, its formatting, and any explicit link on the target intact.
  let children = cell.children;
  let first = children[0];
  while (first?.type === 'strong' || first?.type === 'emphasis' || first?.type === 'delete') {
    children = first.children;
    first = children[0];
  }
  if (first?.type !== 'text' || !first.value.startsWith(term.keyword)) return;
  const rest = first.value.slice(term.keyword.length);
  children[0] = glossaryLink(term, term.keyword);
  if (rest) children.splice(1, 0, { type: 'text', value: rest });
}

// Follow the ARC dictionary's remark convention for terms used throughout the catalog.
const replacements: FindAndReplaceList = terms.filter((term) => !term.scope).map((term) => {
  const keyword = term.keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return [
    new RegExp(`\\b${keyword}\\b`, 'gi'),
    (match: string) => glossaryLink(term, match),
  ];
});

export const remarkGlossary: Plugin<[], Root> = () => (tree) => {
  const ignore = ['heading', 'link', 'linkReference', 'image', 'imageReference', 'code', 'inlineCode', 'html'];
  // Verbs are glossary terms in role targets and in the earlier matrix format's Bloom column.
  visit(tree, 'table', (table) => {
    const [header, ...rows] = table.children;
    const hasRoleTargets = toString(header.children[0]) === 'Objective focus';
    for (const [column, heading] of header.children.entries()) {
      let isTarget = toString(heading) === 'Bloom';
      if (hasRoleTargets && column > 0) {
        visit(heading, 'link', (link) => {
          if (/#role-[a-z0-9-]+$/.test(link.url)) isTarget = true;
        });
      }
      if (!isTarget) continue;
      for (const row of rows) {
        const cell = row.children[column];
        if (cell) linkCognitiveTarget(cell);
      }
    }
  });
  findAndReplace(tree, replacements, { ignore });
};
