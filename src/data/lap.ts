// The lap on the start page. The example is the one in the apps' own sample screenshots.
export const lap = [
  { label: 'You speak', carries: 'your reply', title: 'You say it into the watch',
    text: 'Halfway through a run, without the phone in your hand. The recording stays on the watch until the server has all of it.' },
  { label: 'Text', carries: 'audio, 0:38', title: 'Your server writes it down',
    text: 'Voice Notes transcribes the recording. The first word says where it goes: “Coach” sends it to the coach.' },
  { label: 'Coach', carries: 'text', title: 'The coach reads it',
    text: 'At its next session the agent reads your note beside sleep, load and plan, and writes down what it decided.' },
  { label: 'Calendar', carries: 'a decision', title: 'The plan gets a range',
    text: 'The agent leaves a note in your Intervals.icu calendar: the least that counts, the plan, and the most a good day allows.' },
  { label: 'Watch', carries: 'a calendar note', title: 'The answer is on your wrist',
    text: 'Coach Glance picks up the note in the morning. You see what today is about before you have found your shoes.' },
] as const;
