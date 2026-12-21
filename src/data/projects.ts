// Projects listed on /projects/. Each one with a `slug` needs a matching page
// in src/pages/projects/<slug>.astro.

export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  kind: string;
  year: string;
  summary: string;
}

export const projects: Project[] = [
  {
    slug: 'community-investment-cooperatives',
    title: 'Community Investment Cooperatives',
    subtitle: 'Building resilience within communities',
    kind: 'Major research project',
    year: '2025',
    summary:
      'What keeps local investment co-ops from taking hold in Ontario, and where the system could make room for them. Interviews with 18 practitioners, mapped against Donella Meadows’ leverage points.',
  },
];
