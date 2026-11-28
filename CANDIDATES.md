# CANDIDATES — best-national-statistics-site-20261126-0539

## Candidate 1: NusaStat — Portal Statistik Indonesia

Situs statistik nasional orisinal berbahasa Indonesia, vanilla JS/CSS tanpa
framework, tanpa network request. Sembilan halaman (Beranda, Penduduk, Ekonomi,
Tenaga Kerja, Kemiskinan, Perdagangan, Provinsi, Metodologi, Unduh Data) dengan
angka asli BPS 2024/2025 — penduduk 281,60 juta, PDB Rp22.139 triliun tumbuh
5,03%, inflasi 1,57%, TPT 4,76%, kemiskinan 8,47%, IPM 75,02, ekspor US$264,70
miliar — tiap angka disertai sumber dan tahunnya.

Fitur yang bekerja: pilih tahun ekonomi, toggle bagan batang/garis, cari +
urutkan tabel 20 provinsi, tab kota/desa kemiskinan, unduh 6 CSV. Bagan SVG
murni (batang, garis, donat). Semua angka dihitung dari data.

Verifikasi: main.ts 2x byte-identik; dossier 583.737 byte; first load 7 file,
18.943 byte gzip-9; 0 URL absolut yang dimuat; 0 console error / 0 request
eksternal (CDP); sweep 9 rute 0 exception; 4 screenshot render asli
(3 desktop 1280×800 + 1 HP 390×844, semua < 256 KiB).

Judul submit yang disarankan: "NusaStat: 281,6 Juta Penduduk, 5,03% Tumbuh,
38 Provinsi — Portal Statistik Indonesia".
