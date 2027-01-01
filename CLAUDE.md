# website

Oliver's own homepage: the open-source projects, posts about them, and a little about him. Static, built with
[Astro](https://docs.astro.build); no cookies, no tracking, nothing loaded from other servers. English.

Write this repo as if it were public: no host, address, user or private repo of the stack behind it, no health or
customer context. `just ci` catches addresses, not meaning.

## Commands

`just setup`, then `just dev`. `just ci` before every push. `just links` now and then.

## Where things are

| What | Where |
| --- | --- |
| A project page | `src/content/projects/<id>.md`; the frontmatter is checked by `src/content.config.ts` |
| A post | `src/content/posts/<id>.mdx`; the newest three stand on the start page |
| The lap on the start page | `src/data/lap.ts` (words), `src/components/Lap.astro` (track, runner) |
| The picker "Take only the parts you need" | `src/data/kit.ts`: wishes, and how two parts connect |
| Colours, type, buttons | `src/styles/global.css` |
| For assistants | `/llms.txt` and `/projects/<id>.md`, made from the same content |

A new project: its `.md`, a wish in `kit.ts`, a link there if it connects to another part, screenshots in `src/assets/shots/`.

## Rules

- **Pictures are real.** Screenshots come from the projects' repos, with made-up data. When an app changes what a picture
  shows, copy the new one here.
- **Claims come from the repos.** Read the project's README before changing what a page says about it. What Oliver thinks
  or did is his to say: ask, or leave it out.
- **Motion explains something.** The runner carries what is really handed on. Everything stands still with
  `prefers-reduced-motion`, and the lap has a pause button.
- **The look:** a running track. Blue, white lanes, volt yellow only for what moves or is switched on.
- **`SITE_URL`** is the public address at build time. Without it every page says `noindex`.
- New packages wait three days after their release (`.npmrc`).
