# DWG Nigeria website

Public website of the Disability Working Group (DWG) Nigeria, replacing the WordPress site at dwg-nga.info.

| Part | Folder | Tech | Hosted at |
|---|---|---|---|
| Public site | `web/` | Astro 7 (static) + Pagefind search | Vercel |
| Content editor | `studio/` | Sanity Studio 6 | Vercel (second project, same repo); older copy at `https://dwg-nga.sanity.studio` until retired |

Sanity project: `yur3yvdd`, dataset `production`.

## How publishing works

**Code changes:** build and test locally, commit, push to `main` on GitHub. Vercel (Git integration) deploys `main` to production automatically, for both the website and the Studio; other branches and pull requests get preview URLs.

**Content changes:** staff press **Publish** in the Studio; a Sanity webhook calls the website's Vercel deploy hook and the site rebuilds (about 1 to 2 minutes). Content lives in Sanity's database, not in Git, so publishing creates a new deployment but no commit. Only code changes (including Studio schema changes in `studio/`) go through Git.

**If Sanity is unreachable during a build:** on Vercel and in CI the build fails on purpose, so the last good deployment stays live instead of being replaced by an empty site. Check the failed deployment's build log and redeploy once Sanity is reachable. Locally, builds fall back to empty content with a warning so layout work can continue; set `SANITY_STRICT=1` to test the strict behaviour (or `SANITY_STRICT=0` to turn it off).

A daily scheduled rebuild keeps "upcoming" vs "past" events correct (see `.github/workflows/`).

## Design rules built into the code

- **Accessibility (WCAG 2.1 AA):** skip link, visible yellow focus, 44px touch targets, semantic headings, no colour-only meaning. Images cannot be published in Sanity without alt text. Leadership photos only show when consent is ticked.
- **Low bandwidth:** system fonts, about 4 KB HTML + 8 KB CSS for the home page, no JavaScript frameworks, images served as AVIF/WebP at the size needed, file sizes shown before download.
- **No fabricated figures:** home page figures require a value, label, source and date, and are hidden when empty.
- **Safeguarding:** forms collect name, organisation, email and message only, and tell users not to send safeguarding reports. PSEA channels are set in Site settings.

## Local development

Requires Node.js 22.23 or newer and pnpm.

```bash
cd web && pnpm install && pnpm dev        # site on http://localhost:4321
cd studio && pnpm install && pnpm dev     # studio on http://localhost:3333
```

Copy `web/.env.example` to `web/.env` for local settings.

## Vercel project settings

- Root directory: `web`
- Framework: Astro (build `pnpm build`, output `dist`)
- Environment variables: `PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET`, optional `PUBLIC_FORMSPREE_CONTACT_ID`, `PUBLIC_FORMSPREE_MEMBERSHIP_ID`

### Studio project (second Vercel project, same repository)

- Root directory: `studio`
- Application preset: Sanity (Vercel detects it). Leave the build, output and install overrides off. `studio/vercel.json` pins build `pnpm build` and output `dist`, sends every path to the Studio app, and adds noindex and security headers.
- Do not add Vercel's optional "Sanity" integration: the Studio already uses project `yur3yvdd`.
- No environment variables: the project ID and dataset are in `studio/sanity.config.ts`
- After the first deploy, add the Studio's production URL in sanity.io/manage > project `yur3yvdd` > API > CORS origins, with **Allow credentials** ticked. Without it editors cannot log in. Do not add a `*.vercel.app` wildcard: with credentials allowed, any Vercel site could act as a logged-in editor.
- Studio preview deployments for pull requests will not log in (their URLs are not CORS origins). Test schema changes locally with `pnpm dev`.

Old WordPress URLs redirect to the new structure through `web/vercel.json`.

## Ownership

Built pro bono by Levi Family Venture (LFV) for DWG Nigeria. Accounts are to be handed over to DWG: see the project handover note.
