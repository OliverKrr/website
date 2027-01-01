---
name: coachctl
line: A coaching record as plain files, for one athlete and a coding agent.
kind: tool
order: 5
repo: https://github.com/OliverKrr/coachctl
docs: https://raw.githubusercontent.com/OliverKrr/coachctl/main/README.md
shape: terminal
pic: "terminal"
flow:
  - { pic: chart, label: "Your training", gives: "data", text: "From Intervals.icu and Hevy, with your own keys.", href: "https://intervals.icu/" }
  - { pic: terminal, label: "coachctl", gives: "facts", text: "Fetches, checks, writes back." }
  - { pic: agent, label: "Your coding agent", gives: "decisions", text: "Claude Code, Codex, Gemini CLI and others." }
  - { pic: record, label: "Your record", text: "Journal, goals and plans as plain files." }
needs: ["A computer with a terminal, for example a Mac or a Linux machine. On Windows use WSL, its built-in Linux; I have not tried that yet", "Claude Code, Codex, Gemini CLI or another agent with a shell", "Your own API keys; each integration is optional"]
prompt: "install coachctl, then run `coachctl setup` and follow it with me, one step at a time."
goesWith:
  - { id: coach-glance, why: "Shows the note coachctl writes each morning on your watch." }
  - { id: voice-notes, why: "Brings spoken notes into the folder your agent reads." }
  - { id: agent-homelab, why: "Keeps the agent running when your laptop is closed." }
---

## Files you own

The record is a folder in git. Read it, compare it, take it with you.

## It asks first

Changes to your calendar and to Hevy have a dry run, and the workspace template makes Claude Code ask before it writes.

## Not only for running

Strength, nutrition and sleep work the same way.
