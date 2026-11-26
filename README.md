# Adaptify Landing Page

Landing page Adaptify. Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + Motion + GSAP ScrollTrigger (selektif),
di-deploy ke Vercel.

## Mulai

Butuh Node.js 24 dan pnpm.

```bash
pnpm install
cp .env.example .env.local
pnpm dev            # http://localhost:3000
```

| Perintah | Fungsi |
|---|---|
| `pnpm dev` | Dev server |
| `pnpm build` | Build produksi |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | Generate route types + cek TypeScript |
| `pnpm content:check` | Daftar placeholder konten yang belum diisi |

## Struktur

```text
adaptify-design-system/   design system "Ceria" (read-only, sumber dari aplikasi)
public/
├── brand/                logo (menunggu tim brand)
├── illustrations/        Kani & background dari design system
└── images/               screenshot produk (hero, features) & OpenGraph
scripts/
└── check-content.mjs     pengecek placeholder konten
src/
├── app/                  layout, page, globals.css, robots, sitemap
├── components/
│   ├── ui/               Button, Container, Section, SectionHeading, ProductFrame, ImagePlaceholder, ValueCard, EvidenceCard, SourceLink, Icon
│   ├── layout/           Navbar, MobileNavigation, Footer, Logo
│   └── motion/           Reveal, HeroAnimation, FeatureStory (GSAP), TrackView
├── sections/             Hero, Problem, Intro, Bridge, Features, WhyAdaptify, Evidence, ClosingCTA
├── content/              SEMUA isi halaman sebagai data (types.ts = kontrak)
└── lib/                  animation, analytics, anchors, utils
```

Komponen membaca isi dari `src/content/`. Teks yang belum final ditulis `todo("...")` dan gambar yang belum ada
`src: null`, keduanya tampil sebagai placeholder di halaman.

## Dokumen

| File | Isi |
|---|---|
| `ADAPTIFY_LANDING_PAGE_DEVELOPMENT_HANDOFF.md` | Source of truth: produk, IA, copy, guardrail klaim |
| `ADAPTIFY_LANDING_PAGE_COPY_DECK.md` | Copy user-facing ringkas |
| `ADAPTIFY_LANDING_PAGE_TECHNICAL_STACK.md` | Stack & arsitektur teknis |
| `ADAPTIFY_LANDING_PAGE_DEV_CHECKLIST.md` | Checklist implementasi & QA |
| `ADAPTIFY_LANDING_PAGE_TASK_DIVISION.md` | Pembagian tugas UI vs konten |
| `adaptify-design-system/README.md` | Token, komponen, aturan desain |

## Penting

Nama public-facing saat ini adalah **Adaptify**. Nama **Parentify** hanya untuk konteks historis.

Jangan mempublikasikan testimonial, traction, learning impact, atau angka pengguna yang tidak memiliki evidence aktual.
