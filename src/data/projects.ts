// Projects listed on /work/, most recent first. Research papers and talks are in perspectives.ts.
// Each one links to its own page, src/pages/work/<slug>.astro, where `slug` is the file's name.
// Keep `summary` to a sentence or two. Images are 4:3 SVGs in src/assets/projects/.

import type { ImageMetadata } from 'astro';
import circuit from '../assets/projects/thumb-circuit.svg';
import nych from '../assets/projects/thumb-nych.svg';
import orders from '../assets/projects/thumb-orders.svg';
import yzd from '../assets/projects/thumb-yzd.svg';

export interface Project {
  slug: string;
  title: string;
  kind: string;
  year: string;
  summary: string;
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
      'Six weeks helping a non-profit make room for new ideas, so that it could design its services with the newcomers it supports.',
    image: nych,
    plate: 'cream',
  },
  {
    slug: 'the-circuits-end',
    title: 'The Circuit’s End',
    kind: 'Foresight studio',
    year: '2024',
    summary:
      'What happens to a companion robot at the end of its life? We held a funeral to find out.',
    image: circuit,
    plate: 'lilac',
  },
  {
    slug: 'foresight-workshop-for-yzd',
    title: 'Foresight workshop for YZD',
    kind: 'Research assistant, OCAD University',
    year: '2024',
    summary:
      'Twelve trend cards, two sessions and eight stakeholders, testing what could shape a new community in Toronto.',
    image: yzd,
    plate: 'blue',
  },
  {
    slug: 'automating-web-orders',
    title: 'Automating web orders',
    kind: 'Oxford University Press',
    year: '2022',
    summary:
      'Sorting web orders by hand took five steps. I automated it down to three and cut a day from delivery.',
    image: orders,
    plate: 'mustard',
  },
];
