// Research page content. Images live in public/media/research/.
// `href` is relative to the site root; u() adds the base path.

export const projects = [
  { title: 'Cycloid ramp', stage: 'Stage 1', text: 'A known-answer test: the optimizer should rediscover the fastest-descent curve.', image: 'card-cycloid', href: '/overview/#stage-1' },
  { title: 'Ladle and scooping', stage: 'Stage 2', text: 'Ladle shape and scooping motion learned together in simulation.', image: 'card-ladle', href: '/overview/#stage-2' },
  { title: 'Cup and pour angle', stage: 'Stage 2', text: 'Learning cup shape and tilt together lands every particle in the receiver.', image: 'card-cup', href: '/overview/#stage-2' },
  { title: 'Muscle-driven eating', stage: 'Stage 3', text: 'A 220-muscle upper body brings a spoon to the mouth with MS-Human-700.', image: 'card-eat', href: '/overview/#stage-3' },
  { title: 'Spoon grip', stage: 'Stage 3', text: 'Where and at what angle the hand holds the spoon decides how the arm must move.', image: 'card-grip', href: '/history/' },
];

export const experiments = [
  { title: 'Run 13: the arm, not the neck, lifts the spoon', date: 'December 2026', stage: 'Stage 3', image: 'sq-run13', href: '/history/' },
  { title: 'Run 12: first successful bites', date: 'December 2026', stage: 'Stage 3', image: 'sq-run12', href: '/history/' },
  { title: 'Changing the grip on the spoon', date: 'December 2026', stage: 'Stage 3', image: 'sq-grip', href: '/history/' },
  { title: 'Cup shape and pour angle, learned together', date: 'December 2026', stage: 'Stage 2', image: 'sq-cup', href: '/overview/#stage-2' },
  { title: 'Choosing a neck model for the human body', date: 'November 2026', stage: 'Stage 3', image: 'sq-neck', href: '/history/' },
  { title: 'Ladle design and pouring policy', date: 'December 2026', stage: 'Stage 2', image: 'sq-ladle', href: '/overview/#stage-2' },
];
