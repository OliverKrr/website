// The picker on the start page: what somebody wants, which piece does it, and how two pieces connect.
export const goals = [
  { id: 'note', pic: 'watch:coach-glance-today', label: 'See today’s coaching note on my watch', project: 'coach-glance', on: true },
  { id: 'talk', pic: 'watch:voice-notes-recording', label: 'Speak notes into my watch', project: 'voice-notes', on: true },
  { id: 'code', pic: 'terminal', label: 'Be coached by Claude Code or another coding agent', project: 'coachctl', on: true },
  { id: 'chat', pic: 'chat', label: 'Be coached in a chat app, or coach several people', project: 'coaching-mcp', on: false },
  { id: 'gym', pic: 'gym', label: 'Get Hevy gym workouts into Garmin Connect', project: 'hevy2garmin', on: false },
  { id: 'home', pic: 'home', label: 'Keep agents running at home, day and night', project: 'agent-homelab', on: false },
  { id: 'run', pic: 'watch:run-cockpit-steady-dark', label: 'Put every running number on one screen', project: 'run-cockpit', on: false },
  { id: 'sauna', pic: 'watch:sauna-cockpit-heat', label: 'Time my sauna rounds', project: 'sauna-cockpit', on: false },
] as const;

export const links = [
  { of: ['talk', 'code'], text: 'Voice Notes puts what you say, as text, into a folder your coding agent reads.' },
  { of: ['talk', 'chat'], text: 'Voice Notes writes what you say into the coaching-mcp journal.' },
  { of: ['note', 'code'], text: 'coachctl writes the daily note to your Intervals.icu calendar, and Coach Glance shows it.' },
  { of: ['note', 'chat'], text: 'Your chat assistant writes the daily note to Intervals.icu, and Coach Glance shows it.' },
  { of: ['note', 'talk'], text: '“Talk to coach” in Coach Glance opens the Voice Notes recorder, already addressed.' },
  { of: ['code', 'gym'], text: 'Both work from the same Hevy account: one reads it for coaching, the other copies workouts to Garmin.' },
  { of: ['code', 'home'], text: 'agent-homelab keeps the coaching agent running, and you reach it from your phone.' },
  { of: ['code', 'chat'], text: 'You need only one of the two coaches to begin. coachctl can import a record from coaching-mcp later.' },
] as const;
