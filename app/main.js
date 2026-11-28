// main.js — router hash + semua interaksi situs NusaStat.
// Rute: #/ (beranda), #/penduduk, #/ekonomi, #/tenaga-kerja, #/kemiskinan,
// #/perdagangan, #/provinsi, #/metodologi, #/unduh. Tanpa jaringan.
import { DATA } from './data.js';
import { VIEWS } from './views.js';
import { fmtID, fmtPersen, toCsv, downloadText } from './format.js';
import { barChart, lineChart } from './charts.js';

const app = document.getElementById('app');

// State interaksi per halaman (di-reset saat pindah rute).
const state = {
  pendudukChart: 'batang',
  ekonomiTahun: 2024,
  kemiskinanTab: 'nasional',
  provinsiQuery: '',
  provinsiSort: 'penduduk',
  provinsiDir: -1,
};

const ROUTES = ['', 'penduduk', 'ekonomi', 'tenaga-kerja', 'kemiskinan', 'perdagangan', 'provinsi', 'metodologi', 'unduh'];

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  return ROUTES.includes(hash) ? hash : '';
}

function render() {
  const route = currentRoute();
  const key = route === '' ? 'home' : route;
  const view = VIEWS[key] || VIEWS.home;
  if (key === 'penduduk') app.innerHTML = view(state.pendudukChart);
  else if (key === 'ekonomi') app.innerHTML = view(state.ekonomiTahun);
  else if (key === 'kemiskinan') app.innerHTML = view(state.kemiskinanTab);
  else if (key === 'provinsi') app.innerHTML = view(state.provinsiQuery, state.provinsiSort, state.provinsiDir);
  else app.innerHTML = view();
  document.querySelectorAll('.mainnav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === key || (key === 'home' && a.dataset.route === 'home'));
  });
  const titles = {
    home: 'Beranda', penduduk: 'Penduduk', ekonomi: 'Ekonomi',
    'tenaga-kerja': 'Tenaga Kerja', kemiskinan: 'Kemiskinan',
    perdagangan: 'Perdagangan', provinsi: 'Provinsi',
    metodologi: 'Metodologi', unduh: 'Unduh Data',
  };
  document.title = 'NusaStat — ' + (titles[key] || 'Beranda') + ' | Statistik Indonesia';
  window.scrollTo(0, 0);
  const search = document.getElementById('cari-provinsi');
  if (search) {
    search.focus();
    search.setSelectionRange(search.value.length, search.value.length);
  }
}

// Dataset CSV yang bisa diunduh — dibangun dari DATA yang sama dengan halaman.
function csvFor(id) {
  switch (id) {
    case 'penduduk':
      return toCsv(['tahun', 'penduduk_juta_jiwa', 'keterangan', 'sumber'],
        DATA.penduduk.series.map((d) => [d.tahun, d.juta, d.ket, 'BPS']));
    case 'ekonomi':
      return toCsv(['tahun', 'pertumbuhan_persen', 'pdb_per_kapita_rp_juta', 'inflasi_persen', 'sumber'],
        DATA.ekonomi.pertumbuhan.map((d, i) => [d.tahun, d.nilai, DATA.ekonomi.pdbPerKapita[i].nilai, DATA.ekonomi.inflasi[i].nilai, 'BPS']));
    case 'kemiskinan':
      return toCsv(['tahun', 'penduduk_miskin_persen', 'sumber'],
        DATA.kemiskinan.series.map((d) => [d.tahun, d.nilai, 'BPS']));
    case 'perdagangan':
      return toCsv(['tahun', 'ekspor_usd_miliar', 'impor_usd_miliar', 'sumber'],
        DATA.perdagangan.eksporSeries.map((d, i) => [d.tahun, d.nilai, DATA.perdagangan.imporSeries[i].nilai, 'BPS']));
    case 'provinsi':
      return toCsv(['provinsi', 'penduduk_2024_juta_jiwa', 'pangsa_persen', 'ibukota', 'sumber'],
        DATA.provinsi.map((p) => [p.nama, p.penduduk, fmtID((p.penduduk / DATA.penduduk.total2024) * 100, 2), p.ibukota, 'BPS']));
    case 'ipm':
      return toCsv(['tahun', 'ipm', 'sumber'],
        DATA.pembangunan.ipmSeries.map((d) => [d.tahun, d.nilai, 'BPS']));
    default:
      return '';
  }
}

// Satu pendengar klik untuk semua tombol ber-data-action (delegasi).
document.addEventListener('click', (ev) => {
  const el = ev.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  if (action === 'chart-kind') {
    state.pendudukChart = el.dataset.kind;
    const box = document.getElementById('chart-penduduk');
    const series = DATA.penduduk.series.map((d) => ({ label: String(d.tahun), nilai: d.juta }));
    box.innerHTML = state.pendudukChart === 'garis'
      ? lineChart(series, { unit: ' jt', decimals: 2 })
      : barChart(series, { unit: ' jt', decimals: 2 });
    document.querySelectorAll('[data-action="chart-kind"]').forEach((b) => {
      const on = b.dataset.kind === state.pendudukChart;
      b.classList.toggle('ghost', !on);
      b.setAttribute('aria-pressed', String(on));
    });
  }
  if (action === 'tab-kemiskinan') {
    state.kemiskinanTab = el.dataset.tab;
    render();
  }
  if (action === 'sort-provinsi') {
    const key = el.dataset.sort;
    if (state.provinsiSort === key) state.provinsiDir *= -1;
    else { state.provinsiSort = key; state.provinsiDir = key === 'nama' || key === 'ibukota' ? 1 : -1; }
    render();
  }
  if (action === 'unduh-csv') {
    const id = el.dataset.csv;
    const csv = csvFor(id);
    downloadText('nusastat-' + id + '.csv', csv);
    const status = document.getElementById('unduh-status');
    if (status) status.textContent = 'Berkas nusastat-' + id + '.csv (' + csv.split('\n').length + ' baris) mulai diunduh.';
  }
});

// Perubahan pada select/input (delegasi juga).
document.addEventListener('change', (ev) => {
  const el = ev.target.closest('[data-action]');
  if (!el) return;
  if (el.dataset.action === 'tahun-ekonomi') {
    state.ekonomiTahun = Number(el.value);
    render();
  }
});

document.addEventListener('input', (ev) => {
  const el = ev.target.closest('[data-action]');
  if (!el) return;
  if (el.dataset.action === 'cari-provinsi') {
    state.provinsiQuery = el.value;
    const rows = DATA.provinsi
      .filter((p) => p.nama.toLowerCase().includes(state.provinsiQuery.toLowerCase())
        || p.ibukota.toLowerCase().includes(state.provinsiQuery.toLowerCase()))
      .map((p) => ({ ...p, pangsa: (p.penduduk / DATA.penduduk.total2024) * 100 }));
    rows.sort((a, b) => {
      if (state.provinsiSort === 'nama' || state.provinsiSort === 'ibukota') {
        return state.provinsiDir * a[state.provinsiSort].localeCompare(b[state.provinsiSort], 'id');
      }
      return state.provinsiDir * (a[state.provinsiSort] - b[state.provinsiSort]);
    });
    const tbody = document.getElementById('tbody-provinsi');
    if (tbody) {
      tbody.innerHTML = rows.map((p) => `<tr><td>${p.nama}</td><td class="num">${fmtID(p.penduduk, 2)}</td><td class="num">${fmtPersen(p.pangsa, 2)}</td><td>${p.ibukota}</td></tr>`).join('')
        || `<tr><td colspan="4">Tidak ada provinsi yang cocok dengan “${state.provinsiQuery}”. Coba kata kunci lain.</td></tr>`;
    }
    const badge = document.querySelector('.controls .badge');
    if (badge) badge.textContent = rows.length + ' dari 20 provinsi ditampilkan';
  }
});

window.addEventListener('hashchange', render);
render();
