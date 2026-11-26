# Adaptify Design System: "Ceria"

Design system aplikasi Adaptify untuk web (landing page dan lainnya). Semua nilai disalin 1:1 dari theme aplikasi
mobile (`apps/mobile/src/theme/*.ts`, 26 November 2026), jadi website tampil satu keluarga dengan aplikasi.
1 dp di aplikasi = 1 px di web.

Folder ini mandiri: salin seluruh folder ke project lain. Tidak ada dependency dan tidak perlu build.

## Isi

```
adaptify-design-system/
├── README.md                  panduan ini
├── preview.html               buka di browser: semua token, komponen dan Kani
├── tokens/
│   ├── tokens.css             variabel CSS (--ad-*): warna, font, spacing, radius, bayangan, motion
│   └── tokens.json            token format W3C (untuk Figma Tokens / Style Dictionary)
├── css/
│   └── components.css         tombol, card, text field, icon tile, chip, notice, tipografi
├── tailwind/
│   ├── tailwind.preset.js     preset Tailwind v3
│   └── tailwind-v4.css        @theme Tailwind v4
└── assets/
    ├── kani/                  11 pose Kani (SVG 384×512)
    ├── backgrounds/           child-world.svg (langit, matahari, awan, bukit)
    └── logo/                  kosong: logo Adaptify dibuat tim brand (lihat README di sana)
```

## Mulai cepat

### HTML / CSS biasa

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@500;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="adaptify-design-system/tokens/tokens.css">
<link rel="stylesheet" href="adaptify-design-system/css/components.css">

<body class="ad-root">
  <h1 class="ad-screen-title">Judul</h1>
  <p class="ad-body">Teks.</p>
  <a class="ad-btn ad-btn--primary" href="#">Coba gratis</a>
</body>
```

### Tailwind v3

```js
// tailwind.config.js
module.exports = {
  presets: [require('./adaptify-design-system/tailwind/tailwind.preset.js')],
  content: ['./src/**/*.{html,js,jsx,ts,tsx,astro,vue}'],
};
```

### Tailwind v4

```css
@import "tailwindcss";
@import "./adaptify-design-system/tailwind/tailwind-v4.css";
```

Contoh kelas: `bg-grape-600 text-white rounded-control shadow-ledge-grape font-display text-screen-title`,
`bg-ink-50`, `text-ink-900`, `border-ink-200`, `p-4` (= 16px, grid 4).

Palet bawaan Tailwind sengaja dihapus, jadi hanya warna Adaptify yang tersedia. `tokens.css` dan `components.css`
tetap bisa dipakai bersama Tailwind.

### Next.js (next/font)

```ts
import { Baloo_2, Nunito } from 'next/font/google';
const display = Baloo_2({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--ad-font-display' });
const body = Nunito({ subsets: ['latin'], weight: ['500', '700', '800'], variable: '--ad-font-body' });
// <html className={`${display.variable} ${body.variable}`}>
```

## Fondasi

### Warna

| Peran | Token | Hex | Dipakai untuk |
|---|---|---|---|
| Primary | `--ad-grape-600` | `#5536DB` | tombol utama, tautan, fokus |
| Primary pressed / ledge | `--ad-grape-800` | `#2D1A88` | sisi bawah tombol grape |
| Play | `--ad-mango-500` | `#FFC21F` | aksi bernuansa anak / main |
| Teks utama | `--ad-ink-900` | `#1D1842` | judul, teks penting |
| Teks sekunder | `--ad-ink-700` | `#3D3760` | paragraf |
| Tautan | `--ad-grape-700` | `#4126B5` | link (bukan judul) |
| Canvas | `--ad-ink-50` | `#F5F4FD` | latar halaman |
| Canvas anak | `--ad-ocean-50` | `#E8F4FF` | latar bagian bertema anak |
| Border | `--ad-ink-200` | `#DCD8F0` | card, field |
| Band gelap | `--ad-night-900` | `#22136B` | footer, CTA akhir |
| Sukses / bahaya / peringatan / info | mint 600 / berry 600 / honey 700 / ocean 700 | | status |

Ramp lengkap: ink, grape, mango, ocean, tomato, mint, berry, honey, indigo, night (lihat `preview.html`).

### Tipografi

- **Baloo 2** (700, 800): judul, tombol, dan semua teks di bagian bertema anak.
- **Nunito** (500, 700, 800): teks bacaan.

| Kelas | Font | Ukuran / line-height |
|---|---|---|
| `.ad-display` | Baloo 2 700 | 34/40 |
| `.ad-screen-title` | Baloo 2 700 | 28/34 |
| `.ad-section-title` | Baloo 2 700 | 20/26 |
| `.ad-item-title` | Baloo 2 700 | 18/24 |
| `.ad-body` | Nunito 500 | 16/24 |
| `.ad-body-small` | Nunito 500 | 14/20 |
| `.ad-label` | Nunito 800, kapital, tracking 0.4 | 14/20 |
| `.ad-child-title` | Baloo 2 800 | 32/38 |
| `.ad-child-body` | Baloo 2 600 | 18/26 |

Skala ini dibuat untuk layar ponsel. Untuk hero desktop, besarkan sendiri (misalnya 48 sampai 64) tetapi tetap
pakai Baloo 2 700 atau 800. Jangan ada teks di bawah 14px.

### Spacing, radius, kedalaman

- **Spacing:** grid 4 (`--ad-space-1` = 4px ... `--ad-space-20` = 80px). Di dalam satu grup 8 sampai 12, antar-grup 24.
- **Radius:** kontrol 16, card 20, pill 999. Tiga nilai ini saja yang dipakai sehari-hari.
- **Bayangan:** "ledge" tegas tanpa blur: `--ad-shadow-soft` (0 4px 0, 9%) dan `--ad-shadow-lift` (0 7px 2px, 14%).
  Bukan bayangan lembut yang menyebar.
- **Tombol:** duduk di atas ledge setebal 4px dan turun saat ditekan.

### Motion

Durasi 80 sampai 240ms, easing `--ad-ease-standard` (`cubic-bezier(0.2, 0, 0, 1)`). Semua efek gerak berhenti kalau
pengguna mengaktifkan `prefers-reduced-motion` (sudah diatur di `components.css`).

## Komponen

| Komponen | Kelas |
|---|---|
| Tombol | `.ad-btn` + `--primary` / `--play` / `--secondary` / `--tertiary` / `--danger`; ukuran `--lg`; `--block`, `--icon` |
| Card | `.ad-card` + `--tonal` / `--plain` / `--selected` / `--interactive` / `--bold-<warna>`; isi `.ad-card__title`, `.ad-card__text` |
| Text field | `.ad-field` > `.ad-field__label`, `.ad-field__input`, `.ad-field__help` / `.ad-field__error`; error: `.ad-field--error` |
| Icon tile | `.ad-icon-tile` + `--sm` / `--lg` / `--selected` + `.ad-tone-<grape/mango/ocean/indigo/tomato/mint/neutral>` |
| Chip (web) | `.ad-chip` + `.ad-tone-*` |
| Notice (web) | `.ad-notice` + `--success` / `--warning` / `--danger` |
| Divider | `.ad-divider` |

"(web)" berarti tidak ada kembarannya persis di aplikasi, tetapi dibuat hanya dari token aplikasi.

**Ikon:** aplikasi memakai **Phosphor Icons**, weight **bold**. Untuk web: `@phosphor-icons/web`,
`@phosphor-icons/react`, atau unduh SVG dari phosphoricons.com. Pakai weight bold saja.

## Aturan desain (dari aplikasi)

1. **Satu tombol terisi per tampilan** (per section). Sekunder = outline, tersier = teks, danger selalu terakhir.
2. **Grape untuk aksi utama, mango untuk aksi bernuansa anak/main.**
3. **Di atas mango, teks selalu ink**, tidak pernah putih (kontrasnya hanya 1,6 sampai 2,3:1).
4. **Bold card:** teks putih hanya di grape, ink, indigo, ocean, mint, berry, tomato, honey dan night. Teks sekunder
   di atasnya putih atau tint 50, tidak pernah abu-abu. Di bagian yang tenang, maksimal satu bold card per tampilan.
5. **Tidak ada card di dalam card.** Item sejenis ditampilkan sebagai baris, bukan card per item.
6. **Tautan berwarna grape 700, judul tidak pernah berwarna tautan.**
7. **Warna status selalu didampingi kata atau ikon.**
8. **Latar memakai warna token atau ilustrasi vektor**, bukan foto pemandangan. Teks penting tidak ditanam di dalam gambar.
9. **Aksesibilitas:** kontras minimal 4.5:1, target sentuh minimal 48px, focus ring 3px grape 700 terlihat jelas,
   hormati `prefers-reduced-motion`.
10. **Warna bulu Kani** (`--ad-fox-*`) hanya untuk gambar karakter, tidak untuk UI.

## Kani

Maskot rubah oranye dengan bandana grape. Ada 11 pose di `assets/kani/`: `wave`, `point`, `orient`, `think`, `cheer`,
`offer`, `jump`, `sleep`, `leaf`, `goodbye`, `sit`. Kanvas 384×512 dengan bayangan tanah, jadi letakkan Kani
berdiri di atas sesuatu (bukit di `child-world.svg`, dasar section).

```html
<img src="adaptify-design-system/assets/kani/kani-wave.svg" alt="Kani melambaikan tangan" width="240">
```

## Yang belum ada di sini

- **Logo dan wordmark Adaptify:** dibuat tim brand (`assets/logo/README.md` berisi panduan warnanya).
- **Breakpoint, grid desktop, dan skala hero:** aplikasi hanya untuk ponsel (lebar konten maks. 520px), jadi
  definisikan di website.
- **Animasi Kani:** di aplikasi Kani bergerak (napas, kedip, ekor). Yang ada di sini pose diam.

## Memperbarui

Nilai di folder ini adalah salinan per 26 November 2026. Kalau theme aplikasi berubah, salin ulang nilai dari
`apps/mobile/src/theme/` (repo aplikasi).
