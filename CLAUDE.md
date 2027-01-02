# website

Oliver's own homepage: the open-source projects, posts about them, and a little about him. Static, built with
[Astro](https://docs.astro.build); no cookies, and nothing loaded from other servers except Cloudflare Web Analytics. English.

This repo is public, drafts and history included: no host, address, user or private repo of the stack behind it, no health or
customer context. `just ci` catches addresses, not meaning.

## Commands

`just setup`, then `just dev`. `just ci` before every push. `just links` now and then. `just deploy` puts the pushed state online
(static files at Cloudflare, `wrangler.jsonc`); `just deploy --dry-run` shows what would go.

## Where things are

| What | Where |
| --- | --- |
| A project page | `src/content/projects/<id>.md`; the frontmatter is checked by `src/content.config.ts` |
| A post | `src/content/posts/<id>.mdx`; the newest three stand on the start page |
| Which projects a post is about | `about` in its frontmatter: `{ <project>: flow, screen, settings or text }`. The project page links the post in that section and shows its card at the end |
| The pony game | `src/pages/projects/pony-game/`: what children do, and `behind.astro` how it is made. Not one of the parts, so it is not in `src/content/projects/`. Its source is private: say what it does, never where it runs |
| The lap on the start page | `src/data/lap.ts`, drawn by `src/components/Flow.astro` like every other flow |
| The pictures | `src/components/Pic.astro`: one drawing per thing (agent, calendar, mail …), or a real screenshot as `watch:<shot>` / `page:<shot>` / `phone:<shot>` |
| A watch app's screen guide, buttons and settings | the frontmatter of its page; the pictures of what a setting does are in `src/components/Figure.astro` |
| Pictures inside a post | `src/components/Tiles.astro`: pictures side by side, with a tick or a cross if wanted; `Flow` for steps, `Figure` for bars and tables. Use one wherever a section explains something |
| The picker "Take only the parts you need" | `src/data/kit.ts`: wishes, and how two parts connect |
| Colours, type, buttons | `src/styles/global.css` |
| For assistants | `/llms.txt` and `/projects/<id>.md`, made from the same content |

A new project: its `.md`, a wish in `kit.ts`, a link there if it connects to another part, its screenshots and, if needed, a new drawing through `just brand`.

## Rules

- **The pictures** (`src/assets/`), `src/styles/brand.css` and `public/favicon.svg` are copies: change the original, never the copy.
  In Oliver's workspace `just brand` distributes them, `just brand-check` finds what differs. Screenshots are real, with made-up data.
  The flow on a project's page is also drawn for its README from the same frontmatter, so run `just brand` after changing one.
- **Claims come from the repos.** Read the project's README before changing what a page says about it. What Oliver thinks
  or did is his to say: ask, or leave it out.
- **Pictures before text** (Oliver, 2027-01-01). Every step, part and post has a picture beside it, and a flow shows all its steps at once:
  nothing to wait for, nothing that disappears. Write one short line where a picture needs words.
- **Motion explains something.** The dot carries what is handed on. Everything stands still with `prefers-reduced-motion`.
- **The look:** coloured tiles with flat drawings in dark blue and white. A thing keeps its tile colour everywhere. Coral marks what moves or is numbered.
- **Settings come from the app.** When a watch app gains, drops or changes a setting, its page here changes in the same piece of work:
  compare with `settings.xml` and `properties.xml`, and for the zone and hill pictures with `AppConfig.mc`, `ZoneColor.mc`, `PowerSwitch.mc`.
- **`public/_headers`** sets the security headers. Its policy allows only files of this site and the script of Cloudflare Web Analytics, which Cloudflare adds itself (switched on in its dashboard, no code here; the legal page describes it), so a page that loads anything from elsewhere breaks online though not in `just dev`.
- **`public/og.png`** is the picture shown for shared links: the top of the start page at 1200 × 630, light. Renew it when that changes.
- **`SITE_URL`** is the public address at build time. Without it every page says `noindex`.
- **A post starts as `draft: true`**: the preview shows it marked as a draft, a public build leaves it out. Oliver reads it, then the line goes.
- **A link that belongs to a picture or a row covers all of it**, so a tap on the picture works (Oliver, 2027-01-01).
- New packages wait three days after their release (`.npmrc`).
