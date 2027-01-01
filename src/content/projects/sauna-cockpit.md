---
name: Sauna Cockpit
line: Times each sauna round and shows what it does to your heart.
kind: watch
order: 4
repo: https://github.com/OliverKrr/garmin-connectiq/tree/main/apps/sauna-cockpit
docs: https://raw.githubusercontent.com/OliverKrr/garmin-connectiq/main/apps/sauna-cockpit/README.md
store: https://apps.garmin.com/apps/c5f36f7b-e69a-4011-b20f-05c4dcfb1681
language: Monkey C
shape: watch
shots:
  - { src: ../../assets/shots/sauna-cockpit-heat.png, alt: "Sauna Cockpit in the second heat round: 5:40 left, heart rate 128, watch at 39 degrees" }
  - { src: ../../assets/shots/sauna-cockpit-cool-down.png, alt: "Sauna Cockpit in the cool-down: 8:30 left, heart rate 76" }
  - { src: ../../assets/shots/sauna-cockpit-heat-summary.png, alt: "Table of three heat rounds with time, heart rate and temperature" }
flow: [Heat, Cool-down, Round stats]
needs: [A supported Garmin watch]
prompt: "explain how to run a session with Sauna Cockpit on my watch and which alerts to set. Ask for my watch model first."
---

A ring fills towards the end of the round while the big number counts down. Below it you see your heart rate, its curve for this phase, and the temperature inside the watch.

**Mind the heat.** Garmin rates its watches for -20 to 45 °C, and a sauna is far hotter. Wearing the watch there is at your own risk and may void the warranty; Garmin's own advice is to leave it outside. The temperature alerts protect the watch. They are not a sauna thermometer.

## One button per round

BACK switches from heat to cool-down and on to the next round. Press it again within three seconds to undo. Touch only brightens the screen, so wet fingers and towels change nothing.

## Alerts you can feel

Three short taps end a phase. Two long buzzes mean the watch is getting warm, so cover it with your hand. Long, short, long means it is time to leave.

## Afterwards

Each round keeps its time, heart rate and temperature. The session is saved as an activity, with every phase as a lap.
