// Ubah isi di antara tanda kutip. Simpan dengan Ctrl+S.
const config = {
  penerima: "Yuyun",
  pengirim: "Aku", // Ganti dengan nama atau panggilanmu
  kode: "1012",
  target: "2027-01-01T00:00:00+07:00",
  simulasi: false, // true untuk tes lokal
  detik: 10,
  whatsapp: "", // digit internasional saja, kosong untuk mode salin
  dialog: [
    "Haiii! Aku Yuyun!",
    "Lho, nama kamu {nama} juga? Berarti hari ini Yuyun nemenin {nama}!",
    "Ada yang titip surat buat kamu. Makasih ya udah nunggu."
  ],
  tunggu: "Kita tunggu tengah malam bareng, ya. Suratnya sudah siap!",
  harapan: "Semoga tahun ini kamu punya banyak alasan buat tersenyum, dan cukup waktu buat menikmati hal-hal kecil yang kamu suka.",
  // Contoh surat. Satu baris dalam daftar ini menjadi satu paragraf.
  surat: [
    "Hai, {nama}.",
    "Tanggal 10 Desember 2026 kita pertama kali ngobrol. Kalau waktu itu ada yang bilang aku bakal belajar bikin web buat ngasih kamu surat, mungkin aku bakal ketawa dulu.",
    "Soal yang kemarin aku bilang, aku suka sama kamu. Makasih ya udah mau nunggu sampai surat ini selesai. Aku pengin kamu tahu kalau aku senang bisa kenal kamu.",
    "Aku pengin kenal kamu lebih dekat. Tapi kamu nggak perlu jawab malam ini. Kalau sudah siap, bilang aja sejujurnya, ya. Apa pun jawabanmu, aku akan menghargainya.",
    "Selamat tahun baru, {nama}!"
  ],
  // Tiap pasangan berisi pilihan dan penutupnya.
  jawaban: [
    ["Aku juga punya perasaan yang sama", "Makasih udah cerita, {nama}. Aku senang banget. Kita pelan-pelan saling kenal, ya."],
    ["Aku masih butuh waktu", "Makasih udah bilang, {nama}. Ambil waktu yang kamu butuhkan. Nggak ada tenggat buat jawab."],
    ["Aku ingin kita tetap berteman", "Makasih udah jujur, {nama}. Aku menghargai pilihanmu dan akan menjaga batas yang nyaman buat kamu."]
  ]
};
