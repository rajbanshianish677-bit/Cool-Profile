export type Messages = Record<string, string>;

/**
 * Resolves a component's strings from optional `labels`, falling back to the
 * component's English `defaults`. Values fill `{name}` placeholders.
 */
export function useMessages<T extends Messages>(
  defaults: T,
  labels?: Partial<T>,
) {
  return (key: keyof T & string, values?: Record<string, string | number>) => {
    const template = labels?.[key] ?? defaults[key];
    if (!values) return template;
    return template.replace(/\{(\w+)\}/g, (match, name: string) => {
      const value = values[name];
      return value === undefined ? match : String(value);
    });
  };
}
