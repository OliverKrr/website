---
name: coachctl
line: A coaching record as plain files, for one athlete and a coding agent.
kind: tool
order: 5
repo: https://github.com/OliverKrr/coachctl
docs: https://raw.githubusercontent.com/OliverKrr/coachctl/main/README.md
language: Go
shape: terminal
flow: [Intervals.icu and Hevy, coachctl, Your agent]
needs: [A Mac or Linux computer, "Claude Code, Codex, Gemini CLI or another agent with a shell", "Your own API keys; each integration is optional"]
prompt: "install coachctl, then run `coachctl setup` and follow it with me, one step at a time."
goesWith:
  - { id: coach-glance, why: "Shows the note coachctl writes each morning on your watch." }
  - { id: voice-notes, why: "Brings spoken notes into the folder your agent reads." }
  - { id: agent-homelab, why: "Keeps the agent running when your laptop is closed." }
---

coachctl gives a coding agent what a coach needs: a memory and access to your training. The record is a folder of plain files in git, so you can read it, diff it and take it with you.

## What the agent gets

A journal, open items with due dates, metrics, and documents for zones, injuries or plans. Through your own keys it reads Intervals.icu and Hevy, writes workouts and notes back, and can message you on Telegram.

## Careful by design

Every write to the record is checked. Changes to your calendar and to Hevy have a dry run, and the workspace template makes Claude Code ask first.

## Not only for running

The same record works for strength, nutrition or sleep. Endurance sport is where it started.
