export const CATEGORY_ORDER = [
  'work',
  'desktop',
  'home',
  'tooling',
  'other',
] as const;

export type Category = (typeof CATEGORY_ORDER)[number];

export const CATEGORY_LABELS: Record<Category, string> = {
  work: 'At work',
  desktop: 'Desktop apps',
  home: 'For the home',
  tooling: 'Developer tooling',
  other: 'Other bits',
};

/** The fields these helpers need; content collection entries satisfy it. */
export interface ProjectLike {
  id: string;
  data: { title: string; category: Category; order: number; featured: boolean };
}

export interface ProjectGroup<T extends ProjectLike> {
  category: Category;
  label: string;
  projects: T[];
}

export function sortProjects<T extends ProjectLike>(
  projects: readonly T[],
): T[] {
  return [...projects].sort(
    (a, b) =>
      a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );
}

export function featuredProjects<T extends ProjectLike>(
  projects: readonly T[],
  limit: number,
): T[] {
  return sortProjects(projects.filter((p) => p.data.featured)).slice(0, limit);
}

export function groupByCategory<T extends ProjectLike>(
  projects: readonly T[],
): ProjectGroup<T>[] {
  return CATEGORY_ORDER.map((category) => ({
    category,
    label: CATEGORY_LABELS[category],
    projects: sortProjects(
      projects.filter((p) => p.data.category === category),
    ),
  })).filter((group) => group.projects.length > 0);
}
