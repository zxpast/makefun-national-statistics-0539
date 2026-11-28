// charts.js — grafik SVG murni, digambar dari data (tanpa library, tanpa canvas).
// Semua ukuran dihitung dari nilai; tidak ada angka yang ditulis tangan di SVG.
import { fmtID } from './format.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

// Grafik batang vertikal. series: [{label, nilai}] — nilai boleh negatif.
export function barChart(series, { height = 260, unit = '', decimals = 2, highlight = -1 } = {}) {
  const W = 640, H = height, padL = 46, padB = 30, padT = 14;
  const vals = series.map((d) => d.nilai);
  const lo = Math.min(0, ...vals);
  const hi = Math.max(0, ...vals);
  const span = hi - lo || 1;
  const plotH = H - padT - padB;
  const plotW = W - padL - 12;
  const y = (v) => padT + ((hi - v) / span) * plotH;
  const bw = Math.min(64, (plotW / series.length) * 0.62);
  const step = plotW / series.length;
  let g = '';
  // garis grid + label sumbu Y (4 tingkat)
  for (let i = 0; i <= 4; i++) {
    const v = lo + (span * i) / 4;
    const yy = y(v);
    g += `<line class="gridline" x1="${padL}" y1="${yy}" x2="${W - 12}" y2="${yy}"/>`;
    g += `<text class="axis" x="${padL - 6}" y="${yy + 4}" text-anchor="end">${fmtID(v, decimals)}</text>`;
  }
  g += `<line class="gridline" x1="${padL}" y1="${y(0)}" x2="${W - 12}" y2="${y(0)}" stroke="#9aa4ae"/>`;
  series.forEach((d, i) => {
    const cx = padL + step * i + step / 2;
    const top = y(Math.max(0, d.nilai));
    const bot = y(Math.min(0, d.nilai));
    const cls = d.nilai < 0 ? 'bar neg' : (i === highlight ? 'bar alt' : 'bar');
    g += `<rect class="${cls}" x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, bot - top).toFixed(1)}"><title>${esc(d.label)}: ${fmtID(d.nilai, decimals)}${unit}</title></rect>`;
    g += `<text class="axis" x="${cx}" y="${(top - 5).toFixed(1)}" text-anchor="middle" font-weight="700" fill="#1c2430">${fmtID(d.nilai, decimals)}</text>`;
    g += `<text class="axis" x="${cx}" y="${H - 10}" text-anchor="middle">${esc(d.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik batang">${g}</svg>`;
}

// Grafik garis + area. series: [{label, nilai}].
export function lineChart(series, { height = 260, unit = '', decimals = 2 } = {}) {
  const W = 640, H = height, padL = 46, padB = 30, padT = 16;
  const vals = series.map((d) => d.nilai);
  let lo = Math.min(...vals), hi = Math.max(...vals);
  const pad = (hi - lo) * 0.12 || 1;
  lo -= pad; hi += pad;
  const span = hi - lo || 1;
  const plotH = H - padT - padB;
  const plotW = W - padL - 12;
  const x = (i) => padL + (series.length === 1 ? plotW / 2 : (i / (series.length - 1)) * plotW);
  const y = (v) => padT + ((hi - v) / span) * plotH;
  let g = '';
  for (let i = 0; i <= 4; i++) {
    const v = lo + (span * i) / 4;
    const yy = y(v);
    g += `<line class="gridline" x1="${padL}" y1="${yy}" x2="${W - 12}" y2="${yy}"/>`;
    g += `<text class="axis" x="${padL - 6}" y="${yy + 4}" text-anchor="end">${fmtID(v, decimals)}</text>`;
  }
  const pts = series.map((d, i) => `${x(i).toFixed(1)},${y(d.nilai).toFixed(1)}`).join(' ');
  const area = `${padL},${y(lo).toFixed(1)} ` + pts + ` ${x(series.length - 1).toFixed(1)},${y(lo).toFixed(1)}`;
  g += `<polygon class="areapath" points="${area}"/>`;
  g += `<polyline class="linepath" points="${pts}"/>`;
  series.forEach((d, i) => {
    g += `<circle class="dot" cx="${x(i).toFixed(1)}" cy="${y(d.nilai).toFixed(1)}" r="5"><title>${esc(d.label)}: ${fmtID(d.nilai, decimals)}${unit}</title></circle>`;
    g += `<text class="axis" x="${x(i).toFixed(1)}" y="${(y(d.nilai) - 10).toFixed(1)}" text-anchor="middle" font-weight="700" fill="#1c2430">${fmtID(d.nilai, decimals)}</text>`;
    g += `<text class="axis" x="${x(i).toFixed(1)}" y="${H - 10}" text-anchor="middle">${esc(d.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik garis">${g}</svg>`;
}

// Grafik donat. parts: [{nama, persen}]; persen harus berjumlah ~100.
export function donutChart(parts, { size = 300 } = {}) {
  const colors = ['#0f2a4a', '#0e7c7b', '#d9a441', '#7a9bb5', '#c06a3a', '#8a8d91'];
  const r = 100, cx = 150, cy = 150, stroke = 44;
  const C = 2 * Math.PI * r;
  let offset = 0;
  let rings = '';
  parts.forEach((p, i) => {
    const frac = p.persen / 100;
    const len = Math.max(0, frac * C - 2);
    rings += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="${stroke}" stroke-dasharray="${len.toFixed(1)} ${(C - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"><title>${esc(p.nama)}: ${fmtID(p.persen, 2)}%</title></circle>`;
    offset += frac * C;
  });
  const total = parts.reduce((a, p) => a + p.persen, 0);
  const legend = parts.map((p, i) =>
    `<div class="bar-row"><span style="display:inline-block;width:14px;height:14px;border-radius:3px;background:${colors[i % colors.length]}"></span><span>${esc(p.nama)} — <strong>${fmtID(p.persen, 2)}%</strong></span></div>`).join('');
  return `<div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center">
    <svg viewBox="0 0 300 300" width="${size}" height="${size}" role="img" aria-label="Grafik donat">
      ${rings}
      <text x="150" y="146" text-anchor="middle" font-size="26" font-weight="700" fill="#0f2a4a" font-family="Georgia,serif">${fmtID(total, 0)}%</text>
      <text x="150" y="168" text-anchor="middle" font-size="12" fill="#5a6572">dari PDB</text>
    </svg>
    <div style="flex:1;min-width:220px;display:grid;gap:6px">${legend}</div>
  </div>`;
}
