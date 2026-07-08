# Subashchandra — Developer Portfolio

A production-ready, dark-themed developer portfolio built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Designed for campus placements and software engineering roles — fast, responsive, SEO-optimized, and ready to deploy on Vercel.

**Signature design idea:** the hero renders your bio as a syntax-highlighted Java class inside a code-editor window, with a typing animation cycling through your role titles — a nod to "Java Backend Developer" instead of a generic hero banner.

---

## ✨ Sections included

Hero · About · Skills (animated bars) · Tech Stack (marquee) · Projects · GitHub Repositories (live-fetched) · Achievements · Certifications · Education (timeline) · Coding Profiles · Contact (with working mailto form) · Footer

---

## 🧰 Tech stack

- **Framework:** Next.js 14 (App Router, TypeScript)
- **Styling:** Tailwind CSS (custom design tokens — see `tailwind.config.ts`)
- **Animation:** Framer Motion (scroll reveals, hero motion, floating chips)
- **Icons:** lucide-react + react-icons (simple-icons set)
- **Fonts:** Space Grotesk (display), Inter (body), JetBrains Mono (code/labels) — loaded via `next/font/google`

No backend, database, or environment variables are required. The GitHub Repositories section calls the public GitHub REST API directly from the browser at runtime.

---

## 🚀 Getting started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open http://localhost:3000
```

```bash
# Production build (also used by Vercel)
npm run build
npm run start
```

> **Note:** `npm run build` fetches Space Grotesk, Inter, and JetBrains Mono from Google Fonts at build time. This requires outbound internet access in whatever environment you build in (your machine, CI, or Vercel — Vercel has this by default).

---

## ✏️ Editing content

Almost everything on the site is driven by one file:

```
src/lib/data.ts
```

Update your name, title, contact info, About copy, skills, projects, certifications, achievements, education, and social links there — no need to touch component markup.

### Things marked with `TODO` that you should personalize:

| What | Where | How |
|---|---|---|
| **Profile photo** | `public/profile.jpg` (add it) | Add your photo, then set `personal.photo = "/profile.jpg"` in `src/lib/data.ts` |
| **Project repo links** | `src/lib/data.ts` → `projects[].githubUrl` | Add the real GitHub URL once each repo is public |
| **Project live demo links** | `src/lib/data.ts` → `projects[].liveUrl` | Add a deployed URL if you have one |
| **LeetCode / HackerRank stats** | `src/lib/data.ts` → `achievements` | Replace the placeholder `"—"` values with your real stats |
| **HackerRank profile URL** | `src/lib/data.ts` → `codingProfiles` | Add your HackerRank URL once you have one |
| **Deployed site URL (for SEO)** | `src/lib/data.ts` → `siteConfig.url` | Replace with your real Vercel domain after deploying |
| **Open Graph image** | `public/og-image.png` (add it) | Add a 1200×630 image for link previews (referenced in `src/app/layout.tsx`) |

### GitHub Repositories section

`src/components/GithubRepos.tsx` fetches your public repos live from `https://api.github.com/users/subhaschand/repos`, then automatically:
- excludes forks and archived repos
- excludes anything listed in the `EXCLUDE_REPOS` set at the top of the file (beginner/duplicate repos — edit this list as you publish new work)
- sorts by star count and shows the top 6, each with a live star/fork count, language, and GitHub/Live buttons

If the GitHub API is unreachable or rate-limited, the section gracefully falls back to a "view GitHub profile" card instead of breaking the page.

---

## 🎨 Design system

Defined in `tailwind.config.ts` and `src/app/globals.css`:

- **Background:** `#0A0D13` (near-black) with soft blue/amber radial glows
- **Accent colors:** blue `#7C9EFF`, amber `#F5A623`, green `#6BCB77`, rose `#F2637A`
- **Typography:** Space Grotesk for headings, Inter for body copy, JetBrains Mono for labels/code
- Reusable utility classes: `.glass-panel`, `.card-hover`, `.btn-primary`, `.btn-secondary`, `.eyebrow`, `.text-gradient`

All animation respects `prefers-reduced-motion`.

---

## 📁 Project structure

```
src/
  app/
    layout.tsx        # Root layout, fonts, SEO metadata, JSON-LD
    page.tsx           # Assembles all sections
    globals.css         # Design tokens, base styles, utility classes
    robots.ts / sitemap.ts
  components/
    Navbar.tsx, Hero.tsx, About.tsx, Skills.tsx, TechStack.tsx,
    Projects.tsx, GithubRepos.tsx, Achievements.tsx, Certifications.tsx,
    Education.tsx, CodingProfiles.tsx, Contact.tsx, Footer.tsx
    ui/
      ScrollReveal.tsx   # Scroll-triggered fade/slide wrapper
      SectionHeading.tsx # Shared section title component
      ParticleField.tsx  # Lightweight dependency-free canvas particles
  lib/
    data.ts             # ⭐ All editable content lives here
    utils.ts             # cn() class-merge helper
  types/
    index.ts             # Shared TypeScript types
public/
  favicon.svg
```

---

## ⚡ Performance & SEO

- Static generation (no server runtime needed) — deploys as a static/edge site on Vercel
- `next/font` self-hosts Google Fonts (no render-blocking font requests)
- `next/image` used for the profile photo (once added) for automatic optimization
- Metadata, Open Graph tags, Twitter Card tags, and JSON-LD `Person` structured data are all set in `src/app/layout.tsx`
- `robots.ts` and `sitemap.ts` generate `robots.txt` and `sitemap.xml` automatically
- Code-splitting is automatic via Next.js's App Router

---

## 🌐 Deploying to Vercel

**Option A — Vercel dashboard**
1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Next.js** (auto-detected). No environment variables needed.
4. Click **Deploy**.

**Option B — Vercel CLI**
```bash
npm install -g vercel
vercel login
vercel        # first deploy (follow prompts)
vercel --prod # production deploy
```

After your first deploy, update `siteConfig.url` in `src/lib/data.ts` with your real `*.vercel.app` (or custom) domain so SEO metadata and the sitemap point to the right place, then redeploy.

---

## 🧪 Linting

```bash
npm run lint
```

---

Built for campus placements — good luck! 🎓
