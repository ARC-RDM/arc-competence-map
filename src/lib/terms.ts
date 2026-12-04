import type { Link, Root } from 'mdast';
import { findAndReplace, type FindAndReplaceList } from 'mdast-util-find-and-replace';
import { toString } from 'mdast-util-to-string';
import type { Plugin } from 'unified';
import { visit } from 'unist-util-visit';
import { parse } from 'yaml';
import source from '../glossary/terms.yml?raw';

interface Term {
  id: string;
  title: string;
  keyword: string;
  definition: string;
  source: string;
  url: string;
  scope?: 'bloom-category';
  ontology?: { id: string; url: string };
}

export const terms: Term[] = parse(source);

function glossaryLink(term: Term, text: string): Link {
  return {
    type: 'link',
    url: `/glossary/#${term.id}`,
    data: { hProperties: { className: ['glossary-term'], 'aria-description': term.definition } },
    children: [{ type: 'text', value: text }],
  };
}

const bloomCategories = new Map(terms.filter((term) => term.scope === 'bloom-category').map((term) => [term.keyword, term]));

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
      const term = bloomCategories.get(toString(cell));
      if (term) findAndReplace(cell, [term.keyword, (text: string) => glossaryLink(term, text)], { ignore });
    }
  });
  findAndReplace(tree, replacements, { ignore });
};
