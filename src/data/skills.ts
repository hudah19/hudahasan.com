// The skills listed on About, in groups. Add a tool to a group, or add a group.

export interface SkillGroup {
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Design and collaboration',
    skills: ['Figma', 'Miro', 'Canva', 'Notion'],
  },
  {
    title: 'Data and mapping',
    skills: ['SQL', 'Stata', 'ArcGIS'],
  },
  {
    title: 'Office and automation',
    skills: ['MS Office Suite', 'VBA', 'Google Workspace', 'Power Automate and BI'],
  },
];

// Shown under their own heading, below the skills above.
export const aiSkillGroups: SkillGroup[] = [
  {
    title: 'Image generation',
    skills: ['Adobe Firefly', 'Midjourney'],
  },
  {
    title: 'LLMs',
    skills: ['Gemini', 'Claude', 'Copilot'],
  },
];
