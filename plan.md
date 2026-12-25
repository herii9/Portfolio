# Rencana Implementasi Portfolio Heri Susilo

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` or `superpowers:executing-plans` to implement this plan task-by-task after user approval. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Membangun website portfolio satu halaman (single-page) untuk Heri Susilo yang cepat, responsif (mulai 360px), aksesibel dengan keyboard, mendukung tema terang/gelap serta bahasa ID/EN, dan memiliki interaksi animasi halus berbasis Motion dan Lenis sesuai spesifikasi.

**Architecture:** Aplikasi frontend statis React + Vite (JavaScript) tanpa backend. Seluruh data konten disimpan di `src/data/`, seluruh teks UI dan terjemahan disimpan di `src/i18n/en.json` dan `src/i18n/id.json`, styling menggunakan CSS biasa dengan CSS custom properties (`tokens.css`) untuk tema terang/gelap, animasi menggunakan `motion/react` (dengan `<MotionConfig reducedMotion="user">`) serta CSS keyframes untuk marquee, dan smooth scroll menggunakan `lenis` yang dinonaktifkan saat modal terbuka atau reduced motion aktif.

**Tech Stack:** React, Vite (JavaScript), CSS biasa dengan variabel, Motion (`motion/react`), Lenis (`lenis`). Tanpa library tambahan di luar daftar ini.

**Spec:** [PRD.md](./PRD.md) dan [design.md](./design.md)

## Keputusan Final yang Disetujui

1. **Avatar:** Avatar wajah SVG dengan mata bergerak (`FaceAvatar`, `32px`) **hanya di Bar Atas (`TopBar`)**. `Header` (`48px`) memakai foto profil lingkaran (sementara placeholder teks `"HS"`).
2. **Sertifikat & Pendidikan (2 item):** Juga punya tampilan detail shared element (`layoutId` `project-{id}` dan `project-image-{id}`), berisi judul, institusi, tahun (placeholder), gambar (WebP placeholder), dan tautan (opsional, tampil kalau ada). Data: `Bangkit Academy (Mobile Developer)` dan `Teknik Informatika, Universitas Riau`.
3. **Ikon & Font:** Inline SVG (`src/components/Icons.jsx`) dan Google Fonts `<link>` (`display=swap`). Tanpa library npm tambahan.
4. **Copy & Konsistensi:** `"Say hi."` / `"Sapa saya."` di Bio menjadi tautan `mailto:`. Kalimat Bio EN diakhiri titik (`"I'm open to jobs, internships, or collaboration. Say hi."`). Tech Stack diseragamkan menjadi `"GitHub"`.
5. **Bar Atas & Verifikasi:** Menggunakan `position: fixed` + `IntersectionObserver` (`design.md` diperbarui). Bagian "Selesai jika" di `PRD.md` diperbarui menjadi **F1 sampai F12**.
6. **Eksekusi:** Mode **Native**; setelah tiap tahap laporkan hasil `npm run build` dan cek browser (atau katakan terus terang jika ada yang tidak bisa dicek sendiri).

## Global Constraints

- **Stack ketat:** React + Vite (JavaScript), CSS biasa dengan variabel, Motion (`motion/react`), Lenis. Tanpa backend dan tanpa menambah library di luar PRD/`design.md` tanpa persetujuan.
- **Tanpa data karangan:** Jangan mengarang data proyek, tahun, peran, teknologi spesifik, sertifikat, atau link yang tidak ada di `PRD.md`. Gunakan placeholder yang jelas sampai diisi.
- **Batas ruang lingkup:** Di luar cakupan — Game, heatmap GitHub, CMS, form kontak.
- **Tipografi & layout:** Judul `"Source Serif 4"`, teks `"Inter"`; skala 20px (nama), 24px (judul section), 18px (judul item), 16px (isi, line-height 1.5), 13px (kecil). Lebar konten maks `640px`, padding samping `32px` (`20px` di mobile), jarak antar-section `80px`, radius kartu `12px`, folder `16px`, pill `999px`.
- **Responsif & aksesibilitas:** Mendukung lebar mulai `360px` (folder dan grid modal menjadi 1 kolom di mobile), dapat dioperasikan penuh dengan keyboard (focus trap di modal & fokus kembali ke elemen asal saat ditutup), menghormati `prefers-reduced-motion`.
- **Aset media:** Gambar berformat WebP dengan `loading="lazy"`; resume PDF di `public/resume-id.pdf` dan `public/resume-en.pdf`.
- **Gerbang verifikasi:** Setelah setiap tahap selesai, jalankan dan cek hasilnya (build + uji browser desktop & mobile + console bersih) sebelum lanjut ke tahap berikutnya.

## Review Focus

Lima kelas kasus tepi / mode kegagalan yang berisiko terjadi saat aplikasi dipakai pengguna nyata dan harus diverifikasi pada tahap pemiliknya:

1. **Duplikasi atau loncatan `layoutId` di dalam modal scrollable (Tahap 9):** Membuka proyek saat kontainer modal sudah di-scroll ke tengah, atau mengklik buka-tutup secara cepat — transisi shared element harus tetap mulus tanpa gambar gepeng, sudut melengkung patah, atau kartu nyangkut.
2. **Kebocoran scroll & fokus saat modal terbuka (Tahap 8):** Saat modal terbuka, wheel/touch tidak boleh menggulir halaman belakang (Lenis harus berhenti), `Tab`/`Shift+Tab` tidak boleh keluar dari modal, dan `Esc` di tampilan detail hanya kembali ke grid (bukan langsung menutup modal).
3. **FOUC tema & sinkronisasi `lang`/storage (Tahap 2 & 4):** Reload halaman saat tema gelap atau bahasa ID tersimpan di `localStorage` tidak boleh berkedip putih (flash of wrong theme) dan atribut `<html lang>` harus langsung sesuai.
4. **Hover "nyangkut" & overflow horizontal di perangkat sentuh 360px (Tahap 4, 6, 7):** Mengetuk marquee atau folder di mobile tidak boleh membuat marquee berhenti permanen atau pratinjau folder macet terangkat; seluruh halaman pada lebar `360px` tidak boleh memiliki horizontal scrollbar.
5. **Mode `prefers-reduced-motion: reduce` menyeluruh (Tahap 3, 4, 5, 6, 8, 9):** Saat aktif, Lenis tidak berjalan, mata avatar diam di tengah, marquee berhenti tapi seluruh item tetap terbaca, garis timeline langsung terisi penuh dengan semua titik solid, dan animasi transisi menghormati `<MotionConfig reducedMotion="user">`.

---

## 1. Ringkasan Pemahaman Produk

Website ini adalah **portfolio satu halaman untuk Heri Susilo** (_Fullstack & Mobile Developer · Pekanbaru, Indonesia_) yang ditujukan bagi perekrut, calon pemberi magang, dan calon kolaborator agar dapat mengenal profil, rekam jejak, kemampuan teknis, serta karya Heri secara cepat dan langsung menghubunginya.

Halaman tersusun berurutan ke bawah dalam kolom terpusat selebar maksimal `640px`:

1. **Bar Atas (F7–F12):** Muncul (fade + slide turun) setelah Header terlewati saat scroll dan hilang ketika kembali ke atas. Berisi avatar wajah SVG interaktif di kiri (mata mengikuti mouse/sentuhan, klik untuk kembali ke atas) dan 4 tombol aksi di kanan: ganti tema terang/gelap (F9), buka resume PDF ID/EN di tab baru (F10), buka email dengan subjek terisi (F11), dan ganti bahasa ID/EN (F12).
2. **Header:** Avatar lingkaran `48px`, nama Heri Susilo (`20px`), dan subjudul profesi serta lokasi.
3. **Bio:** Dua paragraf singkat perkenalan dan keterbukaan terhadap kerja, magang, atau kolaborasi (tersedia EN sebagai default dan ID).
4. **Hubungi Saya:** Tautan berbentuk pill menuju GitHub, LinkedIn, Email, dan Instagram.
5. **Perjalanan (F1):** Timeline vertikal berisi 3 tonggak (Teknik Informatika UNRI, Bangkit Academy, Magang Diskominfo Rokan Hulu). Garis timeline terisi secara sinkron mengikuti scroll dua arah (`scaleY`), dengan titik yang berubah solid dan item yang muncul saat garis mencapainya.
6. **Tech Stack (F2):** Daftar teknologi (Laravel, PHP, MySQL, Kotlin, React, Node.js, Github) yang berjalan horizontal tanpa putus (marquee CSS 25 detik) dan berhenti saat di-hover.
7. **Dua Folder (F3–F6):** Folder **Proyek** (4 item: Sistem SPK ISPO, Self Order Cafe, FreshFish, EyeWise) dan folder **Sertifikat & Pendidikan** (2 item). Saat di-hover, 2–3 pratinjau di dalam folder naik `12px` dengan animasi spring (F3). Klik folder membuka pop-up modal berisi grid kartu (F4). Klik satu proyek memperbesar kartu dengan animasi shared element (`layoutId`) ke tampilan detail proyek dan dapat dikembalikan ke grid lewat tombol Kembali (F5). Modal dapat ditutup lewat tombol X, klik latar, atau `Esc` — dengan `Esc` di tampilan detail kembali ke grid terlebih dahulu (F6).
8. **Footer:** Nama Heri Susilo dan kredit `"Built with: React, Motion, Lenis"`.

---

## 2. Bagian yang Tidak Jelas, Bertentangan, atau Belum Ada Datanya

### A. Data yang Belum Tersedia (akan diisi placeholder sampai dilengkapi)

1. **Kontak & Tautan Profil (Section 3 & F11):** URL GitHub, LinkedIn, Instagram, alamat email asli, serta teks subjek email default untuk tombol Chat (F11).
2. **Detail Perjalanan (Section 4):** Tahun/periode, peran/program, dan deskripsi singkat untuk:
   - Teknik Informatika UNRI
   - Bangkit Academy
   - Magang Diskominfo Rokan Hulu
3. **Kelengkapan 4 Proyek (Section 6 / F5):** `PRD.md` baru mencantumkan deskripsi bahasa Indonesia untuk Sistem SPK ISPO, Self Order Cafe, FreshFish, dan EyeWise. Yang belum ada:
   - Terjemahan deskripsi Bahasa Inggris (EN) — padahal bahasa default situs adalah EN (F12).
   - Peran (role) tiap proyek (ID & EN).
   - Daftar teknologi tiap proyek.
   - Link Demo & GitHub tiap proyek (termasuk apakah proyek Android seperti FreshFish & EyeWise memiliki link demo/APK atau hanya GitHub).
   - Aset gambar WebP tiap proyek (untuk pratinjau folder, kartu grid, dan halaman detail).
4. **Data 2 Item Folder "Sertifikat & Pendidikan":** Belum ada judul, penerbit/institusi, tahun, deskripsi (ID & EN), gambar WebP, maupun tautan verifikasi/sertifikat.
5. **Berkas PDF Resume (F10):** `public/resume-id.pdf` dan `public/resume-en.pdf` belum tersedia di repositori (akan dibuat file PDF placeholder valid agar F10 bisa diuji tanpa 404).
6. **Aset Visual / Figma:** `design.md` merujuk pada "frame Figma" sebagai acuan utama, namun file atau screenshot Figma tidak ada di repositori. Proporsi detail komponen (tata letak item timeline, sudut pratinjau folder, tampilan kartu grid) akan dirancang konsisten berdasarkan nilai numerik di `design.md`.

### B. Bagian yang Tidak Jelas / Perlu Konfirmasi

1. **Avatar Header vs Avatar Bar Atas (Section 1, F7, F8):** Apakah avatar `48px` di Header juga menggunakan komponen SVG wajah interaktif yang matanya mengikuti kursor (sama seperti avatar `32px` di Bar Atas), atau Header memakai foto profil statis dan hanya Bar Atas yang memakai SVG wajah? _(Asumsi sementara di rencana: keduanya memakai `FaceAvatar` agar konsisten sebelum foto asli tersedia, mudah diganti bila diperlukan)._
2. **Klik Kartu di Folder "Sertifikat & Pendidikan":** F5 menjelaskan shared element detail untuk _"Klik satu proyek"_. Apakah 2 kartu di folder **Sertifikat & Pendidikan** juga bisa diklik untuk membuka tampilan detail shared element dengan layout serupa, atau cukup tampil sebagai kartu grid dengan tautan eksternal? _(Asumsi sementara: mendukung klik detail yang sama agar pengalaman kedua folder konsisten, dengan field opsional)._
3. **Ikon UI & Tech Stack tanpa Library Tambahan:** `PRD.md` tidak mencantumkan library ikon (seperti Lucide). Mengikuti aturan tanpa library tambahan, semua ikon UI (bulan, matahari, resume, chat, panah, X, sosial) akan dibuat sebagai inline SVG ringan di `src/components/Icons.jsx`. Mohon konfirmasi jika ingin tetap tanpa library ikon atau boleh menambah satu library ikon.
4. **Sumber Font `"Source Serif 4"` & `"Inter"`:** Akan dimuat melalui Google Fonts `<link>` di `index.html` (`display=swap`) agar tidak menambah dependency npm. Mohon konfirmasi jika lebih memilih self-hosted font lokal.
5. **Teks & Tautan Bio EN/ID:** Di `PRD.md`, Bio EN tertulis `"I'm open to jobs, internships, or collaboration? Say hi."` (menggunakan tanda tanya), sedangkan Bio ID menggunakan titik (`"Saya terbuka untuk kerja, magang, atau kolaborasi. Sapa saya."`). Apakah `"Say hi."` / `"Sapa saya."` diinginkan sebagai tautan interaktif (`mailto:` atau scroll ke Hubungi Saya) atau teks biasa? Dan apakah tanda tanya di EN dipertahankan persis atau dirapikan?
6. **Penulisan `"Github"` vs `"GitHub"`:** Di Section 3 tertulis `GitHub`, sedangkan di Section 5 (Tech Stack) tertulis `Github`. Perlu konfirmasi apakah diseragamkan menjadi `GitHub`.

### C. Pertentangan Minor antara `PRD.md` dan `design.md`

1. **Bar Atas `Sticky` (`design.md`) vs `Muncul setelah header terlewati, hilang saat di atas` (`PRD.md` F7):**
   - `position: sticky` di dalam alur dokumen akan menyisakan ruang kosong `64px` di atas Header ketika bar sedang tersembunyi atau memicu loncatan layout (_layout shift_) saat di-mount/unmount.
   - **Resolusi di rencana:** Menggunakan `position: fixed; top: 0; left: 0; right: 0; z-index: 40` yang dipicu `IntersectionObserver` pada `<header>`. Secara visual tetap menempel di atas (sticky feel) saat scroll melewati Header, dan benar-benar hilang tanpa celah saat berada di puncak halaman.
2. **Cakupan Verifikasi "Selesai jika" di `PRD.md`:**
   - Bagian "Selesai jika" hanya menuliskan _"F1 sampai F6 sudah dicoba di browser desktop dan mobile"_, padahal fitur di `PRD.md` mencakup **F1 sampai F12** ditambah syarat non-fungsional (360px, keyboard focus trap, reduced motion, WebP lazy load).
   - **Resolusi di rencana:** Verifikasi menyeluruh di Tahap 9 mencakup **seluruh F1–F12 dan semua kebutuhan non-fungsional**.

---

## 3. Struktur Folder dan Daftar Komponen

```text
Portfolio-/
├── index.html                        # Entry HTML, Google Fonts (Source Serif 4 & Inter), inline script anti-FOUC tema & lang
├── package.json                      # Dependencies: react, react-dom, motion, lenis; devDependencies: vite, @vitejs/plugin-react
├── vite.config.js                    # Konfigurasi Vite + @vitejs/plugin-react
├── public/
│   ├── resume-en.pdf                 # Placeholder PDF resume EN (F10)
│   ├── resume-id.pdf                 # Placeholder PDF resume ID (F10)
│   └── images/                       # Placeholder gambar WebP (lazy load)
│       ├── project-ispo.webp
│       ├── project-cafe.webp
│       ├── project-freshfish.webp
│       ├── project-eyewise.webp
│       ├── cert-1.webp
│       └── cert-2.webp
└── src/
    ├── main.jsx                      # Entry React + wrapper <MotionConfig reducedMotion="user">
    ├── App.jsx                       # Orkestrasi layout 7 section, TopBar, FolderModal, hooks tema/i18n/Lenis
    ├── styles/
    │   ├── tokens.css                # Variabel warna light & [data-theme="dark"], tipografi, spacing, radius
    │   ├── base.css                  # Reset ringan, container maks 640px, responsif >=360px, focus-visible, reduced-motion
    │   └── animations.css            # Keyframes marquee CSS linear 25s, hover pause, fallback reduced-motion
    ├── data/
    │   ├── profile.js                # Kontak (URL & email placeholder), konfigurasi subjek email F11, daftar 7 tech stack
    │   ├── journey.js                # 3 item perjalanan (id, key i18n, periode placeholder)
    │   ├── projects.js               # 4 proyek (id, gambar WebP, teknologi/link placeholder, key i18n)
    │   └── certificates.js           # 2 sertifikat & pendidikan (id, gambar WebP, link placeholder, key i18n)
    ├── i18n/
    │   ├── en.json                   # Kamus teks Bahasa Inggris (default F12)
    │   └── id.json                   # Kamus teks Bahasa Indonesia (F12)
    ├── hooks/
    │   ├── useTheme.js               # Deteksi prefers-color-scheme, toggle, simpan localStorage, set [data-theme] (F9)
    │   ├── useI18n.js                # Default EN, toggle ID/EN, simpan localStorage, set <html lang>, helper t() (F12)
    │   ├── useReducedMotion.js       # Listener prefers-reduced-motion untuk Lenis, mata avatar, dan timeline
    │   ├── useLenis.js               # Inisialisasi & pause/resume Lenis (nonaktif saat modal terbuka / reduced motion)
    │   └── useFocusTrap.js           # Fokus terkunci (Tab/Shift+Tab) di modal & kembalikan fokus ke elemen pemicu
    └── components/
        ├── Icons.jsx                 # Inline SVG 20px (bulan, matahari, resume, chat, panah, X, kembali, sosial)
        ├── RevealSection.jsx         # Wrapper animasi masuk section (opacity 0→1, y 16→0, 0.4s, once: true)
        ├── FaceAvatar/
        │   ├── FaceAvatar.jsx        # SVG kepala, 2 mata, 2 pupil; sudut ke kursor/sentuhan dibatasi 2px via useMotionValue + useSpring (F8)
        │   └── FaceAvatar.css
        ├── TopBar/
        │   ├── TopBar.jsx            # Bar atas fixed 64px dengan blur, fade+slide turun saat Header lewat; avatar 32px ke atas + tombol F9–F12 (F7)
        │   └── TopBar.css
        ├── Header/
        │   ├── Header.jsx            # Section 1: avatar 48px, nama 20px, subjudul profesi & lokasi; meneruskan ref untuk observer TopBar
        │   └── Header.css
        ├── Bio/
        │   ├── Bio.jsx               # Section 2: 2 paragraf bio EN/ID (F12)
        │   └── Bio.css
        ├── ContactLinks/
        │   ├── ContactLinks.jsx      # Section 3: Hubungi Saya — pill link GitHub, LinkedIn, Email, Instagram
        │   └── ContactLinks.css
        ├── JourneyTimeline/
        │   ├── JourneyTimeline.jsx   # Section 4: Timeline 3 item; garis 1px terisi scaleY via useScroll + useSpring; titik 8px solid & item muncul dua arah (F1)
        │   └── JourneyTimeline.css
        ├── TechStackMarquee/
        │   ├── TechStackMarquee.jsx  # Section 5: Marquee daftar digandakan, garis atas-bawah, fade kedua sisi, pause saat hover (F2)
        │   └── TechStackMarquee.css
        ├── FolderSection/
        │   ├── FolderSection.jsx     # Section 6: Grid 2 folder (Proyek 4, Sertifikat & Pendidikan 2); 1 kolom di mobile
        │   ├── FolderCard.jsx        # Visual folder (lapisan belakang, 2–3 pratinjau WebP naik 12px spring saat hover, lapisan depan, judul, panah, teks aksi) (F3)
        │   └── FolderSection.css
        ├── FolderModal/
        │   ├── FolderModal.jsx       # Modal maks 800px / 85vh, scrollable, AnimatePresence fade+scale 0.96→1, X, backdrop, Esc 2-tahap, focus trap, <LayoutGroup> (F4, F5, F6)
        │   ├── ProjectGrid.jsx       # Grid kartu dalam modal (2 kolom desktop, 1 kolom mobile), layoutId `project-{id}` & `project-image-{id}` (F4, F5)
        │   ├── ProjectDetail.jsx     # Detail proyek shared element (spring stiffness 300, damping 30): gambar, judul, deskripsi, peran, teknologi, link demo/GitHub, tombol Kembali (F5)
        │   └── FolderModal.css
        └── Footer/
            ├── Footer.jsx            # Section 7: nama & "Built with: React, Motion, Lenis"
            └── Footer.css
```

### Ringkasan Tanggung Jawab Komponen Utama

| Komponen / Hook                               | Tanggung Jawab                                                                                                          | Fitur PRD              |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| `useTheme`                                    | Sinkronisasi tema dengan sistem, toggle light/dark, persistensi `localStorage`, atribut `data-theme`                    | F9                     |
| `useI18n`                                     | Pengelolaan bahasa default `en`, toggle `id`/`en`, persistensi `localStorage`, atribut `<html lang>`                    | F12                    |
| `useLenis`                                    | Smooth scroll berbasis Lenis; nonaktif saat modal terbuka atau `prefers-reduced-motion` aktif                           | Non-fungsional, Motion |
| `useFocusTrap`                                | Mengunci fokus keyboard di dalam modal dan mengembalikan fokus ke tombol pemicu saat ditutup                            | F6, Non-fungsional     |
| `FaceAvatar`                                  | SVG wajah dengan pupil mengikuti mouse (maks offset `2px`), dukungan sentuh + balik ke tengah, diam saat reduced motion | F8                     |
| `TopBar`                                      | Bar atas 64px blur; muncul setelah Header lewat, hilang di atas; avatar scroll-to-top + aksi tema, resume, chat, bahasa | F7, F9, F10, F11, F12  |
| `Header`, `Bio`, `ContactLinks`, `Footer`     | Section konten utama halaman (Section 1, 2, 3, 7) dengan animasi masuk `RevealSection`                                  | Section 1–3, 7, F12    |
| `JourneyTimeline`                             | Timeline scroll-driven dua arah (`useScroll` + `useSpring` + `scaleY`), titik solid & item muncul sinkron               | F1                     |
| `TechStackMarquee`                            | Marquee horizontal tanpa putus (CSS keyframes 25s linear), berhenti saat hover, diam saat reduced motion                | F2                     |
| `FolderSection` & `FolderCard`                | Dua folder dengan 2–3 pratinjau WebP menyembul dan naik `12px` (spring) saat hover                                      | F3                     |
| `FolderModal`, `ProjectGrid`, `ProjectDetail` | Pop-up grid kartu, shared element detail (`layoutId`), tombol Kembali, tutup via X / latar / Esc 2-tahap                | F4, F5, F6             |

---

## 4. Tahapan Kerja Kecil dan Berurutan

> **Aturan pengerjaan tiap tahap:** Setelah menyelesaikan kode pada satu tahap, **wajib** menjalankan `npm run build` dan memeriksa hasil langsung di browser desktop (`1280px`) dan mobile (`360px`) dengan DevTools Console terbuka sebelum melanjutkan ke tahap berikutnya.

---

### Tahap 1: Inisialisasi Proyek, Design Tokens, & Aset Placeholder

**Fitur PRD dicakup:** Fondasi Stack (React + Vite JS, CSS variabel, Motion, Lenis), Design System (`design.md`), aset placeholder WebP & PDF untuk F10/Non-fungsional.

**Files:**

- Create: `package.json`, `vite.config.js`, `index.html`
- Create: `src/main.jsx`, `src/App.jsx`
- Create: `src/styles/tokens.css`, `src/styles/base.css`
- Create: `public/images/project-ispo.webp`, `project-cafe.webp`, `project-freshfish.webp`, `project-eyewise.webp`, `cert-1.webp`, `cert-2.webp` (placeholder WebP valid)
- Create: `public/resume-en.pdf`, `public/resume-id.pdf` (placeholder PDF valid)

**Interfaces:**

- Produces:
  - CSS custom properties di `:root` dan `[data-theme="dark"]` (`--bg`, `--text`, `--muted`, `--surface`, `--folder`, `--folder-back`, `--border`, `--overlay`, `--font-serif`, `--font-sans`, `--radius-card`, `--radius-folder`, `--radius-pill`, `--container-max`, `--section-gap`)
  - `<MotionConfig reducedMotion="user">` membungkus `<App />` di `src/main.jsx`

- [ ] **Langkah 1:** Inisialisasi proyek Vite React (JavaScript) dengan dependency ketat: `react`, `react-dom`, `motion`, `lenis`, serta devDependencies `vite`, `@vitejs/plugin-react`.
- [ ] **Langkah 2:** Buat `index.html` memuat Google Fonts `"Source Serif 4"` dan `"Inter"` (`display=swap`), `lang="en"`, meta viewport responsif, dan inline `<script>` kecil anti-FOUC untuk membaca `localStorage` / `matchMedia` guna menerapkan `data-theme` dan `lang` sebelum render pertama.
- [ ] **Langkah 3:** Tulis `src/styles/tokens.css` (nilai warna terang & gelap persis dari `design.md`, skala tipografi 20/24/18/16/13px, line-height 1.5, radius 12/16/999px) dan `src/styles/base.css` (container maks `640px`, padding `32px` desktop / `20px` mobile, jarak antar-section `80px`, `overflow-x: clip`, style `:focus-visible`).
- [ ] **Langkah 4:** Buat aset placeholder valid di `public/images/*.webp` dan `public/resume-en.pdf`, `public/resume-id.pdf` agar seluruh pengujian bebas error 404.
- [ ] **Langkah 5 (Cara Mengecek):**
  - Jalankan `npm run build` → harus sukses dengan exit code 0 dan tanpa error.
  - Jalankan `npm run dev` dan buka di browser desktop (`1280px`) & mobile (`360px`) → pastikan font `Source Serif 4` dan `Inter` termuat di tab Network/Computed Styles, variabel CSS terbaca, dan Console 0 error.

---

### Tahap 2: Sistem Tema (F9), Multi-bahasa ID/EN (F12), & Data Placeholder

**Fitur PRD dicakup:** **F9** (Tema terang/gelap ikut sistem + simpan `localStorage`), **F12** (Bahasa ID/EN, default EN, simpan `localStorage`, atribut `lang` berubah), struktur `src/data/` dan `src/i18n/`, serta deteksi `prefers-reduced-motion`.

**Files:**

- Create: `src/hooks/useTheme.js`, `src/hooks/useI18n.js`, `src/hooks/useReducedMotion.js`
- Create: `src/data/profile.js`, `src/data/journey.js`, `src/data/projects.js`, `src/data/certificates.js`
- Create: `src/i18n/en.json`, `src/i18n/id.json`

**Interfaces:**

- Produces:
  - `useTheme() -> { theme: 'light' | 'dark', toggleTheme: () => void }`
  - `useI18n() -> { lang: 'en' | 'id', toggleLang: () => void, t: (key: string) => string }`
  - `useReducedMotion() -> boolean`
  - `src/data/profile.js`: `{ name, contacts: [{ id, label, href, type }], email: { address, subjectKey }, techStack: string[] }`
  - `src/data/journey.js`: `[{ id, titleKey, orgKey, periodKey, descKey }]` (3 item: UNRI, Bangkit, Diskominfo Rokan Hulu)
  - `src/data/projects.js`: `[{ id, titleKey, descKey, roleKey, image, tech: string[], demoUrl, githubUrl }]` (4 proyek)
  - `src/data/certificates.js`: `[{ id, titleKey, descKey, roleKey, image, tech: string[], demoUrl, githubUrl }]` (2 item placeholder)

- [ ] **Langkah 1:** Implementasikan `useTheme.js` (baca `localStorage.getItem('theme')`, fallback `matchMedia('(prefers-color-scheme: dark)')`, simpan perubahan ke `localStorage`, sinkronkan `document.documentElement.dataset.theme`).
- [ ] **Langkah 2:** Implementasikan `useI18n.js` (baca `localStorage.getItem('lang')`, default `'en'`, simpan perubahan ke `localStorage`, sinkronkan `document.documentElement.lang`, sediakan fungsi `t(dotPath)`).
- [ ] **Langkah 3:** Implementasikan `useReducedMotion.js` memakai `matchMedia('(prefers-reduced-motion: reduce)')` dengan event listener `change`.
- [ ] **Langkah 4:** Isi `src/data/*.js` dan `src/i18n/en.json`, `src/i18n/id.json` memakai seluruh teks asli dari `PRD.md` (Bio EN/ID, 4 deskripsi proyek ID, nama section, dsb.) dan menandai dengan jelas bagian yang belum ada datanya sebagai `[Placeholder ...]`.
- [ ] **Langkah 5 (Cara Mengecek):**
  - Verifikasi di browser (pakai tombol uji sementara di `App.jsx` atau DevTools):
    - Hapus `localStorage` → reload: bahasa default `en` (`<html lang="en">`), tema mengikuti OS.
    - Toggle tema → `[data-theme="dark"]` aktif dan warna latar berubah ke `#0A0A0A`, reload halaman tetap gelap tanpa kedipan putih.
    - Toggle bahasa → `<html lang="id">` aktif, reload tetap `id`.
  - Jalankan `npm run build` → sukses, 0 error.

---

### Tahap 3: Section Konten Statis (Header, Bio, Hubungi Saya, Footer) & Animasi Masuk

**Fitur PRD dicakup:** Urutan section 1, 2, 3, 7; **F12** (teks ikut berganti bahasa); animasi masuk section (`opacity 0→1, y 16→0, 0.4s`, sekali saja); responsif mulai `360px`.

**Files:**

- Create: `src/components/Icons.jsx`, `src/components/RevealSection.jsx`
- Create: `src/components/Header/Header.jsx`, `src/components/Header/Header.css`
- Create: `src/components/Bio/Bio.jsx`, `src/components/Bio/Bio.css`
- Create: `src/components/ContactLinks/ContactLinks.jsx`, `src/components/ContactLinks/ContactLinks.css`
- Create: `src/components/Footer/Footer.jsx`, `src/components/Footer/Footer.css`
- Modify: `src/App.jsx`

**Interfaces:**

- Consumes: `useI18n`, `src/data/profile.js`
- Produces:
  - `<Header ref={headerRef} avatarSlot={...} />` (meneruskan `ref` untuk deteksi scroll TopBar pada Tahap 4)
  - `<RevealSection as="section" id={string} className={string}>{children}</RevealSection>`

- [ ] **Langkah 1:** Buat `Icons.jsx` (inline SVG ukuran `20px`, `aria-hidden="true"`) dan `RevealSection.jsx` (`motion.section` dengan `initial={{ opacity: 0, y: 16 }}`, `whileInView={{ opacity: 1, y: 0 }}`, `transition={{ duration: 0.4 }}`, `viewport={{ once: true, amount: 0.2 }}`).
- [ ] **Langkah 2:** Bangun `Header` (lingkaran avatar `48px` placeholder sementara, nama `20px` Source Serif 4, subjudul `Fullstack & Mobile Developer · Pekanbaru, Indonesia`), `Bio` (2 paragraf sesuai copy PRD), `ContactLinks` (pill `--surface`, padding `6px 12px`, radius `999px` untuk GitHub, LinkedIn, Email, Instagram), dan `Footer` (nama + `"Built with: React, Motion, Lenis"`).
- [ ] **Langkah 3:** Susun keempat section tersebut di `src/App.jsx` dengan jarak antar-section `80px`.
- [ ] **Langkah 4 (Cara Mengecek):**
  - Buka di browser `1280px` dan `360px`: cek ukuran font, kontras light/dark, pill wrap rapi di 360px, tidak ada overflow horizontal.
  - Uji navigasi `Tab` di keyboard: semua link kontak dapat difokuskan dengan outline jelas.
  - Emulasi `prefers-reduced-motion: reduce` di DevTools → section langsung tampil tanpa pergeseran `y`.
  - Jalankan `npm run build` → sukses, console bersih.

---

### Tahap 4: Avatar Wajah Interaktif (F8) & Bar Atas (F7, F9, F10, F11, F12)

**Fitur PRD dicakup:** **F8** (mata mengikuti mouse/sentuhan dibatasi `2px` dengan `useMotionValue` + `useSpring`, diam saat reduced motion), **F7** (Bar atas tinggi `64px`, blur, konten `640px`, fade+slide turun setelah Header terlewati, hilang di atas, klik avatar kembali ke atas), tombol **F9** (tema bulan/matahari), **F10** (resume PDF ID/EN tab baru), **F11** (chat `mailto:` subjek terisi), **F12** (toggle ID/EN).

**Files:**

- Create: `src/components/FaceAvatar/FaceAvatar.jsx`, `src/components/FaceAvatar/FaceAvatar.css`
- Create: `src/components/TopBar/TopBar.jsx`, `src/components/TopBar/TopBar.css`
- Modify: `src/components/Header/Header.jsx`, `src/App.jsx`

**Interfaces:**

- Consumes: `useTheme`, `useI18n`, `useReducedMotion`, `Icons`, `src/data/profile.js`
- Produces:
  - `<FaceAvatar size={32 | 48} reducedMotion={boolean} />`
  - `<TopBar visible={boolean} theme={string} onToggleTheme={fn} lang={string} onToggleLang={fn} onScrollTop={fn} reducedMotion={boolean} />`

- [ ] **Langkah 1:** Buat `FaceAvatar.jsx` (SVG kepala, dua bola mata, dua pupil). Hitung sudut dari pusat elemen SVG ke posisi kursor (`pointermove`/`mousemove` pasif), batasi jarak maksimal `2px` (`Math.cos(angle) * dist`, `Math.sin(angle) * dist`), gerakkan pupil memakai `useMotionValue` + `useSpring` (tanpa React `setState`). Untuk sentuhan (`touchstart`/`touchmove`), arahkan pupil ke titik sentuh dan kembalikan ke `(0, 0)` saat `touchend`/`touchcancel`. Saat `reducedMotion === true`, nonaktifkan listener dan kunci pupil di `(0, 0)`.
- [ ] **Langkah 2:** Pasang `FaceAvatar` ukuran `48px` pada `Header` dan `32px` pada `TopBar`.
- [ ] **Langkah 3:** Buat `TopBar.jsx`: `position: fixed; top: 0; left: 0; right: 0; height: 64px`, latar `--bg` semi-transparan dengan `backdrop-filter: blur(10px)`, konten selebar maks `640px`. Gunakan `AnimatePresence` untuk animasi muncul (fade + slide turun `y: -16 → 0`) saat `visible === true` (diatur oleh `IntersectionObserver` pada `headerRef` di `App.jsx`) dan menghilang saat di atas. Sediakan tombol avatar di kiri (klik kembali ke atas) dan 4 tombol di kanan (area klik `40px`, ikon `20px`, jarak `8px`, `aria-label` sesuai bahasa): Tema (ikon bulan/matahari), Resume (`href="/resume-{lang}.pdf" target="_blank" rel="noopener noreferrer"`), Chat (`href="mailto:...?subject=..."`), dan Bahasa (`ID`/`EN`).
- [ ] **Langkah 4 (Cara Mengecek):**
  - Di posisi paling atas halaman (`scrollY === 0`), pastikan Bar Atas tidak terlihat dan tidak ada ruang kosong di atas Header.
  - Scroll turun melewati Header → Bar Atas muncul mulus; scroll naik kembali ke Header → Bar Atas hilang.
  - Gerakkan mouse memutar di seluruh viewport → pupil mengikuti secara halus dan tidak pernah keluar dari lingkaran mata.
  - Uji mode perangkat sentuh di DevTools → sentuh layar, pupil mengarah ke titik sentuh, lepas sentuhan → pupil kembali ke tengah.
  - Aktifkan `prefers-reduced-motion: reduce` → pupil diam di tengah.
  - Klik avatar di Bar Atas → halaman kembali ke atas.
  - Klik Tema (F9), Resume (F10 — pastikan membuka `resume-en.pdf` saat EN dan `resume-id.pdf` saat ID di tab baru), Chat (F11 — cek atribut `mailto:` berisi subjek sesuai bahasa), Bahasa (F12 — cek seluruh teks langsung berubah).
  - Cek di `360px`: keempat tombol aksi (area klik 40px, jarak 8px) dan avatar 32px muat dalam satu baris tanpa bertumpukan.
  - Jalankan `npm run build` → sukses, console bersih.

---

### Tahap 5: Timeline Perjalanan Scroll-Driven (F1) & Lenis Smooth Scroll

**Fitur PRD dicakup:** **F1** (Garis timeline 1px `--border` terisi `--text` mengikuti scroll dua arah; titik `8px` menjadi solid dan item muncul saat garis mencapainya; 3 item: Teknik Informatika UNRI, Bangkit Academy, Magang Diskominfo Rokan Hulu), integrasi **Lenis** (`useLenis`).

**Files:**

- Create: `src/hooks/useLenis.js`
- Create: `src/components/JourneyTimeline/JourneyTimeline.jsx`, `src/components/JourneyTimeline/JourneyTimeline.css`
- Modify: `src/App.jsx`

**Interfaces:**

- Consumes: `useI18n`, `useReducedMotion`, `src/data/journey.js`
- Produces:
  - `useLenis({ disabled: boolean }) -> { scrollToTop: () => void }` (diintegrasikan ke tombol avatar TopBar agar scroll-to-top mulus dengan Lenis)
  - `<JourneyTimeline items={journeyItems} reducedMotion={boolean} />`

- [ ] **Langkah 1:** Buat `useLenis.js`: inisialisasi instance `Lenis` + loop `requestAnimationFrame` hanya ketika `reducedMotion === false`. Expose fungsi `stop`/`start` (dikontrol lewat prop `disabled` saat modal terbuka pada Tahap 8) dan `scrollToTop()`. Bersihkan `raf` dan `lenis.destroy()` saat unmount.
- [ ] **Langkah 2:** Buat `JourneyTimeline.jsx`: pasang `ref` pada section Perjalanan, gunakan `useScroll({ target, offset: ['start 70%', 'end 65%'] })` + `useSpring(scrollYProgress, { stiffness: 200, damping: 30 })`. Render garis dasar `1px` `--border` dan garis isian `--text` yang dianimasikan memakai `style={{ scaleY: smoothProgress, transformOrigin: 'top' }}`.
- [ ] **Langkah 3:** Untuk masing-masing dari 3 item perjalanan, sinkronkan status aktif (titik `8px` berubah dari hollow/border menjadi solid `--text`, item muncul dengan opacity/translasi halus) terhadap ambang batas posisi garis `smoothProgress` secara **dua arah** (saat scroll turun aktif, saat scroll naik melewati ambang kembali nonaktif). Saat `reducedMotion === true`, garis langsung `scaleY: 1`, seluruh titik solid, dan semua item langsung terlihat.
- [ ] **Langkah 4 (Cara Mengecek):**
  - Scroll perlahan turun melewati section Perjalanan → garis terisi halus mengikuti scroll, titik berubah solid dan item muncul tepat saat garis mencapainya.
  - Scroll kembali ke atas → garis menyusut halus dan status titik/item kembali secara dua arah.
  - Uji di `360px` dan `1280px` serta tema gelap/terang → garis, titik, dan teks sejajar rapi tanpa overflow.
  - Aktifkan `prefers-reduced-motion: reduce` → Lenis nonaktif (scroll native), garis timeline langsung terisi penuh, semua titik solid & item terlihat.
  - Jalankan `npm run build` → sukses, console bersih.

---

### Tahap 6: Tech Stack Marquee (F2)

**Fitur PRD dicakup:** **F2** (Tech stack berjalan ke samping tanpa putus, berhenti saat di-hover; CSS keyframes linear 25s, daftar digandakan, dibatasi garis atas-bawah, fade di kedua sisi; diam saat reduced motion; 7 item: Laravel, PHP, MySQL, Kotlin, React, Node.js, Github).

**Files:**

- Create: `src/styles/animations.css`
- Create: `src/components/TechStackMarquee/TechStackMarquee.jsx`, `src/components/TechStackMarquee/TechStackMarquee.css`
- Modify: `src/App.jsx`

**Interfaces:**

- Consumes: `useI18n`, `src/data/profile.js` (`techStack`)
- Produces: `<TechStackMarquee items={string[]} />`

- [ ] **Langkah 1:** Buat `src/styles/animations.css` berisi `@keyframes marquee-scroll` (`transform: translate3d(0, 0, 0)` ke `translate3d(-50%, 0, 0)` selama `25s linear infinite`), aturan pause pada `@media (hover: hover) and (pointer: fine)` saat `:hover` (serta `:focus-within`), dan aturan `@media (prefers-reduced-motion: reduce)` yang mematikan animasi serta membuat daftar tampil statis/wrap rapi.
- [ ] **Langkah 2:** Buat `TechStackMarquee.jsx` & `.css`: border atas & bawah `1px solid var(--border)`, efek fade kedua sisi memakai CSS `mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent)` agar otomatis mulus di tema terang maupun gelap, dan gandakan track daftar (track duplikat diberi `aria-hidden="true"` agar pembaca layar tidak membacanya dua kali).
- [ ] **Langkah 3 (Cara Mengecek):**
  - Amati satu siklus penuh `25 detik` → transisi kembali ke awal harus mulus tanpa lompatan atau celah kosong.
  - Hover kursor ke marquee di desktop → animasi berhenti; geser kursor keluar → animasi lanjut dari posisi terakhir.
  - Uji di `360px` (simulasi touch) → tidak menyebabkan horizontal scroll pada halaman dan ketukan sentuh tidak membuat marquee macet permanen.
  - Aktifkan `prefers-reduced-motion: reduce` → marquee diam dan seluruh 7 teknologi tetap terlihat lengkap.
  - Jalankan `npm run build` → sukses, console bersih.

---

### Tahap 7: Section Dua Folder & Animasi Hover (F3)

**Fitur PRD dicakup:** **F3** (Dua folder: Proyek (4) & Sertifikat & Pendidikan (2); lapisan belakang `--folder-back`, 2–3 pratinjau WebP lazy-load menyembul naik `12px` dengan spring saat hover, lapisan depan `--folder`, radius `16px`, judul, tombol panah, teks `"Klik untuk melihat"` ikut bahasa; 1 kolom di mobile `360px`).

**Files:**

- Create: `src/components/FolderSection/FolderSection.jsx`, `src/components/FolderSection/FolderCard.jsx`, `src/components/FolderSection/FolderSection.css`
- Modify: `src/App.jsx`

**Interfaces:**

- Consumes: `useI18n`, `Icons`, `src/data/projects.js`, `src/data/certificates.js`
- Produces:
  - `<FolderSection onOpenFolder={(folderId, triggerEl) => void} />` (`folderId: 'projects' | 'certificates'`, `triggerEl` disimpan untuk mengembalikan fokus saat modal tutup)

- [ ] **Langkah 1:** Buat `FolderCard.jsx` sebagai `<button type="button">` aksesibel dengan struktur berlapis: lapisan belakang (`--folder-back`), 2–3 kartu pratinjau (`<img src="...webp" loading="lazy" decoding="async" />`) yang menyembul dan dianimasikan naik `y: -12` dengan spring saat pointer hover (dibatasi pada perangkat hover-capable) atau fokus keyboard, serta lapisan depan (`--folder`, radius `16px`) berisi judul folder, jumlah item, tombol panah, dan teks `"Klik untuk melihat"` / terjemahan EN.
- [ ] **Langkah 2:** Buat `FolderSection.jsx` & `.css`: grid 2 kolom sejajar di desktop, berubah menjadi 1 kolom di mobile (`< 640px`).
- [ ] **Langkah 3 (Cara Mengecek):**
  - Desktop (`1280px`): 2 folder tampil berdampingan; Hover pada tiap folder → pratinjau naik `12px` secara spring dan kembali saat hover lepas.
  - Mobile (`360px`): 2 folder tersusun 1 kolom rapi tanpa overflow.
  - Cek di DevTools Elements/Network: gambar memakai `.webp` dan memiliki atribut `loading="lazy"`.
  - Toggle tema terang/gelap dan bahasa ID/EN → warna `--folder`/`--folder-back` dan teks `"Klik untuk melihat"` ikut berubah.
  - Jalankan `npm run build` → sukses, console bersih.

---

### Tahap 8: Modal Grid Kartu, Focus Trap, & Tutup Modal (F4, F6)

**Fitur PRD dicakup:** **F4** (Klik folder membuka pop-up maks `800px`, tinggi maks `85vh`, scrollable, `AnimatePresence` fade + scale `0.96→1`, grid kartu 2 kolom desktop / 1 kolom mobile), **F6** (Tutup dengan tombol X, klik latar, atau `Esc`), **Non-fungsional** (Lenis nonaktif saat modal terbuka, focus trap di dalam modal, fokus kembali ke folder asal saat ditutup).

**Files:**

- Create: `src/hooks/useFocusTrap.js`
- Create: `src/components/FolderModal/FolderModal.jsx`, `src/components/FolderModal/ProjectGrid.jsx`, `src/components/FolderModal/FolderModal.css`
- Modify: `src/App.jsx`

**Interfaces:**

- Consumes: `useI18n`, `useFocusTrap`, `useLenis` (`disabled` saat modal aktif), `Icons`, `src/data/projects.js`, `src/data/certificates.js`
- Produces:
  - `useFocusTrap(containerRef, isOpen, onReturnFocus)`
  - `<FolderModal activeFolder={null | 'projects' | 'certificates'} items={Array} onClose={() => void} />`
  - `<ProjectGrid items={Array} onSelectItem={(id) => void} />` (sudah menyiapkan `layoutId={`project-${item.id}`}` dan `layoutId={`project-image-${item.id}`}` untuk Tahap 9)

- [ ] **Langkah 1:** Buat `useFocusTrap.js`: saat modal terbuka, fokus otomatis dipindahkan ke dalam dialog (tombol X atau kontainer dialog), `Tab`/`Shift+Tab` berputar hanya di elemen focusable dalam modal, dan saat modal ditutup fokus kembali ke tombol folder pemicu asal.
- [ ] **Langkah 2:** Buat `FolderModal.jsx` dengan `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, overlay `--overlay`, kontainer modal maks `800px` dan tinggi maks `85vh` (`overflow-y: auto`, atribut `data-lenis-prevent`, prop `layoutScroll`), animasi `AnimatePresence` (backdrop fade + panel fade & scale `0.96 → 1`), tombol tutup `X`, klik backdrop untuk tutup, dan listener `Escape`.
- [ ] **Langkah 3:** Buat `ProjectGrid.jsx` (2 kolom desktop, 1 kolom mobile) menampilkan 4 kartu saat folder Proyek dibuka dan 2 kartu saat folder Sertifikat & Pendidikan dibuka.
- [ ] **Langkah 4:** Hubungkan status `isModalOpen` di `App.jsx` ke `useLenis({ disabled: isModalOpen || reducedMotion })` dan kunci scroll `body`.
- [ ] **Langkah 5 (Cara Mengecek):**
  - Klik folder Proyek → modal terbuka halus menampilkan 4 kartu; klik folder Sertifikat & Pendidikan → menampilkan 2 kartu.
  - Coba scroll saat modal terbuka → hanya isi modal yang bergulir, halaman di belakang tetap diam (Lenis tidak bergerak).
  - Tutup modal melalui 3 cara (tombol X, klik area latar gelap, tekan `Esc`) → setiap cara menutup modal mulus dan mengembalikan fokus ke folder yang sebelumnya diklik.
  - Uji `Tab` dan `Shift+Tab` berulang kali di dalam modal → fokus tidak pernah keluar ke elemen halaman belakang.
  - Uji di `360px` → grid dalam modal 1 kolom, bisa di-scroll sampai bawah tanpa terpotong.
  - Jalankan `npm run build` → sukses, console bersih.

---

### Tahap 9: Shared Element Detail Proyek (F5), Esc 2-Tahap (F6), & Audit Akhir Menyeluruh

**Fitur PRD dicakup:** **F5** (Klik satu proyek: kartu membesar dengan shared element `layoutId` `project-{id}` dan `project-image-{id}`, spring stiffness `300`, damping `30`, menampilkan gambar, judul, deskripsi, peran, teknologi, dan link demo/GitHub; tombol Kembali mengecilkan kartu ke posisi asal di grid), **F6** (`Esc` di tampilan detail kembali ke grid dulu, `Esc` kedua menutup modal), serta verifikasi akhir F1–F12 + seluruh non-fungsional.

**Files:**

- Create: `src/components/FolderModal/ProjectDetail.jsx`
- Modify: `src/components/FolderModal/FolderModal.jsx`, `src/components/FolderModal/ProjectGrid.jsx`, `src/components/FolderModal/FolderModal.css`

**Interfaces:**

- Consumes: `useI18n`, `Icons`, `motion/react` (`LayoutGroup`, `motion`)
- Produces:
  - `<ProjectDetail item={object} onBack={() => void} />`
  - Shared transition spec: `layoutId={`project-${item.id}`}`, `layoutId={`project-image-${item.id}`}`, `transition={{ type: 'spring', stiffness: 300, damping: 30 }}`

- [ ] **Langkah 1:** Buat `ProjectDetail.jsx` dengan `motion.article` ber-`layoutId={`project-${item.id}`}` (`style={{ borderRadius: 12 }}`), wadah gambar `motion.div` ber-`layoutId={`project-image-${item.id}`}` dengan rasio konsisten (`aspect-ratio: 16 / 10`), tombol Kembali di bagian atas, serta konten lengkap: judul, deskripsi (ID/EN), peran (placeholder), daftar pill teknologi (placeholder), dan tombol link Demo / GitHub (placeholder).
- [ ] **Langkah 2:** Perbarui `FolderModal.jsx`: bungkus konten modal dengan `<LayoutGroup>`, kelola state `selectedItemId` (`null | string`), render secara eksklusif (`selectedItem ? <ProjectDetail /> : <ProjectGrid />`) agar tidak terjadi duplikasi `layoutId` aktif bersamaan. Perbarui handler `Esc`: jika `selectedItemId !== null`, set `selectedItemId = null` (kembali ke grid dan kembalikan fokus ke kartu terkait); jika `selectedItemId === null`, panggil `onClose()`. Reset `selectedItemId` menjadi `null` saat modal ditutup.
- [ ] **Langkah 3 (Cara Mengecek — F5 & F6):**
  - Buka folder Proyek, klik tiap kartu (1 s/d 4) → kartu membesar halus menjadi tampilan detail, gambar tidak gepeng, sudut radius mulus.
  - Klik tombol Kembali → kartu mengecil tepat ke posisi asalnya di grid.
  - Buka detail proyek lalu tekan `Esc` sekali → kembali ke grid (modal masih terbuka); tekan `Esc` sekali lagi → modal tertutup dan fokus kembali ke folder Proyek.
  - Uji skenario scroll modal ke bawah lalu klik kartu terakhir, serta klik buka-tutup cepat → tidak ada glitch layout atau error console.
- [ ] **Langkah 4 (Audit Akhir Menyeluruh):**
  - Uji lengkap **F1–F12** di browser desktop (`1280px`) dan mobile (`360px`).
  - Uji navigasi **keyboard-only** dari atas hingga bawah halaman + masuk/keluar modal & detail.
  - Uji **Light & Dark mode** pada seluruh 7 section, TopBar, Folder, Grid, dan Detail.
  - Uji **ID & EN** memastikan tidak ada teks yang tertinggal bahasa sebelumnya (termasuk bio, pop-up, tombol Kembali, "Klik untuk melihat").
  - Uji **`prefers-reduced-motion: reduce`** pada seluruh fitur (F1, F2, F3, F4/F5, F7, F8, Lenis).
  - Jalankan `npm run build` → sukses tanpa error/warning, cek preview build (`npm run preview`) dan pastikan console browser 0 error/warning.

---

## 5. Risiko Teknis dan Mitigasi

### 1. Risiko Shared Element (`layoutId`) di Dalam Modal (F5)

- **Masalah potensial:**
  1. _Scale distortion_: gambar menjadi gepeng/melar dan `border-radius` ikut terdistorsi saat morphing dari kartu grid ke tampilan detail.
  2. _Duplikasi `layoutId`_: jika `ProjectGrid` dan `ProjectDetail` sempat ter-mount bersamaan (misalnya karena transisi keluar `AnimatePresence`), animasi shared element akan melompat atau rusak.
  3. _Offset scroll modal_: saat pengguna menggulir grid di dalam modal sebelum mengklik kartu, proyeksi koordinat `layoutId` bisa meleset jika kontainer scrollable tidak diberi tahu ke Motion.
  4. _Fokus keyboard hilang_ setelah keluar dari tampilan detail kembali ke grid.
- **Mitigasi:**
  - Bungkus konten modal dalam `<LayoutGroup>` dan tambahkan prop `layoutScroll` pada kontainer modal yang memiliki `overflow-y: auto`.
  - Render `ProjectGrid` dan `ProjectDetail` secara **saling eksklusif** (tanpa overlap mount pada `layoutId` yang sama).
  - Tetapkan `style={{ borderRadius: 12 }}` langsung pada elemen `motion` (bukan hanya di CSS class) agar Motion mengkompensasi skala sudut, serta gunakan `aspect-ratio` yang konsisten pada wadah `project-image-{id}` dengan `object-fit: cover`.
  - Simpan `lastSelectedId` agar saat kembali dari detail ke grid, fokus keyboard diarahkan kembali ke kartu proyek tersebut.

### 2. Risiko Animasi Scroll Timeline (F1) & Konflik dengan Lenis

- **Masalah potensial:**
  1. _Jitter / desinkronisasi_ antara Lenis dan `useScroll` jika scroll tidak menggunakan native window scroll atau ada loop `requestAnimationFrame` ganda yang tidak dibersihkan.
  2. _Reflow setiap frame_ jika panjang garis timeline dianimasikan menggunakan `height` alih-alih `transform: scaleY`.
  3. _Arah scroll satu arah saja_: memakai `whileInView` dengan `once: true` akan melanggar kebutuhan F1 bahwa timeline harus merespons **dua arah** (turun & naik).
  4. _Scroll halaman belakang bocor saat modal terbuka_: Lenis tetap menangkap event wheel/touch saat modal tampil, atau memblokir scroll internal di dalam modal.
  5. _Pergeseran posisi offset_ saat berganti bahasa (ID ↔ EN) yang mengubah tinggi paragraf Bio di atas timeline.
- **Mitigasi:**
  - Gunakan Lenis dalam mode default (tersinkronisasi dengan `window` scroll), matikan sepenuhnya saat `prefers-reduced-motion` aktif, panggil `lenis.stop()` saat modal terbuka (plus `data-lenis-prevent` pada kontainer modal), dan `lenis.start()` saat modal ditutup.
  - Animasi garis timeline hanya menyentuh properti GPU-composited `transform: scaleY(...)` dengan `transform-origin: top`.
  - Status solid titik dan kemunculan item diturunkan dari nilai `smoothProgress` (`useScroll` + `useSpring`) secara reaktif sehingga otomatis bekerja dua arah.

### 3. Risiko Performa & UX Mobile (`360px` & Layar Sentuh)

- **Masalah potensial:**
  1. _Re-render berat pada Avatar Wajah (F8)_: memanggil `useState` di setiap `mousemove`/`touchmove` akan memicu 60–120 render React/detik dan membuat scroll mobile patah.
  2. _Biaya GPU `backdrop-filter: blur()`_: blur pada overlay layar penuh sering menurunkan FPS di perangkat mobile kelas bawah.
  3. _Sticky `:hover` di layar sentuh_: mengetuk folder (F3) atau marquee (F2) di mobile bisa membuat state `:hover` menempel terus sehingga marquee berhenti permanen atau gambar folder tidak turun lagi.
  4. _Overflow horizontal pada `360px`_: track marquee (F2), pratinjau folder (F3), atau 4 tombol Bar Atas (F7) berpotensi membuat halaman melebar melampaui `360px`.
  5. _FOUC & CLS_: layar berkedip tema terang sebelum masuk tema gelap saat reload, atau layout melompat saat gambar WebP selesai dimuat.
- **Mitigasi:**
  - Gerakkan pupil `FaceAvatar` murni lewat `useMotionValue` + `useSpring` (0 re-render React), pasang listener pointer dengan `{ passive: true }`, dan bersihkan listener saat unmount atau reduced motion.
  - Terapkan `backdrop-filter: blur(10px)` hanya pada Bar Atas (`64px`), sedangkan backdrop modal cukup menggunakan warna `--overlay` tanpa blur layar penuh.
  - Bungkus efek hover marquee dan folder dalam `@media (hover: hover) and (pointer: fine)` agar tidak pernah macet di perangkat sentuh.
  - Terapkan `overflow-x: clip` pada wrapper halaman/marquee, ukuran eksplisit (`width`/`height` atau `aspect-ratio`) pada seluruh gambar WebP ber-`loading="lazy"`, serta inline script anti-FOUC di `<head>` `index.html`.

  ### Tahap 4: Deploy ke Vercel & Tes Live

**Files:**

- Create: `vercel.json`

- [ ] **Step 1: Tambah SPA rewrite di `vercel.json` & verifikasi build bersih**
  - Buat `vercel.json` dengan rewrite `/(.*)` -> `/index.html` agar buka/refresh langsung di `/about` tidak mengembalikan 404.
  - Jalankan `npm run build` -> pastikan 0 error dan folder `dist/` terbentuk bersih.
- [ ] **Step 2: Push ke GitHub & Deploy ke Vercel**
  - Inisialisasi git (`git init`) jika belum ada, pastikan `.gitignore` mengabaikan `node_modules/` dan `dist/`.
  - Hubungkan repo ke Vercel (Framework Preset: Vite, Build Command: `npm run build`, Output Directory: `dist`).
- [ ] **Step 3: Smoke test di URL produksi (desktop & HP fisik)**
  - Tes Game #1 (orb) dan Game #2 (Match my tech stack) di layar sentuh HP asli (orb bisa diambil, kartu bisa dibalik, halaman tetap bisa di-scroll di luar arena).
  - Tes buka langsung & refresh halaman `/about` di URL live.
  - Tes buka semua link eksternal (GitHub, LinkedIn, Instagram, email, CV) dan preview Open Graph.
