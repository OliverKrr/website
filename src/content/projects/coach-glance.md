---
name: Coach Glance
line: Your coach's note for today, and the load numbers Garmin does not show.
kind: watch
order: 1
repo: https://github.com/OliverKrr/garmin-connectiq/tree/main/apps/coach-glance
docs: https://raw.githubusercontent.com/OliverKrr/garmin-connectiq/main/apps/coach-glance/COACH_SETUP.md
store: https://apps.garmin.com/apps/89c26703-facc-46fc-81ab-c012d02f5a10
language: Monkey C
shape: watch
shots:
  - { src: ../../assets/shots/coach-glance-today.png, alt: "Coach Glance: caution, tempo but with the brakes on, with floor, plan and ceiling" }
  - { src: ../../assets/shots/coach-glance-week.png, alt: "The week in Coach Glance: fitness 62, fatigue 69, form -7 and seven days as bars" }
  - { src: ../../assets/shots/coach-glance-fitness-year.png, alt: "Fitness and fatigue over a year in Coach Glance" }
flow: [Coach, Intervals.icu calendar, Your watch]
needs: [A supported Garmin watch, "A free Intervals.icu account that receives your Garmin data"]
prompt: "help me set up the daily watch note for my Coach Glance app."
goesWith:
  - { id: coachctl, why: "A coach on your own computer that can write the note every morning." }
  - { id: coaching-mcp, why: "A coach in your chat app that remembers your goals and training." }
  - { id: voice-notes, why: "The way back: answer your coach by speaking into the watch." }
---

Coach Glance answers one question in the morning: what should I do today, given how I recovered? It shows a headline, go, caution or back off, and a range for the session.

## A range instead of an order

The **floor** is the least that still counts. The **plan** is the plan. The **ceiling** is the most a good day allows, often with a condition such as a resting heart rate. You decide on the road, inside limits that were set with a clear head.

## Anyone can be the coach

The note is an ordinary note in your Intervals.icu calendar. A person can write it, you can, or an AI assistant can. Without a coach you still get the week, the planned workouts and the stats.

## Numbers behind it

Fitness, fatigue and form, weekly load against the plan, hours per sport, HRV and resting heart rate against your normal range, from six weeks to a year.

## It only reads

You sign in with your Intervals.icu account. The app reads activities, wellness and calendar there, and has no server of its own.
