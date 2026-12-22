export interface Source {
  file: string;
  text: string;
}

export interface Reference extends Omit<Source, "text"> {
  name: string;
  line: number;
}

/** Removes comments but keeps line breaks, so line numbers stay right. */
export const stripComments = (source: string) =>
  // Strings first: the "*/*" of an accept list is not a comment.
  source.replace(/("(?:[^"\\\n]|\\.)*")|\/\*[\s\S]*?\*\//g, (text, string) =>
    string ? text : text.replace(/[^\n]/g, ""),
  );

/** Every `var(--uix-…)`, including one whose name is on the next line. */
export function references({ file, text }: Source): Reference[] {
  return [...text.matchAll(/var\(\s*(--uix-[\w-]+)/g)].map((hit) => ({
    file,
    name: hit[1]!,
    line: text.slice(0, hit.index + hit[0].length).split("\n").length,
  }));
}

/** Declarations in a stylesheet, as name and value. */
export const declarations = (text: string) =>
  [...text.matchAll(/(--uix-[\w-]+)\s*:\s*([^;}]+)[;}]/g)].map(
    (hit) => [hit[1]!, hit[2]!.replace(/\s+/g, " ").trim()] as const,
  );

/**
 * References that neither the registry nor their own file declares.
 *
 * A file may declare a private property and read it. Another file reading
 * the same name is a mistake: nothing guarantees that it is set there.
 */
export function undeclared(sources: Source[], known: ReadonlySet<string>) {
  return sources.flatMap((source) => {
    const own = new Set(declarations(source.text).map(([name]) => name));
    return references(source).filter(
      ({ name }) => !known.has(name) && !own.has(name),
    );
  });
}
