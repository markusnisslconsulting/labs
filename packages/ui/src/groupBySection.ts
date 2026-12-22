/**
 * Entries under their section, in the order each section first appears.
 *
 * `ordered` is the same entries as the reader sees them. Keyboard positions
 * have to index that list: when sections are interleaved in the source, its
 * order is not the order on screen. `start` is where a section begins in it.
 */
export function groupBySection<T extends { section?: string }>(entries: T[]) {
  const groups = new Map<string | undefined, T[]>();
  for (const entry of entries) {
    const group = groups.get(entry.section);
    if (group) group.push(entry);
    else groups.set(entry.section, [entry]);
  }
  const ordered: T[] = [];
  const sections = [...groups].map(([section, group]) => {
    const start = ordered.length;
    ordered.push(...group);
    return { section, start, group };
  });
  return { sections, ordered };
}
