// format.js — pemformat angka Indonesia (ribuan pakai titik, desimal pakai koma).
export function fmtID(n, decimals = 0) {
  return Number(n).toLocaleString('id-ID', {
    minimumFractionDigits: decimals, maximumFractionDigits: decimals,
  });
}

export function fmtJuta(n, decimals = 2) {
  return fmtID(n, decimals) + ' juta';
}

export function fmtRp(n) {
  return 'Rp' + fmtID(n, 0);
}

export function fmtPersen(n, decimals = 2) {
  return fmtID(n, decimals) + '%';
}

export function fmtUsd(n, decimals = 2) {
  return 'US$' + fmtID(n, decimals) + ' miliar';
}

// Ubah baris data [label, nilai] menjadi teks CSV (dipakai tombol Unduh).
export function toCsv(headers, rows) {
  const esc = (v) => {
    const s = String(v);
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  const lines = [headers.map(esc).join(',')];
  for (const r of rows) lines.push(r.map(esc).join(','));
  return lines.join('\n') + '\n';
}

// Unduh teks sebagai file lewat Blob — tanpa jaringan, tanpa server.
export function downloadText(filename, text, mime = 'text/csv;charset=utf-8') {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
