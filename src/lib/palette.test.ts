import { describe, expect, test } from 'vitest';
import {
  filterItems,
  groupResults,
  toScriptJson,
  type PaletteItem,
} from './palette';

const items: PaletteItem[] = [
  { id: 'home', label: 'Home', group: 'Pages', href: '/' },
  { id: 'work', label: 'Work', group: 'Pages', href: '/work' },
  {
    id: 'whimbrel',
    label: 'whimbrel',
    group: 'Projects',
    href: '/work/whimbrel',
    keywords: ['http', 'rust'],
  },
  {
    id: 'laravel-lsp',
    label: 'laravel-lsp',
    group: 'Projects',
    href: '/work/laravel-lsp',
    keywords: ['go'],
  },
  {
    id: 'theme',
    label: 'Toggle theme',
    group: 'Actions',
    action: 'toggle-theme',
  },
];

describe('filterItems', () => {
  test('returns every item for an empty query', () => {
    expect(filterItems(items, '   ')).toEqual(items);
  });

  test('matches labels case-insensitively', () => {
    expect(filterItems(items, 'WORK').map((i) => i.id)).toEqual(['work']);
  });

  test('matches keywords', () => {
    expect(filterItems(items, 'rust').map((i) => i.id)).toEqual(['whimbrel']);
  });

  test('ranks prefix matches before substring matches', () => {
    const result = filterItems(items, 'la');

    expect(result[0]?.id).toBe('laravel-lsp');
  });

  test('ranks label matches before keyword-only matches', () => {
    const extra: PaletteItem[] = [
      ...items,
      { id: 'gopher', label: 'gopher', group: 'Projects', href: '/x' },
    ];

    const result = filterItems(extra, 'go').map((i) => i.id);

    expect(result).toEqual(['gopher', 'laravel-lsp']);
  });

  test('keeps the items of a group together, best group first', () => {
    const mixed: PaletteItem[] = [
      { id: 'p1', label: 'bonus', group: 'Pages', href: '/a' },
      { id: 'x1', label: 'one project', group: 'Projects', href: '/b' },
      { id: 'p2', label: 'bones', group: 'Pages', href: '/c' },
      { id: 'x2', label: 'phone', group: 'Projects', href: '/d' },
    ];

    const result = filterItems(mixed, 'on').map((i) => i.id);

    expect(result).toEqual(['x1', 'x2', 'p1', 'p2']);
  });

  test('matches all words of a multi-word query', () => {
    expect(filterItems(items, 'toggle th').map((i) => i.id)).toEqual(['theme']);
    expect(filterItems(items, 'toggle rust')).toEqual([]);
  });
});

describe('toScriptJson', () => {
  test('escapes "<" so content cannot close the surrounding script tag', () => {
    const json = toScriptJson([
      { label: '</script><img src=x onerror=alert(1)>' },
    ]);

    expect(json).not.toContain('<');
    expect(JSON.parse(json)).toEqual([
      { label: '</script><img src=x onerror=alert(1)>' },
    ]);
  });
});

describe('groupResults', () => {
  test('groups consecutive items and keeps their position in the result list', () => {
    const result = groupResults(items);

    expect(result.map((g) => g.name)).toEqual(['Pages', 'Projects', 'Actions']);
    expect(result[1]?.entries.map((e) => e.index)).toEqual([2, 3]);
  });

  test('returns no groups for no items', () => {
    expect(groupResults([])).toEqual([]);
  });
});
