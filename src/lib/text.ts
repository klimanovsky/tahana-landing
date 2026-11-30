/** Replaces `{name}` placeholders; throws if a value is missing. */
export function fill(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => {
    if (!(key in vars)) throw new Error(`Missing value for {${key}}`);
    return vars[key];
  });
}

export const wordCount = (s: string): number => s.split(/\s+/).filter(Boolean).length;

/** Every leaf string of a nested dictionary, with its dotted path. */
export function leaves(node: unknown, path = ''): [string, string][] {
  if (typeof node === 'string') return [[path, node]];
  return Object.entries(node as object).flatMap(([k, v]) => leaves(v, path ? `${path}.${k}` : k));
}

/** `[before, fragment, after]` around the first occurrence; `[text, '', '']` if absent. */
export function splitAround(text: string, fragment: string): [string, string, string] {
  const i = text.indexOf(fragment);
  return i < 0 ? [text, '', ''] : [text.slice(0, i), fragment, text.slice(i + fragment.length)];
}
