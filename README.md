# TrustKeep website

Public Astro site for `trustkeep.io`. The app and sign-in live separately at
`app.trustkeep.io`. This project has no app credentials or runtime services.

## Local development

Use Node 24.15.0 and pnpm 10.24.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm verify` before publishing. It runs Astro's type checks, ESLint and
`pnpm test`, which builds the site and checks the generated pages. Use
`pnpm preview` to inspect the result locally.

## Content

- Edit the privacy statement and its last updated date in
  [src/pages/privacy.md](src/pages/privacy.md). Each level-two heading becomes
  a link in the contents list. Keep the public URL at `/privacy/`.
- Set the contact email and app link in [src/site.ts](src/site.ts).
- Edit the homepage in [src/pages/index.astro](src/pages/index.astro).
  The shield and app icon come from the TrustKeep app's public brand folder.
  The site serves its own fonts. The Astro build includes no client scripts.

## Before publishing

The privacy statement is a draft. Confirm the operating entity, monitored
contact address, actual service providers and processing countries, data
retention and deletion practices, and complaint handling. Check the wording
against the integrations enabled in production, including Google's API
data use rules. Update the statement and date after review.

## Netlify

Connect this directory as the site root. [netlify.toml](netlify.toml) sets
the build command to `pnpm verify` and publishes only `dist/`. No environment
variables are required. Set `PUBLIC_SITE_URL` to the public origin if it
differs from `https://trustkeep.io`. The sitemap and canonical links use it.

Use the apex domain for this website. Leave the app subdomain on its existing
host. Netlify redirects `/privacy-policy` and `/privacy-statement` to
`/privacy/`. Preview and branch builds include a noindex meta tag.
