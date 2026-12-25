// Projects listed on /work/, in this order. Research papers and talks are in perspectives.ts.
// Each one links to its own page, src/pages/work/<slug>.astro, where `slug` is the file's name.
// Keep `summary` to a sentence or two. Images are 4:3 SVGs in src/assets/projects/.

import type { ImageMetadata } from 'astro';
import circuit from '../assets/projects/thumb-circuit.svg';
import hub from '../assets/projects/thumb-hub.svg';
import nych from '../assets/projects/thumb-nych.svg';
import orders from '../assets/projects/thumb-orders.svg';
import yzd from '../assets/projects/thumb-yzd.svg';

/** The tag under each project, and the buttons that filter them. */
export const categories = {
  foresight: 'Strategic insights & foresight reports',
  process: 'Process redesign',
  research: 'Design thinking & research',
};

export interface Project {
  slug: string;
  title: string;
  category: keyof typeof categories;
  summary: string;
  image: ImageMetadata;
  /** The colour behind the image. */
  plate: 'cream' | 'lilac' | 'mustard' | 'red' | 'blue';
}

export const projects: Project[] = [
  {
    slug: 'foresight-workshop-for-yzd',
    title: 'Foresight workshop for YZD',
    category: 'foresight',
    summary:
      'Two workshops where a developer’s leaders and staff tested twelve trends that could shape a new community in Toronto.',
    image: yzd,
    plate: 'blue',
  },
  {
    slug: 'innovation-hub',
    title: 'Design thinking at the Innovation Hub',
    category: 'research',
    summary:
      'Weekly sessions that helped 35 students and staff turn open-ended challenges into clear priorities.',
    image: hub,
    plate: 'red',
  },
  {
    slug: 'north-york-community-house',
    title: 'Building capacity to innovate',
    category: 'research',
    summary:
      'Six weeks of listening to staff, finding the patterns and turning them into a roadmap for a Toronto non-profit.',
    image: nych,
    plate: 'cream',
  },
  {
    slug: 'the-circuits-end',
    title: 'The Circuit’s End',
    category: 'foresight',
    summary:
      'An immersive event that took guests to 2044, for the funeral of a companion robot.',
    image: circuit,
    plate: 'lilac',
  },
  {
    slug: 'automating-web-orders',
    title: 'Automating web orders',
    category: 'process',
    summary:
      'I blueprinted how web orders were handled, then built the automation that took five steps down to three and cut a day from delivery.',
    image: orders,
    plate: 'mustard',
  },
];
