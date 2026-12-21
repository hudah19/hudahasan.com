// Roles, education, publications and talks.
// Each list renders in the order written here: put the most recent first.

export interface Role {
  org: string;
  role: string;
  period: string;
  place: string;
  summary?: string;
}

export const research: Role[] = [
  {
    org: 'OCAD University',
    role: 'Graduate Research Assistant',
    period: 'Oct 2023–Sep 2026',
    place: 'Toronto',
    summary:
      'Worked on iCity 2.0: Urban data science for future mobility, with a multidisciplinary team of researchers, architects, technologists and community developers.',
  },
];

export const roles: Role[] = [
  {
    org: 'University of Toronto, Innovation Hub',
    role: 'Design Thinking Coordinator',
    period: 'May–Nov 2026',
    place: 'Toronto',
    // TODO: one or two sentences on what you ran or built here.
  },
  {
    org: 'SalesChoice',
    role: 'Graphic Recorder and Facilitator',
    period: 'Oct 2024',
    place: 'Toronto',
    summary:
      'Drew the conversation live, in diagrams and lo-fi prototypes, at a workshop where banking executives, academics and data professionals explored generative AI in mass banking. Facilitated the Q&A.',
  },
  {
    org: 'Oxford University Press',
    role: 'Intern, Customer Service Operations',
    period: 'Jun–Jul 2022',
    place: 'Karachi',
    summary:
      'Replaced manual data entry in order processing with Excel, VBA and Power Automate, cutting order-to-delivery time by a day.',
  },
  {
    org: 'PwC',
    role: 'Intern, People and Organization',
    period: 'Jul–Aug 2021',
    place: 'Karachi',
    summary:
      "Helped conduct and analyse interviews supporting the Pakistan Telecommunication Company's organisational restructure.",
  },
];

export interface Education {
  school: string;
  degree: string;
  period: string;
  note?: string;
}

export const education: Education[] = [
  {
    school: 'OCAD University',
    degree: 'Master of Design, Strategic Foresight and Innovation',
    period: '2023–2025',
    note: 'Major research project on community investment cooperatives in Ontario, supervised by Dr. Nabil Harfoush.',
  },
  {
    school: 'Lahore University of Management Sciences',
    degree: 'Bachelor of Science, Economics',
    period: '2019–2023',
  },
];

export interface Publication {
  title: string;
  venue: string;
  year: string;
  url?: string;
}

export const publications: Publication[] = [
  {
    title: 'Community Investment Cooperatives: Building resilience within communities',
    venue: 'Major research project, MDes Strategic Foresight and Innovation, OCAD University',
    year: '2025',
    // TODO: link to the paper in OCAD University's open research repository.
  },
];

export interface Talk {
  title: string;
  event: string;
  year: string;
  url?: string;
}

// TODO: add presentations and talks, e.g.
// { title: 'Mapping barriers to community investment', event: 'Conference name, City', year: '2025' },
export const talks: Talk[] = [];
