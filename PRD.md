# PRD: Portfolio Heri Susilo

## Tujuan

Portfolio satu halaman agar perekrut cepat mengenal Heri, melihat proyek,
dan menghubunginya.

## Pengguna

Perekrut, calon pemberi magang, dan calon kolaborator.

## Stack

React + Vite (JavaScript), CSS biasa dengan variabel, Motion (`motion/react`),
Lenis. Tanpa backend; semua konten di `src/data/`.

## Urutan section

1. Header: avatar, nama, "Fullstack & Mobile Developer · Pekanbaru, Indonesia"
2. Bio: "I'm Heri, a Fullstack and Mobile Developer from Pekanbaru, Indonesia.
   I enjoy building apps that solve real-world needs."
   "I'm open to jobs, internships, or collaboration. Say hi." ("Say hi." jadi tautan `mailto:`)
   Intro (nama dan bio): blur reveal per kata (~1 detik total, sekali saja, untuk ID dan EN).
3. Connect with Me (ID: Terhubung dengan Saya): tiap item berupa ikon + angka dengan `aria-label` nama platform.
   - GitHub (`https://github.com/herii9`): followers otomatis dari `https://api.github.com/users/herii9`, cache 1 jam di `localStorage`. Jika gagal, pakai cache terakhir atau tampilkan `"GitHub"` saja.
   - Instagram: 326 followers (manual di `src/data/`, link placeholder sampai diisi).
   - LinkedIn: 49 connections (manual di `src/data/`, link placeholder sampai diisi).
   - Email: dihapus dari section ini.
4. Perjalanan: Teknik Informatika UNRI, Bangkit Academy, Magang Diskominfo
   Rokan Hulu
5. Tech Stack: Laravel, PHP, MySQL, Kotlin, React, Node.js, GitHub.
6. Dua folder: Proyek (4), Sertifikat (3)
7. Footer: nama, "Built with: React, Motion, Lenis"

## Fitur

F1. Garis timeline terisi mengikuti scroll (dua arah); titik menjadi solid
dan item muncul saat garis mencapainya.
F2. Tech stack berjalan ke samping tanpa putus dengan ikon tiap item. Saat di-hover (non-touch), item bersinar lembut sesuai warna logonya dan marquee berhenti sampai kursor keluar dari item tersebut.
F3. Folder: saat hover, gambar di dalamnya naik.
F4. Klik folder membuka pop-up berisi grid kartu dengan animasi zoom in dari posisi folder yang diklik, dan zoom out kembali ke folder saat ditutup.
F5. Klik satu proyek: kartu membesar (shared element) menjadi tampilan detail
berisi gambar, judul, deskripsi, peran, teknologi, dan link demo/GitHub.
Tombol Kembali mengecilkannya ke posisi asal di grid.
F6. Tutup dengan tombol X, klik latar, atau Esc (di detail: Esc kembali ke
grid dulu).

## F7. Bar atas

- Selalu tampil menempel di atas (`position: fixed`), ikon aksi terlihat sejak awal
- Tanpa garis batas; pakai blur tipis yang memudar ke bawah
- Konten halaman tidak boleh tertutup bar
- Kiri: avatar wajah baru muncul (fade + scale) setelah foto profil di header terlewati, dan hilang lagi saat foto terlihat
- Kanan: tema, resume, chat, bahasa (ID/EN)
- Klik avatar: kembali ke atas

## F8. Mata mengikuti mouse

- Pupil mengarah ke kursor dan tidak keluar dari bola mata
- Layar sentuh: mengikuti posisi sentuhan, lalu kembali ke tengah
- Reduced motion: mata diam di tengah

## F9. Tema terang dan gelap

- Awalnya mengikuti sistem, pilihan disimpan di localStorage
- Ikon bulan/matahari
- Animasi Circular Reveal (~500ms) melebar dari posisi tombol tema memakai View Transitions API; jika browser tidak mendukung atau reduced motion aktif, tema langsung berganti

## F10. Resume

- Membuka PDF di tab baru: `public/resume-id.pdf` atau `resume-en.pdf`
  sesuai bahasa

## F11. Chat

- Membuka email dengan subjek terisi

## F12. Bahasa ID/EN

- Semua teks, termasuk bio, pop-up, dan "Klik untuk melihat", berganti
- Teks disimpan di `src/i18n/id.json` dan `en.json`
- Default EN, pilihan disimpan, atribut `lang` ikut berubah

Bio ID: "Halo, saya Heri, Fullstack dan Mobile Developer dari Pekanbaru,
Indonesia. Saya senang membangun aplikasi yang menjawab kebutuhan nyata."
"Saya terbuka untuk kerja, magang, atau kolaborasi. Sapa saya." ("Sapa saya." jadi tautan `mailto:`)

## Data proyek

- Sistem SPK ISPO: Sistem pendukung keputusan SAW berbasis web untuk menilai kesiapan petani kelapa sawit skala kecil dalam memenuhi standar ISPO.
- Self Order Cafe: aplikasi pemesanan kafe berbasis web dengan layanan meja melalui pemindaian kode QR di meja.
- FreshFish: Aplikasi Android untuk mendeteksi kesegaran ikan dari foto kamera atau galeri melalui API prediksi Machine Learning.
- EyeWise: aplikasi Android yang dirancang untuk mendeteksi tanda-tanda kelelahan dari pemindaian mata pengguna.
  Peran, gambar, dan link: placeholder sampai diisi.

## Data Sertifikat

Item di folder Sertifikat juga memiliki tampilan detail shared element (judul, institusi, tanggal terbit, gambar, dan tautan jika ada):

- Bangkit Academy 2024 — Mobile Development (`cert-1.webp`) — Bangkit Academy (Google, GoTo, Traveloka), 10 Januari 2025.
- Database Programming with SQL (`cert-2.webp`) — Oracle Academy, 5 Juni 2024.
- Junior Web Developer / Pengembang Web Pratama (`cert-3.webp`) — BNSP · LSP Media Informatika, 19 Mei 2026.

## Non-fungsional

- Responsif mulai 360px; folder dan grid jadi 1 kolom di mobile
- Bisa dipakai dengan keyboard; fokus terkunci di pop-up dan kembali ke asal
- Menghormati prefers-reduced-motion
- Gambar WebP, lazy load

## Di luar cakupan

Game, heatmap GitHub, CMS, form kontak.

## Selesai jika

- F1 sampai F12 sudah dicoba di browser desktop dan mobile
- `npm run build` berhasil tanpa error dan console bersih
- Hasil kerja agent AI dicek dulu sebelum dinyatakan selesai
- Tidak ada teks placeholder saat dipublikasikan
