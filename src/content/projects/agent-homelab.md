---
name: agent-homelab
line: A home for Claude Code agents, on a small computer of your own.
kind: tool
order: 8
repo: https://github.com/OliverKrr/agent-homelab
docs: https://raw.githubusercontent.com/OliverKrr/agent-homelab/main/README.md
shape: picture
pic: "home"
flow:
  - { pic: phone, label: "The Claude app", gives: "chat", text: "On your phone, wherever you are." }
  - { pic: home, label: "A small computer at home", gives: "work", text: "For example a Raspberry Pi, a Mac or both." }
  - { pic: agent, label: "Your agents", text: "They keep going when your laptop is closed." }
needs: ["A computer that stays on and runs Debian, itself or in a virtual machine. For example a Raspberry Pi 4 or 5 with 4 GB, a VM on Proxmox (not tried by us yet), or a Mac with Apple silicon and 16 GB", "A claude.ai account for the agents"]
prompt: "help me plan a home server for my agents with this blueprint. Ask which computers I have and what the agents should do."
goesWith:
  - { id: coachctl, why: "A coaching agent is a good first tenant." }
  - { id: voice-notes, why: "Runs well on the same computer and feeds the agents’ inboxes." }
---

![How the parts fit: you reach the agents from the Claude app, the server looks after itself, and alerts take one path to your inbox](../../assets/overview.svg)

## Agents behind guard rails

Each agent is a user without admin rights, and a hook refuses attempts to read passwords and keys. Where you want it, agents reach the internet but not your home network.

## It looks after itself

Security updates, restarts for services that hang, and one mail per problem instead of twenty.

## Written down as it broke

The repository collects lessons: what you see, why it happens, what to do. [Four of them are a post here](/posts/failures-that-looked-healthy/).
