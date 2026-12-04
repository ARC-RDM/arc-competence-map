import type { Link, Root } from 'mdast';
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

function glossaryLink(term: Term, text: string): Link {
  return {
    type: 'link',
    url: `/glossary/#${term.id}`,
    data: { hProperties: { className: ['glossary-term'], 'data-definition': term.definition } },
    children: [{ type: 'text', value: text }],
  };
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
  // A verb such as "Understand" designates a taxonomy term in the Bloom column.
  visit(tree, 'table', (table) => {
    const column = table.children[0]?.children.findIndex((cell) => toString(cell) === 'Bloom') ?? -1;
    if (column < 0) return;
    for (const row of table.children.slice(1)) {
      const cell = row.children[column];
      if (!cell) continue;
      const term = cognitiveTermsByLabel.get(toString(cell));
      if (term) findAndReplace(cell, [term.keyword, (text: string) => glossaryLink(term, text)], { ignore });
    }
  });
  findAndReplace(tree, replacements, { ignore });
};
