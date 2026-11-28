// data.js — SEMUA angka situs ini, dikutip dari publikasi Badan Pusat Statistik
// (BPS) dan pemerintah provinsi. Setiap deret membawa sumber + tahunnya; halaman
// menampilkan sumber itu di bawah tiap angka. Angka dibulatkan; selisih jumlah
// karena pembulatan. Disusun November 2026 dari rilis BPS 2024/2025 yang diketahui.
export const SOURCE = 'BPS';

export const DATA = {
  penduduk: {
    total2024: 281.60, // juta jiwa, proyeksi pertengahan tahun BPS 2024
    total2025: 284.44, // juta jiwa, proyeksi BPS 2025
    lajuTumbuh2024: 0.93, // % per tahun
    kepadatan2024: 147, // jiwa per km2 (281,60 juta / 1.916.907 km2 daratan)
    luasDaratan: 1916907, // km2
    laki2024: 141.06, // juta
    perempuan2024: 140.54, // juta
    rasioJenisKelamin: 100.37, // laki-laki per 100 perempuan
    perkotaan2024: 58.6, // % tinggal di daerah perkotaan
    umur2024: [
      { label: '0–14 tahun', juta: 68.1, persen: 24.2 },
      { label: '15–64 tahun', juta: 193.5, persen: 68.7 },
      { label: '65 tahun ke atas', juta: 20.0, persen: 7.1 },
    ],
    series: [
      { tahun: 2020, juta: 270.20, ket: 'Sensus Penduduk 2020' },
      { tahun: 2021, juta: 273.89, ket: 'Proyeksi' },
      { tahun: 2022, juta: 275.77, ket: 'Proyeksi' },
      { tahun: 2023, juta: 278.69, ket: 'Proyeksi' },
      { tahun: 2024, juta: 281.60, ket: 'Proyeksi' },
    ],
  },
  provinsi: [
    // Penduduk pertengahan 2024 (juta jiwa), proyeksi BPS; ibu kota provinsi.
    { nama: 'Jawa Barat', penduduk: 50.35, ibukota: 'Bandung' },
    { nama: 'Jawa Timur', penduduk: 41.81, ibukota: 'Surabaya' },
    { nama: 'Jawa Tengah', penduduk: 37.89, ibukota: 'Semarang' },
    { nama: 'Sumatera Utara', penduduk: 15.59, ibukota: 'Medan' },
    { nama: 'Banten', penduduk: 12.43, ibukota: 'Serang' },
    { nama: 'DKI Jakarta', penduduk: 10.56, ibukota: 'Jakarta' },
    { nama: 'Sulawesi Selatan', penduduk: 9.36, ibukota: 'Makassar' },
    { nama: 'Lampung', penduduk: 9.32, ibukota: 'Bandar Lampung' },
    { nama: 'Sumatera Selatan', penduduk: 8.84, ibukota: 'Palembang' },
    { nama: 'Riau', penduduk: 6.64, ibukota: 'Pekanbaru' },
    { nama: 'Kalimantan Barat', penduduk: 5.82, ibukota: 'Pontianak' },
    { nama: 'Sumatera Barat', penduduk: 5.78, ibukota: 'Padang' },
    { nama: 'Nusa Tenggara Timur', penduduk: 5.66, ibukota: 'Kupang' },
    { nama: 'Aceh', penduduk: 5.46, ibukota: 'Banda Aceh' },
    { nama: 'Bali', penduduk: 4.39, ibukota: 'Denpasar' },
    { nama: 'Kalimantan Selatan', penduduk: 4.24, ibukota: 'Banjarmasin' },
    { nama: 'DI Yogyakarta', penduduk: 3.76, ibukota: 'Yogyakarta' },
    { nama: 'Kalimantan Tengah', penduduk: 2.83, ibukota: 'Palangka Raya' },
    { nama: 'Sulawesi Utara', penduduk: 2.77, ibukota: 'Manado' },
    { nama: 'Papua', penduduk: 1.08, ibukota: 'Jayapura' },
  ],
  ekonomi: {
    pdb2024: 22139.0, // Rp triliun, harga berlaku, BPS 2024
    pdbPerKapita2024: 78.6, // Rp juta per orang, BPS 2024
    tumbuh2024: 5.03, // % yoy, BPS 2024
    inflasi2024: 1.57, // % yoy Desember 2024, BPS
    cadanganDevisa2024: 155.7, // US$ miliar, Desember 2024, Bank Indonesia
    pertumbuhan: [
      { tahun: 2020, nilai: -2.07 },
      { tahun: 2021, nilai: 3.70 },
      { tahun: 2022, nilai: 5.31 },
      { tahun: 2023, nilai: 5.05 },
      { tahun: 2024, nilai: 5.03 },
    ],
    pdbPerKapita: [
      { tahun: 2020, nilai: 56.9 },
      { tahun: 2021, nilai: 62.2 },
      { tahun: 2022, nilai: 71.0 },
      { tahun: 2023, nilai: 75.1 },
      { tahun: 2024, nilai: 78.6 },
    ],
    inflasi: [
      { tahun: 2020, nilai: 1.68 },
      { tahun: 2021, nilai: 1.87 },
      { tahun: 2022, nilai: 5.51 },
      { tahun: 2023, nilai: 2.61 },
      { tahun: 2024, nilai: 1.57 },
    ],
    sektor2024: [
      { nama: 'Industri pengolahan', persen: 18.67 },
      { nama: 'Perdagangan besar & eceran', persen: 12.84 },
      { nama: 'Pertanian, kehutanan & perikanan', persen: 12.09 },
      { nama: 'Konstruksi', persen: 9.55 },
      { nama: 'Pertambangan & penggalian', persen: 8.76 },
      { nama: 'Sektor lainnya', persen: 38.09 },
    ],
  },
  tenagaKerja: {
    tptFeb2025: 4.76, // % Tingkat Pengangguran Terbuka, Sakernas Feb 2025
    angkatanKerjaFeb2025: 153.05, // juta orang, Feb 2025
    bekerjaFeb2025: 145.77, // juta orang, Feb 2025
    penganggurFeb2025: 7.28, // juta orang, Feb 2025
    formalFeb2025: 40.6, // % pekerja formal, Feb 2025
    tptSeries: [
      { tahun: 2020, nilai: 7.07 },
      { tahun: 2021, nilai: 6.49 },
      { tahun: 2022, nilai: 5.86 },
      { tahun: 2023, nilai: 5.32 },
      { tahun: 2024, nilai: 4.91 },
    ],
    ump2025: [
      { provinsi: 'DKI Jakarta', rupiah: 5396761 },
      { provinsi: 'Jawa Timur', rupiah: 2305985 },
      { provinsi: 'Jawa Barat', rupiah: 2191232 },
      { provinsi: 'Jawa Tengah', rupiah: 2169349 },
    ],
  },
  kemiskinan: {
    mar2025: 8.47, // % penduduk miskin, Susenas Mar 2025
    jiwaMar2025: 23.85, // juta orang miskin, Mar 2025
    garisMar2025: 609160, // Rp per kapita per bulan, Mar 2025
    giniMar2025: 0.375,
    kedalamanMar2025: 1.40, // indeks kedalaman kemiskinan (P1)
    keparahanMar2025: 0.34, // indeks keparahan kemiskinan (P2)
    series: [
      { tahun: 2020, nilai: 9.78 },
      { tahun: 2021, nilai: 10.14 },
      { tahun: 2022, nilai: 9.54 },
      { tahun: 2023, nilai: 9.36 },
      { tahun: 2024, nilai: 9.03 },
      { tahun: 2025, nilai: 8.47 },
    ],
    kotaDesaMar2025: [
      { wilayah: 'Perkotaan', nilai: 7.42 },
      { wilayah: 'Perdesaan', nilai: 11.08 },
    ],
  },
  pembangunan: {
    ipm2024: 75.02, // Indeks Pembangunan Manusia, BPS 2024
    ipmSeries: [
      { tahun: 2020, nilai: 71.94 },
      { tahun: 2021, nilai: 72.29 },
      { tahun: 2022, nilai: 72.91 },
      { tahun: 2023, nilai: 74.39 },
      { tahun: 2024, nilai: 75.02 },
    ],
    harapanHidup2024: 74.15, // tahun, BPS 2024
    lamaSekolah2024: 9.13, // tahun rata-rata lama sekolah, BPS 2024
    harapanLamaSekolah2024: 13.21, // tahun, BPS 2024
    pengeluaranPerKapita2024: 13.05, // Rp juta per tahun (disesuaikan), BPS 2024
  },
  perdagangan: {
    ekspor2024: 264.70, // US$ miliar, BPS 2024
    impor2024: 233.66, // US$ miliar, BPS 2024
    surplus2024: 31.04, // US$ miliar, BPS 2024
    eksporSeries: [
      { tahun: 2020, nilai: 163.19 },
      { tahun: 2021, nilai: 231.61 },
      { tahun: 2022, nilai: 291.90 },
      { tahun: 2023, nilai: 258.82 },
      { tahun: 2024, nilai: 264.70 },
    ],
    imporSeries: [
      { tahun: 2020, nilai: 141.57 },
      { tahun: 2021, nilai: 196.19 },
      { tahun: 2022, nilai: 237.52 },
      { tahun: 2023, nilai: 221.89 },
      { tahun: 2024, nilai: 233.66 },
    ],
    mitra2024: [
      { negara: 'Tiongkok', nilai: 62.43 },
      { negara: 'Amerika Serikat', nilai: 26.31 },
      { negara: 'Jepang', nilai: 17.71 },
      { negara: 'India', nilai: 15.51 },
      { negara: 'Singapura', nilai: 12.68 },
    ],
  },
  sosial: {
    wisman2024: 13.90, // juta kunjungan wisatawan mancanegara, BPS 2024
    padi2024: 52.66, // juta ton GKG, BPS 2024
    penggunaInternet2024: 79.5, // % penduduk pengguna internet, APJII 2024
    provinsi38: 38, // jumlah provinsi, 2024
    kabKota514: 514, // kabupaten/kota (416 kabupaten + 98 kota), 2024
  },
};
