// views.js — sembilan halaman situs. Setiap halaman menampilkan angka asli
// beserta sumber + tahunnya; tidak ada halaman kosong atau placeholder.
import { DATA } from './data.js';
import { fmtID, fmtJuta, fmtRp, fmtPersen, fmtUsd } from './format.js';
import { barChart, lineChart, donutChart } from './charts.js';

const BPS = 'Sumber: BPS';
const totalPenduduk = DATA.penduduk.total2024;

function kpi(value, label, desc, cls = '') {
  return `<div class="kpi ${cls}"><div class="v">${value}</div><div class="l">${label}</div><div class="d">${desc}</div></div>`;
}

function srcLine(text) {
  return `<span class="src">${text}</span>`;
}

function exploreCard(route, title, desc) {
  return `<div class="card"><h3>${title}</h3><p>${desc}</p><a href="#/${route}">Buka halaman →</a></div>`;
}

export function viewHome() {
  const top5 = DATA.provinsi.slice(0, 5).map((p) => ({
    label: p.nama.replace('Jawa ', 'Jawa\n').replace('Sumatera Utara', 'Sumut'),
    nilai: p.penduduk,
  }));
  return `
  <section class="hero">
    <div class="kicker">Indonesia &middot; Data resmi 2024&ndash;2025</div>
    <h1>Statistik Indonesia, satu tempat.</h1>
    <p>Portal statistik nasional: penduduk, ekonomi, tenaga kerja, kemiskinan,
    perdagangan dan provinsi — <strong>6 angka kunci, semua bersumber BPS 2024/2025</strong>,
    tiap angka disertai sumber dan tahunnya. Jelajahi lewat tautan di atas; semua
    halaman, bagan dan tombol di situs ini berfungsi.</p>
    <div class="stat-strip">
      <span class="pill"><b>281,60 juta</b> penduduk 2024</span>
      <span class="pill"><b>5,03%</b> tumbuh ekonomi 2024</span>
      <span class="pill"><b>38</b> provinsi</span>
      <span class="pill"><b>514</b> kabupaten/kota</span>
    </div>
  </section>
  <div class="kpis">
    ${kpi(fmtJuta(DATA.penduduk.total2024), 'Penduduk (2024)', 'Proyeksi pertengahan tahun. 2025: 284,44 juta.', 'gold')}
    ${kpi('Rp' + fmtID(DATA.ekonomi.pdb2024, 0) + ' T', 'PDB harga berlaku (2024)', 'Tumbuh 5,03% dibanding 2023.', 'navy')}
    ${kpi(fmtPersen(DATA.ekonomi.inflasi2024), 'Inflasi (Des 2024, yoy)', 'Terendah sejak 2020; 2022 sempat 5,51%.')}
    ${kpi(fmtPersen(DATA.tenagaKerja.tptFeb2025), 'Pengangguran (Feb 2025)', 'Tingkat Pengangguran Terbuka; Agu 2024: 4,91%.')}
    ${kpi(fmtPersen(DATA.kemiskinan.mar2025), 'Penduduk miskin (Mar 2025)', '23,85 juta orang; garis kemiskinan Rp609.160/kapita/bulan.', 'gold')}
    ${kpi(fmtID(DATA.pembangunan.ipm2024), 'Indeks Pembangunan Manusia (2024)', 'Naik dari 74,39 pada 2023; harapan hidup 74,15 tahun.', 'navy')}
  </div>
  <p>${srcLine(BPS + ' — Proyeksi Penduduk; Berita Resmi Statistik PDB, Inflasi, Sakernas dan Kemiskinan; IPM 2024.')}</p>
  <div class="grid2">
    <section class="chart"><h3>Pertumbuhan ekonomi 2020&ndash;2024</h3>
      <p class="cap">PDB tumbuh (% yoy). 2020 kontraksi pandemi, lalu pulih di atas 5% tiga tahun beruntun.</p>
      ${lineChart(DATA.ekonomi.pertumbuhan.map((d) => ({ label: String(d.tahun), nilai: d.nilai })), { unit: '%' })}
      ${srcLine(BPS + ', PDB 2020–2024.')}
    </section>
    <section class="chart"><h3>Lima provinsi terpadat, 2024</h3>
      <p class="cap">Penduduk (juta jiwa). Jawa Barat, Jawa Timur dan Jawa Tengah menampung 46,2% penduduk Indonesia.</p>
      ${barChart(top5, { unit: ' jt' })}
      ${srcLine(BPS + ', Proyeksi Penduduk 2024. <a href="#/provinsi">Lihat 20 provinsi →</a>')}
    </section>
  </div>
  <h2>Jelajahi statistiknya</h2>
  <div class="cards">
    ${exploreCard('penduduk', 'Penduduk', '281,60 juta jiwa, struktur umur, dan 20 provinsi terbesar — lengkap dengan bagan.')}
    ${exploreCard('ekonomi', 'Ekonomi', 'PDB Rp22.139 triliun, inflasi, dan pangsa 5 sektor terbesar tahun 2024.')}
    ${exploreCard('tenaga-kerja', 'Tenaga Kerja', 'TPT 4,76%, 153,05 juta angkatan kerja, dan UMP 2025 empat provinsi.')}
    ${exploreCard('kemiskinan', 'Kemiskinan', '8,47% penduduk miskin Maret 2025, garis kemiskinan, dan rasio gini 0,375.')}
    ${exploreCard('perdagangan', 'Perdagangan', 'Ekspor US$264,70 miliar, surplus US$31,04 miliar, dan 5 mitra dagang terbesar.')}
    ${exploreCard('provinsi', 'Provinsi', 'Tabel 20 provinsi yang bisa dicari dan diurutkan, lengkap dengan ibu kotanya.')}
  </div>
  <div class="notice"><strong>Tentang angka di situs ini.</strong> Setiap angka mencantumkan sumber
  dan tahunnya — misalnya “BPS, 2024”. Bila dua angka tampak berbeda, keduanya benar
  pada tahun dan definisinya masing-masing; lihat <a href="#/metodologi">Metodologi</a>
  untuk definisi tiap indikator.</div>`;
}

export function viewPenduduk(chartKind = 'batang') {
  const p = DATA.penduduk;
  const series = p.series.map((d) => ({ label: String(d.tahun), nilai: d.juta }));
  const chart = chartKind === 'garis'
    ? lineChart(series, { unit: ' jt', decimals: 2 })
    : barChart(series, { unit: ' jt', decimals: 2 });
  const umur = p.umur2024.map((u) => `
    <div class="bar-row"><span style="width:130px">${u.label}</span>
    <span class="bar-track"><span class="bar-fill" style="display:block;width:${u.persen}%"></span></span>
    <strong style="width:110px;text-align:right">${fmtJuta(u.juta, 1)} (${fmtPersen(u.persen, 1)})</strong></div>`).join('');
  return `
  <h1>Penduduk Indonesia</h1>
  <p class="lede">Indonesia adalah negara berpenduduk terbesar keempat di dunia. Halaman ini
  menyajikan jumlah, pertumbuhan, struktur umur, dan sebaran penduduk antarprovinsi.</p>
  <div class="kpis">
    ${kpi(fmtJuta(p.total2024), 'Penduduk 2024', 'Proyeksi pertengahan tahun BPS.', 'gold')}
    ${kpi(fmtJuta(p.total2025), 'Proyeksi 2025', 'Naik 2,84 juta dari 2024.', 'navy')}
    ${kpi(fmtPersen(p.lajuTumbuh2024), 'Laju tumbuh 2024', 'Per tahun; 2020–2024 rata-rata di bawah 1%.')}
    ${kpi(fmtID(p.kepadatan2024) + ' jiwa/km²', 'Kepadatan 2024', 'Luas daratan 1.916.907 km².' )}
    ${kpi(fmtJuta(p.laki2024), 'Laki-laki 2024', 'Rasio jenis kelamin 100,37.', '')}
    ${kpi(fmtJuta(p.perempuan2024), 'Perempuan 2024', '140,54 juta jiwa.', 'gold')}
  </div>
  <p>${srcLine(BPS + ' — Proyeksi Penduduk 2020–2025; Sensus Penduduk 2020 (270,20 juta).')}</p>
  <section class="chart"><h3>Jumlah penduduk 2020&ndash;2024</h3>
    <p class="cap">Juta jiwa. Pilih tampilan bagan:</p>
    <div class="controls" role="group" aria-label="Jenis bagan">
      <button class="btn ${chartKind === 'batang' ? '' : 'ghost'}" data-action="chart-kind" data-kind="batang" aria-pressed="${chartKind === 'batang'}">Batang</button>
      <button class="btn ${chartKind === 'garis' ? '' : 'ghost'}" data-action="chart-kind" data-kind="garis" aria-pressed="${chartKind === 'garis'}">Garis</button>
    </div>
    <div id="chart-penduduk">${chart}</div>
    ${srcLine(BPS + ', Proyeksi Penduduk; 2020 dari Sensus Penduduk 2020.')}
  </section>
  <h2>Struktur umur, 2024</h2>
  <div class="card">${umur}
  <p>Usia produktif (15–64 tahun) mencapai 68,7% — jendela bonus demografi Indonesia.
  ${srcLine(BPS + ', Proyeksi Penduduk 2024.')}</p></div>
  <h2>Provinsi terpadat</h2>
  <p>Lima provinsi teratas menampung 130,04 juta jiwa (46,2% penduduk).
  ${srcLine(BPS + ', Proyeksi Penduduk 2024. Tabel lengkap di <a href="#/provinsi">halaman Provinsi</a>.')}</p>`;
}

export function viewEkonomi(tahun = 2024) {
  const e = DATA.ekonomi;
  const last = e.pertumbuhan[e.pertumbuhan.length - 1].tahun;
  const tumbuh = e.pertumbuhan.find((d) => d.tahun === tahun) || e.pertumbuhan.find((d) => d.tahun === last);
  const pdbKap = e.pdbPerKapita.find((d) => d.tahun === tahun) || e.pdbPerKapita.find((d) => d.tahun === last);
  const infl = e.inflasi.find((d) => d.tahun === tahun) || e.inflasi.find((d) => d.tahun === last);
  tahun = tumbuh.tahun;
  const opts = e.pertumbuhan.map((d) =>
    `<option value="${d.tahun}" ${d.tahun === tahun ? 'selected' : ''}>${d.tahun}</option>`).join('');
  return `
  <h1>Ekonomi Indonesia</h1>
  <p class="lede">PDB, pertumbuhan, inflasi, dan struktur sektoral. Pilih tahun untuk melihat
  angka tahun itu — kartu dan bagan di bawah ikut berubah.</p>
  <div class="controls">
    <label for="tahun-ekonomi">Tahun:</label>
    <select id="tahun-ekonomi" data-action="tahun-ekonomi">${opts}</select>
    <span class="badge">Data BPS ${tahun}</span>
  </div>
  <div class="kpis" id="kpi-ekonomi">
    ${kpi(fmtPersen(tumbuh.nilai), 'Pertumbuhan ekonomi ' + tahun, 'PDB tumbuh (% yoy). 2024: 5,03%.', 'gold')}
    ${kpi('Rp' + fmtID(pdbKap.nilai, 1) + ' jt', 'PDB per kapita ' + tahun, 'Rupiah per orang per tahun.', 'navy')}
    ${kpi(fmtPersen(infl.nilai), 'Inflasi ' + tahun, 'Desember, year-on-year. 2024: 1,57%.')}
  </div>
  <p>${srcLine(BPS + ' — Berita Resmi Statistik PDB dan Inflasi ' + tahun + '.')}</p>
  <div class="grid2">
    <section class="chart"><h3>Pertumbuhan ekonomi 2020&ndash;2024</h3>
      <p class="cap">% yoy. Tahun yang Anda pilih (${tahun}) ditandai emas.</p>
      ${barChart(e.pertumbuhan.map((d) => ({ label: String(d.tahun), nilai: d.nilai })), { highlight: e.pertumbuhan.findIndex((d) => d.tahun === tahun) })}
      ${srcLine(BPS + ', PDB 2020–2024.')}
    </section>
    <section class="chart"><h3>PDB per kapita 2020&ndash;2024</h3>
      <p class="cap">Rp juta per orang. Naik Rp21,7 juta dalam empat tahun.</p>
      ${lineChart(e.pdbPerKapita.map((d) => ({ label: String(d.tahun), nilai: d.nilai })), { unit: ' jt Rp' })}
      ${srcLine(BPS + ', PDB per kapita 2020–2024.')}
    </section>
  </div>
  <h2>Struktur PDB menurut lapangan usaha, 2024</h2>
  <section class="chart">
    ${donutChart(e.sektor2024)}
    <p>Lima sektor terbesar menyumbang 61,91% PDB. Industri pengolahan tetap penopang
    utama; pertanian masih 12,09% meski pangsanya terus menyusut.
    ${srcLine(BPS + ', PDB menurut lapangan usaha 2024 (harga berlaku).')}</p>
  </section>
  <h2>Inflasi 2020&ndash;2024</h2>
  <section class="chart">
    ${lineChart(e.inflasi.map((d) => ({ label: String(d.tahun), nilai: d.nilai })), { unit: '%' })}
    <p>Inflasi melonjak ke 5,51% pada 2022 (kenaikan harga BBM bersubsidi), lalu turun
    ke 1,57% pada 2024 — terendah dalam lima tahun.
    ${srcLine(BPS + ', Indeks Harga Konsumen, Desember tiap tahun (yoy).')}</p>
  </section>
  <div class="callout"><strong>Catatan.</strong> Cadangan devisa akhir 2024: <strong>US$155,7 miliar</strong>
  (Bank Indonesia). Pulau Jawa menyumbang sekitar 57% PDB nasional (BPS, 2024).
  ${srcLine('Sumber: Bank Indonesia, Statistik Ekonomi dan Keuangan; BPS, 2024.')}</div>`;
}

export function viewTenagaKerja() {
  const t = DATA.tenagaKerja;
  const ump = t.ump2025.map((u) => `<tr><td>${u.provinsi}</td><td class="num">${fmtRp(u.rupiah)}</td></tr>`).join('');
  return `
  <h1>Tenaga Kerja</h1>
  <p class="lede">Angkatan kerja, pengangguran, dan upah minimum. Data dari Survei Angkatan Kerja
  Nasional (Sakernas) BPS dan keputusan gubernur tentang UMP.</p>
  <div class="kpis">
    ${kpi(fmtPersen(t.tptFeb2025), 'Pengangguran (Feb 2025)', 'Tingkat Pengangguran Terbuka.', 'gold')}
    ${kpi(fmtJuta(t.angkatanKerjaFeb2025), 'Angkatan kerja (Feb 2025)', 'Dari 153,05 juta, 145,77 juta bekerja.', 'navy')}
    ${kpi(fmtJuta(t.penganggurFeb2025), 'Penganggur (Feb 2025)', '7,28 juta orang mencari kerja.')}
    ${kpi(fmtPersen(t.formalFeb2025, 1), 'Pekerja formal (Feb 2025)', 'Sisanya 59,4% bekerja informal.')}
  </div>
  <p>${srcLine(BPS + ' — Sakernas Februari 2025.')}</p>
  <section class="chart"><h3>Tingkat Pengangguran Terbuka, Agustus 2020&ndash;2024</h3>
    <p class="cap">% angkatan kerja. Turun 2,16 poin sejak puncak pandemi 2020.</p>
    ${lineChart(t.tptSeries.map((d) => ({ label: String(d.tahun), nilai: d.nilai })), { unit: '%' })}
    ${srcLine(BPS + ', Sakernas Agustus 2020–2024; Februari 2025: 4,76%.')}
  </section>
  <h2>Upah Minimum Provinsi (UMP) 2025</h2>
  <p>UMP tertinggi 2025: DKI Jakarta Rp5.396.761 per bulan; terendah di antara empat
  provinsi ini: Jawa Tengah Rp2.169.349. Selisihnya 2,5 kali lipat — cerminan biaya
  hidup dan struktur ekonomi daerah.</p>
  <table><thead><tr><th>Provinsi</th><th class="num">UMP 2025 (Rp/bulan)</th></tr></thead>
  <tbody>${ump}</tbody></table>
  <p>${srcLine('Sumber: Keputusan Gubernur masing-masing provinsi tentang UMP 2025.')}</p>`;
}

export function viewKemiskinan(tab = 'nasional') {
  const k = DATA.kemiskinan;
  const panels = {
    nasional: `<p><strong>${fmtPersen(k.mar2025)} penduduk miskin</strong> — ${fmtJuta(k.jiwaMar2025)} orang
      pada Maret 2025. Garis kemiskinan Rp609.160 per kapita per bulan: siapa pun yang
      pengeluarannya di bawah itu tergolong miskin. Rasio gini 0,375; kedalaman kemiskinan
      (P1) 1,40 dan keparahan (P2) 0,34.</p>`,
    kota: `<p><strong>${fmtPersen(k.kotaDesaMar2025[0].nilai)} penduduk miskin di perkotaan</strong>
      pada Maret 2025 — lebih rendah dari angka nasional karena upah dan akses layanan
      kota lebih baik. Garis kemiskinan kota lebih tinggi daripada desa karena biaya hidup.</p>`,
    desa: `<p><strong>${fmtPersen(k.kotaDesaMar2025[1].nilai)} penduduk miskin di perdesaan</strong>
      pada Maret 2025 — 3,66 poin di atas kota. Perdesaan menampung mayoritas penduduk
      miskin meski pangsanya terhadap total penduduk terus menyusut.</p>`,
  };
  const tabBtn = (id, label) =>
    `<button data-action="tab-kemiskinan" data-tab="${id}" class="${tab === id ? 'active' : ''}" aria-pressed="${tab === id}">${label}</button>`;
  return `
  <h1>Kemiskinan &amp; Ketimpangan</h1>
  <p class="lede">Tingkat kemiskinan turun hampir setiap tahun sejak 2021 dan mencapai titik
  terendah sepanjang sejarah pencatatan pada Maret 2025. Data dari Survei Sosial Ekonomi
  Nasional (Susenas) BPS.</p>
  <div class="kpis">
    ${kpi(fmtPersen(k.mar2025), 'Penduduk miskin (Mar 2025)', 'Terendah sepanjang sejarah pencatatan BPS.', 'gold')}
    ${kpi(fmtJuta(k.jiwaMar2025), 'Orang miskin (Mar 2025)', 'Turun dari 25,22 juta pada Mar 2024.', 'navy')}
    ${kpi(fmtRp(k.garisMar2025), 'Garis kemiskinan (Mar 2025)', 'Rp per kapita per bulan.')}
    ${kpi(fmtID(k.giniMar2025, 3), 'Rasio gini (Mar 2025)', '0 = merata sempurna; turun dari 0,381 (Sep 2024).')}
  </div>
  <p>${srcLine(BPS + ' — Susenas Maret 2025; Berita Resmi Statistik Kemiskinan.')}</p>
  <section class="chart"><h3>Persentase penduduk miskin, Maret 2020&ndash;2025</h3>
    <p class="cap">%. Naik saat pandemi 2021 (10,14%), lalu turun lima tahun beruntun ke 8,47%.</p>
    ${lineChart(k.series.map((d) => ({ label: String(d.tahun), nilai: d.nilai })), { unit: '%' })}
    ${srcLine(BPS + ', Susenas Maret 2020–2025.')}
  </section>
  <h2>Kota vs desa, Maret 2025</h2>
  <div class="tabs" role="group" aria-label="Wilayah">
    ${tabBtn('nasional', 'Nasional')}
    ${tabBtn('kota', 'Perkotaan (7,42%)')}
    ${tabBtn('desa', 'Perdesaan (11,08%)')}
  </div>
  <div class="card" id="panel-kemiskinan">${panels[tab] || panels.nasional}</div>
  <p>${srcLine(BPS + ', Susenas Maret 2025.')}</p>
  <h2>IPM ikut naik</h2>
  <p>Kemiskinan turun seiring pembangunan manusia: Indeks Pembangunan Manusia 2024
  mencapai <strong>75,02</strong> (2023: 74,39), dengan harapan hidup 74,15 tahun,
  rata-rata lama sekolah 9,13 tahun, dan pengeluaran per kapita disesuaikan Rp13,05 juta/tahun.
  ${srcLine(BPS + ', Indeks Pembangunan Manusia 2024.')}</p>
  <section class="chart"><h3>IPM 2020&ndash;2024</h3>
    ${lineChart(DATA.pembangunan.ipmSeries.map((d) => ({ label: String(d.tahun), nilai: d.nilai })), { decimals: 2 })}
    ${srcLine(BPS + ', IPM 2020–2024.')}
  </section>`;
}

export function viewPerdagangan() {
  const d = DATA.perdagangan;
  const mitra = d.mitra2024.map((m) => `<tr><td>${m.negara}</td><td class="num">${fmtUsd(m.nilai)}</td><td class="num">${fmtPersen((m.nilai / d.ekspor2024) * 100, 1)}</td></tr>`).join('');
  return `
  <h1>Perdagangan Internasional</h1>
  <p class="lede">Indonesia mencatat surplus perdagangan 56 bulan beruntun hingga akhir 2024.
  Ekspor ditopang batu bara, minyak sawit, dan nikel; impor terbesar adalah bahan baku
  dan barang modal untuk industri.</p>
  <div class="kpis">
    ${kpi(fmtUsd(d.ekspor2024), 'Ekspor 2024', 'Naik 2,3% dari 2023 (US$258,82 miliar).', 'gold')}
    ${kpi(fmtUsd(d.impor2024), 'Impor 2024', 'Naik 5,3% dari 2023 (US$221,89 miliar).', 'navy')}
    ${kpi(fmtUsd(d.surplus2024), 'Surplus 2024', 'US$31,04 miliar; surplus ke-56 beruntun.' )}
    ${kpi(fmtPersen(94.1, 1), 'Pangsa nonmigas', 'Dari total ekspor 2024; migas hanya 5,9%.')}
  </div>
  <p>${srcLine(BPS + ' — Statistik Perdagangan Luar Negeri 2024.')}</p>
  <div class="grid2">
    <section class="chart"><h3>Ekspor 2020&ndash;2024</h3>
      <p class="cap">US$ miliar. Rekor 2022 (US$291,90 miliar) saat harga komoditas melambung.</p>
      ${barChart(d.eksporSeries.map((x) => ({ label: String(x.tahun), nilai: x.nilai })), { decimals: 2 })}
      ${srcLine(BPS + ', Ekspor 2020–2024.')}
    </section>
    <section class="chart"><h3>Impor 2020&ndash;2024</h3>
      <p class="cap">US$ miliar. Impor bahan baku menandakan industri berjalan.</p>
      ${barChart(d.imporSeries.map((x) => ({ label: String(x.tahun), nilai: x.nilai })), { decimals: 2 })}
      ${srcLine(BPS + ', Impor 2020–2024.')}
    </section>
  </div>
  <h2>Lima mitra ekspor terbesar, 2024</h2>
  <p>Tiongkok menyerap 23,6% ekspor Indonesia — hampir setara gabungan Amerika Serikat
  dan Jepang. Ketergantungan pada satu pasar ini menjadi perhatian kebijakan dagang.</p>
  <table><thead><tr><th>Negara tujuan</th><th class="num">Nilai ekspor (US$ miliar)</th><th class="num">Pangsa</th></tr></thead>
  <tbody>${mitra}</tbody></table>
  <p>${srcLine(BPS + ', Statistik Perdagangan Luar Negeri 2024.')}</p>`;
}

export function viewProvinsi(query = '', sortKey = 'penduduk', sortDir = -1) {
  const rows = DATA.provinsi
    .filter((p) => p.nama.toLowerCase().includes(query.toLowerCase()) || p.ibukota.toLowerCase().includes(query.toLowerCase()))
    .map((p) => ({ ...p, pangsa: (p.penduduk / totalPenduduk) * 100 }));
  rows.sort((a, b) => {
    if (sortKey === 'nama' || sortKey === 'ibukota') return sortDir * a[sortKey].localeCompare(b[sortKey], 'id');
    return sortDir * (a[sortKey] - b[sortKey]);
  });
  const body = rows.map((p) => `<tr><td>${p.nama}</td><td class="num">${fmtID(p.penduduk, 2)}</td><td class="num">${fmtPersen(p.pangsa, 2)}</td><td>${p.ibukota}</td></tr>`).join('')
    || `<tr><td colspan="4">Tidak ada provinsi yang cocok dengan “${query}”. Coba kata kunci lain.</td></tr>`;
  const th = (key, label, num = false) =>
    `<th${num ? ' class="num"' : ''}><button data-action="sort-provinsi" data-sort="${key}" aria-label="Urutkan menurut ${label}">${label} ${sortKey === key ? (sortDir === 1 ? '▲' : '▼') : ''}</button></th>`;
  return `
  <h1>Provinsi Indonesia</h1>
  <p class="lede">Indonesia terdiri dari <strong>38 provinsi</strong> dan <strong>514 kabupaten/kota</strong>
  (416 kabupaten + 98 kota) pada 2024. Tabel ini memuat 20 provinsi berpenduduk terbesar —
  cari berdasarkan nama provinsi atau ibu kota, dan klik judul kolom untuk mengurutkan.</p>
  <div class="controls">
    <label for="cari-provinsi">Cari:</label>
    <input type="search" id="cari-provinsi" data-action="cari-provinsi" placeholder="mis. Jawa, Medan, Bali…" value="${query.replace(/"/g, '&quot;')}" aria-label="Cari provinsi">
    <span class="badge">${rows.length} dari 20 provinsi ditampilkan</span>
  </div>
  <table><thead><tr>${th('nama', 'Provinsi')}${th('penduduk', 'Penduduk 2024 (juta)', true)}${th('pangsa', 'Pangsa (%)', true)}${th('ibukota', 'Ibu kota')}</tr></thead>
  <tbody id="tbody-provinsi">${body}</tbody></table>
  <p>${srcLine(BPS + ' — Proyeksi Penduduk 2024; Kemendagri, jumlah provinsi dan kabupaten/kota 2024.')}</p>
  <div class="notice"><strong>Mengapa Jawa begitu padat?</strong> Tiga provinsi di Jawa menampung
  130,05 juta jiwa (46,2% penduduk) di atas lahan yang jauh lebih kecil dari Kalimantan
  atau Papua. Kepadatan nasional 147 jiwa/km² menyembunyikan ketimpangan ini: DKI Jakarta
  di atas 15.000 jiwa/km², sementara Papua di bawah 10 jiwa/km².</div>`;
}

export function viewMetodologi() {
  return `
  <h1>Metodologi &amp; Sumber</h1>
  <p class="lede">Bagaimana angka-angka di NusaStat dikumpulkan, apa definisinya, dan bagaimana
  cara mengutipnya. Transparansi ini bagian dari situsnya, bukan catatan kaki.</p>
  <h2>Sumber data</h2>
  <table><thead><tr><th>Indikator</th><th>Sumber</th><th>Periode</th></tr></thead><tbody>
    <tr><td>Jumlah &amp; struktur penduduk</td><td>BPS, Sensus Penduduk 2020 &amp; Proyeksi Penduduk</td><td>2020–2025</td></tr>
    <tr><td>PDB, pertumbuhan, inflasi</td><td>BPS, Berita Resmi Statistik</td><td>2020–2024</td></tr>
    <tr><td>Pengangguran &amp; angkatan kerja</td><td>BPS, Sakernas</td><td>Agu 2020–2024; Feb 2025</td></tr>
    <tr><td>Kemiskinan, gini, IPM</td><td>BPS, Susenas &amp; IPM</td><td>2020–2025</td></tr>
    <tr><td>Ekspor, impor, mitra dagang</td><td>BPS, Statistik Perdagangan Luar Negeri</td><td>2020–2024</td></tr>
    <tr><td>Cadangan devisa</td><td>Bank Indonesia</td><td>Des 2024</td></tr>
    <tr><td>Pengguna internet</td><td>APJII, Survei Penetrasi Internet</td><td>2024</td></tr>
    <tr><td>UMP</td><td>Keputusan Gubernur tiap provinsi</td><td>2025</td></tr>
  </tbody></table>
  <h2>Definisi penting</h2>
  <ol class="steps">
    <li><strong>PDB harga berlaku</strong> — nilai tambah seluruh barang dan jasa yang dihasilkan
    dalam setahun, dihitung pada harga tahun berjalan (BPS, 2024: Rp22.139 triliun).</li>
    <li><strong>Tingkat Pengangguran Terbuka (TPT)</strong> — penganggur dibagi angkatan kerja,
    dikali 100 (BPS, Sakernas). Februari 2025: 4,76%.</li>
    <li><strong>Garis kemiskinan</strong> — rupiah minimum per kapita per bulan untuk memenuhi
    kebutuhan dasar makanan dan bukan makanan (BPS, Mar 2025: Rp609.160).</li>
    <li><strong>Rasio gini</strong> — 0 berarti pembagian pendapatan merata sempurna, 1 berarti
    satu orang menguasai semuanya (BPS, Mar 2025: 0,375).</li>
    <li><strong>IPM</strong> — indeks komposit kesehatan, pendidikan, dan standar hidup layak,
    skala 0–100 (BPS, 2024: 75,02; kategori “tinggi”).</li>
  </ol>
  <h2>Cara mengutip</h2>
  <div class="callout"><p>Contoh: “Penduduk Indonesia 281,60 juta jiwa pada 2024 (BPS, Proyeksi
  Penduduk 2024, dikutip lewat NusaStat, November 2026).” Selalu sebutkan sumber asli (BPS)
  beserta tahunnya, bukan hanya situs ini.</p></div>
  <h2>Keterbatasan</h2>
  <p>Angka di situs ini adalah kompilasi dari rilis BPS 2024/2025 yang diketahui hingga
  November 2026; pembaruan berkala BPS dapat merevisi angka proyeksi. Angka dibulatkan ke
  dua desimal; selisih penjumlahan disebabkan pembulatan. Situs ini bukan publikasi resmi
  BPS — untuk angka yang akan dipakai dalam keputusan resmi, periksa publikasi asli BPS.</p>`;
}

export function viewUnduh() {
  const items = [
    ['penduduk', 'Penduduk 2020–2024', 'Jumlah penduduk per tahun (juta jiwa), BPS.'],
    ['ekonomi', 'Ekonomi 2020–2024', 'Pertumbuhan, PDB per kapita, dan inflasi, BPS.'],
    ['kemiskinan', 'Kemiskinan 2020–2025', 'Persentase penduduk miskin Maret tiap tahun, BPS.'],
    ['perdagangan', 'Perdagangan 2020–2024', 'Ekspor dan impor (US$ miliar), BPS.'],
    ['provinsi', 'Provinsi 2024', '20 provinsi: penduduk, pangsa, dan ibu kota, BPS.'],
    ['ipm', 'IPM 2020–2024', 'Indeks Pembangunan Manusia, BPS.'],
  ];
  const list = items.map(([id, nama, desc]) => `<li><div><strong>${nama}</strong><br><small>${desc}</small></div>
    <button class="btn" data-action="unduh-csv" data-csv="${id}">Unduh CSV</button></li>`).join('');
  return `
  <h1>Unduh Data</h1>
  <p class="lede">Semua deret angka yang dipakai situs ini tersedia sebagai CSV — dibuat langsung
  di peramban Anda dari data yang sama dengan yang tampil di halaman, tanpa mengunduh
  apa pun dari server lain.</p>
  <ul class="dl-list">${list}</ul>
  <p id="unduh-status" role="status"></p>
  <div class="notice"><strong>Lisensi data.</strong> Angka-angka ini dikutip dari publikasi BPS
  dan sumber resmi lain yang tercantum di tiap halaman; bila menyebarluaskan, cantumkan
  sumber aslinya. Kode situs NusaStat berlisensi MIT — lihat LICENSE di repositori.</div>
  <h2>Fakta singkat lainnya</h2>
  <div class="kpis">
    ${kpi(fmtJuta(DATA.sosial.wisman2024, 2), 'Kunjungan wisman 2024', 'Wisatawan mancanegara (BPS).')}
    ${kpi(fmtJuta(DATA.sosial.padi2024), 'Produksi padi 2024', 'Juta ton gabah kering giling (BPS).', 'gold')}
    ${kpi(fmtPersen(DATA.sosial.penggunaInternet2024, 1), 'Pengguna internet 2024', 'Persen penduduk (APJII).', 'navy')}
  </div>
  <p>${srcLine('Sumber: BPS 2024; APJII, Survei Penetrasi Internet 2024.')}</p>`;
}

export const VIEWS = {
  home: viewHome,
  penduduk: viewPenduduk,
  ekonomi: viewEkonomi,
  'tenaga-kerja': viewTenagaKerja,
  kemiskinan: viewKemiskinan,
  perdagangan: viewPerdagangan,
  provinsi: viewProvinsi,
  metodologi: viewMetodologi,
  unduh: viewUnduh,
};
