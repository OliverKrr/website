---
name: Run Cockpit
line: Every running number on one screen, coloured by training zone.
kind: watch
order: 3
repo: https://github.com/OliverKrr/garmin-connectiq/tree/main/apps/run-cockpit
docs: https://raw.githubusercontent.com/OliverKrr/garmin-connectiq/main/apps/run-cockpit/README.md
store: https://apps.garmin.com/apps/6eef6c69-8051-43f7-b2e2-db88d8d5d76c
language: Monkey C
shape: watch
shots:
  - { src: ../../assets/shots/run-cockpit-steady-dark.png, alt: "Run Cockpit on the flat: pace 4:10, heart rate 153, and bars for the time in each zone" }
  - { src: ../../assets/shots/run-cockpit-climb-gap.png, alt: "Run Cockpit on a climb, showing grade-adjusted pace" }
  - { src: ../../assets/shots/run-cockpit-steady-light.png, alt: "Run Cockpit with a light background" }
flow: [Your run, Run Cockpit, Activity file]
needs: [A supported Garmin watch, Your threshold pace for the pace colours]
prompt: "help me add Run Cockpit to my running activity and choose its settings. Ask for my watch model and my threshold pace first."
goesWith:
  - { id: coach-glance, why: "Coach Glance says what today’s session is; Run Cockpit is the page you run it on." }
---

Run Cockpit is a data field that fills the whole screen. It shows pace or power as current, lap and average, heart rate with a fraction of the zone, distance, time and average power, and a bar for the time spent in each heart-rate zone.

## It changes on a hill

Pace says little on a climb. There the current and lap cells switch to grade-adjusted pace, which is the flat pace your effort is worth, or to power if you prefer. On the flat they switch back by themselves.

## Your zones, your model

Pace zones come from your threshold pace with the model you train by: 80/20 Run, Joe Friel, CTS, MyProCoach, or boundaries of your own. Heart-rate zones come from your watch profile.

## Set it up

1. Install it from the Connect IQ Store.
2. Add it to a running activity as a data field, on a page with one field.
3. Set your threshold pace in the field's settings in Garmin Connect. The pace colours stay off until then.
