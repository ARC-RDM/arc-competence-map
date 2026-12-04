import type { Link, Root } from 'mdast';
import { findAndReplace, type FindAndReplaceList } from 'mdast-util-find-and-replace';
import type { Plugin } from 'unified';
import { parse } from 'yaml';
import source from '../glossary/terms.yml?raw';

interface Term {
  id: string;
  title: string;
  keyword: string;
  definition: string;
  source: string;
  url: string;
}

export const terms: Term[] = parse(source);

// Follow the ARC dictionary's remark convention: link standalone keywords in prose and tables.
const replacements: FindAndReplaceList = terms.map((term) => {
  const keyword = term.keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return [
    new RegExp(`\\b${keyword}\\b`, 'gi'),
    (match: string): Link => ({
      type: 'link',
      url: `/glossary/#${term.id}`,
      data: { hProperties: { className: ['glossary-term'], 'aria-description': term.definition } },
      children: [{ type: 'text', value: match }],
    }),
  ];
});

export const remarkGlossary: Plugin<[], Root> = () => (tree) => {
  findAndReplace(tree, replacements, {
    ignore: ['heading', 'link', 'linkReference', 'image', 'imageReference', 'code', 'inlineCode', 'html'],
  });
};
