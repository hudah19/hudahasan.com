// Jobs, research roles and education.
// No page shows these at the moment.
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
    org: 'OCAD University, Visual Analytics Lab',
    role: 'Research Assistant',
    period: 'Oct 2023–Sep 2026',
    place: 'Toronto',
    summary:
      'Designed and delivered stakeholder sessions, prepared over 15 presentations for conferences and client meetings, and tested uses of AI in research, including synthesizing over 20 publications.',
  },
];

export const roles: Role[] = [
  {
    org: 'University of Toronto, Innovation Hub',
    role: 'Design Thinking Coordinator',
    period: 'May–Nov 2026',
    place: 'Toronto',
    summary:
      'Planned and co-facilitated weekly design thinking sessions for a group of 35 students and staff, and coordinated five written reports and over 50 visual artifacts.',
  },
  {
    org: 'SalesChoice',
    role: 'Graphic Recorder and Facilitator',
    period: 'Oct 2024',
    place: 'Toronto',
    summary:
      'Facilitated a day-long workshop for 10 banking executives and data scientists, turning the features they discussed into low-fidelity prototypes.',
  },
  {
    org: 'North York Community House',
    role: 'Innovation Consultant',
    period: 'May–Jun 2024',
    place: 'Toronto',
    summary:
      'Led a six-week innovation project and gave senior leadership a roadmap for implementing feedback better.',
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
    org: 'PricewaterhouseCoopers (PwC)',
    role: 'Intern, People and Organisation',
    period: 'Jun–Jul 2021',
    place: 'Karachi',
    summary:
      'Analyzed data from about 50 employee interviews to support a national telecommunications company’s post-privatization restructuring.',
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
    degree: 'Master of Design (Strategic Foresight and Innovation)',
    period: '2023–2025',
    note: 'Major research project on community investment cooperatives in Ontario, supervised by Dr. Nabil Harfoush.',
  },
  {
    school: 'Lahore University of Management Sciences',
    degree: 'Bachelor of Science (Economics)',
    period: '2019–2023',
  },
];
