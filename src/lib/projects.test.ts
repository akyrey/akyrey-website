import { describe, expect, test } from 'vitest';
import {
  CATEGORY_ORDER,
  featuredProjects,
  groupByCategory,
  sortProjects,
  type ProjectLike,
} from './projects';

const project = (
  id: string,
  overrides: Partial<ProjectLike['data']> = {},
): ProjectLike => ({
  id,
  data: {
    title: id,
    category: 'desktop',
    order: 100,
    featured: false,
    ...overrides,
  },
});

describe('sortProjects', () => {
  test('orders by explicit order, then title', () => {
    // Arrange
    const input = [
      project('b', { order: 2 }),
      project('z', { order: 1 }),
      project('a', { order: 2 }),
    ];

    // Act
    const result = sortProjects(input);

    // Assert
    expect(result.map((p) => p.id)).toEqual(['z', 'a', 'b']);
  });

  test('does not mutate its input', () => {
    const input = [project('b', { order: 2 }), project('a', { order: 1 })];
    const snapshot = [...input];

    sortProjects(input);

    expect(input).toEqual(snapshot);
  });
});

describe('featuredProjects', () => {
  test('returns only featured projects, sorted, up to the limit', () => {
    const input = [
      project('c', { featured: true, order: 3 }),
      project('x'),
      project('a', { featured: true, order: 1 }),
      project('b', { featured: true, order: 2 }),
    ];

    const result = featuredProjects(input, 2);

    expect(result.map((p) => p.id)).toEqual(['a', 'b']);
  });
});

describe('groupByCategory', () => {
  test('returns groups in category order and skips empty categories', () => {
    const input = [
      project('saldo', { category: 'home' }),
      project('rewrite', { category: 'work' }),
      project('whimbrel', { category: 'desktop' }),
    ];

    const result = groupByCategory(input);

    expect(result.map((g) => g.category)).toEqual(['work', 'desktop', 'home']);
    expect(result.every((g) => g.label.length > 0)).toBe(true);
  });

  test('sorts projects inside each group', () => {
    const input = [
      project('dunlin', { order: 2 }),
      project('whimbrel', { order: 1 }),
    ];

    const [group] = groupByCategory(input);

    expect(group?.projects.map((p) => p.id)).toEqual(['whimbrel', 'dunlin']);
  });

  test('covers every category in CATEGORY_ORDER', () => {
    const input = CATEGORY_ORDER.map((category) =>
      project(category, { category }),
    );

    expect(groupByCategory(input)).toHaveLength(CATEGORY_ORDER.length);
  });
});
