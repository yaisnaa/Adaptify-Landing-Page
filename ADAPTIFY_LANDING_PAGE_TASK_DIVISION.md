# Adaptify Landing Page — Pembagian Tugas

**Tim:** 2 orang
**Dokumen acuan:** `ADAPTIFY_LANDING_PAGE_TECHNICAL_STACK.md`, `ADAPTIFY_LANDING_PAGE_DEVELOPMENT_HANDOFF.md`, `ADAPTIFY_LANDING_PAGE_COPY_DECK.md`, `ADAPTIFY_LANDING_PAGE_DEV_CHECKLIST.md`, `adaptify-design-system/`

| Peran | Nama | Fokus |
|---|---|---|
| **Orang A — UI** | _(isi nama)_ | Layout, desain, komponen, aset visual, animasi, responsive, placeholder |
| **Orang B — Konten** | _(isi nama)_ | Isi semua placeholder: copy, screenshot produk, alt text, link, evidence, SEO, CTA |

Prinsip pembagian: **Orang A membangun "wadah", Orang B mengisi "isinya".** Keduanya bertemu di satu kontrak, yaitu
tipe data di `src/content/types.ts`.

---

## 1. Batas Kepemilikan File

Aturan utama: **jangan mengedit file milik orang lain tanpa bilang dulu.** Ini yang membuat dua orang bisa kerja
paralel tanpa konflik merge.

| Path | Pemilik | Keterangan |
|---|---|---|
| `src/components/**` | A | Komponen UI, layout, motion |
| `src/sections/**` | A | Susunan tiap section |
| `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx` | A | Styling global, font, urutan section |
| `src/lib/animation.ts`, `src/lib/utils.ts`, `src/lib/anchors.ts` | A | Motion system, util, ID anchor |
| `src/content/types.ts` | A | **Kontrak.** A mengubah, B me-review |
| `src/content/*.ts` (selain `types.ts`, `todo.ts`) | **B** | Semua isi teks, link, path gambar, alt text |
| `src/lib/analytics.ts` | A + B | A menulis kode, B memastikan daftar event sesuai kebutuhan |
| `public/brand/`, `public/illustrations/` | A | Logo, Kani, background, favicon |
| `public/images/hero/`, `public/images/features/` | **B** | Screenshot produk (format dari A, lihat §4) |
| `public/images/og/` | A desain, B isi teks | Gambar OpenGraph |
| `adaptify-design-system/` | — | Sumber dari aplikasi, **read-only**. Override ditulis di `globals.css` |
| `*.md` dokumen handoff | B | B menjaga dokumen tetap sinkron dengan isi halaman |

---

## 2. Cara Kerja Kontrak Konten

```text
src/content/types.ts      ← bentuk data (A)
        │
src/content/hero.ts …     ← isi data (B)
        │
src/sections/Hero.tsx …   ← tampilan, membaca data (A)
```

- **Teks belum final** ditulis `todo("deskripsi")`. Di halaman tampil sebagai `⟨deskripsi⟩`, jadi A bisa layout
  tanpa menunggu copy, dan reviewer langsung melihat apa yang belum diisi.
- **Gambar belum ada** ditulis `src: null`. UI menampilkan kotak placeholder ungu bergaris putus-putus dengan alt text
  dan ukurannya.
- **Link footer yang halamannya belum ada** ditulis `href: null`, otomatis tidak dirender (tidak boleh ada link mati).
- **Cek sisa placeholder:** `pnpm content:check`. Menampilkan semua `todo(...)`, `src: null`, dan path gambar yang
  filenya tidak ada. Sebelum rilis hasilnya harus `✓ Semua konten terisi.`

**Butuh field baru?** (misalnya badge "Segera hadir" di fitur)
B minta ke A → A menambah field di `types.ts` dan memakainya di komponen → B mengisi nilainya.
B tidak menambah field sendiri karena komponen tidak akan membacanya.

**Copy jauh lebih panjang/pendek dari perkiraan layout?** B kabari A dengan screenshot preview. Jangan memotong copy
diam-diam, dan A jangan mengubah copy untuk "membuatnya muat".

---

## 3. Tugas Orang A — UI

### 3.1 Fondasi (sudah di-setup, tinggal dirapikan)
- [ ] Review integrasi design system "Ceria": token, font Baloo 2 + Nunito, warna grape/mango/ink.
- [ ] Finalkan skala tipografi desktop (`--text-hero`, `--text-h2`, `--text-h3`, `--text-lead` di `globals.css`).
- [ ] Finalkan breakpoint & grid (design system belum punya; aplikasi hanya mobile).
- [ ] Focus state, skip link, `prefers-reduced-motion` diuji.

### 3.2 Komponen (`src/components/ui`)
- [ ] `Button` (primary / play / secondary / tertiary), aturan satu tombol terisi per section.
- [ ] `ProductFrame` final: bingkai, shadow, layer highlight/annotation.
- [ ] `ImagePlaceholder`, `ValueCard`, `EvidenceCard`, `SourceLink`, `SectionHeading`, `Badge` (jika perlu).
- [ ] `Icon`: tambah ikon Phosphor (weight bold) bila B butuh ikon baru.

### 3.3 Layout per section (desktop, tablet, mobile)
- [ ] Navbar sticky + menu mobile.
- [ ] Hero: copy | dua layar produk; mobile: copy → visual.
- [ ] Problem, Intro (mini principle 3 langkah), Bridge (alur tanpa vs dengan Adaptify).
- [ ] Features: sticky product story di desktop, stack copy → visual di mobile; nuansa 3 fase (understand / child / parent).
- [ ] Why Adaptify (4 value card), Mengapa Ini Penting (3 evidence card), Closing CTA (band night), Footer.

### 3.4 Animasi
- [ ] Level 1 micro interaction (hover tombol, panah, link).
- [ ] Level 2 reveal section (`Reveal`).
- [ ] Level 3 hanya di Hero, Bridge, Features (GSAP hanya untuk Features).
- [ ] Versi mobile lebih ringan; tanpa pinning panjang.

### 3.5 Aset visual
- [ ] Logo dari tim brand → `public/brand/` (`logo-mark.svg`, `logo-lockup.svg`), ganti wordmark sementara di `Logo.tsx`.
- [ ] Favicon & app icon → `src/app/icon.svg` / `apple-icon.png`.
- [ ] Pilih pose Kani per section (sudah ada di `public/illustrations/kani/`).
- [ ] Template gambar OpenGraph 1200×630.
- [ ] **Spesifikasi export screenshot** untuk B (lihat §4) — kirim paling lambat akhir Fase 1.

### 3.6 Kualitas teknis
- [ ] Lighthouse: performance, accessibility, SEO.
- [ ] Tidak ada CLS besar, tidak ada horizontal overflow (320px).
- [ ] Uji browser: Desktop Chrome, Mobile Safari, Android Chrome, Desktop Safari.

---

## 4. Tugas Orang B — Konten

### 4.1 Copy (semua dari Copy Deck & Handoff)
- [ ] `site.ts`: judul SEO, meta description, label nav, CTA utama, footer, copyright, organisasi.
- [ ] `hero.ts`, `problem.ts`, `intro.ts`, `bridge.ts`.
- [ ] `features.ts`: label, judul, deskripsi 7 fitur. Baca **guardrail tiap fitur** di Handoff §9.
- [ ] `why-adaptify.ts`, `closing-cta.ts`.
- [ ] Bahasa Indonesia natural, tidak ada sisa nama "Parentify".

### 4.2 CTA (Handoff §25)
- [ ] Pastikan status produk (belum public / pilot / live / app store) bersama founder.
- [ ] Pilih label CTA sesuai status, isi `site.primaryCta.href` dengan URL tujuan yang benar-benar aktif.
- [ ] Tidak ada tombol download palsu.

### 4.3 Screenshot produk (Tech Stack §16)
Daftar: child diagnostic, parent diagnostic result, learning path, practice, Child Mode/home, checkpoint,
parent progress, parent actionable guidance (+ 2 layar untuk hero).
- [ ] Ambil dari aplikasi dengan **data demo/sintetis** (bukan data anak asli, bukan hasil palsu).
- [ ] Tidak menampilkan fitur yang belum ada, kecuali diberi label.
- [ ] Export sesuai spesifikasi A (default: AVIF, lebar 1080px, < 300 KB per file).
- [ ] Simpan di `public/images/features/<id>.avif` dan `public/images/hero/`, lalu isi `src`, `width`, `height`.
- [ ] Ganti helper `screen(...)` di `features.ts` dengan objek gambar lengkap per fitur.
- [ ] Alt text deskriptif untuk setiap gambar.

### 4.4 Evidence (Handoff §11, §43)
- [ ] Isi 3 evidence card + URL sumber + tanggal `verifiedAt`.
- [ ] Wording mengikuti caveat (contoh: "mencapai kompetensi minimum", bukan "gagal").
- [ ] Buka ulang setiap link sumber sebelum rilis.
- [ ] Tidak ada testimonial, metrik internal, atau klaim impact tanpa evidence (Handoff §12, §26).

### 4.5 SEO & analytics
- [ ] Alt text gambar OpenGraph, nama organisasi, akun sosial (`sameAs`) jika ada.
- [ ] Set `NEXT_PUBLIC_SITE_URL` di Vercel setelah domain diputuskan.
- [ ] Review daftar event di `src/lib/analytics.ts` bersama founder.

### 4.6 Halaman pendukung
- [ ] Konfirmasi halaman mana yang sudah ada (Tentang, Kontak, FAQ, Privacy, Terms). Isi `href` hanya yang aktif.

---

## 5. Titik Serah-Terima (Dependensi)

| Dari | Ke | Apa | Kapan |
|---|---|---|---|
| A | B | Spesifikasi export screenshot (format, rasio, lebar, batas ukuran) | Akhir Fase 1 |
| A | B | Perkiraan panjang copy ideal per slot (jumlah kata/karakter) | Akhir Fase 1 |
| B | A | Copy final semua section | Akhir Fase 2 |
| B | A | Screenshot final | Akhir Fase 2 |
| B | A | Keputusan CTA + URL | Sebelum Fase 3 |
| Tim brand | A | Logo final | Secepatnya (blocker navbar & favicon) |

---

## 6. Fase Kerja

| Fase | Orang A | Orang B |
|---|---|---|
| **1. Fondasi** | Rapikan token, komponen dasar, layout kasar semua section dengan placeholder | Kumpulkan copy dari Copy Deck, daftar screenshot, verifikasi sumber evidence, tanya status CTA |
| **2. Build** | Layout responsive final, animasi Level 1–2 | Isi semua `src/content/*.ts`, ambil & export screenshot |
| **3. Polish** | Animasi Level 3, penyesuaian layout terhadap copy & screenshot nyata | Proofreading di preview, cek alt text, cek link |
| **4. QA & Rilis** | Performance, a11y, cross-browser | `pnpm content:check` bersih, cek guardrail klaim, Dev Checklist bagian Product Accuracy & QA |

---

## 7. Alur Git

```text
main  ← selalu bisa di-deploy
 ├── ui/<nama-fitur>        (Orang A, contoh: ui/hero-layout)
 └── content/<nama-bagian>  (Orang B, contoh: content/features-copy)
```

1. Buat branch dari `main`.
2. Push → Pull Request → Vercel membuat Preview URL.
3. Orang lain me-review di Preview (A review tampilan konten B, B review copy di layout A).
4. Merge setelah `pnpm lint`, `pnpm typecheck`, `pnpm build` lulus.

Karena file A dan B terpisah, konflik merge seharusnya hampir tidak ada. Kalau `types.ts` berubah, A memberi tahu B
di PR.

---

## 8. Definition of Done

Halaman siap rilis jika:

- [ ] `pnpm content:check` → `✓ Semua konten terisi.` _(B)_
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm build` lulus. _(A)_
- [ ] Semua item `ADAPTIFY_LANDING_PAGE_DEV_CHECKLIST.md` tercentang. _(A: Responsive, Accessibility, Performance; B: Product Accuracy, QA konten)_
- [ ] Review founder di Vercel Preview. _(A + B)_

---

## 9. Perintah

```bash
pnpm install          # pasang dependency (Node 24, pnpm)
pnpm dev              # http://localhost:3000
pnpm content:check    # daftar konten yang belum diisi
pnpm lint             # ESLint
pnpm typecheck        # cek tipe TypeScript
pnpm build            # build produksi
```
