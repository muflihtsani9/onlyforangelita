/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║           OCEAN BIRTHDAY — SEMUA PENGATURAN DI SINI         ║
 * ║  Kamu HANYA perlu edit file ini. Tidak perlu buka file lain. ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 *  Cara pakai:
 *  1. Baca setiap bagian (1–7)
 *  2. Ganti nilai yang ada tanda  ← GANTI INI
 *  3. Simpan file → refresh browser
 */

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   1. PIN MASUK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   PIN 4–6 angka yang harus diketik tamu untuk membuka website.  */
const WEBSITE_PIN = "2306";              // ← GANTI PIN

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   2. NAMA PENERIMA
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nama yang muncul di halaman utama (hero).                      */
const RECIPIENT_NAME = "Angelita priskilla putri";           // ← GANTI NAMA


/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   3. MUSIK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FILE MUSIK  → taruh di:  assets/music/song1.mp3
   FOTO COVER  → taruh di:  assets/music/song1.jpeg  (rasio 3:4)
   Lalu ganti judul dan nama artis di bawah ini.                  */
const MUSIC_TRACKS = [
  {
    title:  "Masa ini, masa nanti, masa indah lainnya",             // ← GANTI JUDUL LAGU
    artist: "Nuca",                   // ← GANTI NAMA ARTIS
    src:    "assets/music/song1.mp3",    //   (nama file mp3 — jangan diubah kecuali nama filenya beda)
    cover:  "assets/music/song1.jpeg",   //   (nama file cover — jangan diubah kecuali nama filenya beda)
    startTime: 0,                           // ← MULAI DARI DETIK KE BERAPA
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   4. FOTO GALERI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Taruh foto di:  assets/images/
   Nama file harus:  img1.jpeg  img2.jpeg  … img8.jpeg
   Ganti caption (keterangan foto) di setiap baris.               */
const GALLERY_PHOTOS = [
  { file: "img1.jpeg", caption: "Satu senyuman darimu bisa memperbaiki seluruh hariku." },  // ← GANTI CAPTION
  { file: "img2.jpeg", caption: "Kamu adalah alasan hatiku terasa begitu penuh." },
  { file: "img3.jpeg", caption: "Setiap detik bersamamu adalah favoritku." },
  { file: "img4.jpeg", caption: "Beberapa orang mencari kebahagiaan, aku menemukan milikku ada padamu." },
  { file: "img5.jpeg", caption: "Kamu mengubah hidup biasaku menjadi sesuatu yang indah." },
  { file: "img6.jpeg", caption: "Hatiku terasa paling aman saat bersamamu." },
  { file: "img7.jpeg", caption: "Jika aku bisa mengulang suatu momen, aku akan memilih kita setiap saat." },
  { file: "img8.jpeg", caption: "Masih menjadi orang favoritku, selalu." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   5. ISI SURAT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Setiap string adalah satu paragraf.
   Bisa ditambah atau dikurangi paragrafnya.                       */
const LETTER_PARAGRAPHS = [
  "Happy Birthday my sunshine 🤍",
  "Hari ini hari yang spesial, karna hari ini adalah hari lahirnya seseorang yang sekarang jadi salah satu alasan kenapa aku bisa ngerasa lebih semangat ngejalanin hari-hari. Aku cuma mau bilang makasih, makasih banyak karna kamu udah hadir di hidup aku.",
  "Makasih karna selama ini kamu selalu baik sama aku. Makasih karna kamu selalu berusaha ngertiin aku, bahkan di saat aku lagi sibuk, lagi capek, lagi banyak pikiran, atau bahkan pas aku lagi nyebelin sekalipun. Kamu selalu punya cara buat tetap ada dan juga nemenin aku.",
  "Aku juga kagum sama kamu. Kamu itu orang yang penyabar, hatinya lembut, selalu peduli sama orang lain,apalagi punya senyum yang entah kenapa selalu berhasil bikin aku tenang. Sesimpel liat kamu senyum aja kadang bisa bikin hari aku yang berantakan jadi jauh lebih baik.",
  "Aku sadar mungkin aku belum jadi orang yang sempurna buat kamu. Seringkali aku terlalu sibuk, kadang kurang peka, kadang masih banyak kurangnya. Tapi di balik semua itu, aku bersyukur kamu tetap mau ada di samping aku. Makasih udah bertahan, makasih udah percaya sama aku, dan makasih udah jadi diri kamu yang sekarang.",
  "Di umur kamu yang baru ini, aku berharap semua hal baik dateng ke hidup kamu. Semoga kamu selalu sehat, selalu bahagia, selalu dikelilingi orang-orang yang sayang sama kamu, dan semoga semua doa yang kamu simpan dalam hati satu per satu bisa terwujud.",
  "Apalagi bentar lagi kamu bakal masuk ke dunia perkuliahan. Aku doain semoga semua prosesnya lancar, semoga kamu ketemu lingkungan yang baik, teman-teman yang baik, dan semoga setiap langkah yang kamu ambil bisa membawa kamu lebih dekat sama semua mimpi yang selama ini kamu perjuangin.",
  "Jangan pernah ragu sama diri kamu sendiri ya. Kamu jauh lebih hebat, lebih kuat, dan lebih berharga dari yang kamu kira. Aku percaya kamu bisa melewatin semua tantangan yang ada di depan nanti.",
  "Terakhir, aku cuma mau bilang sekali lagi...",
  "Makasih udah hadir di hidup aku, Angelita Priskilla Putri. Makasih udah jadi rumah yang nyaman, jadi tempat cerita, jadi tempat pulang, dan jadi salah satu bagian terbaik yang pernah aku temuin.",
  "Semoga di hari ulang tahun kamu ini, kamu ngerasa dicintai, dihargai, dan disayang sebesar-besarnya.",
  "Selamat ulang tahun, sayang 🤍",
  "Aku harap senyum manis itu selalu ada, hari ini, besok, dan seterusnya."
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   6. KENANGAN (TIMELINE)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   depth  = kedalaman yang ditampilkan (label saja)
   year   = judul bab
   title  = judul kenangan
   text   = isi cerita                                             */
const MEMORIES = [
  {
    depth: "2m",
    year:  "Bab Satu",
    title: "Di Mana Semuanya Dimulai",
    text:  "Momen ketika semuanya terasa pas dan tiba-tiba masuk akal.",
  },
  {
    depth: "8m",
    year:  "Bab Dua",
    title: "Hari-Hari Tenang",
    text:  "Hanya kamu, aku, dan momen-momen sederhana yang ternyata sangat berarti.",
  },
  {
    depth: "16m",
    year:  "Bab Tiga",
    title: "Melewati Badai",
    text:  "Kita punya hari-hari yang berat, tapi jujur saja, kita selalu menemukan jalan kembali.",
  },
  {
    depth: "24m",
    year:  "Bab Empat",
    title: "Menemukan Cahaya",
    text:  "Kamu benar-benar bagian paling terang dalam perjalananku, bahkan di perairan terdalam sekalipun.",
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   7. UCAPAN ULANG TAHUN
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   icon: wave | shell | star | compass | anchor | heart
   text: isi ucapannya                                            */
const WISHES = [
  { icon: "wave",    text: "Semoga tahun ini memberimu ketenangan laut dan sedalam kebaikanmu." },
  { icon: "shell",   text: "Semoga hari-harimu secerah matahari di atas air, dan malam-malammu sedamai air laut yang surut." },
  { icon: "star",    text: "Semoga setiap harapan kecilmu tiba tepat saat kamu paling membutuhkannya." },
  { icon: "compass", text: "Ke mana pun tahun ini membawamu, aku harap kamu selalu menemukan jalan kembali ke orang-orang yang memujamu." },
  { icon: "anchor",  text: "Tetap membumi, tetap bersyukur, dan jujur saja, tetaplah seindah dirimu yang sekarang." },
  { icon: "heart",   text: "Selamat ulang tahun — bersulang untuk satu tahun kenangan yang benar-benar layak disimpan." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   JANGAN EDIT DI BAWAH INI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
(function (window) {
  window.WEBSITE_PIN = String(WEBSITE_PIN);
  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   8. WHATSAPP REPLY BUTTON
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nomor WA untuk membalas pesan setelah lilin ditiup.
   Gunakan format internasional tanpa tanda + (contoh: 62812...) */
const WHATSAPP_NUMBER = "6281234567890";   // ← GANTI NOMOR WA YANG ORDER
const WHATSAPP_MESSAGE = "Hei, aku baru saja membuka botolnya. Terima kasih sudah membuat hariku berkesan! ✨"; // ← GANTI PESAN OTOMATIS

window.OCEAN_SETTINGS = {
    recipientName:    String(RECIPIENT_NAME),
    galleryPhotos:    GALLERY_PHOTOS,
    musicTracks:      MUSIC_TRACKS,
    letterParagraphs: LETTER_PARAGRAPHS,
    memories:         MEMORIES,
    wishes:           WISHES,
    whatsappNumber:   WHATSAPP_NUMBER,
    whatsappMessage:  WHATSAPP_MESSAGE
  };
})(window);
