/** Replaces `{name}` placeholders; throws if a value is missing. */
export function fill(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => {
    if (!(key in vars)) throw new Error(`Missing value for {${key}}`);
    return vars[key];
  });
}

export const wordCount = (s: string): number => s.split(/\s+/).filter(Boolean).length;
