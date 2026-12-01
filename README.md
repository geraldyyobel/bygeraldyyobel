# Geraldy Yobel — Portfolio

React, TypeScript, Vite, dan Tailwind CSS. Produksi: https://gydev.my.id/.

## Konten statis

Konten publik dipindahkan dari Supabase produksi pada 1 Desember 2026 ke
`src/content/site.json`. Website membaca file ini saat build, tanpa koneksi
database, API key, atau proses keep-alive.

Snapshot mencakup hero, 7 proyek, 3 layanan, 2 pengalaman, 6 FAQ, profil,
kontak, pengaturan visibilitas, 3 tautan sosial, dan favicon. Urutan, teks,
tautan, dan pengaturan visibilitas dipertahankan dari produksi.

Gambar yang sebelumnya berupa data URI disimpan sebagai berkas identik di
`public/images/content/`. Gambar dari ImageKit, Postimages, dan penyedia
lain masih menggunakan URL aslinya dan membutuhkan layanan tersebut.

## Mengubah konten

1. Edit bagian yang sesuai di `src/content/site.json`: `heroContent`,
   `projectsContent`, `servicesContent`, `experiencesContent`, `faqsContent`,
   `aboutContent`, `contactContent`, `sectionVisibility`, `socialLinks`,
   dan `siteConfig`.
2. Tambahkan gambar lokal ke `public/images/content/`, lalu gunakan URL
   seperti `/images/content/foto.jpg` di JSON.
3. Jalankan `npm run lint` dan `npm run build`.
4. Commit dan push ke branch `main` untuk memicu deployment produksi Vercel.

Urutan array menentukan urutan tampilan. `isVisible`, `isEnabled`, dan
`sectionVisibility` mempertahankan perilaku visibilitas komponen yang ada.
File konten dan aset bersifat publik; jangan masukkan password atau API key.

## Editor admin

Buka `/#admin` untuk mengedit seluruh konten, gambar, urutan, dan visibilitas.
Editor ini tidak menggunakan Supabase atau layanan tambahan.

1. Ubah konten di tab yang sesuai.
2. Gunakan **Terapkan ke Pratinjau** atau **Lihat Pratinjau** untuk mengecek
   tampilannya di browser saat ini.
3. Klik **Unduh site.json**. Ekspor mencakup semua bagian dan semua perubahan
   terbaru di editor, termasuk bagian yang belum diterapkan ke pratinjau.
4. Ganti `src/content/site.json` di GitHub dengan file unduhan, commit ke `main`,
   dan tunggu deployment Vercel selesai.

Draf hanya bertahan selama halaman terbuka. Muat ulang halaman mengembalikan
versi terpublikasi, jadi unduh JSON sebelum menutup atau memuat ulang halaman.
Gambar unggahan editor disertakan di JSON sebagai data URI; gambar lokal yang
sudah ada tetap merujuk ke `public/images/content/`.

Editor tidak memiliki akses tulis ke GitHub atau website produksi. Tidak ada
login semu `admin/admin`: siapa pun dapat membuat pratinjau lokal dari konten
publik, tetapi hanya pengguna dengan akses GitHub yang bisa mempublikasikan
perubahan. Tidak ada password atau token GitHub yang disimpan di browser.

Data di Supabase tidak diubah atau dihapus oleh migrasi ini.
`supabase-schema.sql` hanya arsip struktur lama dan tidak diperlukan untuk
menjalankan website.

## Pengembangan

```sh
npm ci
npm run dev
```

Tidak diperlukan environment variable untuk menampilkan portofolio.

## Vercel

- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Production branch: `main`

`VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` tidak lagi digunakan.
Tidak diperlukan perubahan pada database atau pengaturan Vercel.

Kontak: geraldyyobel17@gmail.com
