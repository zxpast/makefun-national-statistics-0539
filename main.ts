// NusaStat — program penyerahan entri (Node 22, stdlib saja).
//
// Menyalin situs di app/ beserta screenshots/ dari samping berkas ini ke
// direktori keluaran, lalu menulis /output/dossier.json dengan pustaka
// make.fun yang divendor. Di luar grader, MAKEFUN_OUTPUT_DIR menggantikan
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Jalannya deterministik: dua kali jalan menulis byte yang sama. Isi direktori
// keluaran dibersihkan dulu (isinya saja, bukan direktorinya sendiri) supaya
// berkas lama tidak terbawa ke penyerahan.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function emptyDirectoryContents(dir) {
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function copyFolder(source, target) {
  mkdirSync(target, { recursive: true });
  cpSync(source, target, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
emptyDirectoryContents(outputDir);
copyFolder(join(repoRoot, 'app'), join(outputDir, 'app'));
if (existsSync(join(repoRoot, 'screenshots'))) {
  copyFolder(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'));
}

// Batas scorer: teks dossier paling banyak 160 KiB, paling banyak 4
// screenshot @ 256 KiB, app/ paling banyak 993 berkas / 16 MiB.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
