---
name: coaching-mcp
line: A coach with a memory for the chat app you already use.
kind: server
order: 6
repo: https://github.com/OliverKrr/coaching-mcp
docs: https://raw.githubusercontent.com/OliverKrr/coaching-mcp/main/README.md
language: TypeScript
shape: page
shots:
  - { src: ../../assets/shots/coaching-mcp-landing.png, alt: "The setup guide of a coaching-mcp server" }
  - { src: ../../assets/shots/coaching-mcp-routines.png, alt: "The page with coaching routines" }
  - { src: ../../assets/shots/coaching-mcp-account-dark.png, alt: "The account page in dark mode" }
flow: [Your chat app, coaching-mcp, Your own record]
needs: ["A host that runs Docker and is reachable over HTTPS", "A sign-in provider such as Google", "A chat app that accepts custom MCP connectors"]
prompt: "help me run a coaching-mcp server and connect my chat app to it. Ask first who will use it and where it can run."
goesWith:
  - { id: voice-notes, why: "Spoken notes arrive in the coaching journal." }
  - { id: coach-glance, why: "Puts the coach’s note for the day on the watch." }
  - { id: coachctl, why: "The alternative for one person with a coding agent; it can import a record from here." }
---

A chat forgets you when you close it. coaching-mcp is a server that remembers: goals, journal, open items and plans, for Claude, ChatGPT, Gemini or any other assistant that speaks MCP.

## One server, several people

Everyone signs in and gets a database of their own. You can connect more than one assistant to the same record, and disconnect each one on your account page.

## Topics, not one sport

Start with the packs for endurance training or nutrition, or describe a topic of your own. The assistant asks the setup questions in the conversation.

## Your data stays yours

Every document can be edited in the browser. Export and account deletion are buttons on the account page. The pages contain no JavaScript at all.

There is no open sign-up today: you host it, and you decide who gets in.
