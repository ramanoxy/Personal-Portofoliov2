# Minimalist Fullstack Portfolio Design

**Date:** 2026-12-07
**Reference:** `https://renlenon.vercel.app/`
**Workspace:** `d:\Project\personal-portofoliov2`

## 1. Intent & Why
Build a minimalist personal portfolio website for a Fullstack Developer. Visitors landing on the site should immediately understand who the developer is (**About**), their **Experience**, **Projects**, **Tech Stack**, and **Certifications**, wrapped in a clean, airy monochrome aesthetic with subtle, polished micro-animations (especially an interactive profile animation).

The owner wants to add and update projects, certifications, and tech stack entries easily through a visual form UI **without managing a database** and **without editing source code**, while keeping the main landing page clean via a **multi-page** structure.

## 2. Goals, Non-Goals & Anti-Goals
- **Goals:**
  - Clean `max-w-3xl` (~768px) centered single-column layout with generous whitespace, hairline `1px` solid/dashed borders, monochrome palette + single sky-blue accent, and Light/Dark mode toggle.
  - Immediate clarity on the home page (`/`) with concise previews of About, Experience, Projects, Tech Stack, Certifications, and Contact.
  - Dedicated subpages (`/projects` and `/certifications`) with filtering/pagination so the home page stays uncluttered as content grows.
  - Interactive minimalist profile avatar animation (hover/tap reveal + subtle Framer Motion spring physics) and "Available for work" status indicator.
  - Zero-database content management via **Sveltia CMS** (`/admin`) storing structured JSON/Markdown and uploaded assets directly in the Git repository.
- **Non-Goals:**
  - Custom backend API or external SQL/NoSQL database.
  - Long multi-field contact forms (replaced by compact direct-outreach links/popover: Email, LinkedIn, GitHub, or scheduling link).
  - Unrequested lifestyle/community sections (e.g., Community, Events, Outside the IDE, GitHub contribution scraper) unless added later.
- **Anti-Goals:**
  - Heavy drop shadows, saturated multi-color gradients, or cluttered cards that break the minimalist monochrome feel.
  - Hardcoded project/certification arrays in React components that force the owner to edit `.tsx` files for updates.

## 3. Constraints
- **No Database:** All content and uploaded images must live in the repository (via Sveltia CMS GitHub/local backend) and deploy cleanly as a static/SSR Nuxt 3 app on Vercel.
- **No Code Editing for Routine Updates:** Adding or editing profile details, experience, projects, tech stack items, and certifications must be doable from `/admin`.
- **Responsive:** Must work cleanly on desktop (`1280px+`) and mobile (`390px+`) while preserving the single-column rhythm.

## 4. Approaches Considered
1. **Nuxt 3 (Vue 3 + TypeScript) + Tailwind CSS + @vueuse/motion + Sveltia CMS (Selected)**
   - *How it works:* Content is stored as typed JSON files inside `content/` in the Git repo. Sveltia CMS (served at `/admin`) provides a visual form UI to create/edit entries and upload images, committing changes to Git for automatic Vercel rebuilds (and works locally via `npx decap-server` or direct local repo editing in supported browsers).
   - *Trade-offs:* Production `/admin` editing requires a one-time GitHub OAuth app/proxy setup for Sveltia CMS. Chosen because the user requested Vue.js, data stays 100% in the repo without a database, hosting is free, and Nuxt 3 provides clean multi-page routing + SEO.
2. **Nuxt 3 + Tailwind CSS + Sanity (Hosted Headless CMS)**
   - *How it works:* Same Vue/Nuxt frontend, but content and images live on Sanity's hosted cloud studio.
   - *Trade-offs:* Easier mobile/remote editing without GitHub OAuth, but introduces external vendor dependency and data outside the repo.
3. **Astro + Vue Islands + Sveltia CMS**
   - *How it works:* Static-first island architecture with Vue components.
   - *Trade-offs:* Fast baseline HTML, but Vue page transitions, shared theme state, and full-Vue developer ergonomics are cleaner in Nuxt 3.

## 5. Architecture & Decided Design

### 5.1 Tech Stack
- **Framework:** Nuxt 3 (Vue 3, TypeScript, file-based routing)
- **Styling:** Tailwind CSS (`@nuxtjs/tailwindcss`) + `@nuxtjs/color-mode` (class-based Dark Mode) + `lucide-vue-next` icons
- **Typography:** `Plus Jakarta Sans` for headings/body + `JetBrains Mono` for micro-labels and badges (via `@nuxtjs/google-fonts` or Google Fonts link in `nuxt.config.ts`)
- **Animations:** `@vueuse/motion` + Vue `<Transition>` (profile avatar reveal, subtle scroll-in reveals, lightbox modal, marquee tech stack)
- **CMS:** Sveltia CMS (`public/admin/index.html` + `public/admin/config.yml`) managing JSON files in `content/` and media in `public/images/uploads/`

### 5.2 Routes & Navigation
- **Persistent Header (`64px` height, `max-w-3xl`):**
  - Left: Brand monogram / name link (`/`)
  - Right: `Projects` (`/projects`), `Certifications` (`/certifications`), `Experience` (anchor `/#experience` or smooth scroll), vertical divider, Light/Dark theme toggle button.
- **Home Page (`/`):**
  1. **Hero & Profile Animation:** Circular interactive avatar with Framer Motion hover/tap reveal (transitions smoothly between stylized/monochrome portrait and real photo, with subtle spring scale), verified/status badge (`Available for work`), name, discipline tagline, social links (GitHub, LinkedIn, Email), headline, and primary CTA (`View Resume` / `Projects`).
  2. **About:** Concise bio paragraph(s) highlighting fullstack focus and key strengths.
  3. **Experience:** Clean chronological list (dates, role, company, location/type, short summary).
  4. **Featured Projects (Preview):** Top 3–4 featured projects in dashed-border cards with thumbnail/tech tags and links (`Live`, `Repo`), plus `View All Projects →` link to `/projects`.
  5. **Tech Stack:** Categorized or 2–3 row continuous subtle marquee of tech badges managed via Keystatic.
  6. **Certifications (Preview):** Top 2–3 featured certifications with clickable thumbnail (opens lightbox modal) and credential URL, plus `View All Certifications →` link to `/certifications`.
  7. **Contact / Footer:** Compact CTA ("Let's Work Together") with direct Email / LinkedIn / Schedule Call cards (plus optional floating quick-contact popover), copyright, and `Back to top` button.
- **Projects Page (`/projects`):**
  - `< Back to Home` link, category filter pills (e.g., `All`, `Fullstack`, `Frontend`, `Backend` — derived from project tags/categories), 2-column dashed-border card grid with pagination if >6 items, live/repo links.
- **Certifications Page (`/certifications`):**
  - `< Back to Home` link, grid/list of all certifications with issuer, date, credential link, and click-to-zoom lightbox modal.
  - **CMS (`/admin`):**
    - Sveltia CMS (`public/admin/index.html` + `public/admin/config.yml`) managing:
      - **Profile & About** (`content/profile.json`: name, monogram, headline, tagline, bio, availability status, avatar primary/reveal images, resume URL, social links)
      - **Experience** (`content/experiences.json` or folder items: role, company, period, location, description, order)
      - **Projects** (`content/projects.json` or folder items: title, slug, summary, category, tech stack tags, thumbnail, live URL, repo URL, featured flag, order)
      - **Tech Stack** (`content/tech-stack.json` or folder items: name, category, order)
      - **Certifications** (`content/certifications.json` or folder items: title, issuer, date, credential URL, image, featured flag, order)

### 5.3 Visual & Animation Rules
- **Palette:** Light mode (`#ffffff` bg, `#111827` text, `#6b7280` muted, `#e5e7eb` hairline/dashed borders); Dark mode (`#0a0a0a` bg, `#f9fafb` text, `#9ca3af` muted, `#262626` borders); single accent `#0ea5e9` (sky-500) used sparingly for emphasis, active indicators, and verified/status dots.
- **Motion:** Keep animations fast (`150ms–300ms`), spring-damped, and respectful of `prefers-reduced-motion`.

## 6. Left to the Builder (Implementation Details)
- Exact Vue component decomposition, Tailwind utility classes, and Sveltia CMS collection config (`public/admin/config.yml`).
- Placeholder seed data in `content/` (realistic fullstack dev profile, 3 experiences, 6 projects, 12+ tech stack items, 4 certifications, SVG/placeholder avatar & cert thumbnails) so the app renders immediately without broken images.
- `nuxt.config.ts` static/Vercel configuration and production build verification (`npm run build`).
