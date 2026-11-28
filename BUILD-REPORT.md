# BUILD-REPORT — NusaStat (best-national-statistics-site-20261126-0539)

Portal statistik nasional Indonesia orisinal berbahasa Indonesia ("NusaStat"),
dibangun fresh di sesi ini (sesi dimulai 28 Nov ~22:15 WIB, setelah opening
26 Nov 12:39 WIB). Repo rencana: zxpast/makefun-national-statistics-0539 —
BELUM di-push (gh belum tentu login); JANGAN bundle/submit dari sesi ini
(urusan top-level agent).

## Verifikasi PATEN MEMORI 100% (pembacaan langsung sebelum menulis satu baris)

| # | Yang dibaca (tool read langsung) | Isi yang dipakai |
|---|---|---|
| 1 | `~/MEMORY.md` | Acuan utama make.fun, PATEN 100% (28 Nov), 10 gate icantcodefyi (G-SEL-1/2/3, G-TIT-1, G-EVI-1), G-13 evidence-in-artifact, P3 (teks krusial ≥16px), X-CHECK angka ganda |
| 2 | `~/workspace/custom-skills/makefun-pipeline/SKILL.md` (§20 + P1–P16, G0–G8) | Gate seleksi + checklist pre-submit; pola judul berangka (G-TIT-1) dan bukti rekor di entri (G-EVI-1) |
| 3 | `entries/best-household-budget-site-20261126-1457-run-20261126/BUILD-REPORT.md` + `CANDIDATES.md` | Pola terbukti keluarga kompetisi ini: situs statis + main.ts + screenshot CDP + dossier; jebakan submit dispatch + localStorage |
| 4 | Kit `RULES.txt` (422 baris, 120.323 byte, dibaca penuh) + `competition.yaml` (dibaca penuh) | Blind rounds (4 ronde, final di deadline), judge GLM-5.3-flash 2v2 atas screenshot + outline, gate 5 baris, transcript gate, payout 1st–10th $5 |

## Isi situs (app/, vanilla JS/CSS, tanpa framework, tanpa network)

| File | Tugas |
|---|---|
| `app/index.html` | Kerangka: header + nav 9 rute + footer |
| `app/style.css` | Seluruh gaya (navy/teal/emas di kertas hangat, serif judul) |
| `app/data.js` | Semua angka BPS 2024/2025 + sumber/tahun tiap deret |
| `app/format.js` | Format angka Indonesia + unduh CSV via Blob |
| `app/charts.js` | Grafik batang/garis/donat SVG murni |
| `app/views.js` | 9 halaman: Beranda, Penduduk, Ekonomi, Tenaga Kerja, Kemiskinan, Perdagangan, Provinsi, Metodologi, Unduh Data |
| `app/main.js` | Router hash + semua interaksi |

Angka kunci (semua bersumber BPS, tahun dicantumkan di halaman): penduduk
281,60 juta (2024); PDB Rp22.139 triliun, tumbuh 5,03%; inflasi 1,57%;
TPT 4,76% (Feb 2025); kemiskinan 8,47% / 23,85 juta (Mar 2025); IPM 75,02;
ekspor US$264,70 miliar, surplus US$31,04 miliar; 38 provinsi, 514 kab/kota.

Fitur yang benar-benar bekerja (terverifikasi via CDP): pilih tahun ekonomi
2020–2024 (kartu + sorot emas bagan ikut berubah), toggle bagan batang/garis,
cari provinsi, urutkan tabel provinsi per kolom, tab kota/desa kemiskinan,
unduh 6 CSV. Semua angka dihitung dari data; tidak ada placeholder.

## Verifikasi

- `main.ts` 2x ke dir berbeda: **IDENTIK** (`diff -r` kosong, run final).
- Dossier terbit: `dossier.json` **583.737 byte** (< 1,5 MiB).
- First load: **7 file, 18.943 byte gzip-9** (55.836 raw); `import()` kemudian: 0.
- URL absolut di source app/: **0** yang dimuat (satu-satunya string `http://`
  adalah namespace `xmlns` di dalam favicon SVG `data:` URI — bukan referensi muatan).
- CDP (Chromium Playwright 1148, headless, driver CDP stdlib-only
  `/tmp/shots-nusastat.mjs`): **0 console error, 0 failed request,
  0 request eksternal, 0 respons HTTP ≥400** (setelah favicon `data:` ditambah).
- Sweep 9 rute: semua h1 tampil (Beranda, Penduduk, Ekonomi, Tenaga Kerja,
  Kemiskinan, Perdagangan, Provinsi, Metodologi, Unduh Data), **0 exception**.
- Cek interaksi: tahun 2024→2021 mengubah kartu KPI; cari "bali" → 1 baris
  (Bali); urut nama → baris pertama Aceh; toggle garis → SVG `linepath` tampil;
  tab desa → panel "11,08% penduduk miskin di perdesaan"; unduh CSV penduduk →
  status "7 baris mulai diunduh".

## Screenshot (render asli di Chromium, JPEG q82)

| File | Ukuran | Dimensi |
|---|---|---|
| `screenshots/1-beranda.jpg` (cover) | 135.250 byte | 1280×800 |
| `screenshots/2-ekonomi.jpg` | 97.624 byte | 1280×800 |
| `screenshots/3-provinsi.jpg` | 97.993 byte | 1280×800 |
| `screenshots/4-phone.jpg` | 62.487 byte | 390×844 |

Semua < 256 KiB, sisi panjang ≤ 1280, sisi pendek ≥ 360.

## Bug yang ditemukan & diperbaiki (jujur dicatat)

1. `views.js` memanggil `p.umur` padahal kunci di `data.js` adalah `umur2024` —
   halaman Penduduk melempar TypeError saat render (tertangkap CDP +
   smoke test Node semua view). Diperbaiki ke `p.umur2024`.
2. `viewEkonomi` rapuh bila tahun tidak ditemukan (`.find()` → undefined).
   Diperbaiki: fallback ke tahun terakhir + normalisasi `tahun`.
3. Screenshot HP pertama 780×1688 (DSF 2) — melanggar batas sisi panjang
   ≤1280. Diambil ulang DSF 1 → 390×844.
4. Favicon 404 (satu-satunya respons ≥400) — ditambah favicon SVG `data:` URI.
5. `cdp-report.json` sempat tertulis ke `screenshots/` sehingga `main.ts`
   menolak (5 berkas > maks 4) — dipindah ke root entri; `main.ts` lalu lolos.

## Catatan / blocker

- `/opt/meta-chromium/chrome` TIDAK bisa jalan di VM ini (kebijakan WebGL) —
  screenshot memakai Chromium Playwright
  `~/.cache/ms-playwright/chromium-1148/chrome-linux/chrome` via CDP
  (WebSocket bawaan Node 24, tanpa paket Playwright). Bukan blocker.
- `main.ts` + `serve.ts` + seluruh `app/` ditulis sendiri di sesi ini;
  `vendor/makefun-frontend.ts` + `LICENSE` disalin byte-identik dari kit
  (sha256 vendor 4c8da1c8…, LICENSE babfa6d8… — sama dengan kit).
- `cdp-report.json` di root entri (bukan bagian repo yang diserahkan —
  hapus/abaikan saat push; tidak ikut `main.ts` karena di luar app/,
  screenshots/, dan root yang disalin).
- Judul submit yang disarankan (G-TIT-1, ≥3 angka konkret): "NusaStat:
  281,6 Juta Penduduk, 5,03% Tumbuh, 38 Provinsi — Portal Statistik Indonesia".
- Server dev lokal (port 8091) sudah dimatikan setelah verifikasi.

## Commit

- Lihat `git log` (BUILD-REPORT.md ikut commit terakhir).
