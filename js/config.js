// Ubah isi di antara tanda kutip. Simpan dengan Ctrl+S.
const config = {
  penerima: "Yuyun",
  pengirim: "Aku", // Ganti dengan nama atau panggilanmu
  kode: "1012",
  target: "2027-01-01T00:00:00+07:00",
  simulasi: false, // true untuk tes lokal
  detik: 10,
  whatsapp: "088216952708", // digit internasional saja, kosong untuk mode salin
  dialog: [
    "Haiii! Aku Yuyun!",
    "eh, nama kamu yunda kan ? Berarti hari ini Yuyun nemenin yunda!",
    "Ada yang titip surat buat kamu. Makasih ya udah nunggu."
  ],
  tunggu: "Kita tunggu tengah malam bareng, ya. Suratnya sudah siap!",
  harapan: "Semoga tahun ini kamu punya banyak alasan buat tersenyum, dan cukup waktu buat menikmati hal-hal kecil yang kamu suka.",
  // Contoh surat. Satu baris dalam daftar ini menjadi satu paragraf.
  surat: [
    "Hai, yunda.",
    "Tanggal 10 Desember 2026 kita pertama kali ngobrol. Kalau waktu itu aku bakal bikinin sesuatu buat kamu menjawab.",
    "Soal yang kemarin aku bilang, aku mau menjadi pemilik senyumu,pemilik hatimu.pemilik hati yang ngak akan pernah nyakitin-mu.Makasih ya udah mau nunggu sampai surat ini selesai.",
    "Aku pengin kenal kamu lebih dekat. Tapi kamu nggak perlu jawab malam ini. Kalau sudah siap, bilang aja sejujurnya, ya. Apa pun jawabanmu, aku akan menghargainya.",
    "Selamat tahun baru, yunda!"
  ],
  // Tiap pasangan berisi pilihan dan penutupnya.
  jawaban: [
    ["Aku juga punya perasaan yang sama", "Makasih udah cerita, {nama}. Aku senang banget. Kita jalanin bersama, ya."],
    ["Aku masih butuh waktu", "Makasih udah bilang, {nama}. Ambil waktu yang kamu butuhkan. Nggak ada tenggat buat jawab."],
    ["Aku ingin kita tetap berteman", "nemen rek mosok tego se wkwkwkw, {nama}. Aku menghargai pilihanmu dan akan menjaga batas yang nyaman buat kamu."]
  ]
};
