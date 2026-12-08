# BotHQ — All-in-One Design & Motion Skill Prompts

A ready-to-copy prompt playbook for every installed UI, design engineering, and animation skill in [`.agents/skills/`](.agents/skills) — tailored directly to the **BotHQ** (`Navy #162644` · `Cloud Grey #B5CEE6` · `Alpenglow Pink #F57E6F`) Next.js dashboard.

> **Tip:** Start a **new chat** after installing new skills so Antigravity loads all `SKILL.md` files (especially `ask-emil`, `learn-taste`, `pick-ui-library`, `prototype`, and `review-animations`, which are explicitly invoked by name).

---

## Quick Order of Operations (Recommended Workflow)

1. **Direction & Taste** → `frontend-design` / `emil-design-eng` (set the visual & interaction bar)
2. **Layout Stability & Edge Cases** → `fix-layout-shift` + `break-ui` (eliminate jumping skeletons, overflow, and empty states)
3. **Motion Audit & Opportunities** → `find-animation-opportunities` or `improve-animations` (plan what should move—and what shouldn't)
4. **Implement Motion** → `animate` + `choreograph` + `gestures` (build crisp, interruptible transitions)
5. **Motion & Perf Review** → `review-animations` + `animation-performance` + `remove-animations` (trim bloat, keep 60/120fps)
6. **Lock In Your Taste** → `learn-taste` (save your preferences into `DESIGN.md` or project rules)

---

## 1. Visual Design & Component Craft

### `frontend-design` — Bold Aesthetic Direction & Visual Polish
Use when reshaping a page so it feels distinctive instead of templated.

```text
Use the frontend-design skill to review and elevate the visual hierarchy, typography, and Navy / Cloud Grey / Alpenglow Pink surface depth of src/app/page.tsx (Overview), src/components/dashboard/StatCard.tsx, and src/components/dashboard/ModuleCard.tsx without breaking our Tailwind design tokens in tailwind.config.ts.
```

```text
Use frontend-design to redesign src/app/music/page.tsx (Lavalink Voice Audio Player) so the now-playing stage, waveform/progress bar, node health badge, and queue feel like an intentional studio hardware console while matching src/app/globals.css.
```

### `emil-design-eng` — Micro-Interactions, Popovers, Hover & Press States
Use for the subtle interaction details (transform-origin popovers, press feedback, transitions vs keyframes, tooltip delays).

```text
Use emil-design-eng to polish all interactive states across src/components/layout/NavigationRail.tsx, src/components/layout/TopHeader.tsx, src/components/ui/Toggle.tsx, and src/components/ui/Modal.tsx — specifically button press feedback, tooltip timing, and dropdown popover origin.
```

```text
Use emil-design-eng to review src/app/tickets/page.tsx and src/app/automod/page.tsx for subtle interaction polish (filter tabs, row hover states, action buttons, and modal transitions).
```

### `apple-design` — Translucent Materials, Spring Physics & Typography
Use for physical springs, depth/blur layering, and optical typography.

```text
Use apple-design to refine the translucent surface layering, modal backdrop depth, spring feel, and tabular numeric typography on src/components/dashboard/StatCard.tsx and src/components/ui/Modal.tsx.
```

### `prototype` — Compare Multiple Design Variants Live
*(Explicit invocation)* Builds genuinely different variants behind a live visual picker so you can compare and promote the winner.

```text
Use the prototype skill to generate 3 distinct UI variants for the Overview Hero Banner and StatCard grid in src/app/page.tsx, rendered behind a live variant switcher so I can compare them before keeping the best one.
```

```text
Use prototype to build 3 different layout variations for the WYSIWYG split-view in src/app/embed/page.tsx (Embed Builder + DiscordEmbedPreview).
```

### `pick-ui-library` — Choose the Right Primitives & Libraries
*(Explicit invocation)* Pick vetted libraries (toasts, drawers, charts, drag-and-drop) before adding dependencies.

```text
Use pick-ui-library to recommend the best lightweight React/Next.js libraries for replacing our custom toasts in src/app/*, adding a mobile bottom sheet/drawer, and drag-to-reorder tracks in src/app/music/page.tsx.
```

### `ask-sonner` — Production Toast System
Use if you replace the custom `toastMessage` state across pages with a shared Sonner `<Toaster />`.

```text
Use ask-sonner to wire a unified dark-themed Sonner Toaster in src/app/layout.tsx matching our Navy / Cloud Grey / Alpenglow Pink palette (#162644 / #B5CEE6 / #F57E6F), and replace the local toastMessage timers in automod, tickets, logs, embed, giveaways, and music pages.
```

---

## 2. Animation & Motion Engineering

### `find-animation-opportunities` — Discover What Should Animate (Read-Only)
Scans pages and proposes exact motion specs without editing code yet.

```text
Use find-animation-opportunities on src/app/page.tsx, src/components/layout/TopHeader.tsx, and src/app/tickets/page.tsx. Propose only high-value motion with exact curves/durations and reject anything that shouldn't animate.
```

### `improve-animations` — Full-Codebase Motion Audit & Roadmap (Read-Only)
Produces a prioritized improvement plan across the whole dashboard.

```text
Use improve-animations to audit all animation, transition, and CSS keyframe usage across src/app/ and src/components/, and produce a prioritized motion improvement plan.
```

### `animate` — Build a Transition or Micro-Interaction From Scratch
Writes the actual implementation with intentional curve, duration, and interruptibility.

```text
Use the animate skill to upgrade the Guild Selector dropdown in src/components/layout/TopHeader.tsx and the modal enter/exit transitions in src/components/ui/Modal.tsx so they feel crisp and interruptible.
```

```text
Use animate to refine the Toggle switch motion in src/components/ui/Toggle.tsx and the active rail indicator bar in src/components/layout/NavigationRail.tsx.
```

### `choreograph` — Coordinate Multi-Element Sequences & Staggers
Use when multiple parts enter, exit, or swap together.

```text
Use the choreograph skill to coordinate the loading-to-loaded crossfade and staggered entrance for the StatCard and ModuleCard grids in src/app/page.tsx so they read as one intentional motion without feeling slow.
```

```text
Use choreograph to coordinate tab switching and row filtering transitions in src/app/logs/page.tsx and src/app/giveaways/page.tsx.
```

### `gestures` — Drag, Swipe & Mobile Drawer Physics
Use for touch tracking, swipe-to-dismiss, and drawer interactions.

```text
Use the gestures skill to make the mobile drawer in src/components/layout/MobileNav.tsx swipeable and interruptible with 1:1 finger tracking and velocity-based snap/dismiss.
```

### `review-animations` — Strict Craft Critique of Existing Motion
*(Explicit invocation)* Flags over-animated, mismatched, or sluggish motion.

```text
Use review-animations to critique all transitions and animations in src/components/layout/, src/components/ui/, and src/app/globals.css against Emil Kowalski's craft bar.
```

### `animation-performance` — Keep Motion at 60/120fps
Use if anything stutters, animates layout properties (`width`/`height`/`top`), or misuses `backdrop-filter` / `will-change`.

```text
Use animation-performance to audit src/app/globals.css and src/components/ for non-composite animations, expensive blur/shadow repaints, and frame drops.
```

### `remove-animations` — Strip Unnecessary Motion
Use when the dashboard feels sluggish, busy, or over-animated on keyboard/high-frequency actions.

```text
Use remove-animations across src/app/ and src/components/ to strip unnecessary motion from high-frequency controls (table rows, search inputs, keyboard actions, and repetitive hover effects).
```

### `animation-vocabulary` — Name an Effect Before Building It
Use when you have a visual effect in mind and want the exact technical term.

```text
Use animation-vocabulary: what is it called when [describe the motion effect you want, e.g. "the active sidebar pill slides smoothly between nav links when switching routes"]?
```

---

## 3. Responsiveness, Stability & Edge-Case Hardening

### `mobile-native` — Make the Dashboard Feel Native on Phones
Fixes 100vh bugs, sticky hover states, tap highlight flashes, input auto-zoom, notch safe areas, and touch scroll issues.

```text
Use the mobile-native skill to audit src/app/layout.tsx, src/app/globals.css, src/components/layout/MobileNav.tsx, and src/app/tickets/page.tsx so BotHQ feels native on iOS/Android viewports.
```

### `fix-layout-shift` — Eliminate Jumping Content & CLS
Audits skeleton-to-data swaps, number width jumps, font shifts, and interactive layout jumps.

```text
Use fix-layout-shift to audit src/app/page.tsx, src/app/automod/page.tsx, src/app/tickets/page.tsx, and src/app/logs/page.tsx — especially the transitions between Skeletons and live data, tabular numbers in StatCard, and ErrorBanner mounting.
```

### `break-ui` — Stress-Test With Worst-Case Data
Feeds extreme inputs (long usernames, unbreakable strings, 0 items, huge counts, non-Latin/emoji text) behind a test toggle.

```text
Use break-ui on src/app/tickets/page.tsx, src/app/logs/page.tsx, and src/components/dashboard/DiscordEmbedPreview.tsx with worst-case Discord data (64-char usernames, huge numeric counts, empty states, RTL/CJK/emoji, and 4000-char embed descriptions), and fix every layout break.
```

---

## 4. Next.js Polish & Runtime Verification

### `vercel-react-best-practices` — React & Next.js Performance
```text
Use vercel-react-best-practices to review src/app/ and src/hooks/ for unnecessary client boundaries, waterfall fetches, re-render bottlenecks, and bundle size wins.
```

### `next-dev-loop` — Verify UI Changes in a Running Browser
*(Requires `npm run dev` running on `http://localhost:3000`)*

```text
Use next-dev-loop to verify all routes (/, /automod, /embed, /tickets, /logs, /music, /giveaways) in the running dev server for runtime console errors, hydration warnings, and layout issues.
```

---

## 5. Meta-Skills: Routing & Capturing Your Taste

### `ask-emil` — Ask Which Skill Fits Best
*(Explicit invocation)*

```text
Use ask-emil: I want to [describe what looks/feels off in BotHQ right now] — which skill or sequence should I run?
```

### `learn-taste` — Save Your Design Rules Permanently
*(Explicit invocation)* Run at the end of a design session after correcting or approving UI changes.

```text
Use learn-taste to turn all design decisions and corrections from this session into concrete rules inside a project DESIGN.md (or .agents/rules/) so future sessions follow my exact taste.
```

---

## 6. Master "All-in-One" Multi-Step Polish Prompts

### A. Full Visual + Interaction Polish for a Single Page
Replace `<PAGE_PATH>` with any page (e.g., `src/app/tickets/page.tsx`):

```text
Run a complete design-engineering pass on <PAGE_PATH>:
1. Use frontend-design and emil-design-eng to sharpen visual hierarchy, contrast, spacing, hover/press states, and modal/filter ergonomics within our Navy (#162644), Cloud Grey (#B5CEE6), and Alpenglow Pink (#F57E6F) theme.
2. Use break-ui logic to ensure long Discord usernames, empty states, and extreme counts never overflow or break mobile layouts.
3. Use animate (and choreograph if elements move together) only where motion adds clarity, keeping transitions composite-only and fast.
4. Keep all existing API hook wiring intact and verify with npx tsc --noEmit.
```

### B. Full Dashboard UX, Mobile & Motion Audit (Read-Only First)
```text
Audit the entire BotHQ dashboard (src/app/ and src/components/) without editing code yet:
1. Use improve-animations to plan prioritized motion improvements.
2. Use remove-animations criteria to flag any sluggish or noisy transitions.
3. Use mobile-native to list mobile CSS/viewport/touch fixes needed.
4. Summarize the top 10 highest-impact fixes grouped by file.
```

---

## 7. Optional Add-On Skills (If You Install `impeccable` & `taste-skill`)

These two are **not installed in `.agents/skills/` yet**. Install them first if you want to use the prompts below:

```powershell
npx skills add pbakaus/impeccable
npx skills add Leonxlnx/taste-skill
```

Then start a **new chat** and use:

### `impeccable` (`pbakaus/impeccable`)
```text
Use the impeccable skill to audit src/app/page.tsx and src/app/automod/page.tsx for AI UI slop, color contrast, spacing rhythm, and accessibility issues, then polish the weakest components.
```

```text
Use impeccable to critique src/app/giveaways/page.tsx and make the hierarchy and status badges bolder and cleaner.
```

### `taste-skill` (`Leonxlnx/taste-skill`)
```text
Use the design-taste-frontend skill to review src/app/embed/page.tsx and src/app/music/page.tsx, eliminate generic card/form defaults, and apply a sharper studio-grade layout.
```
