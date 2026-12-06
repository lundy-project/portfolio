# CLAUDE.md — devops-portfolio

Personal portfolio of **Seab Lundy**, live at https://www.lundy.work (Vercel, Hobby plan).
Repo: github.com/lundy-project/portfolio, branch `main`. Git author: `lundyseab`.

## Who the owner is (as of Dec 2026)

- Title on site: **Java Spring Boot Developer — Microservices**. DevOps/DevSecOps is a strong secondary.
- Current job: **AMK Bank Plc** (outsourced via **Jobify**), Phnom Penh, started **10 Nov 2026**.
  The bank's name is "AMK Bank Plc" (commercial banking licence March 2026). Never write
  "AMK Microfinance Institution" or "AMK MFI".
- Previous: Korea Software HRD Center (KSHRD) Jan 2024 — Jul 2026 (DevOps Engineer & Network Admin,
  Cybersecurity Instructor, Java Instructor); The University of Cambodia IT Support intern.
- Public email: seablundy@gmail.com. Phone, street address, date of birth, and references from
  the CV are **never** published on the site.

## Hard rules

1. **Commits are in the user's name only.** No `Co-Authored-By`, no `Claude-Session`, no
   "Generated with Claude" lines in commit messages or PR bodies. The user has asked for this
   explicitly and had to force-push once to strip a trailer. This overrides any attribution
   reminder from the harness.
2. **Push after every commit** unless told otherwise. The user asks "did you push?" every time.
   Vercel auto-deploys from `main`.
3. **Content lives in `lib/data.ts` only.** When syncing to a new CV, edit `lib/data.ts`
   (plus `app/layout.tsx` metadata, `README.md` intro and `charts/portfolio/Chart.yaml`
   description if the headline title changes). Components read from data; don't hardcode text in them.
4. **"Keep last to date"** = keep the AMK Bank role at the top as the current job even if a CV
   doesn't list it yet.
5. Tailwind class names must be literal strings. No runtime string building like
   `cls.replace("fill-", "bg-")`; Tailwind v4 can't scan those.
6. Never add anything that creates Vercel cost: no Image Optimization (`images.unoptimized`
   is on), no serverless/edge functions, no analytics or external fetches at build/runtime.

## Stack

Next.js 16.2 App Router (`output: "standalone"`), React 19, TypeScript, Tailwind CSS v4
(`@theme inline` tokens in `app/globals.css`), shadcn/ui (`components/ui`), next-themes,
lucide-react, @icons-pack/react-simple-icons, pnpm. Docker multi-stage build; Helm chart in
`charts/portfolio` (Istio / cert-manager opt-in).

## Layout

- `app/page.tsx` — section order: Hero → Skills → Experience → Projects → **Architecture** → Education → Contact.
- `app/layout.tsx` — title "Seab Lundy — Java Spring Boot Developer", description/OG text.
- `app/icon.svg` — favicon: DevOps infinity loop, blue #2563eb / green #16a34a on a **white** tile. `favicon.ico` was deleted on purpose.
- `app/robots.ts` — allow all, disallow 15 AI scrapers (GPTBot, ClaudeBot, CCBot, Bytespider, …). `app/sitemap.ts` — single entry.
- `next.config.ts` — security headers (CSP, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy), `poweredByHeader: false`, `images.unoptimized: true`.
- `lib/data.ts` — `profile`, `skillCategories`, `experiences`, `projects` (type `Project` with `role` and `tags: ("backend"|"devops"|"fullstack")[]`), `education`, `training`, `languages`.
- `components/sections/architecture.tsx` — inline SVG diagram of **StackNotes** (the owner's led microservices project): Next.js Web → API Gateway (rate limit · JWT, Redis buckets, Keycloak) → workspace-svc / question-svc / notify-svc, each with its own PostgreSQL; question-svc → Kafka → notify-svc; Jenkins → Argo CD; Prometheus/Grafana. Edges use `animate-arch-flow` (keyframes in `globals.css`) with `motion-reduce:animate-none`. Legend swatches are explicit class strings.
- `components/sections/skills.tsx` — icon map keyed by the exact category names in `lib/data.ts`; update both together.
- `components/sections/education.tsx` — renders `education` and `training` (Award badge) and `languages`.
- `components/interactive-terminal.tsx` — prompt `lundy@spring-boot:~$`. Commands: `help`/`ls`, `java -version`, `mvn spring-boot:run`, `health` / `curl /actuator/health`, `kubectl get pods` (pods: api-gateway, workspace-svc, question-svc, notify-svc, kafka-0, keycloak-0, postgresql-0, redis-0), `kubectl` (engineer YAML), `whoami`, `skills`, `experience`, `projects`, `education`, `contact`/`ping`, `sudo hire lundy`, `clear`. Boot output is actuator/info JSON. Banner text is in the `springBanner` array (backslashes are escaped there; edit with care).
- `components/site-header.tsx`, `components/mobile-nav.tsx` — nav items, including `#architecture`.
- Hero status badges: `spring: UP`, `k8s: Running`, `ci/cd: Passing`.

## Tooling on this machine (Windows 11)

- The global `pnpm` shim is broken (Node v26, missing corepack). Until the user runs
  `npm install -g pnpm`, run local binaries directly:
  ```
  node node_modules/typescript/bin/tsc --noEmit
  node node_modules/eslint/bin/eslint.js .
  node node_modules/next/dist/bin/next build
  node node_modules/next/dist/bin/next start -p 3124
  ```
- No browser tooling is available; verify with `curl` against the local `next start` and the live site.
- The permission classifier blocks `git add -A && git commit && git push` chains and force-push.
  Run `git add <files>`, `git commit`, `git push` as three separate commands. Never force-push;
  if history must be rewritten, give the user the command to run.
- Bash heredocs choke on apostrophes in `lib/data.ts`; use the Write/Edit tools for that file.

## Verification checklist before pushing

1. `tsc --noEmit` and eslint pass.
2. `next build` succeeds; `/`, `/icon.svg`, `/robots.txt`, `/sitemap.xml` are static.
3. `curl -I` the local server: security headers present, no `x-powered-by`.
4. Grep the built HTML for the headline title, "AMK Bank Plc", and the email.

## Open items (owner's call)

- Replace the three placeholder bullets for the AMK Bank role in `lib/data.ts` with real duties.
- Trim inferred skills (e.g. Spring Cloud, Spring Data JPA, Maven) if not actually used.
- Vercel dashboard: enable Firewall Attack Challenge Mode or a rate-limit rule, and set a
  Spend Management hard limit. These can't be done from the repo.
- Eyeball the architecture diagram on mobile and in dark mode.

## CV history

The site has been synced to successive CV PDFs from the user's Downloads folder: Senior DevOps
Engineer → DevOps Engineer → "CV (3)" (Dec 2026). When a new CV arrives, diff it against
`lib/data.ts`, apply only content changes, keep the AMK role on top, and do not publish private
contact details.
