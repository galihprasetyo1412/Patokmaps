# Paket siap unggah Patok Maps (versi 0.9.0, 8 Desember 2026)

Isi paket ini sudah tersusun untuk diunggah ke GitHub lalu Cloudflare Pages.

## Susunan

- public/index.html : aplikasi Patok Maps. Inilah yang tayang di patokmaps.web.id.
- public/desain/index.html : panduan design system (opsional, tidak diindeks mesin pencari).
- public/desain/wireframe.html : wireframe interaktif (opsional, tidak diindeks).
- public/_headers dan public/robots.txt : pengaturan situs. Jangan diganti namanya.
- dokumen/ : token desain, skema proyek, modul proyek, dan contoh proyek. Tidak tayang di website.
- CATATAN-VERSI.md : daftar versi tiap berkas.

## Cara memakai

1. Ekstrak ZIP ini di komputer.
2. Buat repositori GitHub bernama patokmaps, lalu unggah seluruh isi folder ini (public, dokumen, README.md, CATATAN-VERSI.md).
3. Di Cloudflare Pages, hubungkan repositori itu. Build command dikosongkan, Build output directory diisi public.
4. Tambahkan domain patokmaps.web.id di tab Custom domains.

Panduan lengkap beserta pengujian dan pemecahan masalah ada di dokumen Panduan menerapkan Patok Maps.
