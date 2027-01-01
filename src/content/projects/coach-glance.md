---
name: Coach Glance
line: Your coach's note for today, and the load numbers Garmin does not show.
kind: watch
order: 1
repo: https://github.com/OliverKrr/garmin-connectiq/tree/main/apps/coach-glance
docs: https://raw.githubusercontent.com/OliverKrr/garmin-connectiq/main/apps/coach-glance/COACH_SETUP.md
store: https://apps.garmin.com/apps/89c26703-facc-46fc-81ab-c012d02f5a10
shape: watch
pic: "watch:coach-glance-today"
shots:
  - { src: ../../assets/shots/coach-glance-today.png, alt: "Coach Glance: caution, tempo but with the brakes on, with floor, plan and ceiling" }
  - { src: ../../assets/shots/coach-glance-week.png, alt: "The week in Coach Glance: fitness 62, fatigue 69, form -7 and seven days as bars" }
  - { src: ../../assets/shots/coach-glance-fitness-year.png, alt: "Fitness and fatigue over a year in Coach Glance" }
flow:
  - { pic: agent, label: "A coach", gives: "a note", text: "A person, an AI assistant, or you." }
  - { pic: calendar, label: "Intervals.icu", gives: "today", text: "An ordinary note in your calendar.", href: "https://intervals.icu/" }
  - { pic: "watch:coach-glance-today", label: "Your watch", text: "It only reads. There is no other server." }
screens:
  - title: Today
    src: ../../assets/shots/coach-glance-today.png
    alt: "Coach Glance: caution, tempo but with the brakes on, with floor, plan and ceiling"
    marks:
      - { x: 26, y: 19, text: "**Status**: go, caution or back off" }
      - { x: 8, y: 33, text: "**Headline** of the day" }
      - { x: 18, y: 52, text: "**Floor**: the least that still counts" }
      - { x: 5.5, y: 62.5, text: "**Plan**: what was meant for today" }
      - { x: 11, y: 73, text: "**Ceiling**: the most a good day allows, with its condition" }
  - title: The week
    src: ../../assets/shots/coach-glance-week.png
    alt: "The week in Coach Glance: fitness 62, fatigue 69, form -7 and seven days as bars"
    marks:
      - { x: 10, y: 30, text: "Six weeks of **fitness** (blue) and **fatigue** (purple)" }
      - { x: 10, y: 46, text: "Today’s values, and **form**: fitness minus fatigue" }
      - { x: 12.5, y: 59, text: "**HRV**, 7-day mean with the 28-day mean beside it, and resting heart rate" }
      - { x: 8, y: 75, text: "The coming **seven days**: height is planned load, colour the sport, the dot the coach’s status" }
      - { x: 15.5, y: 87, text: "Headline of the chosen day" }
keys:
  - { key: "UP / DOWN", does: "From day to day, and to the chart" }
  - { key: START, does: "Open the day, or the stats from the chart" }
  - { key: BACK, does: "Return to the week" }
  - { key: "MENU (hold UP)", does: "Talk to coach, stats, refresh, sign in" }
where: "In the Garmin Connect app on your phone."
settings:
  - { name: "Check for a new coach note", default: "30 minutes", text: "How often the watch looks for today’s note between 5:00 and 11:00, from 15 to 240 minutes. Shorter means the note shows up sooner after your coach has written it. Once it is there, the watch looks every two hours, and at night never. Opening the app always checks.", figure: morning }
  - { name: "Notify when the coach note changes", default: "on", text: "A notification when today’s or tomorrow’s note is new or was rewritten. Off: you see the change when you look. Needs Connect IQ 5.1." }
gallery:
  - { src: ../../assets/shots/coach-glance-load.png, alt: "Training load per week for three months", text: "**Load** per week, with what is still planned" }
  - { src: ../../assets/shots/coach-glance-volume.png, alt: "Hours per week by sport", text: "**Volume**: hours per week, by sport" }
  - { src: ../../assets/shots/coach-glance-hrv-6-weeks.png, alt: "HRV and resting heart rate over six weeks", text: "**HRV and resting heart rate**: the 7-day mean against your normal range" }
ranges:
  title: From six weeks to a year
  text: "Press START on a chart, or tap it, and it zooms out. Every chart remembers its own range. Here is **fitness**: how fit, how tired, and the balance of both."
  shots:
    - { src: ../../assets/shots/coach-glance-fitness-6-weeks.png, alt: "Fitness and fatigue over six weeks in Coach Glance", text: "**6 weeks**, day by day" }
    - { src: ../../assets/shots/coach-glance-fitness-3-months.png, alt: "Fitness and fatigue over three months in Coach Glance", text: "**3 months**, week by week" }
    - { src: ../../assets/shots/coach-glance-fitness-6-months.png, alt: "Fitness and fatigue over six months in Coach Glance", text: "**6 months**" }
    - { src: ../../assets/shots/coach-glance-fitness-1-year.png, alt: "Fitness and fatigue over a year in Coach Glance", text: "**1 year**" }
needs: [A supported Garmin watch, "A free Intervals.icu account that receives your Garmin data"]
prompt: "help me set up the daily watch note for my Coach Glance app."
together:
  id: voice-notes
  title: Answer your coach with Voice Notes
  text: "Coach Glance shows what your coach says. With Voice Notes on the same watch you can answer: hold UP, choose **Talk to coach** and speak."
  flow:
    - { pic: "watch:coach-glance-today", label: "You read the note", gives: "menu", text: "In Coach Glance. Then “Talk to coach” in the menu." }
    - { pic: "watch:voice-notes-recording", label: "You answer", gives: "text", text: "Voice Notes opens and records at once, addressed to your coach." }
    - { pic: agent, label: "Your coach reads it", gives: "a new note", text: "And can rewrite today’s note." }
    - { pic: "watch:coach-glance-today", label: "Your watch shows it", text: "Back in Coach Glance." }
  needs: "For this you need a watch with a microphone and your own Voice Notes server, connected to your coach. Without Voice Notes, the menu entry stays hidden."
goesWith:
  - { id: coachctl, why: "A coach on your own computer that can write the note every morning." }
  - { id: coaching-mcp, why: "A coach in your chat app that remembers your goals and training." }
  - { id: voice-notes, why: "The way back: answer your coach by speaking into the watch." }
---

## Set it up

1. Connect Garmin Connect in the settings of [Intervals.icu](https://intervals.icu/), so that your activities and HRV arrive there.
2. Install the app, open it on the watch and press START twice.
3. Allow the access on your phone. The week fills by itself.

Without a coach you still get the week, the planned workouts and the stats. To let an assistant write the daily note, give it the prompt on this page.
