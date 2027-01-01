---
name: hevy2garmin
line: Gym workouts from Hevy, in Garmin Connect with every set.
kind: server
order: 7
repo: https://github.com/OliverKrr/hevy2garmin
docs: https://raw.githubusercontent.com/OliverKrr/hevy2garmin/main/README.md
language: Python and TypeScript
shape: page
shots:
  - { src: ../../assets/shots/hevy2garmin-workout.png, alt: "One workout in hevy2garmin, drawn as a mountain for each exercise" }
flow: [Hevy, hevy2garmin, Garmin Connect]
needs: ["Hevy Pro, because the Hevy API needs it", A Garmin Connect account, "A host for the web app"]
prompt: "help me decide between the original hevy2garmin and this self-hosted fork, then set up the one that fits."
goesWith:
  - { id: coachctl, why: "Reads the same Hevy workouts for coaching and can write routines." }
---

Finish a workout in Hevy, and it appears in Garmin Connect with exercise names, sets, reps, weights and the heart rate from your watch.

**This is a fork.** The project is the work of [drkostas](https://github.com/drkostas/hevy2garmin), who also runs a [live demo](https://hevy2garmin-demo.gkos.dev). Start there unless you need what the fork adds.

## What the fork adds

It runs on your own server behind a login proxy. The Garmin sign-in happens on that server, the proxy's login replaces the dashboard password, and the app can live under a path of an existing site. The changes are the commits marked `(fork)`.
