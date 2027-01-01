---
name: agent-homelab
line: A home for Claude Code agents, on a Raspberry Pi, a Mac or both.
kind: tool
order: 8
repo: https://github.com/OliverKrr/agent-homelab
docs: https://raw.githubusercontent.com/OliverKrr/agent-homelab/main/README.md
language: Ansible
shape: none
flow: [Claude app on your phone, Your server at home, Your agents]
needs: ["A Debian computer such as a Raspberry Pi 4 or 5 with 4 GB, or a Mac with Apple silicon and 16 GB", "A claude.ai account for the agents"]
prompt: "help me plan a home server for my agents with this blueprint. Ask which computers I have and what the agents should do."
goesWith:
  - { id: coachctl, why: "A coaching agent is a good first tenant." }
  - { id: voice-notes, why: "Runs well on the same computer and feeds the agents’ inboxes." }
---

Agents are most useful when they keep working after you close the laptop. This blueprint gives them a computer of their own and lets you reach them from the Claude app on your phone.

![How the parts fit: you reach the agents from the Claude app, the server looks after itself, and alerts take one path to your inbox](../../assets/overview.svg)

## Agents behind guard rails

Each agent is a Linux user without admin rights. A hook refuses attempts to read passwords and keys. On a Mac, or wherever you want it, the agents reach the internet but not your home network.

## A computer that looks after itself

Security updates, a watch for known vulnerabilities, restarts for services that hang, and one mail per problem instead of twenty.

## Written down as it broke

The repository has a collection of lessons from running it: what you see, why it happens and what to do. [One post here](/posts/failures-that-looked-healthy/) tells four of them.
