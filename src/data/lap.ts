// A step of a flow: the picture (see Pic.astro), its name, and what it hands to the next step.
export interface Step { pic: string; label: string; gives?: string; text?: string; href?: string }

// The start page's picture. The example is the one in the apps' own sample screenshots.
export const lap: readonly Step[] = [
  { pic: 'watch:voice-notes-recording', label: 'You say it', gives: 'audio', text: '“Coach: my calf is a bit tight today.”' },
  { pic: 'transcribe', label: 'Your server writes it down', gives: 'text', text: 'And sees that it is for the coach.' },
  { pic: 'agent', label: 'The AI coach decides', gives: 'a note', text: 'With your sleep, load and plan in view.' },
  { pic: 'calendar', label: 'Your calendar gets it', gives: 'the plan', text: 'In Intervals.icu, for you to read or change.', href: 'https://intervals.icu/' },
  { pic: 'watch:coach-glance-today', label: 'Your watch shows it', text: 'The least, the plan, and the most for today.' },
];
