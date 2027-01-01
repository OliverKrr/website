---
name: coaching-mcp
line: A coach with a memory for the chat app you already use.
kind: server
order: 6
repo: https://github.com/OliverKrr/coaching-mcp
docs: https://raw.githubusercontent.com/OliverKrr/coaching-mcp/main/README.md
shape: page
pic: "page:coaching-mcp-landing"
shots:
  - { src: ../../assets/shots/coaching-mcp-landing.png, alt: "The setup guide of a coaching-mcp server" }
  - { src: ../../assets/shots/coaching-mcp-routines.png, alt: "The page with coaching routines" }
  - { src: ../../assets/shots/coaching-mcp-account-dark.png, alt: "The account page in dark mode" }
flow:
  - { pic: chat, label: "Your chat app", gives: "words", text: "Claude, ChatGPT, Gemini or another that speaks MCP." }
  - { pic: server, label: "coaching-mcp", gives: "memory", text: "On a server you or a friend run." }
  - { pic: record, label: "Your own record", text: "One for each person. Edit, export or delete it in the browser." }
needs: ["A computer that runs Docker and is reachable over HTTPS, for example a Raspberry Pi at home or a small rented server", "A sign-in provider such as Google", "A chat app that accepts custom MCP connectors"]
prompt: "help me run a coaching-mcp server and connect my chat app to it. Ask first who will use it and where it can run."
goesWith:
  - { id: voice-notes, why: "Spoken notes arrive in the coaching journal." }
  - { id: coach-glance, why: "Puts the coach’s note for the day on the watch." }
  - { id: coachctl, why: "The alternative for one person with a coding agent; it can import a record from here." }
---

## A chat forgets, this remembers

Goals, journal, open items and plans are there again in the next conversation, whichever assistant you open.

## Any topic

Endurance training and nutrition come ready to use. Describe another topic, and the assistant asks the setup questions.

There is no open sign-up today: you host it, and you decide who gets in.
