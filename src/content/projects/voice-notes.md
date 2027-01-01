---
name: Voice Notes
line: Speak into the watch, read it as text on your own server.
kind: watch
order: 2
repo: https://github.com/OliverKrr/voice-notes
docs: https://raw.githubusercontent.com/OliverKrr/voice-notes/main/README.md
store: https://apps.garmin.com/apps/e931390f-b18c-4461-b535-8c3c7205a479
language: Monkey C and Python
shape: watch
shots:
  - { src: ../../assets/shots/voice-notes-recording.png, alt: "The watch while recording: a red button with 0:38, and the keys to save, pause or discard" }
  - { src: ../../assets/shots/voice-notes-uploaded.png, alt: "The watch after the upload: all uploaded, three notes" }
  - { src: ../../assets/shots/voice-notes-note-playback.png, alt: "A note on the watch, ready to play" }
flow: [Watch, Your server, "Mail, calendar or agent"]
needs: [A Garmin watch with a microphone and Connect IQ 6.0.3, "A host that runs Docker and is reachable over HTTPS", "An API key for a Whisper endpoint"]
prompt: "help me run my own voice-notes server and connect the watch app to it. Ask first where I can run Docker and how I publish it over HTTPS."
goesWith:
  - { id: coach-glance, why: "“Talk to coach” opens the recorder with the note already addressed to your coach." }
  - { id: coachctl, why: "Notes land as files in a folder your coding agent reads." }
  - { id: coaching-mcp, why: "Notes land in the coaching journal your chat assistant reads." }
---

Voice Notes has two halves: an app that records on the watch, and a small server you run yourself that turns the recording into text. The store app needs the server. Without one, notes stay on the watch, where you can still play them.

## The first word is the address

Say "Work: send the offer on Monday" and the note goes to your work mail. "Appointment: dentist on Friday at ten" becomes a calendar entry. Without such a word it simply waits on your page. You choose the words.

## Nothing gets lost on the way

A note leaves the watch only after the server confirms the whole recording. Without a phone nearby it waits and tries again later.

## Who hears it

Your server keeps the notes. The audio goes to the transcription service you choose, which can be any with an OpenAI-compatible Whisper API. I run no server for other people's notes.

## Set it up

1. Start the container and keep the two secrets it is given.
2. Put a reverse proxy with a login in front of it.
3. Install the watch app, then enter the upload address and the token in its settings.
4. Record something.

The README has each command, and a proxy example to copy.
