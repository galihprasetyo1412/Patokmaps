# Catatan versi

Tanggal paket: 8 Desember 2026

| Berkas | Versi | Tayang di website? |
| --- | --- | --- |
| public/index.html (aplikasi Patok Maps) | 0.9.0 | Ya |
| public/desain/index.html (design system) | 0.9.0 | Opsional |
| public/desain/wireframe.html (wireframe interaktif) | 0.9.0 | Opsional |
| dokumen/patok-tokens.css dan patok-tokens.json | 0.9.0 | Tidak |
| dokumen/patok-project.schema.json, patok-project.js, contoh-proyek.patok | skema 1.0.0 | Tidak |

## Isi aplikasi versi 0.9.0

- Konversi koordinat satu titik (desimal, DMS, UTM) dengan dua cara: hasil langsung atau dengan tombol Konversi.
- Konversi massal dari CSV, TXT, dan Excel (.xlsx), dengan ekspor CSV, Excel, KML, GeoJSON, dan GPX.
- Datum WGS 84 / DGN95 dan ID74 (transformasi 7 atau 3 parameter ke WGS 84).
- Hitung luas dari koordinat atau berkas SHP, KML, KMZ, GeoJSON, GPX, ZIP; luas elipsoid dan luas bidang proyeksi.
- Pembaca proyeksi dari .prj: UTM, TM-3, Mercator, Lambert Conformal Conic, Albers, Cylindrical Equal Area, Equirectangular; pilihan sistem koordinat manual dan kode EPSG.
- Peta interaktif (Leaflet): peta dasar gratis, layer tambahan, layanan XYZ/WMS sendiri, ukur jarak, azimut, luas, titik, tabel koordinat.

## Belum ada

- Menyimpan dan membuka proyek .patok di aplikasi (skemanya sudah siap).
- Mode offline penuh (PWA), GPS lapangan, pembuat peta PDF dan PNG.
