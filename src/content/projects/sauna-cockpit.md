---
name: Sauna Cockpit
line: Times each sauna round and shows what it does to your heart.
kind: watch
order: 4
repo: https://github.com/OliverKrr/garmin-connectiq/tree/main/apps/sauna-cockpit
docs: https://raw.githubusercontent.com/OliverKrr/garmin-connectiq/main/apps/sauna-cockpit/README.md
store: https://apps.garmin.com/apps/c5f36f7b-e69a-4011-b20f-05c4dcfb1681
shape: watch
pic: "watch:sauna-cockpit-heat"
shots:
  - { src: ../../assets/shots/sauna-cockpit-heat.png, alt: "Sauna Cockpit in the second heat round: 5:40 left, heart rate 128, watch at 39 degrees" }
  - { src: ../../assets/shots/sauna-cockpit-cool-down.png, alt: "Sauna Cockpit in the cool-down: 8:30 left, heart rate 76" }
  - { src: ../../assets/shots/sauna-cockpit-heat-summary.png, alt: "Table of three heat rounds with time, heart rate and temperature" }
flow:
  - { pic: sauna, label: "Heat", gives: "BACK", text: "A ring counts down the round." }
  - { pic: cool, label: "Cool-down", gives: "save", text: "BACK again starts the next round." }
  - { pic: "watch:sauna-cockpit-heat-summary", label: "Your rounds", text: "Time, pulse and recovery for each." }
screens:
  - title: In a heat round
    src: ../../assets/shots/sauna-cockpit-heat.png
    alt: "Sauna Cockpit in the second heat round: 5:40 left, heart rate 128, watch at 39 degrees"
    marks:
      - { x: 85, y: 15, text: "The **ring** fills towards your target: orange for heat, blue for cool-down, red when over" }
      - { x: 23, y: 16, text: "Phase and round" }
      - { x: 18, y: 31, text: "**Time left**, then counting up as overtime" }
      - { x: 12.5, y: 53, text: "**Heart rate** in the colour of its zone" }
      - { x: 80, y: 53, text: "**Temperature of the watch**, not of the sauna" }
      - { x: 64, y: 66, text: "Heart rate over this phase" }
      - { x: 75, y: 84, text: "Total time and time of day" }
keys:
  - { key: START, does: "Begin; during a session pause, save or discard" }
  - { key: BACK, does: "Heat, cool-down, next round. Again within 3 seconds: undo" }
  - { key: "UP / DOWN", does: "Cockpit, heat table, rest table, black screen" }
  - { key: "MENU (hold UP)", does: "Settings, while the session runs on" }
  - { key: Touch, does: "Only brightens the screen, so wet fingers change nothing" }
where: "On the watch under MENU, or in the Garmin Connect app. A running session takes new values at once."
settings:
  - { name: "Heat and cool-down target", default: "12 and 15 minutes", text: "How long a phase should last. The ring and the countdown run to this time; nothing switches by itself.", figure: phases }
  - { name: "Alert at the end of a phase", default: "heat on, cool-down off", text: "Three short taps when the target is reached. Off: that phase has no target and shows the elapsed time." }
  - { name: "Watch temperature", default: "42 and 44 °C", text: "At the first value two long buzzes: cover the watch with your hand. At the second long, short, long: leave. The defaults fit watches rated up to 45 °C, such as the fēnix 9; yours may differ. 0 turns a warning off.", figure: temperature }
  - { name: "Heart rate alert", default: "off", text: "Warns when your heart rate reaches this value. 0 is off." }
  - { name: "Screen during heat and rest", default: "Dim, 30 %", text: "How bright the screen is between button presses, set for each phase. Dim saves battery and keeps a dark sauna dark. A button, a touch or an alert brings full brightness for 10 seconds.", figure: dim }
  - { name: "Alerts", default: "vibration and light", text: "How the watch calls you: vibration, beep and screen light, each on or off." }
  - { name: "Save as activity", default: "on", text: "Puts the session into Garmin Connect, each phase as a lap. Off: it stays in the history on the watch." }
  - { name: "Record as", default: "Other", text: "Decides what Garmin makes of the session.", figure: record }
gallery:
  - { src: ../../assets/shots/sauna-cockpit-heat-summary.png, alt: "Table of three heat rounds", text: "**Heat rounds**: time, pulse, temperature and how far the pulse rose" }
  - { src: ../../assets/shots/sauna-cockpit-rest-summary.png, alt: "Table of three rest phases", text: "**Rest**: how far the pulse fell in the first minute (HRR)" }
  - { src: ../../assets/shots/sauna-cockpit-recovery-summary.png, alt: "Body Battery, stress and HRV per round", text: "**Recovery**: Body Battery, stress and HRV" }
needs: [A supported Garmin watch]
prompt: "explain how to run a session with Sauna Cockpit on my watch and which alerts to set. Ask for my watch model first."
---

## Set it up

1. Install it from the Connect IQ Store and read the note on heat below.
2. Open the app and press START when you sit down.
3. Press BACK when you leave the heat, and again when you go back in.

## Mind the heat

How much heat a watch may take depends on the model: up to 45 °C for the [fēnix 9](https://www8.garmin.com/manuals/webhelp/GUID-708A8F4D-9A78-49CF-9528-DE109BBCC472/EN-US/GUID-253A367D-45BE-4ACD-B939-7DC713DE41F8.html), up to 60 °C for the [Forerunner 970](https://www8.garmin.com/manuals/webhelp/GUID-025D75CF-3445-49E1-8D81-1AA74AB4E00F/EN-US/GUID-DEC2B782-96E8-4287-8C8A-5907CC9D3B35.html). Look yours up in its manual. A sauna is far hotter than any of them, so wearing the watch there is at your own risk and may void the warranty; Garmin's own advice is to leave it outside.

The temperature comes from one sensor inside the case. Glass and bezel face the hot air and can be much hotter. The alerts help you to leave earlier, but no app can protect the watch.
