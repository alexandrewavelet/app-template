---
name: new-app
description: Use when starting a brand-new application from this template repository, or when the project still has template placeholders (app name, Supabase project_ref, Cloudflare setup). Triggers on "nouvelle app", "je démarre une nouvelle application", "initialise le projet", "configure le projet", "premier déploiement", "mets l'app en ligne pour la première fois".
---

# New app bootstrap

Turn a fresh copy of the template into a running app: local dev, Supabase DEV, Cloudflare deploy, first smoke test.

The user is not a developer. Speak French, plain words. Do ONE step at a time. For every dashboard step, give numbered clicks, then STOP and wait for "c'est fait" before continuing. Never ask him to paste a secret into the chat: he pastes secrets himself into `.env` or into the dashboard. Never read `.env` (it is denied by permissions anyway).

## 0. Check the starting point
- `git status` clean, on `main`, remote points to his GitHub repo (`gh repo view`).
- `node -v` ≥ the version in `.nvmrc`; `npm install` succeeds.
- Ask him in one message: the app's name (business words), who will use it, one sentence on what it is for. Derive a kebab-case slug (`suivi-chantiers`).

## 1. Rename
- `package.json` `name`, `wrangler.jsonc` `name`, `supabase/config.jsonc` `project_id`, README title and intro, `nuxt.config.ts` app title if present.
- `.claude/template.json`: `templateRepo` = the template this app was created from (`<his-org>/app-template`, ask if unsure) and `syncedCommit` = `git ls-remote https://github.com/<templateRepo>.git main` (first column). The `sync-harness` skill relies on it.
- Search for leftover template markers: `grep -rn "app-template\|TODO(new-app)" --exclude-dir=node_modules .`
- Commit on a branch `chore/bootstrap` (one commit per step is fine).

## 2. Supabase DEV project
- Preferred: guide him in the dashboard (supabase.com → New project): organisation dédiée au dev (plan gratuit), nom `<slug>-dev`, region **West EU (Paris)** or Frankfurt, strong DB password saved in his password manager.
- Ask him to copy the **Project ref** (from the URL `…/project/<ref>`) — not secret, he can paste it in the chat.
- Put it in `.mcp.json` (replace the `REPLACE_WITH_DEV_PROJECT_REF` placeholder in the Supabase URL). Tell him to restart the Code session so the Supabase MCP reconnects, then approve it.
- Verify: Supabase MCP `list_tables` answers for this project.
- Apply existing migrations to DEV with MCP `apply_migration` (in filename order), then `generate_typescript_types` and write them to the types file used by the project.

## 3. Local secrets
- Copy `.env.example` to `.env` (copy the file; do not open the result afterwards).
- Tell him exactly which variable to fill and where to find each value (Supabase → Project Settings → API: URL, anon key, service role key; Anthropic console → API keys).
- Remind: `.env` never goes to GitHub (it is gitignored; check `git check-ignore .env`).
- Verify: `npm run dev`, open http://localhost:3000 with Playwright MCP, screenshot, the example `notes` page loads without error.

## 4. Anthropic console
- Guided clicks: console.anthropic.com → Billing → set a **monthly spend limit** (propose a small amount, e.g. 20–50 $) and an email alert. Create a dedicated API key named `<slug>-prod` and one `<slug>-dev`.

## 5. Cloudflare Workers Builds
- Guided clicks: Cloudflare dashboard → Workers & Pages → Create → Import a repository → GitHub → select the repo. Build command and deploy command as documented in `docs/operations.md`. Production branch `main`; enable preview deployments for other branches.
- Secrets: Settings → Variables and Secrets → add each server-side variable from `.env.example` (type "Secret") with PROD values. Production must use the PROD Supabase project, never DEV.
- Build variables (Settings → Build → Variables): `NUXT_PUBLIC_SUPABASE_URL` and `NUXT_PUBLIC_SUPABASE_KEY` with PROD values — Nuxt inlines public config at build time, so they must exist at build AND runtime.
- Enable billing alerts (Notifications) on his Cloudflare account.

## 6. Supabase PROD + CI secrets
- When he is ready for real data: create `<slug>-prod` (EU region, Pro plan recommended — explain: backups, no pause).
- GitHub → repo Settings → Secrets and variables → Actions: add the secrets `.github/workflows/db-migrate.yml` expects (read the file and list them by name). He pastes values; you never see them.
- Merge to `main` runs migrations on PROD through CI. Never apply migrations to PROD yourself.

## 7. First deploy and smoke test
- Open a PR from `chore/bootstrap` (`gh pr create`), wait for CI green (`gh pr checks --watch`), check the preview URL with Playwright MCP.
- He merges (explain the button). Watch the deploy (Cloudflare MCP builds/observability). Open the production URL, screenshot, create and delete one test note.

## 8. Fill the docs
- README: app purpose, users, how to run locally, how to test, how to deploy (French).
- `docs/business-rules.md`: first rules he described. `docs/operations.md`: project refs (not secrets), URLs, where secrets live, who owns which account.

## Done when
- [ ] `npm run check` passes locally (actually run, output read).
- [ ] Supabase MCP answers for the DEV project; migrations applied; types regenerated.
- [ ] Local app loads (Playwright screenshot taken).
- [ ] PR CI green; preview URL works; production URL works after merge (screenshots taken).
- [ ] Spend limit set on Anthropic; billing alerts on Cloudflare (he confirmed).
- [ ] No template placeholder left (`grep` returns nothing).
- [ ] README and docs/operations.md filled in French.
