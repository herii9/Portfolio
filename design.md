# Design System

Acuan utama: frame Figma. Nilai di bawah diperkirakan dari screenshot.

## Warna

--bg: #FFFFFF
--text: #0A0A0A
--muted: #707070
--surface: #F5F5F5
--folder: #F0F0F0
--folder-back: #E0E0E0
--border: #E5E5E5
--overlay: rgba(0,0,0,0.45)

## Tipografi

Judul: "Source Serif 4". Teks: "Inter".
Nama 20px, judul section 24px, judul item 18px, isi 16px, kecil 13px.
Line height isi 1.5.

## Layout

Konten maks 640px, padding samping 32px (20px di mobile), di tengah.
Jarak antar-section 80px. Radius: kartu 12px, folder 16px, pill 999px.

## Komponen

- Avatar: lingkaran 48px di Header (foto profil, sementara placeholder "HS")
- Pill (`Connect with Me`): latar --surface, padding 6px 12px, ikon + angka, `aria-label` nama platform
- Timeline: garis 1px --border, isian --text, titik 8px
- Marquee: ikon + nama tiap teknologi, dibatasi garis atas-bawah, fade di kedua sisi
- Folder: lapisan belakang, 2-3 pratinjau menyembul, lapisan depan,
  judul, tombol panah, teks "Klik untuk melihat"
- Modal: maks 800px, tinggi maks 85vh, bisa di-scroll, tombol X

## Motion

- Intro (nama & bio): blur reveal per kata, total ~1 detik, sekali saja (ID & EN)
- Timeline: useScroll pada section + useSpring, garis pakai scaleY
- Section masuk: opacity 0→1, y 16→0, 0.4s, sekali saja
- Marquee: CSS keyframes linear 25s, daftar digandakan; saat item di-hover (non-touch), marquee berhenti sampai kursor keluar dari item dan item bersinar lembut sesuai warna logonya
- Tema: Circular Reveal ~500ms dari posisi tombol tema via View Transitions API (fallback langsung berganti jika tidak didukung atau reduced motion)
- Folder hover: gambar naik 12px, spring
- Modal: AnimatePresence, zoom in dari posisi folder yang diklik & zoom out kembali ke folder saat ditutup
- Shared element: layoutId `project-{id}` untuk kartu dan
  `project-image-{id}` untuk gambar; spring stiffness 300, damping 30
- Lenis: nonaktif saat modal terbuka dan saat reduced motion
- Reduced motion: <MotionConfig reducedMotion="user">, marquee diam,
  garis langsung terisi

## Tema gelap ([data-theme="dark"])

--bg: #0A0A0A
--text: #F5F5F5
--muted: #A3A3A3
--surface: #171717
--folder: #1C1C1C
--folder-back: #2A2A2A
--border: #262626
--overlay: rgba(0,0,0,0.7)

## Bar atas

Fixed (`position: fixed`), selalu tampil menempel di atas dengan ikon aksi terlihat sejak awal, tinggi 64px, tanpa garis batas (blur tipis memudar ke bawah), konten selebar 640px. Konten halaman diberi padding atas agar tidak tertutup bar.
Avatar wajah 32px di kiri muncul (fade + scale) setelah foto profil di header terlewati (`IntersectionObserver`) dan hilang lagi saat foto terlihat. Ikon 20px, area klik 40px, jarak 8px.

## Avatar wajah

Hanya dipakai di Bar atas (32px). SVG: kepala, dua mata, dua pupil. Posisi pupil dihitung dari sudut ke
kursor, jarak dibatasi 2px, digerakkan dengan useMotionValue + useSpring.
