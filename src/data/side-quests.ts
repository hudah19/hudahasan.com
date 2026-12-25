// Side quests: volunteering, certificates and anything else outside the day job.
// Put the most recent first in each list.

import type { ImageMetadata } from 'astro';
import badgeCity from '../assets/side-quests/badge-city.svg';
import badgeLibrary from '../assets/side-quests/badge-library.svg';
import copyAi from '../assets/side-quests/certificate-human-centred-ai.png';
import copyEquity1 from '../assets/side-quests/certificate-equity-1.png';
import copyEquity2 from '../assets/side-quests/certificate-equity-2.png';
import copyEquity3 from '../assets/side-quests/certificate-equity-3.png';
import copyPride from '../assets/side-quests/certificate-2slgbtq-101.png';
import copySystems from '../assets/side-quests/certificate-systems-change.png';
import thumbAi from '../assets/side-quests/thumb-human-centred-ai.svg';
import thumbEquity from '../assets/side-quests/thumb-equity.svg';
import thumbPride from '../assets/side-quests/thumb-2slgbtq-101.svg';
import thumbSystems from '../assets/side-quests/thumb-systems-change.svg';

export interface SideQuest {
  title: string;
  /** Your role, or what kind of thing it is. */
  detail?: string;
  period?: string;
  summary?: string;
  url?: string;
  /** A small square picture. */
  badge: ImageMetadata;
}

export const volunteering: SideQuest[] = [
  {
    title: 'Toronto Public Library',
    badge: badgeLibrary,
    detail: 'Leading to Reading',
    period: 'May 2026–present',
    summary:
      'I tutor a fourth grader whose first language isn’t English, helping him with his reading.',
  },
  {
    title: 'City of Toronto',
    badge: badgeCity,
    detail: 'City cultural events',
    period: 'May 2025–present',
    summary:
      'I volunteer at events like Nuit Blanche and the Cavalcade of Lights, talking with visitors and helping them out.',
  },
];

export interface Certificate {
  /** A short name for its web address, such as /side-quests/#equity. */
  id: string;
  title: string;
  /** Who awarded it. */
  from: string;
  date: string;
  /** A 4:3 picture, and the colour behind it. */
  image: ImageMetadata;
  plate: 'cream' | 'lilac' | 'mustard' | 'red' | 'blue';
  /** The certificate itself, shown when someone opens it. `name` tells several apart. */
  copies: { image: ImageMetadata; name?: string }[];
}

export const certificates: Certificate[] = [
  {
    id: 'human-centred-ai',
    title: 'Best Practices for Human-Centred AI',
    from: 'OCAD U CO',
    date: 'December 2025',
    image: thumbAi,
    plate: 'blue',
    copies: [{ image: copyAi }],
  },
  {
    id: 'systems-change',
    title: 'Young Person’s Guide to Systems Change',
    from: 'The Club of Rome',
    date: 'October–November 2025',
    image: thumbSystems,
    plate: 'mustard',
    copies: [{ image: copySystems }],
  },
  {
    id: 'equity',
    title: 'Introduction to Human Rights and Equity',
    from: 'Volunteer Toronto',
    date: 'October 2025',
    image: thumbEquity,
    plate: 'lilac',
    copies: [
      { image: copyEquity1, name: 'Part 1' },
      { image: copyEquity2, name: 'Part 2' },
      { image: copyEquity3, name: 'Part 3' },
    ],
  },
  {
    id: '2slgbtq-101',
    title: '2SLGBTQ+ 101',
    from: 'Volunteer Toronto',
    date: 'October 2025',
    image: thumbPride,
    plate: 'red',
    copies: [{ image: copyPride }],
  },
];
