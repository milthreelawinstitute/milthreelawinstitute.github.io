/* =====================================================================
   DAFTAR KEGIATAN MILTHREE LAW INSTITUTE
   ---------------------------------------------------------------------
   Cukup edit file ini untuk menambah atau mengubah kegiatan.
   Halaman otomatis memisahkan kegiatan menjadi:
     • "Agenda mendatang"  → tanggal hari ini atau setelahnya (label "Coming soon")
     • "Sudah terlaksana"  → tanggal yang sudah lewat (label "Selesai")
   Jadi setelah acara lewat, TIDAK perlu dipindahkan manual.
   Tinggal isi jumlah peserta (hadir) setelah acara selesai.

   Cara menambah kegiatan: salin satu blok { ... }, tempel di atas blok
   pertama, lalu ganti isinya. Jangan lupa tanda koma di antara blok.
   Upload juga file flyer-nya ke GitHub, di folder yang sama.

   Isian:
     judul      : nama kegiatan (wajib)
     tanggal    : "TAHUN-BULAN-TANGGAL", contoh "2027-01-20" (wajib)
     selesai    : (opsional) tanggal akhir kalau acaranya lebih dari sehari
     jam        : (opsional) contoh "14.00 WIB – selesai" (dipakai untuk hitung mundur)
     jenis      : Forum / Seminar / Diskusi / Publikasi / Kampanye / Lembaga / lainnya
     seri       : (opsional) nama program, contoh "Milthree Law Talk"
     tema       : (opsional) tema acara, tanpa tanda kutip
     tempat     : (opsional) contoh "Zoom Meeting"
     ringkas    : (opsional) 1–3 kalimat penjelasan
     narasumber : (opsional) daftar { nama: "...", ket: "jabatan / kampus" }
     moderator  : (opsional) { nama: "...", ket: "..." }
     mc         : (opsional) { nama: "...", ket: "..." }
     mitra      : (opsional) daftar lembaga mitra, contoh ["Fakultas Hukum Universitas Udayana"]
     hadir      : (opsional) jumlah peserta yang hadir, contoh 199
     manfaat    : (opsional) daftar, contoh ["E-sertifikat", "Materi eksklusif"]
     poster     : (opsional) nama file flyer, contoh "poster-forum-vol3.webp"
     tautan     : (opsional) link pendaftaran / postingan Instagram / rekaman
     teksTautan : (opsional) tulisan tombolnya, contoh "Daftar sekarang"
   ===================================================================== */

window.KEGIATAN = [
  {
    judul: "Milthree Constitutional Forum Vol. 2 2026",
    seri: "Milthree Constitutional Forum",
    tema: "Legislative Capture: Ancaman Dominasi Oligarki dalam Pembentukan Hukum Nasional",
    tanggal: "2026-12-17",
    jam: "14.00 WIB – selesai",
    jenis: "Forum",
    tempat: "Zoom Meeting",
    narasumber: [{ nama: "Bagus Hermanto, S.H., M.H.", ket: "Akademisi/Dosen Fakultas Hukum Universitas Udayana" }],
    moderator: { nama: "Sri Wahyuni", ket: "Volunteer Milthree Law Institute" },
    mitra: ["Fakultas Hukum Universitas Udayana"],
    poster: "poster-forum-vol2.webp",
    tautan: "https://www.instagram.com/p/Dg5TgyQmhyF/",
    teksTautan: "Daftar lewat Instagram"
  },
  {
    judul: "Seminar Konstitusi Nasional 2026",
    seri: "Milthree Law Talk",
    tema: "Konstitusi untuk Masa Depan: Menjawab Tantangan Demokrasi dan Dinamika Ketatanegaraan Indonesia",
    tanggal: "2026-12-12",
    jam: "10.00 WIB – selesai",
    jenis: "Seminar",
    tempat: "Zoom Meeting",
    hadir: 199,
    narasumber: [
      { nama: "Dr. Adv. Wilma Silalahi, S.H., M.H., M.Kn., C.Med.", ket: "Panitera Mahkamah Konstitusi Ahli Madya/Dosen FH Universitas Tarumanagara" },
      { nama: "Assoc. Prof. Dr. Wahyu Nugroho, S.H., M.H.", ket: "Wakil Direktur Jimly School Law and Government/Dosen FH Universitas Sahid" },
      { nama: "Assoc. Prof. Dr. Eka NAM Sihombing, S.H., M.Hum.", ket: "Ketua Pengurus Wilayah APHTN-HAN Sumatera Utara/Dosen FH Universitas Muhammadiyah Sumut" }
    ],
    moderator: { nama: "Ria Ulina Lestari Sembiring", ket: "Mahasiswa Fakultas Hukum Universitas Sumatera Utara" },
    mc: { nama: "Gladys Floranti Samosir", ket: "Mahasiswa Fakultas Hukum Universitas Sumatera Utara" },
    mitra: ["Jimly School Law and Government", "APHTN-HAN", "PERMATA Fakultas Hukum USU"],
    manfaat: ["E-sertifikat", "Materi eksklusif", "Relasi dan wawasan baru"],
    poster: "poster-seminar-konstitusi.webp"
  },
  {
    judul: "Milthree Law News: Pengisian jabatan Wakil Presiden lewat Pasal 8 ayat (2) UUD 1945",
    tanggal: "2026-12-11",
    jenis: "Publikasi",
    ringkas: "Catatan hukum atas pelantikan Wakil Presiden RI ke-15 oleh MPR, pertama kalinya mekanisme Pasal 8 ayat (2) UUD 1945 hasil Perubahan Ketiga dijalankan.",
    tautan: "https://www.instagram.com/p/DgzimYrhiwK/",
    teksTautan: "Baca di Instagram"
  },
  {
    judul: "Milthree Constitutional Forum 2026",
    seri: "Milthree Constitutional Forum",
    tema: "Politik Hukum Kesehatan Nasional: Menakar Batas Kewenangan Pemerintah dalam Perspektif Negara Hukum",
    tanggal: "2026-12-10",
    jam: "13.00 WIB – selesai",
    jenis: "Forum",
    tempat: "Zoom Meeting",
    hadir: 167,
    narasumber: [{ nama: "Dania Rizky Nabilla Gumilar, S.H., M.H.", ket: "Dosen Hukum Administrasi Negara Fakultas Hukum Universitas Indonesia" }],
    moderator: { nama: "Agus Jakaria", ket: "Volunteer Milthree Law Institute" },
    poster: "poster-forum-vol1.webp"
  },
  {
    judul: "Peringatan Hari Antikorupsi Sedunia 2026",
    tanggal: "2026-12-09",
    jenis: "Kampanye",
    ringkas: "Ajakan membangun budaya integritas dan menegakkan supremasi hukum: pemberantasan korupsi adalah tanggung jawab seluruh elemen bangsa.",
    tautan: "https://www.instagram.com/p/DguUUDcPS_k/",
    teksTautan: "Lihat di Instagram"
  },
  {
    judul: "Berdirinya Milthree Law Institute",
    tanggal: "2026-11-23",
    jenis: "Lembaga",
    ringkas: "Didirikan oleh Geofani Milthree Saragih dan Daniel NP Tampubolon sebagai wadah kajian Hukum Tata Negara di Indonesia, bagian integral dari Milthree Law Journal (MLJ)."
  }
];
