// The twelve trend cards from the YZD workshop, in the four groups they were dealt out in.
// `picture` is the illustration on its own; `card` is the whole card, with its strategies.

import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/projects/trend-cards/*.jpg', {
  eager: true,
});
const file = (name: string) => files[`../assets/projects/trend-cards/${name}.jpg`].default;

// Name of the file, title on the card, colour of the card
const list: [string, string, string][] = [
  ['local-health', 'Local Health and Resilient Communities', '#04396e'],
  ['shared-space', 'Shared Space, Shared Stories', '#761d07'],
  ['community-hubs', 'Capacity Check on Community Hubs', '#23221a'],
  ['healthcare', 'Healthcare in Private Hands', '#634431'],
  ['community-for-all', 'A Community for All', '#0d3512'],
  ['degrees', 'Degrees of Disappointment', '#50164a'],
  ['work-life', 'Work/Life Turmoil', '#504642'],
  ['small-spaces', 'Small, Personal and Effective Spaces', '#a5602b'],
  ['gen-z', 'Keeping Up with Gen-Z', '#24164c'],
  ['workforce', 'Unaffordability Meets Workforce Adaptation', '#9e352c'],
  ['national-identity', 'Polarization and Eroding National Identity', '#342d49'],
  ['tech-impact', 'Unbounded Tech Impact on Industries', '#031330'],
];

export const trendCards = list.map(([name, title, colour]) => ({
  title,
  colour,
  picture: file(`${name}-picture`),
  card: file(name),
}));
