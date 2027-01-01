---
name: Voice Notes
line: Speak into the watch, read it as text on your own server.
kind: watch
order: 2
repo: https://github.com/OliverKrr/voice-notes
docs: https://raw.githubusercontent.com/OliverKrr/voice-notes/main/README.md
store: https://apps.garmin.com/apps/e931390f-b18c-4461-b535-8c3c7205a479
shape: watch
pic: "watch:voice-notes-recording"
shots:
  - { src: ../../assets/shots/voice-notes-recording.png, alt: "The watch while recording: a red button with 0:38, and the keys to save, pause or discard" }
  - { src: ../../assets/shots/voice-notes-uploaded.png, alt: "The watch after the upload: all uploaded, three notes" }
  - { src: ../../assets/shots/voice-notes-note-playback.png, alt: "A note on the watch, ready to play" }
flow:
  - { pic: "watch:voice-notes-recording", label: "You speak", gives: "audio", text: "Without a phone nearby, it waits." }
  - { pic: transcribe, label: "Your server writes", gives: "text", text: "With a Whisper service, for example Scaleway in Paris." }
  - { pic: sort, label: "The first word sorts it", text: "To mail, calendar, an agent, or just your page." }
screens:
  - title: While recording
    src: ../../assets/shots/voice-notes-recording.png
    alt: "The watch while recording: a red button with 0:38, and the keys to save, pause or discard"
    marks:
      - { x: 50, y: 17, text: "**Recorded time**. Pauses do not count" }
      - { x: 76, y: 29, text: "**Save**: START, or tap the check" }
      - { x: 19, y: 50, text: "**Pause** and go on: UP, or tap" }
      - { x: 76, y: 70.5, text: "**Discard**: BACK or DOWN. It asks first" }
  - title: After the upload
    src: ../../assets/shots/voice-notes-uploaded.png
    alt: "The watch after the upload: all uploaded, three notes"
    marks:
      - { x: 27, y: 40, text: "START records the next note" }
      - { x: 17, y: 67, text: "The server has confirmed **every note**" }
      - { x: 15, y: 79, text: "The way it took" }
      - { x: 21, y: 89, text: "Notes still on the watch, to play again" }
keys:
  - { key: START, does: "Record and save; on a note, play" }
  - { key: "UP / DOWN", does: "Pause and discard while recording, else step through your notes" }
  - { key: BACK, does: "Leave. A paused note waits for you" }
  - { key: "MENU (hold UP)", does: "Upload now, settings, delete" }
where: "In the Garmin Connect app; most are also on the watch under MENU, Settings."
settings:
  - { name: "Upload URL and token", default: "empty", text: "The address of your server and its key. Both are on your notes page under Watch setup. Until they are set, notes stay on the watch." }
  - { name: "Keep uploaded notes", default: "7 days", text: "How long you can still play a note on the watch after the server has it. 0 deletes it right away.", figure: keep }
  - { name: "Watch space for notes", default: "1024 KB", text: "When the notes need more than this, the oldest uploaded ones go first. A note that was not uploaded is never removed by itself." }
  - { name: "Longest note", default: "10 minutes", text: "The recording stops and is saved after this time, so a forgotten one does not fill the watch. Up to 30 minutes." }
  - { name: "Retry waiting notes", default: "15 minutes", text: "How often the watch tries again in the background when there was no connection. 5 to 60; shorter is sooner and uses more battery." }
  - { name: "Upload piece size", default: "16 KB", text: "A recording travels in pieces. Smaller ones get through a weak connection more easily, larger ones are done sooner." }
gallery:
  - { src: ../../assets/shots/voice-notes-web.png, alt: "The notes page with two notes", text: "**Your page**: listen, correct the text, share it" }
  - { src: ../../assets/shots/voice-notes-archive.png, alt: "The archive with filters", text: "**Archive**: every note and where it went" }
needs: [A Garmin watch with a microphone and Connect IQ 6.0.3, "A computer that runs Docker and is reachable over HTTPS, for example a Raspberry Pi or a Proxmox VM at home, or a small rented server", "An API key for a Whisper service. I use [Scaleway](https://www.scaleway.com/en/generative-apis/): it runs in Paris, 60 minutes are free, then 0.003 € a minute"]
prompt: "help me run my own voice-notes server and connect the watch app to it. Ask first where I can run Docker and how I publish it over HTTPS."
together:
  id: coach-glance
  title: See your coach’s answer with Coach Glance
  text: "Voice Notes brings your words to your coach. Coach Glance brings the coach’s note for the day back to the same watch."
  flow:
    - { pic: "watch:voice-notes-recording", label: "You tell your coach", gives: "text", text: "Say “Coach” first, or start from “Talk to coach” in Coach Glance." }
    - { pic: agent, label: "Your coach reads it", gives: "a note", text: "With your training in view." }
    - { pic: "watch:coach-glance-today", label: "Your watch shows it", text: "In Coach Glance: the least, the plan and the most for today." }
  needs: "For this you need a coach that reads your notes and writes to your Intervals.icu calendar, for example coachctl or coaching-mcp."
goesWith:
  - { id: coach-glance, why: "“Talk to coach” opens the recorder with the note already addressed to your coach." }
  - { id: coachctl, why: "Notes land as files in a folder your coding agent reads." }
  - { id: coaching-mcp, why: "Notes land in the coaching journal your chat assistant reads." }
---

## Say where it goes

"Work: send the offer on Monday" goes to your work mail. "Appointment: dentist on Friday at ten" becomes a calendar entry. "Coach: my calf is tight" reaches your coach. You choose the words, and a note without one simply waits on your page.

## Which Whisper service

Any service that speaks the OpenAI format works. Mine is [Scaleway](https://www.scaleway.com/en/generative-apis/), and it is the default, so you only fill in the key:

```sh
NOTES_STT_URL=https://api.scaleway.ai/v1   # default
NOTES_STT_MODEL=whisper-large-v3           # default
NOTES_STT_LANGUAGE=en                      # default is de; empty detects it
NOTES_STT_KEY=<your key>
```

The models run in Paris. The first 60 minutes are free, then a minute costs 0.003 € before tax (January 2027).

## Set it up

The watch app needs a server of your own; I run none for other people's notes.

1. Start the container and put a proxy with a login in front of it.
2. Install the watch app, then enter the upload address and token.
3. Record something.

The README has each command, or let your assistant do it with the prompt on this page.
