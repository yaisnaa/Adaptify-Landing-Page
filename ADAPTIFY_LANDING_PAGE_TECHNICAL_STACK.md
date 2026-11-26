# ADAPTIFY LANDING PAGE — Technical Stack & Interactive Web Architecture

**Project:** Adaptify Landing Page  
**Purpose:** Technical recommendation and implementation guide  
**Version:** 1.0  
**Date:** 26 November 2026  
**Primary Goal:** Build a premium, responsive, interactive, smooth, professional, product-led landing page for Adaptify.

---

# 1. Technical Vision

Landing page Adaptify bukan sekadar halaman marketing statis.

Website diharapkan:

- responsive dan benar-benar beradaptasi terhadap device;
- memiliki layout composition berbeda untuk desktop, tablet, dan mobile;
- memiliki animation dan transition yang smooth;
- memiliki scroll-based storytelling;
- menggunakan product screenshots sebagai bagian utama storytelling;
- terasa polished dan professional;
- tetap ringan dan cepat;
- accessible;
- SEO-friendly;
- mudah dikembangkan dan dirawat;
- dapat berkembang menjadi bagian dari web ecosystem Adaptify di masa depan.

Design keywords:

> **Friendly. Refined. Product-led.**

Website tidak boleh terasa seperti:

- template SaaS generik;
- landing page AI startup generik;
- corporate fintech;
- website anak usia dini yang terlalu childish;
- animation playground yang mengorbankan usability.

---

# 2. Recommended Stack

## Core

| Layer | Recommendation |
|---|---|
| Framework | Next.js 16 |
| UI Library | React |
| Language | TypeScript |
| Routing | Next.js App Router |
| Styling | Tailwind CSS 4 |
| Design Tokens | CSS Variables |
| Main Animation | Motion |
| Advanced Scroll Animation | GSAP + ScrollTrigger |
| Icons | Lucide + custom SVG |
| Image Optimization | Next.js Image |
| Image Formats | AVIF / WebP / SVG |
| Fonts | `next/font` |
| Package Manager | pnpm |
| Runtime | Node.js 24 LTS |
| Repository | GitHub |
| Hosting | Vercel |
| Analytics | Vercel Analytics initially |
| Backend | None for landing page v1 |

---

# 3. Why Next.js

Next.js direkomendasikan karena interactivity dan animation merupakan bagian dari experience landing page, bukan sekadar tambahan dekoratif.

Website akan membutuhkan kombinasi:

- static/server-rendered content;
- client-side interaction;
- scroll animation;
- responsive animation behavior;
- animated product screens;
- reusable React components;
- kemungkinan pengembangan ke web application di masa depan.

Next.js juga memberikan:

- strong SEO support;
- server rendering / static generation;
- image optimization;
- font optimization;
- easy deployment through Vercel;
- React ecosystem;
- clear separation between server and client components.

---

# 4. Rendering Architecture

Sebagian besar website tetap harus dirender sebagai Server Components atau static content.

Jangan membuat seluruh landing page menjadi client-side.

Recommended architecture:

```text
                    ┌────────────────────┐
                    │     Next.js 16     │
                    │     App Router     │
                    └─────────┬──────────┘
                              │
                    React Server Components
                     untuk static content
                              │
              ┌───────────────┴────────────────┐
              │                                │
        Static Sections                 Client Components
                                              │
                                      Motion animations
                                              │
                              ┌───────────────┴──────────────┐
                              │                              │
                       Normal interaction          Complex scroll scenes
                                                          │
                                                   GSAP ScrollTrigger
```

## Server Components

Gunakan untuk:

- text content;
- section layout;
- evidence section;
- footer;
- static cards;
- SEO content;
- normal product descriptions.

## Client Components

Gunakan hanya untuk bagian yang membutuhkan browser interaction.

Examples:

```text
HeroAnimation.tsx
FeatureStory.tsx
MobileNavigation.tsx
InteractiveProductPreview.tsx
AnimatedCounter.tsx
ScrollProgress.tsx
```

### Important

Jangan menaruh:

```tsx
"use client"
```

pada root layout atau komponen besar jika tidak diperlukan.

Client boundary harus sekecil mungkin.

---

# 5. Styling

## Tailwind CSS 4

Gunakan Tailwind untuk:

- layout;
- spacing;
- typography;
- responsive behavior;
- flex/grid;
- border;
- radius;
- background;
- hover/focus states.

## CSS Variables

Design tokens tetap sebaiknya didefinisikan melalui CSS variables.

Example:

```css
:root {
  --color-primary: #03045E;
  --color-primary-alt: #023E8A;

  --color-accent: #F59E0B;
  --color-accent-dark: #D97706;
  --color-accent-light: #FBBF24;

  --color-teal: #14B8A6;
  --color-cyan: #00B4D8;

  --color-background: #FFFFFF;
  --color-surface: #F8FAFC;
  --color-surface-soft: #EEF4FA;

  --color-text: #0F172A;
  --color-text-muted: #475569;

  --radius-sm: 12px;
  --radius-md: 20px;
  --radius-lg: 28px;
}
```

Nilai tersebut merupakan starting context dan harus mengikuti final Adaptify branding/design system jika tersedia.

---

# 6. UI Component Philosophy

Jangan menggunakan library component besar hanya untuk mempercepat implementasi visual.

Adaptify membutuhkan brand identity sendiri.

Recommended reusable primitives:

```text
Container
Section
SectionHeading
Button
TextLink
FeatureBlock
ProductFrame
EvidenceCard
ValueCard
Badge
SourceLink
Navbar
Footer
```

Hindari membuat website terlihat seperti default shadcn/template.

Library seperti shadcn/ui boleh digunakan secara selektif untuk utility interaction jika perlu, tetapi bukan sebagai visual identity utama.

---

# 7. Animation Stack

Gunakan dua level animation engine.

## 7.1 Motion

Motion adalah default animation engine.

Gunakan untuk sekitar 80–90% interaction.

Suitable for:

- fade;
- slide;
- scale;
- stagger;
- hover;
- tap feedback;
- layout animation;
- navbar transition;
- CTA animation;
- product screenshot reveal;
- section reveal;
- light scroll-linked movement.

## 7.2 GSAP + ScrollTrigger

Gunakan hanya untuk complex scroll storytelling.

Suitable for:

- pinned sections;
- long synchronized timelines;
- scroll scrubbing;
- product screen transformation;
- sequential feature storytelling;
- synchronized copy + screen transitions.

GSAP bukan default animation engine.

Jangan menggunakan GSAP untuk:

- setiap hover;
- setiap fade;
- basic button interactions;
- normal card entrance.

---

# 8. Motion System

Gunakan tiga level motion.

## Level 1 — Micro Interaction

Approximate duration:

```text
150–300ms
```

Use for:

- button hover;
- icon shift;
- navbar;
- link underline;
- small card hover;
- focus feedback.

Example:

```text
Mulai dengan Adaptify  →
```

On hover:

- subtle lift;
- arrow translate 3–4px;
- background transition;
- no bounce.

---

## Level 2 — Section Transition

Approximate duration:

```text
400–800ms
```

Use for:

- heading entrance;
- product screenshot reveal;
- value cards;
- evidence cards;
- section transition.

Typical effect:

```text
opacity: 0 → 1
translateY: 20–32px → 0
scale: 0.98 → 1
```

Motion harus subtle.

---

## Level 3 — Storytelling Animation

Hanya gunakan pada section yang menjadi showcase utama.

Recommended:

1. Hero
2. Adaptify Bridge
3. Feature Journey

Possible effects:

- pinned visual;
- screen crossfade;
- scroll progress;
- subtle parallax;
- layered screen separation;
- animated paths;
- sequential content transition.

Tidak semua section perlu cinematic animation.

---

# 9. Scroll Philosophy

Website harus terasa smooth, tetapi jangan melakukan aggressive scroll hijacking.

Avoid by default:

- custom heavy scroll engine;
- forced inertial scrolling;
- Locomotive Scroll;
- unnecessary Lenis integration;
- manipulating user scroll speed.

Native browser scroll harus tetap menjadi baseline.

Use:

```css
html {
  scroll-behavior: smooth;
}
```

Complex animations mengikuti scroll user melalui Motion atau ScrollTrigger.

Principle:

> **Animation follows the user. The user should not be forced to follow the animation.**

---

# 10. Responsive Composition

Responsive design bukan:

> desktop yang diperkecil.

Setiap device class boleh memiliki composition berbeda.

---

## Desktop

Potential hero:

```text
──────────────────────────────────────────

Disukai Anak,              Parent UI
Dipercaya                  Child UI
Orang Tua.

Supporting text

[ Primary CTA ]

──────────────────────────────────────────
```

Features dapat menggunakan:

```text
copy | product visual
visual | copy
copy | product visual
```

atau sticky product storytelling.

---

## Tablet

Hero dapat berubah menjadi:

```text
────────────────────────

Disukai Anak,
Dipercaya Orang Tua.

Supporting copy

[ CTA ]

[ Parent UI ] [ Child UI ]

────────────────────────
```

Complex pinned feature sections dapat dikurangi jika space tidak cukup.

---

## Mobile

Hero:

```text
───────────────

Disukai Anak,
Dipercaya
Orang Tua.

Supporting text

[ CTA ]

   Child UI
  Parent UI

───────────────
```

Feature flow:

```text
Feature heading
Description
Product screen

↓

Feature heading
Description
Product screen
```

Mobile tidak perlu meniru desktop zigzag.

---

# 11. Responsive Animation

Animation behavior juga harus berbeda antar-device.

## Desktop

Boleh menggunakan:

- pinned section;
- scroll scrub;
- parallax;
- layered product screens;
- animated product transitions.

## Tablet

Gunakan versi lebih ringan.

## Mobile

Prioritaskan:

- fade;
- small slide;
- small scale;
- no long pinned sequences;
- minimal parallax;
- minimal processor-heavy effects.

Untuk GSAP, responsive animation dapat menggunakan:

```ts
gsap.matchMedia()
```

atau equivalent responsive logic.

---

# 12. Hero Interaction Direction

Hero adalah salah satu section yang boleh memiliki animation paling polished.

Suggested composition:

```text
                    ADAPTIFY

             Disukai Anak,
           Dipercaya Orang Tua.

       Supporting product statement

          [ Mulai dengan Adaptify ]


                 Child UI
                    ╲
                   Parent UI
```

Possible animation:

### Initial Load

- heading fades/slides in;
- supporting copy follows;
- CTA enters;
- product screens appear with small stagger.

### Pointer

Desktop only:

- product screens may shift 2–6px;
- subtle rotation ±1°;
- no strong 3D tilt.

### Scroll

Product screens can gently separate as user transitions into problem section.

Keep motion restrained.

---

# 13. Feature Storytelling

Feature section adalah showcase utama produk.

Seven features:

1. Pemetaan Kemampuan
2. Personalized Learning
3. Purposeful Practice
4. Child Mode
5. Checkpoint
6. Parent Insight
7. Actionable Guidance

---

## Option A — Zigzag

Desktop:

```text
01  text      visual

02  visual    text

03  text      visual
```

Simple, maintainable, clean.

---

## Option B — Sticky Product Story

Recommended for premium desktop experience.

```text
┌─────────────────────────────────────────────┐

  TEXT                       PRODUCT VISUAL

  01                         ┌──────────────┐
  Kenali                     │ Diagnostic   │
  kemampuan                  │              │
                             └──────────────┘

            scroll

  02                         ┌──────────────┐
  Belajar                    │ Learning     │
  sesuai kebutuhan           │ Path         │
                             └──────────────┘

            scroll

  03                         ┌──────────────┐
  Latihan                    │ Practice     │
  terarah                    │              │
                             └──────────────┘

└─────────────────────────────────────────────┘
```

Product screen remains sticky while copy changes.

Transitions:

```text
Diagnostic
   ↓
Learning Plan
   ↓
Practice
   ↓
Child Mode
   ↓
Checkpoint
   ↓
Parent Insight
   ↓
Actionable Guidance
```

Use GSAP ScrollTrigger only here if needed.

---

# 14. Feature Visual Story Arc

Feature section dapat dikelompokkan secara visual.

## Phase 1 — Understand

Features:

- Diagnostic
- Personalized Learning
- Practice

Visual feeling:
- clean;
- calm;
- informative.

---

## Phase 2 — Child Experience

Features:

- Child Mode
- Checkpoint

Visual feeling:
- slightly more playful;
- warmer;
- brighter accent;
- tetap mature.

---

## Phase 3 — Parent Understanding

Features:

- Parent Insight
- Actionable Guidance

Visual feeling:
- more structured;
- trusted;
- clear;
- confident.

Story:

```text
Understand the child
        ↓
Support learning
        ↓
Observe progress
        ↓
Help the parent act
```

---

# 15. Product Screen Implementation

Jangan menggunakan device mockup PNG sebagai satu-satunya presentation method.

Build reusable component:

```tsx
<ProductFrame>
  <Image
    src={screen}
    alt="..."
  />
</ProductFrame>
```

Benefits:

- responsive;
- high resolution;
- animation-friendly;
- reusable;
- easy screen replacement;
- no duplicated mockup exports.

Possible frame layers:

```text
frame
screen
highlight
shadow
annotation
```

---

# 16. Product Screenshot Requirements

Recommended product screens:

1. Child diagnostic
2. Parent diagnostic result
3. Personalized learning path
4. Practice
5. Child Mode/home
6. Checkpoint
7. Parent progress
8. Parent actionable guidance

Rules:

- synthetic/demo data only;
- no real child data;
- no fake user results;
- no screenshot showing unavailable features unless labeled;
- product UI must remain readable.

---

# 17. Image Optimization

Use:

```text
Next.js Image
AVIF
WebP
SVG
```

Do not ship:

```text
3–5 MB PNG screenshots
```

Recommended:

- AVIF first;
- WebP fallback;
- SVG for icons/logos;
- responsive `sizes`;
- lazy load below fold;
- preload only critical hero visual.

Example:

```tsx
<Image
  src={screen}
  alt="Tampilan Parent Mode Adaptify"
  sizes="(max-width: 768px) 100vw, 50vw"
  priority={isHero}
/>
```

---

# 18. Typography

Recommended:

```text
Heading: Outfit
Body/UI: Inter
```

Loaded using:

```text
next/font
```

Avoid excessive font weights.

Suggested hierarchy:

```text
Display / Hero
56–80px desktop

Section Heading
40–56px desktop

Body Large
18–20px

Body
16–18px

Caption
14px
```

Mobile values should scale appropriately using responsive or `clamp()` typography.

Example:

```css
.hero-title {
  font-size: clamp(3rem, 7vw, 5.5rem);
}
```

---

# 19. Visual Depth

Preferred surfaces:

```text
#FFFFFF
#F8FAFC
#EEF4FA
```

Combined with:

- subtle radial gradient;
- soft borders;
- low-intensity shadows;
- occasional accent background;
- generous whitespace.

Avoid:

- neon gradient;
- heavy glassmorphism;
- random 3D objects;
- floating blobs;
- excessive glow;
- everything inside cards.

---

# 20. Accessibility

Required:

- semantic HTML;
- heading hierarchy;
- keyboard navigation;
- focus states;
- alt text;
- adequate contrast;
- 44px touch targets on mobile where applicable;
- no information available only through hover;
- motion reduction.

Respect:

```css
@media (prefers-reduced-motion: reduce) {
  /* disable non-essential animation */
}
```

For JavaScript animation, detect reduced motion and render stable states.

---

# 21. Performance Requirements

Design quality must not destroy performance.

Priorities:

- Server Components where possible;
- minimal client JavaScript;
- lazy animation initialization;
- optimized screenshots;
- minimal third-party scripts;
- no unnecessary animation libraries;
- avoid layout shifts;
- avoid large video backgrounds;
- avoid continuous JS animation loops.

Performance principle:

> Premium should feel fast.

---

# 22. SEO

Suggested page title:

```text
Adaptify | Belajar Sesuai Kebutuhan Anak
```

Meta description:

> Adaptify membantu anak belajar sesuai kebutuhannya dan membantu orang tua memahami perkembangan serta langkah belajar berikutnya.

Suggested structured metadata:

- title;
- description;
- OpenGraph;
- Twitter/X card if needed;
- canonical;
- sitemap;
- robots;
- Organization JSON-LD;
- SoftwareApplication JSON-LD only if relevant and accurate.

---

# 23. Analytics

Initial:

```text
Vercel Analytics
```

Potential events:

```text
hero_primary_cta_click
hero_secondary_cta_click
feature_01_view
feature_02_view
feature_03_view
feature_04_view
feature_05_view
feature_06_view
feature_07_view
why_adaptify_view
evidence_section_view
closing_cta_click
```

If future funnel analytics becomes more important:

```text
PostHog
```

Do not install multiple trackers unnecessarily.

---

# 24. Backend

Landing page v1 should not require a dedicated backend.

Architecture:

```text
Next.js
  ↓
Static / Server Rendered Content
```

No need for:

```text
NestJS
PostgreSQL
Redis
```

unless there is a real requirement.

---

# 25. Future Waitlist

If waitlist is added:

```text
Landing Page
     ↓
Server Action / API Route
     ↓
Existing Adaptify API / Supabase
```

Suggested data:

```text
email
created_at
source
utm_source
utm_medium
utm_campaign
```

Optional:

```text
child_grade
```

Avoid large onboarding forms on landing page.

---

# 26. Hosting and CI/CD

Recommended:

```text
GitHub
   ↓
Vercel
```

Workflow:

```text
Feature branch
     ↓
Pull Request
     ↓
Vercel Preview
     ↓
Design / Founder Review
     ↓
Merge
     ↓
Production
```

Vercel Preview is important for reviewing visual/animation changes.

---

# 27. Suggested Project Structure

```text
adaptify-web/
│
├── public/
│   ├── favicon.svg
│   ├── og-image.webp
│   └── icons/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Container.tsx
│   │   │   └── ProductFrame.tsx
│   │   │
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   │
│   │   └── motion/
│   │       ├── Reveal.tsx
│   │       ├── HeroAnimation.tsx
│   │       └── FeatureStory.tsx
│   │
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Problem.tsx
│   │   ├── Intro.tsx
│   │   ├── Bridge.tsx
│   │   ├── Features.tsx
│   │   ├── WhyAdaptify.tsx
│   │   ├── Evidence.tsx
│   │   └── ClosingCTA.tsx
│   │
│   ├── content/
│   │   ├── features.ts
│   │   ├── evidence.ts
│   │   └── navigation.ts
│   │
│   ├── assets/
│   │   ├── hero/
│   │   ├── features/
│   │   └── brand/
│   │
│   └── lib/
│       ├── animation.ts
│       └── utils.ts
│
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

---

# 28. Feature Content as Data

Seven features should be data-driven.

Example:

```ts
export const features = [
  {
    id: "diagnostic",
    number: "01",
    label: "Kenali Kemampuan",
    title: "Mulai dari memahami, bukan menebak.",
    description:
      "Adaptify membantu memetakan kemampuan awal anak sehingga perjalanan belajar dimulai dari apa yang benar-benar mereka butuhkan.",
    image: "/features/diagnostic.avif",
    imageAlt: "Tampilan evaluasi kemampuan awal Adaptify",
    theme: "parent",
  },
];
```

Benefits:

- copy easy to revise;
- screenshot easy to replace;
- layout reusable;
- CMS migration easier later.

---

# 29. Animation Engineering Rules

## DO

- animate `transform` and `opacity` where possible;
- use GPU-friendly animations;
- initialize animation only when relevant;
- clean up GSAP timelines;
- use responsive animation logic;
- respect reduced motion;
- keep visual state usable without animation.

## DON'T

- animate layout continuously;
- animate expensive blur constantly;
- create dozens of ScrollTrigger instances unnecessarily;
- run infinite JS loops;
- require animation to access content;
- block scrolling while animation plays.

---

# 30. GSAP Usage Rule

GSAP allowed only when Motion/CSS becomes significantly harder.

Approved examples:

- pinned feature storytelling;
- synchronized multi-screen sequence;
- complex scroll scrub timeline;
- animated line/path synced to scroll.

Not approved by default:

- button hover;
- card hover;
- simple fade;
- normal section reveal.

---

# 31. Mobile Performance Rule

Mobile experience is a first-class experience.

Do not run desktop animation and merely shrink it.

For mobile:

- remove unnecessary parallax;
- avoid long pinning;
- reduce layer count;
- reduce animation duration;
- reduce simultaneous elements;
- preserve native scrolling;
- ensure screenshot readability.

---

# 32. Browser Support

Target modern evergreen browsers:

- Chrome
- Edge
- Safari
- Firefox

Testing priorities:

```text
Desktop Chrome
Mobile Safari
Android Chrome
Desktop Safari
```

Animation must degrade gracefully.

---

# 33. Quality Bar

Landing page is considered technically ready when:

## Visual

- responsive composition works;
- screenshots remain crisp;
- hierarchy is clear;
- no generic template feel.

## Motion

- animation smooth;
- no noticeable jank;
- reduced-motion supported;
- mobile experience simplified appropriately.

## Performance

- no giant unoptimized image;
- no unnecessary JS;
- no large CLS;
- fast initial content render.

## UX

- native scroll feels normal;
- CTA easy to reach;
- animation never blocks information;
- keyboard usage works.

## SEO

- metadata present;
- semantic HTML;
- crawlable text;
- OpenGraph complete.

---

# 34. Final Technical Recommendation

Final stack:

```text
Next.js 16
React
TypeScript

Tailwind CSS 4
CSS Variables
Custom Adaptify Design System

Motion
→ default animation engine

GSAP + ScrollTrigger
→ complex scroll storytelling only

Lucide
Custom SVG

Next.js Image
AVIF
WebP
SVG

next/font
Outfit
Inter

GitHub
Vercel

pnpm
Node.js 24 LTS
```

Optional future tools:

```text
PostHog
Supabase / Existing Adaptify API
Rive
```

Only introduce them when real requirements appear.

---

# 35. Core Implementation Principle

The technical implementation should reflect the same product philosophy as Adaptify:

> **Adaptive where useful, simple where possible.**

The website should feel premium because:

- hierarchy is clear;
- motion is intentional;
- product is visible;
- interactions feel responsive;
- transitions are smooth;
- device behavior is thoughtfully designed.

Not because it contains the most animations or the most libraries.

---

# 36. Final Direction

For the current Adaptify landing page, the recommended architecture is:

> **Next.js 16 + TypeScript + Tailwind CSS 4 + Motion + selective GSAP ScrollTrigger + Vercel.**

This combination gives the project:

- strong design freedom;
- high-quality animation capabilities;
- responsive behavior;
- good SEO;
- strong performance if implemented correctly;
- maintainable React architecture;
- easy Vercel preview workflow;
- room to grow into a larger web product later.

