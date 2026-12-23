// Side quests: volunteering, community roles and anything else outside the day job.
// Put the most recent first.

export interface SideQuest {
  title: string;
  /** Your role, or what kind of thing it is. */
  detail?: string;
  period?: string;
  summary?: string;
  url?: string;
}

export const volunteering: SideQuest[] = [
  {
    title: 'Toronto Public Library',
    detail: 'Leading to Reading',
    period: 'May 2026–present',
    summary:
      'I tutor a fourth grader whose first language isn’t English, helping him with his reading.',
  },
  {
    title: 'City of Toronto',
    detail: 'City cultural events',
    period: 'May 2025–present',
    summary:
      'I volunteer at events like Nuit Blanche and the Cavalcade of Lights, talking with visitors and helping them out.',
  },
  {
    title: 'Club of Rome',
    detail: 'Young Person’s Guide to Systems Change',
    period: 'May–June 2025',
    summary:
      'I joined a global group of 16, using systems thinking to untangle a wicked problem: homelessness in Toronto.',
  },
];
