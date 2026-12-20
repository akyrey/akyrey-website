export type PaletteAction = 'toggle-theme' | 'copy-email';

export interface PaletteItem {
  id: string;
  label: string;
  group: string;
  hint?: string;
  href?: string;
  action?: PaletteAction;
  keywords?: string[];
}

const PREFIX_SCORE = 3;
const LABEL_SCORE = 2;
const KEYWORD_SCORE = 1;

function scoreWord(item: PaletteItem, word: string): number {
  const label = item.label.toLowerCase();
  if (label.startsWith(word)) return PREFIX_SCORE;
  if (label.includes(word)) return LABEL_SCORE;
  const haystack = [item.hint ?? '', ...(item.keywords ?? [])]
    .join(' ')
    .toLowerCase();
  return haystack.includes(word) ? KEYWORD_SCORE : 0;
}

function scoreItem(item: PaletteItem, words: string[]): number {
  const scores = words.map((word) => scoreWord(item, word));
  return scores.every((score) => score > 0)
    ? scores.reduce((sum, s) => sum + s, 0)
    : 0;
}

/**
 * Keeps the items that match every word of the query. Items stay together by
 * group: the group with the best match comes first, and items are ranked by
 * score inside their group. Stable sorting keeps the original order on ties.
 */
export function filterItems(
  items: readonly PaletteItem[],
  query: string,
): PaletteItem[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [...items];

  const matches = items
    .map((item) => ({ item, score: scoreItem(item, words) }))
    .filter((entry) => entry.score > 0);

  const bestByGroup = matches.reduce<Map<string, number>>(
    (best, { item, score }) =>
      new Map(best).set(item.group, Math.max(best.get(item.group) ?? 0, score)),
    new Map(),
  );
  const groupOrder = [...bestByGroup.keys()];

  return matches
    .sort(
      (a, b) =>
        (bestByGroup.get(b.item.group) ?? 0) -
          (bestByGroup.get(a.item.group) ?? 0) ||
        groupOrder.indexOf(a.item.group) - groupOrder.indexOf(b.item.group) ||
        b.score - a.score,
    )
    .map((entry) => entry.item);
}

export interface ResultGroup {
  name: string;
  entries: { item: PaletteItem; index: number }[];
}

/** Groups consecutive items by `group`, keeping each item's index in the flat list. */
export function groupResults(items: readonly PaletteItem[]): ResultGroup[] {
  return items.reduce<ResultGroup[]>((groups, item, index) => {
    const last = groups.at(-1);
    if (last && last.name === item.group) {
      return [
        ...groups.slice(0, -1),
        { ...last, entries: [...last.entries, { item, index }] },
      ];
    }
    return [...groups, { name: item.group, entries: [{ item, index }] }];
  }, []);
}

/** JSON that is safe to embed in a <script> element: "<" can't start a closing tag. */
export function toScriptJson(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
