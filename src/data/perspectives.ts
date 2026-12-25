// Publications and talks. Put the most recent first in each list.

export interface Publication {
  title: string;
  venue: string;
  year: string;
  /** All authors in published order. Leave out for solo work. */
  authors?: string;
  /** Where the title links: a page on this site, or the publisher. */
  url?: string;
  /** The full text, when the title links to a page on this site. */
  fullText?: string;
}

export const publications: Publication[] = [
  {
    // Title exactly as published, without a colon.
    title:
      'GIS Visualization and Decision Support Using ArcGIS Pro a Diagnostic and Comparative Study of HafenCity and Lakeview Village',
    venue:
      'In HCI in Business, Government and Organizations (HCII 2026), Lecture Notes in Computer Science, vol. 16730, pp. 345–364. Springer, Cham.',
    year: '2026',
    authors:
      'Gowthami Satyavarapu, Huda Hasan, Sara Diamond, Robert Wright, Amin Forootan, Annapoorane Valarmathy and Bonnie Leung',
    url: 'https://link.springer.com/chapter/10.1007/978-3-032-30047-8_23',
  },
  {
    title: 'Community Investment Cooperatives: Building resilience within communities',
    venue: 'Major research project, MDes Strategic Foresight and Innovation, OCAD University',
    year: '2025',
    url: '/perspectives/community-investment-cooperatives/',
    fullText: 'https://openresearch.ocadu.ca/id/eprint/4712/',
  },
];

export interface Talk {
  title: string;
  event: string;
  year: string;
  /** How it went: the audience, or what came of it. */
  outcome?: string;
  url?: string;
}

// `url` can point to a page on this site or to the conference programme.
export const talks: Talk[] = [
  {
    title: 'Digital Public Infrastructure for Private-Public Urban Governance Models',
    event: '10th International Conference on Urban e-Planning, Lisbon (online), 8–10 April 2026',
    outcome: 'Invited to submit an abstract afterwards.',
    year: '2026',
    url: '/perspectives/governing-shared-urban-space/',
  },
  {
    title: 'Applying AI-Informed Strategic Foresight to Improve Urban e-Planning',
    event: '9th Conference on Urban e-Planning, Lisbon (online), 5–7 May 2025',
    outcome: 'Presented to 80+ e-planning researchers. Invited to submit an abstract afterwards.',
    year: '2025',
    url: '/perspectives/ai-informed-foresight/',
  },
  {
    title: 'Interactive Media in Urban Redevelopment: A Toolkit for Complete Communities',
    event: 'Society. Spaces. Screens, AMPS Mediated Cities conference series, 13 December 2024',
    year: '2024',
    url: 'https://amps-research.com/event/society-spaces-screens/schedule/design-media-technology-iii/interactive-media-in-urban-redevelopment-a-toolkit-for-complete-communities/',
  },
];
