---
name: Run Cockpit
line: Every running number on one screen, coloured by training zone.
kind: watch
order: 3
repo: https://github.com/OliverKrr/garmin-connectiq/tree/main/apps/run-cockpit
docs: https://raw.githubusercontent.com/OliverKrr/garmin-connectiq/main/apps/run-cockpit/README.md
store: https://apps.garmin.com/apps/6eef6c69-8051-43f7-b2e2-db88d8d5d76c
shape: watch
pic: "watch:run-cockpit-steady-dark"
shots:
  - { src: ../../assets/shots/run-cockpit-steady-dark.png, alt: "Run Cockpit on the flat: pace 4:10, heart rate 153, and bars for the time in each zone" }
  - { src: ../../assets/shots/run-cockpit-climb-gap.png, alt: "Run Cockpit on a climb, showing grade-adjusted pace" }
  - { src: ../../assets/shots/run-cockpit-steady-light.png, alt: "Run Cockpit with a light background" }
flow:
  - { pic: run, label: "Your run", gives: "sensors" }
  - { pic: "watch:run-cockpit-steady-dark", label: "One screen", gives: "saved", text: "Coloured by your training zones." }
  - { pic: file, label: "The activity file", text: "Grade-adjusted pace is saved with it." }
screens:
  - title: On the flat
    src: ../../assets/shots/run-cockpit-steady-dark.png
    alt: "Run Cockpit on the flat: pace 4:10, heart rate 153, and bars for the time in each zone"
    marks:
      - { x: 30, y: 10, text: "Time of day" }
      - { x: 9.5, y: 27, text: "**Pace**: now, this lap, average. The small number is the zone, 3.5 is the middle of zone 3" }
      - { x: 2, y: 47, text: "**Heart rate**: now, this lap, average, with its zone" }
      - { x: 2.5, y: 63, text: "Distance and time" }
      - { x: 97.5, y: 63, text: "Average grade-adjusted pace, or average power" }
      - { x: 15, y: 82, text: "**Time in each heart-rate zone** so far" }
  - title: On a climb
    src: ../../assets/shots/run-cockpit-climb-gap.png
    alt: "Run Cockpit on a climb, showing grade-adjusted pace"
    marks:
      - { x: 10.5, y: 27, text: "**GP** and **GL**: now and this lap as grade-adjusted pace, the flat pace your effort is worth" }
      - { x: 89, y: 27, text: "The average stays real pace" }
where: "In the Garmin Connect app, in the settings of the data field."
settings:
  - { name: "Threshold pace", default: "empty", text: "Your threshold running pace per km, such as 3:41. All pace zones are calculated from it. While it is empty, pace has no zone colours.", figure: zones }
  - { name: "Pace zone model", default: "80/20 Run", text: "Who draws the borders between the zones: 80/20 Run, Joe Friel, CTS or MyProCoach. Choose the one your plan uses. Custom takes your own borders, Off removes the colours. Try it in the picture above. In 80/20, X and Y are the grey zones to avoid." }
  - { name: "Custom pace boundaries", default: "empty", text: "Only for the model Custom: 4 paces for five zones or 6 for seven, in seconds per km, slow to fast. 360,320,280,250 sets borders at 6:00, 5:20, 4:40 and 4:10." }
  - { name: "Grade to show the climb metric", default: "3 %", text: "How steep it must be before the current and lap cells switch. Low: it switches on gentle slopes. High: only on real climbs.", figure: hill }
  - { name: "Climb metric", default: "Grade-adjusted pace", text: "What you see on climbs. Grade-adjusted pace needs only the altitude. Power needs running power from the watch or a sensor." }
  - { name: "Show climb metric", default: "Auto", text: "Auto switches with the grade. Never keeps pace everywhere. Always keeps the climb metric, also on the flat." }
gallery:
  - { src: ../../assets/shots/run-cockpit-steady-light.png, alt: "Steady running on a light background", text: "**Light background**, for watches set that way" }
  - { src: ../../assets/shots/run-cockpit-descent-dark.png, alt: "A fast descent", text: "**Downhill**: pace again" }
needs: [A supported Garmin watch, Your threshold pace for the pace colours]
prompt: "help me add Run Cockpit to my running activity and choose its settings. Ask for my watch model and my threshold pace first."
goesWith:
  - { id: coach-glance, why: "Coach Glance says what today’s session is; Run Cockpit is the page you run it on." }
---

## Set it up

1. Install it from the Connect IQ Store.
2. Add it to a running activity as a data field, on a page with one field.
3. Enter your threshold pace in the field's settings.
