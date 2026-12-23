// Projects listed on /work/, most recent first. Research papers and talks are in perspectives.ts.
// A project with a `slug` links to its own page in src/pages/work/<slug>.astro.
// Leave `slug` out for an entry that has no page of its own; it can say a little more here
// with `more`. Otherwise keep to a one-sentence `summary`. Images are 4:3 files in src/assets/projects/.

import type { ImageMetadata } from 'astro';
import circuit from '../assets/projects/thumb-circuit.svg';
import nych from '../assets/projects/thumb-nych.svg';
import orders from '../assets/projects/thumb-orders.svg';
import yzd from '../assets/projects/thumb-yzd.svg';

export interface Project {
  slug?: string;
  title: string;
  kind: string;
  year: string;
  summary: string;
  /** A second paragraph, for entries without a page. */
  more?: string;
  image: ImageMetadata;
  /** The colour behind the image. */
  plate: 'cream' | 'lilac' | 'mustard' | 'red' | 'blue';
}

export const projects: Project[] = [
  {
    slug: 'north-york-community-house',
    title: 'Building capacity to innovate',
    kind: 'Innovation consultant',
    year: '2024',
    summary: 
      'A six-week innovation project for North York Community House, a non-profit that supports newcomers to Canada.',
    image: nych,
    plate: 'cream',
  },
  {
    slug: 'the-circuits-end',
    title: 'The Circuit’s End',
    kind: 'Foresight studio',
    year: '2024',
    summary: 'The future of assistive technology, staged as a funeral for a robot.',
    image: circuit,
    plate: 'lilac',
  },
  {
    title: 'Foresight workshop for YZD',
    kind: 'Research assistant, OCAD University',
    year: '2024',
    summary:
      'YZD is a new community planned on former airport lands in Toronto. We brought its development team twelve trends that could shape the site, each with strategies to respond.',
    more: 'I designed and delivered two stakeholder discovery sessions for eight of the developer’s leaders and staff, using strategic foresight methods to build alignment on ESG and building priorities.',
    image: yzd,
    plate: 'blue',
  },
  {
    slug: 'automating-web-orders',
    title: 'Automating web orders',
    kind: 'Oxford University Press',
    year: '2022',
    summary: 'A five-step manual process cut to three with Excel macros and Power Automate.',
    image: orders,
    plate: 'mustard',
  },
];
