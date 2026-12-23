// Site-wide details. Edit these and every page updates.

export const site = {
  name: 'Huda Hasan',
  tagline: 'Facilitation, design thinking and innovation',
  description:
    'Huda Hasan is a consultant with experience in facilitation, design thinking, innovation and strategic foresight. Based in Toronto.',
  location: 'Toronto, Ontario',
  email: 'hudahasan3@outlook.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/hudahasan',
    // Add these when you have them, e.g. 'https://scholar.google.com/citations?user=...'
    scholar: null as string | null,
    github: null as string | null,
  },
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/work/', label: 'Work' },
  { href: '/perspectives/', label: 'Perspectives' },
  { href: '/side-quests/', label: 'Side quests' },
  { href: '/contact/', label: 'Contact' },
];
