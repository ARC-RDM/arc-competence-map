import { isMap, parseDocument } from 'yaml';

/** Split a catalog source at whole-line YAML delimiters, leaving the Markdown body intact. */
export function readFrontmatter(source: string, file: string) {
  const text = source.replace(/^\uFEFF/, '');
  const delimiter = /^---[ \t]*(?:\r?\n|$)/gm;
  const opening = delimiter.exec(text);
  let meta: Record<string, unknown> = {};
  if (opening?.index !== 0) return { meta, body: text };

  const closing = delimiter.exec(text);
  if (!closing) throw new Error(`Unclosed YAML frontmatter in ${file}`);
  try {
    const yaml = parseDocument(text.slice(opening[0].length, closing.index));
    if (yaml.errors.length) throw yaml.errors[0];
    if (yaml.contents !== null) {
      if (!isMap(yaml.contents)) throw new Error('Expected a YAML mapping');
      meta = yaml.toJS();
    }
  } catch (cause) {
    const reason = cause instanceof Error ? cause.message : String(cause);
    throw new Error(`Invalid YAML frontmatter in ${file}: ${reason}`, { cause });
  }
  return { meta, body: text.slice(delimiter.lastIndex) };
}
