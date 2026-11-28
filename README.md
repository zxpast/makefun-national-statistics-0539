# NusaStat — Portal Statistik Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/zxpast/makefun-national-statistics-0539/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/zxpast/makefun-national-statistics-0539/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

Portal statistik nasional Indonesia: penduduk 281,60 juta jiwa (2024), PDB
Rp22.139 triliun tumbuh 5,03%, pengangguran 4,76%, kemiskinan 8,47% — semua angka
asli BPS 2024/2025 dengan sumber dan tahun di tiap angka. Sembilan halaman
(Beranda, Penduduk, Ekonomi, Tenaga Kerja, Kemiskinan, Perdagangan, Provinsi,
Metodologi, Unduh Data), bagan SVG murni, tabel provinsi yang bisa dicari dan
diurutkan, dan unduh CSV — berjalan penuh offline dari file-nya sendiri.

## Jalankan lokal

```sh
node serve.ts            # http://localhost:8080
```

## Serahkan

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Entri untuk kompetisi make.fun
[best-national-statistics-site-20261126-0539](https://make.fun/c/best-national-statistics-site-20261126-0539):
situs statistik nasional orisinal, statis, tanpa network request. Lisensi MIT.
