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

const glossaryIds = new Set<string>();
for (const term of terms) {
  const id = term?.id;
  if (typeof id !== 'string' || !id.trim()) throw new Error('Missing glossary ID in terms.yml.');
  if (glossaryIds.has(id)) throw new Error(`Duplicate glossary ID "${id}" in terms.yml.`);
  glossaryIds.add(id);
}

const cognitiveTerms = terms.filter((term) => term.scope === 'bloom-category').sort((a, b) => a.rank - b.rank);
export const cognitiveTermsById: ReadonlyMap<string, CognitiveTerm> = new Map(
  cognitiveTerms.map((term) => [term.id, term]),
);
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

const targetSeparator = ' + ';
const outcomeSeparator = ' — ';

export function cognitiveTargetsForCell(text: string): CognitiveTerm[] | undefined {
  const end = text.indexOf(outcomeSeparator);
  if (end >= 0 && !text.slice(end + outcomeSeparator.length).trim()) return undefined;
  const labels = end < 0 ? text : text.slice(0, end);
  const targets: CognitiveTerm[] = [];
  for (const label of labels.split(targetSeparator)) {
    const term = cognitiveTermsByLabel.get(label);
    if (!term) return undefined;
    targets.push(term);
  }
  return targets;
}

function glossaryLink(term: Term, text: string): Link {
  return {
    type: 'link',
    url: `/glossary/#${term.id}`,
    data: { hProperties: { className: ['glossary-term'], 'data-definition': term.definition } },
    children: [{ type: 'text', value: text }],
  };
}

// Use the label's text offset so an identical word in the outcome keeps its own formatting.
function linkTargetAt(children: TableCell['children'], offset: number, term: CognitiveTerm) {
  for (const [index, node] of children.entries()) {
    const length = toString(node).length;
    if (offset >= length) {
      offset -= length;
      continue;
    }
    if (node.type === 'strong' || node.type === 'emphasis' || node.type === 'delete') {
      linkTargetAt(node.children, offset, term);
    } else if (node.type === 'text' && node.value.startsWith(term.keyword, offset)) {
      const replacement: TableCell['children'] = [glossaryLink(term, term.keyword)];
      if (offset > 0) replacement.unshift({ type: 'text', value: node.value.slice(0, offset) });
      const rest = node.value.slice(offset + term.keyword.length);
      if (rest) replacement.push({ type: 'text', value: rest });
      children.splice(index, 1, ...replacement);
    }
    return;
  }
}

function linkCognitiveTargets(cell: TableCell) {
  const targets = cognitiveTargetsForCell(toString(cell));
  if (!targets) return;
  let offset = 0;
  for (const term of targets) {
    linkTargetAt(cell.children, offset, term);
    offset += term.keyword.length + targetSeparator.length;
  }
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
        if (cell) linkCognitiveTargets(cell);
      }
    }
  });
  findAndReplace(tree, replacements, { ignore });
};
