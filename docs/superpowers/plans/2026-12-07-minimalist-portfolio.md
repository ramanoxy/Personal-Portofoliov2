# Minimalist Fullstack Portfolio (Nuxt 3) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a minimalist, multi-page Nuxt 3 (Vue 3) portfolio website (`/` home, `/projects`, `/certifications`, and `/admin` Sveltia CMS) with Light/Dark mode, animated profile avatar, and zero-database Git-backed content management.

**Architecture:** Nuxt 3 (TypeScript, file-based routing in `app/pages/` or `pages/`) renders pages using typed JSON content from `content/` via `utils/content.ts` (with deterministic sorting, filtering, pagination, and safe fallbacks). Interactive pieces (theme toggle, hover/tap profile avatar reveal, tech stack marquee, project category filter/pagination, certificate lightbox, and contact popover) are Vue 3 `<script setup lang="ts">` components styled with Tailwind CSS (`max-w-3xl`, `1px` solid/dashed borders, `#0ea5e9` accent). Sveltia CMS is served statically from `public/admin/` to edit `content/*.json` and upload media without a database.

**Tech Stack:** Nuxt 3 (Vue 3, TypeScript), `@nuxtjs/tailwindcss`, `@nuxtjs/color-mode`, `@vueuse/motion`, `lucide-vue-next`, Sveltia CMS, Vitest + `@vue/test-utils`.

**Spec:** `docs/superpowers/specs/2026-12-07-minimalist-portfolio-design.md`

## Global Constraints

- **No Database:** All content and uploaded images live in the Git repository (`content/` and `public/images/`) via Sveltia CMS; no SQL/NoSQL database.
- **No Code Editing for Routine Updates:** Profile/About, Experience, Projects, Tech Stack, and Certifications are all managed via `/admin`.
- **Layout & Palette:** Centered `max-w-3xl` single-column layout, `1px` solid/dashed borders, Light (`#ffffff` / `#111827` / `#6b7280` / `#e5e7eb`) and Dark (`#0a0a0a` / `#f9fafb` / `#9ca3af` / `#262626`) modes, single accent `#0ea5e9`.
- **Typography:** `Plus Jakarta Sans` for headings/body + `JetBrains Mono` for micro-labels/badges.
- **Motion:** Fast (`150ms–300ms`), respectful of `prefers-reduced-motion`.
- **Responsive:** Clean on desktop (`1280px+`) and mobile (`390px+`).

## Review Focus

1. **Empty/partial content entries:** Missing optional fields (`liveUrl`, `repoUrl`, `credentialUrl`, `thumbnail`) or empty lists must never crash `utils/content.ts` or page renders.
2. **Sveltia CMS config validity:** `public/admin/config.yml` must match the exact JSON file paths and field names read by `utils/content.ts`.
3. **Pagination + filter state reset:** Changing the category filter on `/projects` while on page `> 1` must reset `currentPage` to `1` so filtered results are never hidden on an out-of-range page.
4. **Lightbox dismissal:** `LightboxModal.vue` must close cleanly on `Escape` key press, close button click, and backdrop click.
5. **Reduced motion:** `ProfileAvatar.vue` and `TechStackMarquee.vue` must respect `prefers-reduced-motion` without breaking tap/hover state toggling.

---

### Task 1: Project Scaffolding, Dependencies & Base Config

**Files:**
- Create: `package.json`, `nuxt.config.ts`, `tailwind.config.ts`, `vitest.config.ts`, `assets/css/main.css`, `app.vue`

- [ ] **Step 1: Initialize Git and scaffold Nuxt 3 project**
- [ ] **Step 2: Configure `nuxt.config.ts`, `tailwind.config.ts`, `vitest.config.ts`, and `assets/css/main.css`**
- [ ] **Step 3: Write smoke test and verify `npm test` + `npm run build`**
- [ ] **Step 4: Commit** (`chore: scaffold Nuxt 3 app with Tailwind, color-mode, motion, and Vitest`)

---

### Task 2: Sveltia CMS Config, Content Loader & Seed Data

**Files:**
- Create: `public/admin/index.html`, `public/admin/config.yml`
- Create: `utils/content.ts`
- Create: `tests/content.test.ts`
- Create: `content/profile.json`, `content/experiences.json`, `content/projects.json`, `content/tech-stack.json`, `content/certifications.json`
- Create: `public/images/avatar-stylized.svg`, `public/images/avatar-photo.svg`, `public/images/cert-placeholder.svg`, `public/images/project-placeholder.svg`

- [ ] **Step 1: Write failing tests in `tests/content.test.ts`** (sorting by `order`, safe fallbacks for missing optional fields, `filterProjects()`, `paginateItems()`, and `getPortfolioContent()`).
- [ ] **Step 2: Run `npm test` to verify RED**
- [ ] **Step 3: Implement `utils/content.ts`, `public/admin/*`, `content/*.json`, and SVG assets**
- [ ] **Step 4: Run `npm test` to verify GREEN**
- [ ] **Step 5: Commit** (`feat: add Sveltia CMS config, typed content loader, and seed data`)

---

### Task 3: Shell Layout, Theme Toggle & Shared UI Primitives

**Files:**
- Create: `layouts/default.vue`
- Create: `components/AppHeader.vue`
- Create: `components/ThemeToggle.vue`
- Create: `components/AppFooter.vue`
- Create: `components/ContactPopover.vue`
- Create: `components/LightboxModal.vue`
- Create: `components/SectionHeading.vue`
- Create: `tests/ui-primitives.test.ts`

- [ ] **Step 1: Write failing tests in `tests/ui-primitives.test.ts`** (`LightboxModal` open/close on `Escape`, close button, backdrop; `ContactPopover` toggle & `Escape` dismiss).
- [ ] **Step 2: Run `npm test` to verify RED**
- [ ] **Step 3: Implement shell components and `layouts/default.vue`**
- [ ] **Step 4: Run `npm test` to verify GREEN**
- [ ] **Step 5: Commit** (`feat: add layout shell, theme toggle, contact popover, and lightbox modal`)

---

### Task 4: Home Page (`/`) & Interactive Profile Animation

**Files:**
- Create: `components/ProfileAvatar.vue`
- Create: `components/TechStackMarquee.vue`
- Create: `components/ProjectCard.vue`
- Create: `components/CertificationCard.vue`
- Create: `pages/index.vue`
- Create: `tests/profile-avatar.test.ts`

- [ ] **Step 1: Write failing tests in `tests/profile-avatar.test.ts`** (`ProfileAvatar` click/tap reveal toggle, `aria-pressed`, availability badge; `ProjectCard` optional `liveUrl`/`repoUrl` omission).
- [ ] **Step 2: Run `npm test` to verify RED**
- [ ] **Step 3: Implement `ProfileAvatar.vue`, `TechStackMarquee.vue`, `ProjectCard.vue`, `CertificationCard.vue`, and `pages/index.vue`**
- [ ] **Step 4: Run `npm test` to verify GREEN**
- [ ] **Step 5: Commit** (`feat: implement home page sections, marquee, and animated profile avatar`)

---

### Task 5: Subpages (`/projects` and `/certifications`) & Production Verification

**Files:**
- Create: `pages/projects.vue`
- Create: `pages/certifications.vue`
- Create: `tests/subpages.test.ts`

- [ ] **Step 1: Write failing tests in `tests/subpages.test.ts`** (`/projects` category filter + pagination reset to page 1; `/certifications` lightbox trigger).
- [ ] **Step 2: Run `npm test` to verify RED**
- [ ] **Step 3: Implement `pages/projects.vue` and `pages/certifications.vue`**
- [ ] **Step 4: Run full `npm test` and `npm run build` (`nuxt build`)**
- [ ] **Step 5: Commit** (`feat: add /projects and /certifications subpages with filtering and lightbox`)
