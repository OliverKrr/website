# List the recipes
default:
    @just --list

# Install the packages of the lockfile
setup:
    npm ci --no-audit --no-fund

# Work on the site: http://localhost:4321, reloads on every change
dev:
    npx astro dev

# What CI runs: types, build, internal links, nothing private in the pages
ci:
    npx astro check
    npx astro build
    node scripts/check-site.mjs

# Ask every other site we link to whether the page is still there (after a build; Ko-fi answers 403 to programs)
links:
    node scripts/check-site.mjs --external

# Put the site online at https://oliverkrr.de (needs `npx wrangler login` once); --dry-run uploads nothing
deploy *flags:
    npx astro check
    SITE_URL=https://oliverkrr.de npx astro build
    node scripts/check-site.mjs
    npx --yes wrangler@4.177.0 deploy {{flags}}
