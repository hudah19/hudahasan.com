// What the pieces of the Home page mobile say when someone clicks or taps them.
// Each piece takes its own lines in turn. Keep them short: they sit in a small bubble.

export const affirmations = {
  eye: [
    'You notice things other people miss.',
    'The way you see the world matters.',
    'Look how far you’ve come.',
  ],
  robot: [
    'You’re doing better than you think.',
    'You’re more than what you get done.',
    'Recharging counts as progress.',
  ],
  city: [
    'There’s room for you here.',
    'You make this place better.',
    'Someone’s day was better because of you.',
  ],
  plant: [
    'You’re growing, even on slow days.',
    'You’re blooming right on time.',
    'Remember to water yourself, too.',
  ],
  talk: [
    'What you have to say matters.',
    'Your ideas are worth saying out loud.',
    'Someone is thinking of you fondly.',
  ],
  loop: [
    'You can always begin again.',
    'Your kindness comes back around.',
    'It’s okay to change your mind.',
  ],
  plane: [
    'You’re going places.',
    'There’s no rush. You have time.',
    'Enjoy the view. You earned it.',
  ],
  kite: [
    'You’re allowed to float for a while.',
    'The wind is on your side.',
    'You lift people up.',
  ],
  // The rods and strings that hold everything together
  rest: ['Small nudges count.', 'You hold more together than you know.', 'You’ve got this.'],
};

export type Piece = keyof typeof affirmations;
