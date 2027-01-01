---
name: hevy2garmin
line: Gym workouts from Hevy, in Garmin Connect with every set.
kind: server
order: 7
repo: https://github.com/OliverKrr/hevy2garmin
docs: https://raw.githubusercontent.com/OliverKrr/hevy2garmin/main/README.md
shape: page
pic: "gym"
shots:
  - { src: ../../assets/shots/hevy2garmin-workout.png, alt: "One workout in hevy2garmin, drawn as a mountain for each exercise" }
flow:
  - { pic: gym, label: "Hevy", gives: "sets", text: "You finish a workout.", href: "https://www.hevyapp.com/" }
  - { pic: "page:hevy2garmin-workout", label: "hevy2garmin", gives: "activity", text: "Adds the heart rate from your watch." }
  - { pic: chart, label: "Garmin Connect", text: "Every set, with its exercise.", href: "https://connect.garmin.com/" }
needs: ["Hevy Pro, because the Hevy API needs it", A Garmin Connect account, "A computer or server for the web app"]
prompt: "help me decide between the original hevy2garmin and this self-hosted fork, then set up the one that fits."
goesWith:
  - { id: coachctl, why: "Reads the same Hevy workouts for coaching and can write routines." }
---

**This is a fork.** The project is the work of [drkostas](https://github.com/drkostas/hevy2garmin), who also runs a [live demo](https://hevy2garmin-demo.gkos.dev). Start there unless you need what the fork adds.

## What the fork adds

It runs on your own server behind a login proxy. The Garmin sign-in happens on that server, the proxy's login replaces the dashboard password, and the app can live under a path of an existing site.
