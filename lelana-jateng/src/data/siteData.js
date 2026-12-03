// Data kategori, wilayah, destinasi, gending, dan catatan awal.

export const CATEGORIES = [
  "Semua",
  "Wisata Alam",
  "Villa & Penginapan",
  "Kafe & Kedai",
  "Tempat Makan & Kuliner",
  "Hidden Gem"
];

// Daftar Gending Khas Jawa Tengah (Tangga Nada Slendro & Pelog)
export const JAVANESE_TRACKS = [
  {
    id: "ketawang-pendopo-solo",
    title: "Ketawang Pendopo Solo",
    laras: "Slendro",
    tempoMs: 420,
    scale: [196.0, 220.0, 261.63, 293.66, 329.63, 392.0, 440.0, 523.25],
    pattern: [0, 2, 3, 4, 3, 2, 1, 2, 3, 4, 5, 4, 3, 2, 1, 0]
  },
  {
    id: "ladrang-kabut-dieng",
    title: "Ladrang Kabut Dieng",
    laras: "Pelog Nem",
    tempoMs: 390,
    scale: [185.0, 207.65, 246.94, 277.18, 311.13, 369.99, 415.3, 493.88],
    pattern: [0, 1, 2, 4, 3, 2, 1, 0, 2, 3, 4, 5, 4, 2, 1, 0]
  },
  {
    id: "lancaran-pesisir-semarang",
    title: "Lancaran Pesisir Semarang",
    laras: "Slendro Manyura",
    tempoMs: 350,
    scale: [220.0, 246.94, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33],
    pattern: [0, 3, 2, 4, 1, 3, 2, 5, 4, 3, 2, 1, 2, 3, 4, 0]
  }
];

export const REGIONS = [
  "Semua Wilayah",
  "Dieng / Wonosobo",
  "Semarang",
  "Solo",
  "Magelang",
  "Karanganyar",
  "Purwokerto & Banyumas",
  "Purbalingga & Pemalang",
  "Salatiga & Kopeng",
  "Pekalongan & Batang",
  "Tegal & Brebes",
  "Klaten & Boyolali",
  "Sragen & Grobogan",
  "Kendal & Demak",
  "Jepara & Kudus",
  "Kebumen & Cilacap",
  "Temanggung & Banjarnegara",
  "Rembang & Pati"
];

export const SPOTS_DATA = [
  {
    id: "sikunir",
    name: "Bukit Sikunir Sembungan",
    region: "Dieng / Wonosobo",
    category: "Wisata Alam",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "04.00 – 07.00 WIB",
    mustTry: "Golden Sunrise & Kentang Rebus Hangat",
    summary:
      "Desa tertinggi di Pulau Jawa dengan jalur pendakian ringan menuju titik pandang matahari terbit keemasan di atas lautan awan.",
    route:
      "Dari pusat Kota Wonosobo, arahkan kendaraan ke kawasan Dieng Kulon (±45 menit), lalu ikuti penunjuk jalan ke Desa Sembungan selama 15 menit.",
    tips: [
      "Tiba di area parkir Telaga Cebong sebelum pukul 04.00 WIB agar tidak terjebak antrean tanjakan.",
      "Gunakan jaket tahan angin dan sarung tangan karena suhu dini hari sering menyentuh 6–9°C.",
      "Pilih bulan Mei–September untuk peluang lautan awan dan langit cerah paling optimal."
    ],
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "spiegel",
    name: "Spiegel Bar & Bistro",
    region: "Semarang",
    category: "Kafe & Kedai",
    cost: 75000,
    costLabel: "Rp 50.000 – 120.000",
    bestTime: "16.30 – 21.00 WIB",
    mustTry: "Manual Brew Arjuna & Pasta Klasik",
    summary:
      "Bangunan cagar budaya berarsitektur kolonial tahun 1895 di jantung Kota Lama Semarang dengan langit-langit tinggi dan jendela lengkung ikonik.",
    route:
      "Terletak di Jl. Letjen Suprapto No. 34, tepat di seberang Taman Srigunting Kota Lama Semarang (±10 menit dari Stasiun Tawang).",
    tips: [
      "Reservasi meja dekat jendela besar jika berkunjung pada akhir pekan sore.",
      "Waktu terbaik datang adalah menjelang senja untuk menikmati transisi lampu klasik kawasan Kota Lama.",
      "Gunakan area parkir terpusat di sekitar Jalan Sendowo lalu berjalan kaki menyusuri trotoar."
    ],
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "wedangan-pendopo",
    name: "Wedangan Pendopo Solo",
    region: "Solo",
    category: "Kafe & Kedai",
    cost: 35000,
    costLabel: "Rp 20.000 – 50.000",
    bestTime: "18.30 – 22.30 WIB",
    mustTry: "Wedang Uwuh, Jadha Bakar & Sate Kere",
    summary:
      "Ruang singgah bernuansa pendopo Jawa klasik dengan koleksi barang antik, iringan keroncong lembut, dan sajian angkringan autentik.",
    route:
      "Berada di kawasan Mangkubumen, Banjarsari, Solo (±7 menit berkendara dari Stasiun Solo Balapan).",
    tips: [
      "Pilih duduk di teras pendopo terbuka untuk merasakan angin malam kota Solo.",
      "Cicipi aneka sate-satean yang dibakar langsung di tungku arang setelah dipesan.",
      "Cocok untuk obrolan santai berdurasi panjang tanpa terburu-buru."
    ],
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "punthuk-setumbu",
    name: "Punthuk Setumbu",
    region: "Magelang",
    category: "Wisata Alam",
    cost: 20000,
    costLabel: "Rp 20.000",
    bestTime: "04.30 – 06.30 WIB",
    mustTry: "Siluet Candi Borobudur di Balik Kabut",
    summary:
      "Bukit setinggi 400 mdpl di gugusan Pegunungan Menoreh yang menawarkan panorama kabut pagi menyelimuti Candi Borobudur dari kejauhan.",
    route:
      "Dari kawasan Candi Borobudur, arahkan kendaraan ke barat menuju Desa Karangrejo (±10 menit) melalui jalan desa beraspal mulus.",
    tips: [
      "Siapkan senter ponsel saat menapaki anak tangga batu menuju gardu pandang sebelum subuh.",
      "Selesai menikmati pagi, mampir sarapan ke kedai-kedai warga di kaki bukit.",
      "Bawa lensa tele jika ingin mengabadikan puncak stupa Borobudur di tengah kabut."
    ],
    image:
      "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kemuning",
    name: "Perkebunan Teh Kemuning",
    region: "Karanganyar",
    category: "Wisata Alam",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "07.00 – 10.30 WIB",
    mustTry: "Teh Hijau Seduh Lokal & Jembatan Kaca",
    summary:
      "Hamparan hijau kebun teh di lereng barat Gunung Lawu dengan udara sejuk dan jalur jalan kaki yang menenangkan.",
    route:
      "Dari Kota Solo menuju Karanganyar lalu naik ke arah Ngargoyoso (±1 jam perjalanan via Jalan Raya Solo–Tawangmangu).",
    tips: [
      "Datang pagi hari sebelum kabut turun menutup pemandangan lembah.",
      "Kombinasikan kunjungan dengan Candi Cetho atau Candi Sukuh yang searah jalur naik.",
      "Gunakan alas kaki yang nyaman jika ingin menyusuri pematang kebun teh."
    ],
    image:
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kopi-ampirono",
    name: "Kedai Kopi Ampirono",
    region: "Magelang",
    category: "Kafe & Kedai",
    cost: 40000,
    costLabel: "Rp 25.000 – 55.000",
    bestTime: "15.30 – 18.00 WIB",
    mustTry: "Kopi Tubruk Menoreh & Geblek Hangat",
    summary:
      "Kedai bergaya rumah limasan Jawa yang menghadap langsung ke bentang sawah terasering dan perbukitan Menoreh.",
    route:
      "Berada di jalur perbatasan Borobudur – Kalibawang (±20 menit ke arah selatan dari Candi Borobudur).",
    tips: [
      "Waktu paling syahdu adalah pukul 16.00 WIB saat cahaya matahari miring menyinari petak sawah.",
      "Area parkir cukup terbatas di akhir pekan, pertimbangkan datang sedikit lebih awal.",
      "Coba kudapan tradisional geblek dengan sambal kacang atau tempe mendoan."
    ],
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "curug-lawe",
    name: "Curug Lawe Benowo",
    region: "Semarang",
    category: "Hidden Gem",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "07.30 – 11.00 WIB",
    mustTry: "Trekking Hutan Lindung Ungaran",
    summary:
      "Air terjun kembar yang tersembunyi di balik rimbun hutan lindung lereng Gunung Ungaran dengan jalur trekking menyusuri saluran irigasi tua.",
    route:
      "Menuju Desa Kalisidi, Ungaran Barat (±35 menit dari pusat Kota Semarang), lalu berjalan kaki sekitar 45 menit dari pos masuk.",
    tips: [
      "Gunakan sepatu trekking atau sandal gunung anti-selip karena jalur cenderung lembap.",
      "Hindari berkunjung saat hujan deras demi keamanan debit aliran sungai.",
      "Bawa air minum secukupnya karena di dalam jalur hutan tidak terdapat warung."
    ],
    image:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "umbul-ponggok",
    name: "Umbul Ponggok & Rivermoon",
    region: "Klaten & Boyolali",
    category: "Wisata Alam",
    cost: 25000,
    costLabel: "Rp 15.000 – 40.000",
    bestTime: "08.00 – 10.30 WIB",
    mustTry: "Snorkeling Mata Air Alami & Santai Tepian Sungai",
    summary:
      "Mata air alami dengan kejernihan tinggi dan dasar berpasir yang berdekatan dengan area bersantai di tepi aliran Sungai Pusur.",
    route:
      "Terletak di Kecamatan Polanharjo, Klaten (±30 menit dari Kota Solo maupun pusat Kota Klaten).",
    tips: [
      "Datang pagi hari saat air masih sangat jernih dan sinar matahari menembus dasar kolam.",
      "Setelah berenang, lanjutkan makan siang santai di tepian Sungai Pusur yang teduh.",
      "Bawa pakaian ganti dan kantong kedap air untuk perangkat elektronik."
    ],
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "limpakuwus",
    name: "Hutan Pinus Limpakuwus",
    region: "Purwokerto & Banyumas",
    category: "Wisata Alam",
    cost: 20000,
    costLabel: "Rp 20.000",
    bestTime: "08.00 – 11.30 WIB",
    mustTry: "Jalan Santai di Bawah Tegakan Pinus Slamet",
    summary:
      "Kawasan hutan pinus sejuk di lereng selatan Gunung Slamet yang sering diselimuti kabut tipis di sela-sela batang pohon tinggi.",
    route:
      "Dari pusat Kota Purwokerto naik ke arah Baturraden (±30 menit), berjarak sekitar 2 km di atas Lokawisata Baturraden.",
    tips: [
      "Bawa jaket tipis meskipun datang di siang hari karena suhu berkisar 18–22°C.",
      "Tersedia area duduk kayu dan kedai kopi kecil di dalam kawasan hutan.",
      "Sangat cocok untuk wisata keluarga maupun piknik tenang."
    ],
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "bukit-love-karimunjawa",
    name: "Bukit Love & Tanjung Gelam",
    region: "Jepara & Kudus",
    category: "Hidden Gem",
    cost: 30000,
    costLabel: "Rp 20.000 – 45.000",
    bestTime: "15.30 – 18.00 WIB",
    mustTry: "Kelapa Muda & Panorama Laut Jawa",
    summary:
      "Perpaduan perbukitan pandang yang menghadap gugusan pulau Karimunjawa serta pantai berpasir putih dengan pohon kelapa miring ikonik.",
    route:
      "Ditempuh melalui penyeberangan kapal cepat dari Pelabuhan Kartini Jepara (±2 jam), dilanjutkan berkendara 15 menit dari alun-alun pulau.",
    tips: [
      "Sewa sepeda motor di pulau utama untuk fleksibilitas berpindah antar pantai.",
      "Nikmati matahari terbenam di Tanjung Gelam lalu singgah makan malam hidangan laut di alun-alun.",
      "Pesan tiket kapal penyeberangan jauh hari terutama saat musim liburan."
    ],
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "telaga-warna",
    name: "Telaga Warna & Batu Pandang",
    region: "Dieng / Wonosobo",
    category: "Wisata Alam",
    cost: 22000,
    costLabel: "Rp 22.000",
    bestTime: "07.30 – 10.00 WIB",
    mustTry: "Panorama Dua Telaga dari Batu Ratapan Angin",
    summary:
      "Danau vulkanik dengan gradasi warna air hijau kebiruan akibat kandungan belerang yang tampak memukau dari puncak Batu Pandang Ratapan Angin.",
    route:
      "Berada di kawasan inti Dataran Tinggi Dieng, berjarak hanya 5 menit dari Kompleks Candi Arjuna.",
    tips: [
      "Naik ke Batu Pandang Ratapan Angin untuk melihat Telaga Warna dan Telaga Pengilon berdampingan.",
      "Gunakan tabir surya karena radiasi matahari di dataran tinggi terasa terik meski udara dingin.",
      "Jangan melewati batas pagar pengaman di area kawah belerang."
    ],
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "cold-n-brew-solo",
    name: "Cold 'N Brew Veteran Solo",
    region: "Solo",
    category: "Kafe & Kedai",
    cost: 45000,
    costLabel: "Rp 30.000 – 65.000",
    bestTime: "09.00 – 17.00 WIB",
    mustTry: "Cold White Signature & Croissant Almond",
    summary:
      "Kedai kopi lokal kebanggaan Solo dengan tata ruang hangat, pencahayaan alami, serta racikan kopi dingin yang konsisten.",
    route:
      "Terletak di Jl. Veteran No. 136, Gajahan, Pasar Kliwon, Solo (±8 menit dari Keraton Surakarta).",
    tips: [
      "Tersedia banyak stopkontak dan meja nyaman jika ingin bekerja santai.",
      "Coba varian kopi susu dingin khas mereka yang tidak terlalu manis.",
      "Bisa menjadi titik singgah sebelum berkeliling Kampung Batik Kauman atau Laweyan."
    ],
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "nepal-van-java",
    name: "Dusun Butuh (Nepal van Java)",
    region: "Magelang",
    category: "Wisata Alam",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "06.00 – 09.00 WIB",
    mustTry: "Lanskap Rumah Bertingkat di Kaki Gunung Sumbing",
    summary:
      "Permukiman warga di lereng selatan Gunung Sumbing pada ketinggian 1.600 mdpl dengan rumah-rumah bertingkat warna-warni berlatar puncak gunung.",
    route:
      "Dari pusat Kota Magelang arahkan kendaraan ke Kecamatan Kaliangkrik menuju Desa Temanggung (±45 menit menanjak).",
    tips: [
      "Pastikan kondisi rem dan kopling kendaraan prima karena jalur menanjak cukup curam.",
      "Gunakan jasa ojek warga lokal dari gerbang desa menuju teras pandang utama.",
      "Jaga ketenangan dan hormati privasi warga karena kawasan ini merupakan permukiman aktif."
    ],
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "candi-gedong-songo",
    name: "Kompleks Candi Gedong Songo",
    region: "Semarang",
    category: "Wisata Alam",
    cost: 20000,
    costLabel: "Rp 15.000 – 25.000",
    bestTime: "07.00 – 10.00 WIB",
    mustTry: "Jalur Candi Bersejarah & Pemandian Air Panas Belerang",
    summary:
      "Gugusan candi peninggalan Hindu abad ke-9 yang tersebar di lereng Gunung Ungaran dengan udara sejuk dan kabut tipis yang kerap turun.",
    route:
      "Terletak di Desa Candi, Kecamatan Bandungan, Kabupaten Semarang (±1 jam dari pusat Kota Semarang via Ungaran).",
    tips: [
      "Gunakan sepatu jalan yang nyaman karena jarak antar kelompok candi cukup menanjak.",
      "Tersedia opsi berkuda yang dipandu warga lokal untuk menyusuri jalur antar candi.",
      "Singgah di kawasan Bandungan untuk mencicipi tahu serasi hangat setelah turun."
    ],
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "eastman-coffee-semarang",
    name: "Eastman Coffee House",
    region: "Semarang",
    category: "Kafe & Kedai",
    cost: 65000,
    costLabel: "Rp 45.000 – 95.000",
    bestTime: "08.00 – 14.00 WIB",
    mustTry: "Brunch Platter & Espresso Tonic",
    summary:
      "Kafe ikonik di pusat Kota Semarang dengan interior kayu industrial hangat, aroma kopi sangrai segar, dan sajian sarapan bergaya artisan.",
    route:
      "Berada di Jl. Ahmad Yani No. 140, Karangkidul, Semarang Tengah (±5 menit dari kawasan Simpang Lima).",
    tips: [
      "Datang sebelum pukul 09.30 WIB di akhir pekan untuk mendapatkan meja tanpa antre.",
      "Coba menu sarapan hangat mereka yang cocok dipadukan dengan seduhan kopi manual.",
      "Area parkir tersedia di sisi jalan dan halaman depan kafe."
    ],
    image:
      "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "merbabu-via-selo",
    name: "Sabana Merbabu & Selo Pass",
    region: "Klaten & Boyolali",
    category: "Wisata Alam",
    cost: 25000,
    costLabel: "Rp 20.000 – 35.000",
    bestTime: "06.30 – 10.30 WIB",
    mustTry: "Panorama Kembar Gunung Merapi & Merbabu",
    summary:
      "Jalur pelana pegunungan di antara Gunung Merbabu dan Merapi yang menyajikan padang rumput hijau luas serta udara pegunungan jernih.",
    route:
      "Ditempuh melalui jalur Boyolali – Cepogo – Selo (±45 menit berkendara dari pusat Kota Boyolali).",
    tips: [
      "Berhenti sejenak di gardu pandang jalur Selo untuk melihat dinding gagah Gunung Merapi.",
      "Bawa pakaian berlapis karena angin lembah bertiup cukup kencang sejak pagi.",
      "Cicipi jagung bakar dan susu murni segar di warung-warung tepi jalur Selo."
    ],
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kopi-klotok-kopeng",
    name: "Kopi Klotok & Kedai Lereng Merbabu",
    region: "Salatiga & Kopeng",
    category: "Kafe & Kedai",
    cost: 40000,
    costLabel: "Rp 25.000 – 55.000",
    bestTime: "15.00 – 18.00 WIB",
    mustTry: "Kopi Klotok Arang, Pisang Goreng & Sayur Lodeh",
    summary:
      "Kedai bernuansa rumah joglo kayu di kawasan sejuk Kopeng yang menghadap langsung ke lembah hijau dan kabut lereng Merbabu.",
    route:
      "Berada di jalur wisata Kopeng, Kecamatan Getasan, Kabupaten Semarang (±25 menit naik dari pusat Kota Salatiga).",
    tips: [
      "Pilih tempat duduk di teras kayu luar ruangan untuk menikmati kabut sore.",
      "Cocok menjadi titik hangat setelah menjelajahi hutan pinus Kopeng atau Umbul Songo.",
      "Pesan pisang goreng hangat yang baru diangkat dari penggorengan."
    ],
    image:
      "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "metsa-kopi-batang",
    name: "Metsa Kopi & Hutan Damar",
    region: "Pekalongan & Batang",
    category: "Kafe & Kedai",
    cost: 40000,
    costLabel: "Rp 25.000 – 55.000",
    bestTime: "14.00 – 17.30 WIB",
    mustTry: "Kopi Susu Gula Aren & Mendoan Krispi",
    summary:
      "Kedai kopi terbuka di tengah rimbun hutan pinus dan damar kawasan Bandar, Batang dengan suasana hening dan aroma dedaunan basah.",
    route:
      "Dari Kota Pekalongan arahkan kendaraan ke selatan menuju Kecamatan Bandar, Batang (±40 menit berkendara).",
    tips: [
      "Gunakan jaket ringan karena udara di bawah kanopi hutan damar terasa sejuk sepanjang hari.",
      "Sangat nyaman untuk membaca buku atau berbincang santai jauh dari kebisingan pantura.",
      "Jalur menuju lokasi sudah beraspal baik dan mudah diakses kendaraan roda dua maupun empat."
    ],
    image:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "curug-sibedug-pekalongan",
    name: "Curug Sibedug & Linggoasri",
    region: "Pekalongan & Batang",
    category: "Hidden Gem",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "08.00 – 11.30 WIB",
    mustTry: "Aliran Sungai Jernih Pegunungan Kajen",
    summary:
      "Air terjun bertingkat dengan bebatuan alami dan pepohonan rindang di kawasan dataran tinggi Kajen, Kabupaten Pekalongan.",
    route:
      "Menuju Desa Linggoasri, Kecamatan Kajen, Kabupaten Pekalongan (±45 menit ke selatan dari alun-alun Kajen).",
    tips: [
      "Datang di pagi hari saat sinar matahari menembus sela pepohonan di atas aliran sungai.",
      "Bawa pakaian ganti jika ingin bermain air di kolam alami yang dangkal.",
      "Singgah mencicipi kopi tahlil khas Pekalongan dalam perjalanan pulang."
    ],
    image:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "pemandian-guci-tegal",
    name: "Pemandian Air Panas Guci & Bukit Bintang",
    region: "Tegal & Brebes",
    category: "Wisata Alam",
    cost: 25000,
    costLabel: "Rp 20.000 – 35.000",
    bestTime: "07.00 – 10.30 WIB",
    mustTry: "Berendam Air Hangat Alami Kaki Gunung Slamet",
    summary:
      "Kawasan wisata pegunungan di lereng utara Gunung Slamet yang terkenal dengan aliran sumber air panas alami dan kebun stroberi warga.",
    route:
      "Dari Kota Tegal atau Slawi arahkan perjalanan ke selatan menuju Kecamatan Bumijawa (±1 jam 15 menit).",
    tips: [
      "Pilih waktu pagi hari untuk berendam agar terhindar dari keramaian siang hari.",
      "Cicipi sate kambing muda khas Tegal dan teh poci gula batu setelah turun dari Guci.",
      "Siapkan pakaian hangat untuk malam hari jika menginap di kawasan Bukit Bintang."
    ],
    image:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "langit-senja-baturraden",
    name: "Langit Senja Cafe Baturraden",
    region: "Purwokerto & Banyumas",
    category: "Kafe & Kedai",
    cost: 45000,
    costLabel: "Rp 30.000 – 60.000",
    bestTime: "16.00 – 20.00 WIB",
    mustTry: "Kopi Tubruk Banyumas & Tempe Mendoan Hangat",
    summary:
      "Kafe dengan dek terbuka di jalur wisata Baturraden yang menyuguhkan hamparan lampu Kota Purwokerto dari ketinggian saat malam tiba.",
    route:
      "Berada di Jl. Raya Baturraden KM 12, Karangmangu, Banyumas (±25 menit dari pusat Kota Purwokerto).",
    tips: [
      "Tiba sekitar pukul 16.30 WIB untuk mendapatkan pemandangan lembah sekaligus lampu kota.",
      "Tersedia area duduk semi-terbuka yang nyaman saat gerimis tipis turun.",
      "Sangat pas dikunjungi setelah berkeliling Curug Telu atau Hutan Pinus Limpakuwus."
    ],
    image:
      "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "grojogan-sewu-tawangmangu",
    name: "Grojogan Sewu & Kedai Tawangmangu",
    region: "Karanganyar",
    category: "Hidden Gem",
    cost: 25000,
    costLabel: "Rp 22.000 – 45.000",
    bestTime: "08.00 – 11.30 WIB",
    mustTry: "Air Terjun 81 Meter & Sate Kelinci Hangat",
    summary:
      "Air terjun megah setinggi 81 meter di tengah hutan wisata Tawangmangu yang dikelilingi tebing batu dan udara sejuk lereng Lawu.",
    route:
      "Terletak di Kecamatan Tawangmangu, Kabupaten Karanganyar (±1 jam ke arah timur dari Kota Solo).",
    tips: [
      "Siapkan stamina ringan karena terdapat ratusan anak tangga menuju dasar air terjun.",
      "Simpan makanan di dalam tas tertutup karena terdapat kera ekor panjang di sekitar jalur.",
      "Lanjutkan bersantai di kedai kopi sekitar Jl. Tembus Cemoro Sewu setelahnya."
    ],
    image:
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "pantai-menganti-kebumen",
    name: "Pantai Menganti & Tebing Bidadari",
    region: "Kebumen & Cilacap",
    category: "Wisata Alam",
    cost: 20000,
    costLabel: "Rp 20.000",
    bestTime: "06.00 – 09.30 WIB",
    mustTry: "Perbukitan Karst Hijau & Hidangan Laut Segar",
    summary:
      "Teluk berpasir putih yang diapit tebing perbukitan karst hijau di pesisir selatan Kebumen dengan jembatan merah ikonik menghadap Samudra Hindia.",
    route:
      "Dari Kota Kebumen atau Gombong arahkan kendaraan ke selatan menuju Kecamatan Ayah (±1 jam melewati jalur perbukitan karst).",
    tips: [
      "Gunakan kendaraan dengan rem prima karena jalur menuju pantai melewati tanjakan dan turunan berkelok.",
      "Naik ke Bukit Sigatel untuk menyaksikan panorama teluk dari ketinggian.",
      "Cicipi ikan bakar segar hasil tangkapan nelayan setempat di warung tepi pantai."
    ],
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "bukit-hud-kebumen",
    name: "Bukit Hud Karangbolong",
    region: "Kebumen & Cilacap",
    category: "Hidden Gem",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "16.00 – 18.00 WIB",
    mustTry: "Garis Pantai Selatan dari Puncak Perbukitan",
    summary:
      "Gardu pandang alami di puncak bukit pesisir Karangbolong yang menawarkan garis cakrawala Samudra Hindia tanpa penghalang.",
    route:
      "Berada di Desa Karangbolong, Kecamatan Buayan, Kebumen (±45 menit ke arah barat daya dari pusat Kota Kebumen).",
    tips: [
      "Datang menjelang matahari terbenam untuk melihat siluet garis pantai selatan yang dramatis.",
      "Bawa air minum dan alas duduk jika ingin bersantai lebih lama di atas bukit.",
      "Dapat dikombinasikan dengan kunjungan ke Goa Jatijajar yang berada satu jalur."
    ],
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "posong-temanggung",
    name: "Taman Wisata Alam Posong",
    region: "Temanggung & Banjarnegara",
    category: "Wisata Alam",
    cost: 20000,
    costLabel: "Rp 20.000",
    bestTime: "04.30 – 07.30 WIB",
    mustTry: "Kopi Arabika Sindoro & Tujuh Puncak Gunung",
    summary:
      "Lembah pandang di lereng Gunung Sindoro yang menyuguhkan panorama tujuh puncak gunung Jawa Tengah sekaligus dalam satu bingkai pagi.",
    route:
      "Dari jalur utama Parakan – Wonosobo, belok masuk ke Desa Tlahab, Kecamatan Kledung, Temanggung (±20 menit jalan berbatu).",
    tips: [
      "Gunakan mobil ber-ground clearance cukup tinggi atau jasa ojek warga dari gerbang Tlahab.",
      "Pesan seduhan kopi arabika Sindoro hangat di kedai kayu tepi lembah.",
      "Waktu terbaik adalah awal musim kemarau saat puncak Gunung Sumbing tampak bersih."
    ],
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "embung-kledung",
    name: "Embung Kledung & Kedai Sindoro",
    region: "Temanggung & Banjarnegara",
    category: "Wisata Alam",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "06.00 – 08.30 WIB",
    mustTry: "Refleksi Gunung Sindoro di Permukaan Air",
    summary:
      "Danau buatan penampung air hujan yang berada tepat di kaki Gunung Sindoro dengan pantulan simetris puncak gunung saat pagi tenang.",
    route:
      "Terletak di tepi Jalan Raya Parakan – Wonosobo KM 12, Desa Kledung, Temanggung.",
    tips: [
      "Tiba sebelum pukul 06.30 WIB saat angin belum berembus kencang agar pantulan air jernih.",
      "Tersedia area berkemah tertata rapi bagi yang ingin bermalam di kaki gunung.",
      "Singgah ke warung tembakau dan kedai kopi lokal di sekitar Parakan."
    ],
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kawah-sikidang-dieng",
    name: "Kawah Sikidang & Kompleks Candi Arjuna",
    region: "Temanggung & Banjarnegara",
    category: "Wisata Alam",
    cost: 30000,
    costLabel: "Rp 30.000 (Tiket Terusan)",
    bestTime: "07.30 – 10.00 WIB",
    mustTry: "Jembatan Kayu Kawah Vulkanik & Candi Tertua Jawa",
    summary:
      "Perpaduan fenomena kawah vulkanik aktif dengan jembatan kayu panjang serta gugusan candi Hindu abad ke-8 di dataran tinggi Banjarnegara.",
    route:
      "Berada di Desa Dieng Kulon, Kecamatan Batur, Kabupaten Banjarnegara (±1 jam dari pusat Kota Wonosobo).",
    tips: [
      "Gunakan masker kain saat melintas di dekat kepulan uap belerang Kawah Sikidang.",
      "Kunjungi Candi Arjuna pada pagi hari saat embun tipis masih menyelimuti rerumputan.",
      "Cicipi mie ongklok hangat dan tempe kemul di sekitar kawasan Dieng Kulon."
    ],
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "curug-pitu-banjarnegara",
    name: "Curug Pitu Sigaluh",
    region: "Temanggung & Banjarnegara",
    category: "Hidden Gem",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "08.00 – 11.00 WIB",
    mustTry: "Tujuh Tingkatan Air Terjun Alami",
    summary:
      "Air terjun bertingkat tujuh yang mengalir di antara tebing hijau kawasan Sigaluh, Banjarnegara dengan suasana masih sangat asri.",
    route:
      "Dari pusat Kota Banjarnegara menuju Kecamatan Sigaluh (±25 menit ke arah timur melalui jalur Banyumas–Wonosobo).",
    tips: [
      "Gunakan alas kaki yang tidak licin untuk menapaki jalur setapak menuju tingkatan atas.",
      "Datang di pagi hari agar bisa menikmati kesegaran air pegunungan dengan tenang.",
      "Tanyakan informasi jalur tingkatan tertinggi kepada pengelola lokal di pos masuk."
    ],
    image:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "rahtawu-kudus",
    name: "Desa Wisata Rahtawu & Kopi Muria",
    region: "Jepara & Kudus",
    category: "Kafe & Kedai",
    cost: 35000,
    costLabel: "Rp 20.000 – 50.000",
    bestTime: "15.00 – 18.00 WIB",
    mustTry: "Kopi Robusta Muria & Pisang Owol",
    summary:
      "Desa lembah di kaki Gunung Muria yang dikelilingi tebing hijau dan aliran sungai berbatu dengan deretan kedai kopi kayu tepi jurang.",
    route:
      "Dari pusat Kota Kudus arahkan perjalanan ke utara menuju Kecamatan Gebog lalu naik ke Desa Rahtawu (±40 menit).",
    tips: [
      "Pilih kedai dengan dek bambu menghadap sungai untuk mendengarkan gemericik air pegunungan.",
      "Coba kopi robusta khas lereng Muria yang disangrai tradisional oleh petani lokal.",
      "Hati-hati saat berpapasan di beberapa titik jalan desa yang berkelok."
    ],
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "air-terjun-montel-kudus",
    name: "Air Terjun Montel & Colo Muria",
    region: "Jepara & Kudus",
    category: "Wisata Alam",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "07.30 – 10.30 WIB",
    mustTry: "Air Terjun 50 Meter di Lereng Gunung Muria",
    summary:
      "Air terjun setinggi 50 meter yang tersembunyi di balik rindang hutan Gunung Muria, tidak jauh dari kawasan bersejarah Colo.",
    route:
      "Menuju Desa Colo, Kecamatan Dawe, Kabupaten Kudus (±35 menit ke utara dari pusat Kota Kudus).",
    tips: [
      "Berjalan kaki santai sekitar 20 menit dari area parkir Colo menyusuri jalur teduh.",
      "Cicipi pecel pakis khas Gunung Muria yang dijajakan warga di sekitar kawasan Colo.",
      "Bawa baju hangat jika berkunjung pada pagi hari atau menjelang sore."
    ],
    image:
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "pantai-karang-jahe-rembang",
    name: "Pantai Karang Jahe & Hutan Cemara",
    region: "Rembang & Pati",
    category: "Wisata Alam",
    cost: 15000,
    costLabel: "Rp 10.000 – 20.000",
    bestTime: "15.30 – 18.00 WIB",
    mustTry: "Rimbun Cemara Laut & Senja Pantura Timur",
    summary:
      "Garis pantai berpasir putih kecokelatan di pesisir Rembang yang dinaungi ribuan pohon cemara laut nan teduh dengan ombak tenang.",
    route:
      "Terletak di Desa Punjulharjo, Kecamatan Rembang (±15 menit ke arah timur dari pusat Kota Rembang via Jalur Pantura).",
    tips: [
      "Datang pukul 16.00 WIB untuk bersantai di bawah naungan cemara laut sambil menunggu matahari terbenam.",
      "Cicipi kopi lelet khas Lasem dan dumbeg setelah meninggalkan kawasan pantai.",
      "Kunjungi juga kawasan Kota Pusaka Lasem yang berjarak hanya 10 menit."
    ],
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kopi-lelet-lasem",
    name: "Rumah Merah & Kedai Kopi Lelet Lasem",
    region: "Rembang & Pati",
    category: "Kafe & Kedai",
    cost: 30000,
    costLabel: "Rp 15.000 – 45.000",
    bestTime: "15.00 – 21.00 WIB",
    mustTry: "Kopi Lelet Bubuk Halus & Lontong Tuyuhan",
    summary:
      "Ruang singgah bernuansa akulturasi arsitektur Tiongkok-Jawa di Kota Pusaka Lasem dengan tradisi menyeduh kopi bubuk super halus.",
    route:
      "Berada di kawasan Karangturi, Kecamatan Lasem, Kabupaten Rembang (±20 menit dari Alun-alun Rembang).",
    tips: [
      "Nikmati kopi lelet secara perlahan sambil mengamati detail arsitektur pintu dan kayu jati tua.",
      "Sempatkan berjalan kaki menyusuri gang-gang bersejarah di sekitar Karangturi.",
      "Cicipi juga lontong tuyuhan khas Lasem untuk santap siang atau malam."
    ],
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "bukit-pandang-kayen-pati",
    name: "Bukit Pandang Kayen & Pegunungan Kendeng",
    region: "Rembang & Pati",
    category: "Hidden Gem",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "06.00 – 08.30 WIB",
    mustTry: "Lanskap Pegunungan Karst Kendeng Utara",
    summary:
      "Titik pandang alami di gugusan Pegunungan Kendeng Utara, Pati yang menyuguhkan hamparan hijau perbukitan kapur dan kabut pagi.",
    route:
      "Menuju Desa Durensawit, Kecamatan Kayen, Kabupaten Pati (±40 menit ke arah selatan dari pusat Kota Pati).",
    tips: [
      "Waktu paling ideal adalah pagi hari saat kabut tipis masih menggantung di lembah Kendeng.",
      "Singgah di pusat Kota Pati untuk mencicipi nasi gandul khas Pati saat perjalanan pulang.",
      "Gunakan kendaraan yang prima karena jalan menuju puncak bukit cukup menanjak."
    ],
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "telaga-ranjeng-brebes",
    name: "Telaga Ranjeng & Hutan Lindung Paguyangan",
    region: "Tegal & Brebes",
    category: "Hidden Gem",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "08.00 – 11.00 WIB",
    mustTry: "Ketenangan Danau Hutan Kaki Gunung Slamet",
    summary:
      "Telaga alami yang dikelilingi pohon damar dan pinus raksasa di lereng barat Gunung Slamet dengan suasana hening dan udara sangat dingin.",
    route:
      "Terletak di Desa Pandansari, Kecamatan Paguyangan, Brebes (±30 menit dari jalur utama Bumiayu).",
    tips: [
      "Kombinasikan kunjungan dengan Agrowisata Kebun Teh Kaligua yang berjarak hanya beberapa kilometer.",
      "Bawa jaket hangat karena kawasan ini berada di ketinggian lebih dari 1.200 mdpl.",
      "Jaga ketenangan dan kebersihan di sekitar area telaga yang disakralkan warga."
    ],
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kebun-teh-kaligua",
    name: "Kebun Teh Kaligua & Gua Jepang",
    region: "Tegal & Brebes",
    category: "Wisata Alam",
    cost: 20000,
    costLabel: "Rp 20.000",
    bestTime: "07.00 – 10.30 WIB",
    mustTry: "Teh Hitam Kaligua & Tuk Bening",
    summary:
      "Perkebunan teh bersejarah peninggalan kolonial di Brebes selatan dengan kabut sejuk, mata air jernih, dan jalur jalan kaki di tengah kebun.",
    route:
      "Dari jalur Bumiayu arahkan kendaraan naik ke Kecamatan Paguyangan menuju Desa Pandansari (±45 menit menanjak).",
    tips: [
      "Datang di pagi hari sebelum kabut tebal turun menutupi hamparan kebun teh.",
      "Beli teh hitam produksi asli Kaligua di kios resmi dekat pintu masuk sebagai buah tangan.",
      "Pastikan bahan bakar kendaraan terisi penuh sebelum naik dari Bumiayu."
    ],
    image:
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kebun-raya-baturraden",
    name: "Kebun Raya Baturraden & Kafe Tengah Hutan",
    region: "Purwokerto & Banyumas",
    category: "Wisata Alam",
    cost: 20000,
    costLabel: "Rp 20.000",
    bestTime: "08.00 – 12.00 WIB",
    mustTry: "Taman Lumut, Anggrek Hutan & Kopi Banyumas",
    summary:
      "Taman konservasi tumbuhan pegunungan Jawa di lereng Gunung Slamet dengan jalur jalan kaki tertata rapi di tengah hutan damar dan pinus.",
    route:
      "Berada di kawasan Kemutug Lor, Baturraden, Banyumas (±30 menit ke utara dari pusat Kota Purwokerto).",
    tips: [
      "Kunjungi rumah kaca koleksi anggrek dan taman lumut yang sejuk.",
      "Sangat ramah untuk berjalan santai bersama keluarga maupun mencari inspirasi tenang.",
      "Tersedia kedai kopi kecil di area dalam untuk beristirahat sejenak."
    ],
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "pratista-harsa-purwokerto",
    name: "Buntil & Kedai Kopi Kebondalem Purwokerto",
    region: "Purwokerto & Banyumas",
    category: "Kafe & Kedai",
    cost: 35000,
    costLabel: "Rp 20.000 – 50.000",
    bestTime: "16.00 – 21.00 WIB",
    mustTry: "Kopi Tubruk Robusta Banyumas & Mendoan Hangat",
    summary:
      "Ruang nongkrong santai di jantung Kota Purwokerto dengan nuansa rumah klasik dan sajian kudapan Banyumasan yang hangat.",
    route:
      "Berada di sekitar kawasan Jl. Jenderal Soedirman / Kebondalem, Purwokerto Timur (±5 menit dari Alun-alun Purwokerto).",
    tips: [
      "Pesan tempe mendoan setengah matang yang disajikan hangat bersama sambal kecap rawit.",
      "Suasana paling hidup mulai pukul 17.00 WIB hingga malam hari.",
      "Cocok menjadi tempat menutup hari setelah berwisata dari arah Baturraden."
    ],
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "pantai-teluk-penyu-cilacap",
    name: "Teluk Penyu & Benteng Pendem Cilacap",
    region: "Kebumen & Cilacap",
    category: "Wisata Alam",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "06.30 – 09.30 WIB",
    mustTry: "Sejarah Benteng Pesisir & Panorama Nusakambangan",
    summary:
      "Perpaduan pantai selatan dengan pemandangan Pulau Nusakambangan di seberang selat serta kompleks benteng pertahanan bersejarah tahun 1861.",
    route:
      "Terletak di ujung selatan pusat Kota Cilacap (±10 menit berkendara dari Alun-alun Cilacap).",
    tips: [
      "Kunjungi Benteng Pendem pada pagi hari saat cahaya matahari masuk ke lorong-lorong bata tua.",
      "Nikmati angin laut di tepi Teluk Penyu sambil mencicipi mendoan dan kelapa muda.",
      "Gunakan alas kaki nyaman untuk menyusuri area benteng yang luas."
    ],
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "candi-cetho-karanganyar",
    name: "Candi Cetho & Kabut Puncak Lawu",
    region: "Karanganyar",
    category: "Wisata Alam",
    cost: 20000,
    costLabel: "Rp 20.000",
    bestTime: "07.00 – 10.00 WIB",
    mustTry: "Arsitektur Candi Berundak di Ketinggian 1.496 mdpl",
    summary:
      "Candi Hindu berundak peninggalan akhir era Majapahit yang berdiri megah di ketinggian hampir 1.500 mdpl dengan gapura ikonik berlatar awan.",
    route:
      "Dari kawasan Kebun Teh Kemuning, teruskan perjalanan menanjak menuju Desa Gumeng, Jenawi, Karanganyar (±25 menit).",
    tips: [
      "Gunakan kendaraan dengan kondisi mesin prima karena tanjakan menuju Candi Cetho cukup terjal.",
      "Kenakan kain kampuh yang disediakan di pintu masuk sebagai bentuk penghormatan situs budaya.",
      "Datang sebelum pukul 09.30 WIB sebelum kabut tebal menyelimuti area candi."
    ],
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "legender-coffee-tawangmangu",
    name: "Kedai Kopi Lereng Lawu (Cemoro Sewu)",
    region: "Karanganyar",
    category: "Kafe & Kedai",
    cost: 40000,
    costLabel: "Rp 25.000 – 55.000",
    bestTime: "15.00 – 18.30 WIB",
    mustTry: "Kopi Arabika Lawu & Jagung Bakar Manis",
    summary:
      "Deretan kedai kayu hangat di sepanjang jalur Tembus Tawangmangu–Sarangan yang menghadap langsung ke lembah hijau dan hutan pinus.",
    route:
      "Berada di Jl. Tembus Tawangmangu – Cemoro Sewu, Karanganyar (±15 menit ke atas dari Pasar Wisata Tawangmangu).",
    tips: [
      "Siapkan jaket tebal karena suhu sore hari di jalur ini cepat turun hingga di bawah 16°C.",
      "Pilih tempat duduk menghadap lembah untuk menikmati pergerakan kabut sore.",
      "Coba seduhan kopi lokal Gunung Lawu yang memiliki karakter rasa segar."
    ],
    image:
      "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kampung-batik-laweyan",
    name: "Kampung Batik Laweyan & Kafe Heritage",
    region: "Solo",
    category: "Hidden Gem",
    cost: 40000,
    costLabel: "Gratis Masuk • Ngopi Rp 30.000",
    bestTime: "09.00 – 16.30 WIB",
    mustTry: "Lorong Tembok Tinggi Klasik & Es Kopi Solo",
    summary:
      "Kawasan bersejarah saudagar batik Solo dengan lorong-lorong tembok tinggi berarsitektur Indische-Jawa yang kini menyimpan banyak kafe tersembunyi.",
    route:
      "Terletak di Kelurahan Laweyan, Solo (±10 menit ke arah barat dari Stasiun Purwosari).",
    tips: [
      "Jelajahi kawasan ini dengan berjalan kaki atau menyewa sepeda agar bisa masuk ke gang sempit.",
      "Singgah di kafe-kafe halaman dalam rumah kuno yang tenang dan teduh.",
      "Anda juga bisa mengikuti lokakarya membatik singkat di beberapa sanggar lokal."
    ],
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "taman-balekambang-solo",
    name: "Taman Balekambang & Selat Solo",
    region: "Solo",
    category: "Wisata Alam",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "07.00 – 10.00 WIB",
    mustTry: "Hutan Kota Rindang & Kuliner Selat Solo",
    summary:
      "Taman kota bersejarah peninggalan Mangkunegara VII dengan pepohonan raksasa berusia puluhan tahun, kolam tenang, dan jalur jalan pagi.",
    route:
      "Terletak di Jl. Balekambang No. 1, Manahan, Banjarsari, Solo (±5 menit dari Stadion Manahan).",
    tips: [
      "Datang pagi hari untuk menikmati udara segar di bawah naungan pohon-pohon besar.",
      "Setelah berkeliling, lanjutkan makan siang dengan menu Selat Solo di sekitar Manahan.",
      "Sangat nyaman untuk berjalan santai bersama keluarga."
    ],
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "bukit-rhema-gereja-ayam",
    name: "Bukit Rhema & Kedai Ketela Borobudur",
    region: "Magelang",
    category: "Hidden Gem",
    cost: 25000,
    costLabel: "Rp 25.000",
    bestTime: "05.30 – 08.30 WIB",
    mustTry: "Panorama 360 Derajat Menoreh & Latela",
    summary:
      "Bangunan unik di puncak perbukitan Menoreh dengan mahkota pandang 360 derajat yang menghadap Candi Borobudur dan empat gunung sekaligus.",
    route:
      "Berada di Dusun Gombong, Desa Kembanglimus, Borobudur, Magelang (±10 menit dari Candi Borobudur).",
    tips: [
      "Naik hingga ke bagian mahkota puncak untuk mendapatkan sudut pandang 360 derajat terbaik.",
      "Tukarkan tiket masuk dengan kudapan singkong hangat gratis di kedai bagian belakang.",
      "Dapat dikunjungi berurutan setelah menyaksikan matahari terbit di Punthuk Setumbu."
    ],
    image:
      "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "cerita-kita-coffee-salatiga",
    name: "Cerita Kita Cafe & Eatery",
    region: "Salatiga & Kopeng",
    category: "Kafe & Kedai",
    cost: 55000,
    costLabel: "Rp 35.000 – 75.000",
    bestTime: "15.30 – 19.30 WIB",
    mustTry: "Hamparan Sawah Hijau & Kopi Susu Salatiga",
    summary:
      "Kafe berarsitektur modern tropis di pinggiran Kota Salatiga dengan teras luas menghadap hamparan sawah dan siluet Gunung Merbabu.",
    route:
      "Terletak di Jl. Magelang – Salatiga KM 4, Ngablak/Salatiga (±10 menit dari pusat Kota Salatiga).",
    tips: [
      "Pilih area duduk luar ruangan menjelang sore saat langit berwarna keemasan di balik gunung.",
      "Cuaca Salatiga yang sejuk membuat waktu bersantai di sini terasa sangat nyaman.",
      "Tersedia area parkir luas untuk kendaraan roda dua maupun roda empat."
    ],
    image:
      "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "rawa-pening-ambarawa",
    name: "Rawa Pening & Bukit Cinta",
    region: "Semarang",
    category: "Wisata Alam",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "15.30 – 18.00 WIB",
    mustTry: "Danau Alami dengan Latar Gunung Telomoyo",
    summary:
      "Danau alami luas yang dikelilingi Gunung Merbabu, Telomoyo, dan Ungaran dengan dermaga kayu tenang di kawasan Banyubiru.",
    route:
      "Terletak di Kecamatan Banyubiru, Kabupaten Semarang (±15 menit dari pusat Kota Ambarawa).",
    tips: [
      "Kunjungi menjelang senja untuk melihat pantulan langit jingga di permukaan danau.",
      "Cicipi kuliner ikan air tawar bakar atau goreng di rumah makan apung sekitar Rawa Pening.",
      "Kombinasikan dengan kunjungan ke Museum Kereta Api Ambarawa."
    ],
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "umbul-sigedang-kapilaler",
    name: "Umbul Sigedang & Kapilaler",
    region: "Klaten & Boyolali",
    category: "Hidden Gem",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "07.30 – 10.00 WIB",
    mustTry: "Mata Air Sebening Kaca di Bawah Pohon Beringin",
    summary:
      "Dua kolam mata air alami berdampingan yang dinaungi pohon beringin raksasa dengan air jernih dan ikan-ikan kecil yang berenang bebas.",
    route:
      "Berada di Desa Ponggok, Kecamatan Polanharjo, Klaten (±5 menit dari Umbul Ponggok).",
    tips: [
      "Datang pada hari kerja atau pagi hari sebelum pukul 09.00 WIB untuk suasana yang hening.",
      "Airnya sangat dingin dan segar karena bersumber langsung dari mata air pegunungan.",
      "Gunakan kacamata renang untuk melihat kejernihan dasar bebatuan kolam."
    ],
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "nuansa-bening-boyolali",
    name: "Kedai Kopi D'Selo & Lembah Merapi",
    region: "Klaten & Boyolali",
    category: "Kafe & Kedai",
    cost: 40000,
    costLabel: "Rp 25.000 – 55.000",
    bestTime: "15.00 – 18.00 WIB",
    mustTry: "Susu Segar Boyolali & Kopi Arabika Merapi",
    summary:
      "Kedai singgah dengan teras kayu menghadap langsung ke kemegahan dinding utara Gunung Merapi di kawasan tinggi Selo, Boyolali.",
    route:
      "Terletak di jalur utama Selo, Kabupaten Boyolali (±45 menit naik dari pusat Kota Boyolali).",
    tips: [
      "Pesan racikan kopi susu yang menggunakan susu sapi segar langsung dari peternak Boyolali.",
      "Pemandangan puncak Merapi paling sering terlihat bersih pada pagi hari hingga pukul 10.00 WIB.",
      "Bawa pakaian hangat karena suhu udara bisa turun drastis saat kabut melintas."
    ],
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "sikembang-park-batang",
    name: "Sikembang Park & Hutan Pinus Kembanglangit",
    region: "Pekalongan & Batang",
    category: "Wisata Alam",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "08.00 – 11.30 WIB",
    mustTry: "Jalur Hutan Pinus Dataran Tinggi Blado",
    summary:
      "Kawasan hutan pinus sejuk di jalur penghubung Batang menuju dataran tinggi Dieng dengan gardu pandang menghadap lembah hijau.",
    route:
      "Terletak di Desa Kembanglangit, Kecamatan Blado, Kabupaten Batang (±50 menit dari Kota Batang).",
    tips: [
      "Jalur ini merupakan rute alternatif yang indah jika hendak menuju Dieng dari arah Pantura.",
      "Tersedia banyak tempat duduk kayu di sela pohon pinus untuk beristirahat.",
      "Gunakan jaket ringan karena udara pegunungan bertiup sejuk sepanjang hari."
    ],
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kedai-lokal-semarang-atas",
    name: "Bumi Coffee & Eatery Ungaran",
    region: "Semarang",
    category: "Kafe & Kedai",
    cost: 50000,
    costLabel: "Rp 35.000 – 70.000",
    bestTime: "16.00 – 20.00 WIB",
    mustTry: "Kopi Susu Gula Aren & Udara Sejuk Kaki Ungaran",
    summary:
      "Ruang singgah bernuansa taman terbuka di kaki Gunung Ungaran yang jauh dari hiruk-pikuk lalu lintas pusat Kota Semarang.",
    route:
      "Berada di kawasan Ungaran Barat, Kabupaten Semarang (±25 menit naik dari pusat Kota Semarang via tol atau jalan utama).",
    tips: [
      "Datang menjelang sore untuk menikmati udara sejuk Ungaran dan lampu taman yang hangat.",
      "Sangat cocok menjadi tempat singgah setelah trekking dari Curug Lawe Benowo.",
      "Area parkir cukup luas untuk kendaraan pribadi."
    ],
    image:
      "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "museum-sangiran-sragen",
    name: "Museum Manusia Purba Sangiran & Menara Pandang",
    region: "Sragen & Grobogan",
    category: "Wisata Alam",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "08.00 – 11.30 WIB",
    mustTry: "Lanskap Kubah Perbukitan & Situs Warisan Dunia",
    summary:
      "Kawasan kubah perbukitan geologis bersejarah yang diakui UNESCO dengan ruang pamer modern dan menara pandang menghadap lembah hijau Sangiran.",
    route:
      "Terletak di Desa Krikilan, Kecamatan Kalijambe, Kabupaten Sragen (±35 menit ke arah utara dari Kota Solo via jalur Solo–Purwodadi).",
    tips: [
      "Naik ke menara pandang di bagian atas kompleks untuk melihat kontur kubah Sangiran yang luas.",
      "Gunakan pemandu lokal bila ingin memahami lapisan tanah purba secara lebih mendalam.",
      "Kombinasikan dengan singgah mencicipi soto girin khas Sragen saat perjalanan pulang."
    ],
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "bledug-kuwu-grobogan",
    name: "Bledug Kuwu & Kedai Swike Purwodadi",
    region: "Sragen & Grobogan",
    category: "Hidden Gem",
    cost: 15000,
    costLabel: "Rp 10.000 – 20.000",
    bestTime: "06.30 – 09.30 WIB",
    mustTry: "Fenomena Kawah Lumpur Purba & Garam Tradisional",
    summary:
      "Hamparan kawah lumpur alami seluas puluhan hektare di Grobogan yang meletupkan kepulan uap putih secara berkala dengan latar persawahan.",
    route:
      "Berada di Desa Kuwu, Kecamatan Kradenan, Kabupaten Grobogan (±30 menit ke arah timur dari pusat Kota Purwodadi).",
    tips: [
      "Datang pagi hari saat cahaya matahari miring menyinari kepulan uap letupan lumpur.",
      "Tetap berada di jalur aman yang telah ditentukan pengelola dan jangan melangkah ke lumpur basah.",
      "Lihat proses pembuatan garam bleng tradisional oleh warga di sekitar tepi kawasan."
    ],
    image:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "curug-sewu-kendal",
    name: "Curug Sewu Patean & Kebun Teh Medini",
    region: "Kendal & Demak",
    category: "Wisata Alam",
    cost: 20000,
    costLabel: "Rp 15.000 – 25.000",
    bestTime: "07.30 – 11.00 WIB",
    mustTry: "Air Terjun Tiga Tingkat & Kabut Perkebunan Teh",
    summary:
      "Air terjun bertingkat tiga dengan total ketinggian sekitar 70 meter di kawasan dataran tinggi Patean, Kendal yang dikelilingi perbukitan sejuk.",
    route:
      "Dari pusat Kota Kendal atau Weleri arahkan kendaraan ke selatan menuju Sukorejo – Patean (±1 jam perjalanan menanjak).",
    tips: [
      "Nikmati panorama air terjun dari gardu pandang atas sebelum menuruni anak tangga ke bawah.",
      "Dapat dilanjutkan ke Perkebunan Teh Medini di lereng utara Gunung Ungaran.",
      "Bawa jaket tipis karena udara di kawasan Patean terasa sejuk sepanjang pagi."
    ],
    image:
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "hutan-mangrove-morosari-demak",
    name: "Ekowisata Mangrove Morosari & Masjid Agung Demak",
    region: "Kendal & Demak",
    category: "Hidden Gem",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "15.30 – 18.00 WIB",
    mustTry: "Jembatan Kayu Hutan Bakau & Senja Pesisir Demak",
    summary:
      "Jalur titian kayu panjang yang membelah rimbun hutan bakau pesisir Sayung, Demak dengan panorama burung bangau dan matahari terbenam tenang.",
    route:
      "Terletak di Desa Bedono, Kecamatan Sayung, Kabupaten Demak (±25 menit ke arah timur dari pusat Kota Semarang).",
    tips: [
      "Waktu terbaik berkunjung adalah pukul 16.00 WIB saat angin laut berembus sejuk.",
      "Lanjutkan perjalanan ke Alun-alun Demak untuk mengunjungi Masjid Agung Demak yang bersejarah.",
      "Gunakan topi atau kacamata hitam bila datang pada sore yang cerah."
    ],
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "bukit-tangkeban-pemalang",
    name: "Bukit Tangkeban & Lembah Gunung Slamet",
    region: "Purbalingga & Pemalang",
    category: "Wisata Alam",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "06.00 – 09.30 WIB",
    mustTry: "Panorama Puncak Gunung Slamet & Kopi Pulosari",
    summary:
      "Perbukitan pandang di kaki utara Gunung Slamet kawasan Pulosari, Pemalang yang menyuguhkan siluet gagah puncak Slamet tanpa penghalang.",
    route:
      "Dari pusat Kota Pemalang arahkan kendaraan ke selatan menuju Moga – Pulosari (±1 jam 15 menit melalui jalur perkebunan).",
    tips: [
      "Tiba sebelum pukul 08.00 WIB agar puncak Gunung Slamet terlihat bersih sebelum tertutup awan.",
      "Cicipi nanas madu khas Belik dan kopi lokal Pulosari di kedai sekitar gardu pandang.",
      "Pastikan kondisi rem kendaraan prima karena jalur selatan Pemalang cukup menanjak."
    ],
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "goa-lawa-purbalingga",
    name: "Goa Lawa Purbalingga (Golaga) & Hutan Pinus",
    region: "Purbalingga & Pemalang",
    category: "Wisata Alam",
    cost: 25000,
    costLabel: "Rp 20.000 – 25.000",
    bestTime: "08.30 – 13.00 WIB",
    mustTry: "Lorong Gua Lava Purba & Kedai Kopi Dalam Gua",
    summary:
      "Gua alami sepanjang 1,5 kilometer yang terbentuk dari aliran lava purba Gunung Slamet dengan pencahayaan artistik dan hutan pinus rindang di atasnya.",
    route:
      "Terletak di Desa Siwarak, Kecamatan Karangreja, Kabupaten Purbalingga (±40 menit ke arah utara dari pusat Kota Purbalingga).",
    tips: [
      "Gunakan alas kaki yang tidak licin karena lantai lorong gua terasa sejuk dan sedikit lembap.",
      "Singgah di area kedai kopi di bagian dalam gua untuk pengalaman ngopi yang unik.",
      "Dapat dikombinasikan dengan kunjungan ke Desa Wisata Serang yang berudara dingin."
    ],
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "pantai-bandengan-jepara",
    name: "Pantai Bandengan & Kedai Pesisir Jepara",
    region: "Jepara & Kudus",
    category: "Wisata Alam",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "15.30 – 18.00 WIB",
    mustTry: "Pasir Putih Landai & Pindang Serani Jepara",
    summary:
      "Pantai berpasir putih dengan ombak tenang dan pepohonan pandan laut rindang di pesisir barat Jepara yang ramah untuk bersantai sore.",
    route:
      "Berada di Desa Bandengan, Kecamatan Jepara (±15 menit ke arah utara dari pusat Alun-alun Jepara).",
    tips: [
      "Datang menjelang sore untuk menikmati langit jingga di atas Laut Jawa.",
      "Lanjutkan makan malam dengan hidangan pindang serani khas Jepara di sekitar kota.",
      "Sewa tikar di tepi pantai untuk duduk santai di bawah pepohonan teduh."
    ],
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "air-terjun-kedung-kandang-salatiga",
    name: "Umbul Songo Kopeng & Taman Wisata Senjoyo",
    region: "Salatiga & Kopeng",
    category: "Wisata Alam",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "07.00 – 10.30 WIB",
    mustTry: "Mata Air Jernih Kaki Merbabu & Tumpang Koyor",
    summary:
      "Perpaduan air terjun kecil di tengah hutan pinus Kopeng serta mata air alami Senjoyo yang jernih di bawah naungan pohon-pohon tua raksasa.",
    route:
      "Mata Air Senjoyo berada di Kecamatan Tengaran (±15 menit dari Salatiga), sedangkan Umbul Songo berada di kawasan Kopeng (±25 menit naik dari Salatiga).",
    tips: [
      "Kunjungi Mata Air Senjoyo pada pagi hari saat kabut tipis masih menggantung di atas permukaan air.",
      "Cicipi kuliner tumpang koyor khas Salatiga sebagai menu sarapan.",
      "Bawa baju ganti bila ingin merasakan segarnya air pegunungan."
    ],
    image:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "bukit-teletubbies-klaten",
    name: "Candi Plaosan & Kedai Sawah Prambanan",
    region: "Klaten & Boyolali",
    category: "Hidden Gem",
    cost: 15000,
    costLabel: "Rp 15.000",
    bestTime: "16.00 – 18.00 WIB",
    mustTry: "Candi Kembar Abad ke-9 & Senja di Tengah Sawah",
    summary:
      "Kompleks candi kembar yang dikelilingi hamparan sawah hijau luas di perbatasan Klaten dengan latar Gunung Merapi saat langit cerah.",
    route:
      "Terletak di Desa Bugisan, Kecamatan Prambanan, Kabupaten Klaten (±10 menit ke arah timur laut dari Candi Prambanan).",
    tips: [
      "Datang sekitar pukul 16.15 WIB saat cahaya matahari keemasan menyinari relief candi kembar.",
      "Suasananya jauh lebih tenang dibandingkan kompleks candi utama sehingga nyaman untuk berjalan santai.",
      "Singgah di warung sop ayam pecok khas Klaten di jalur utama Jogja–Solo."
    ],
    image:
      "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1000&q=80"
  },
  // === VILLA & PENGINAPAN DI JAWA TENGAH ===
  {
    id: "villa-plataran-borobudur",
    name: "Plataran Heritage & Villa Menoreh",
    region: "Magelang",
    category: "Villa & Penginapan",
    cost: 1850000,
    costLabel: "Rp 1.500.000 – 2.500.000 / malam",
    bestTime: "Check-in 14.00 WIB • Pagi 06.00 WIB",
    mustTry: "Villa Kolonial-Jawa di Tengah Hutan Jati Menoreh",
    summary:
      "Kompleks villa privat yang dikelilingi pohon jati rindang dan perbukitan Menoreh dengan teras menghadap siluet Candi Borobudur.",
    route:
      "Berada di Dusun Kretek, Karangrejo, Borobudur, Kabupaten Magelang (±10 menit berkendara dari Candi Borobudur).",
    tips: [
      "Pilih unit villa dengan teras pribadi menghadap bukit untuk menikmati kabut pagi tanpa keluar area.",
      "Manfaatkan sepeda gratis yang disediakan untuk berkeliling desa-desa sekitar Borobudur.",
      "Pesan jauh hari terutama pada musim libur sekolah atau perayaan Waisak."
    ],
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "villa-balkondes-karangrejo",
    name: "Balkondes & Homestay Limasan Karangrejo",
    region: "Magelang",
    category: "Villa & Penginapan",
    cost: 450000,
    costLabel: "Rp 350.000 – 650.000 / malam",
    bestTime: "Sore 15.00 WIB – Pagi 08.00 WIB",
    mustTry: "Menginap di Rumah Limasan Jawa Tengah Sawah",
    summary:
      "Penginapan berarsitektur rumah limasan kayu yang dikelola warga desa wisata di kaki Punthuk Setumbu dengan suasana pedesaan asri.",
    route:
      "Terletak di Desa Karangrejo, Kecamatan Borobudur, Kabupaten Magelang (±5 menit dari titik naik Punthuk Setumbu).",
    tips: [
      "Sangat strategis bagi yang ingin mengejar matahari terbit di Punthuk Setumbu pukul 04.30 WIB.",
      "Cicipi sarapan tradisional nasi megono atau pecel desa yang disajikan pengelola pagi hari.",
      "Cocok untuk wisatawan yang mencari suasana akrab dan ramah kantong."
    ],
    image:
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "villa-dieng-plateau-cabin",
    name: "Kabin Kayu Telaga Cebong & Sikunir",
    region: "Dieng / Wonosobo",
    category: "Villa & Penginapan",
    cost: 550000,
    costLabel: "Rp 450.000 – 750.000 / malam",
    bestTime: "Check-in 14.00 WIB • Dini Hari 03.45 WIB",
    mustTry: "Kabin Hangat Menghadap Telaga Tertinggi Jawa",
    summary:
      "Deretan kabin kayu hangat di tepi Telaga Cebong, Desa Sembungan yang memudahkan pelancong mendaki Bukit Sikunir tanpa perlu perjalanan jauh subuh hari.",
    route:
      "Berada di Desa Sembungan, Kecamatan Kejajar, Kabupaten Wonosobo (±15 menit naik dari pertigaan Dieng Kulon).",
    tips: [
      "Pastikan memilih kamar dengan pemanas air (water heater) mengingat suhu malam sering di bawah 10°C.",
      "Anda cukup berjalan kaki 10 menit dari halaman penginapan menuju gerbang pendakian Sikunir.",
      "Bawa kaus kaki tebal dan perlengkapan tidur hangat tambahan."
    ],
    image:
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "villa-tawangmangu-lawu",
    name: "Villa Kayu Lereng Lawu & Pinus Tawangmangu",
    region: "Karanganyar",
    category: "Villa & Penginapan",
    cost: 750000,
    costLabel: "Rp 600.000 – 1.100.000 / malam",
    bestTime: "Sore 15.00 WIB – Pagi 09.00 WIB",
    mustTry: "Balkon Hutan Pinus & Api Unggun Malam",
    summary:
      "Villa keluarga berbahan kayu jati dan batu alam di kawasan Kalisoro, Tawangmangu dengan pemandangan lembah pinus dan udara sejuk pegunungan.",
    route:
      "Terletak di kawasan Kalisoro / Sekipan, Tawangmangu, Kabupaten Karanganyar (±5 menit dari jalur utama Solo–Sarangan).",
    tips: [
      "Cocok untuk menginap bersama keluarga atau rombongan kecil dengan fasilitas dapur dan halaman.",
      "Pesan sate kelinci atau jagung bakar dari warga sekitar untuk dinikmati di teras malam hari.",
      "Jaraknya dekat dengan Bukit Sekipan, Grojogan Sewu, dan Kebun Teh Kemuning."
    ],
    image:
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "villa-kemuning-glamping",
    name: "Glamping & Villa Kebun Teh Kemuning",
    region: "Karanganyar",
    category: "Villa & Penginapan",
    cost: 650000,
    costLabel: "Rp 500.000 – 850.000 / malam",
    bestTime: "Pagi 06.00 WIB • Senja 17.00 WIB",
    mustTry: "Bangun Pagi di Tengah Hamparan Kebun Teh",
    summary:
      "Pondok peristirahatan modern dengan dinding kaca lebar yang menghadap langsung ke petak-petak kebun teh hijau di lereng Gunung Lawu.",
    route:
      "Berada di Desa Kemuning, Kecamatan Ngargoyoso, Kabupaten Karanganyar (±1 jam dari pusat Kota Solo).",
    tips: [
      "Buka tirai kamar pukul 05.45 WIB untuk menyaksikan cahaya matahari pertama menyentuh pucuk daun teh.",
      "Tersedia paket seduh teh hijau lokal langsung di teras unit.",
      "Akses jalan sudah beraspal baik hingga area parkir penginapan."
    ],
    image:
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "villa-bandungan-ungaran",
    name: "Susan Spa & Resort / Villa Lereng Ungaran",
    region: "Semarang",
    category: "Villa & Penginapan",
    cost: 850000,
    costLabel: "Rp 700.000 – 1.300.000 / malam",
    bestTime: "Sore 15.30 WIB – Pagi 09.00 WIB",
    mustTry: "Panorama Rawa Pening dari Ketinggian Bandungan",
    summary:
      "Resor dan villa di lereng selatan Gunung Ungaran dengan pemandangan luas ke arah Rawa Pening serta gugusan Gunung Merbabu dan Telomoyo.",
    route:
      "Terletak di Jl. Gintungan Utara, Bandungan, Kabupaten Semarang (±45 menit dari pusat Kota Semarang).",
    tips: [
      "Pilih kamar menghadap selatan untuk mendapatkan pemandangan langsung ke danau Rawa Pening.",
      "Sangat dekat dengan Candi Gedong Songo dan pusat kuliner tahu serasi Bandungan.",
      "Bawa pakaian hangat untuk berjalan-jalan di taman resor pada malam hari."
    ],
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "villa-kopeng-salatiga",
    name: "Kayu Arum & Villa Lembah Kopeng",
    region: "Salatiga & Kopeng",
    category: "Villa & Penginapan",
    cost: 700000,
    costLabel: "Rp 550.000 – 950.000 / malam",
    bestTime: "Check-in 14.00 WIB • Pagi 07.00 WIB",
    mustTry: "Suasana Tenang Kota Sejuk Salatiga & Kopeng",
    summary:
      "Penginapan bernuansa etnik Jawa dengan taman tropis rimbun dan kolam tenang di kaki Gunung Merbabu kawasan Salatiga–Kopeng.",
    route:
      "Berada di jalur Salatiga – Kopeng, Kecamatan Tingkir / Getasan (±10 menit dari Gerbang Tol Salatiga).",
    tips: [
      "Ideal sebagai titik istirahat tengah perjalanan darat lintas Jawa Tengah.",
      "Nikmati udara pagi yang segar sambil berjalan kaki menyusuri perkebunan sayur warga Kopeng.",
      "Cicipi kuliner legendaris Salatiga seperti tumpang koyor dan enting-enting gepuk."
    ],
    image:
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "villa-baturraden-purwokerto",
    name: "Bobocabin & Villa Hutan Pinus Baturraden",
    region: "Purwokerto & Banyumas",
    category: "Villa & Penginapan",
    cost: 650000,
    costLabel: "Rp 500.000 – 900.000 / malam",
    bestTime: "Sore 15.00 WIB – Pagi 08.30 WIB",
    mustTry: "Menginap di Tengah Tegakan Pinus Gunung Slamet",
    summary:
      "Kabin dan villa berkonsep menyatu dengan alam di kawasan Baturraden yang dikelilingi pohon pinus tinggi dan suara aliran sungai pegunungan.",
    route:
      "Terletak di kawasan Karangmangu / Kemutug Lor, Baturraden, Banyumas (±30 menit dari pusat Kota Purwokerto).",
    tips: [
      "Pesan paket api unggun kecil dan minuman hangat untuk menemani malam di lereng Slamet.",
      "Pagi hari Anda bisa langsung berjalan kaki menuju Hutan Pinus Limpakuwus atau Curug Telu.",
      "Sinyal seluler cukup baik namun tetap tenang untuk detoks digital."
    ],
    image:
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "villa-karimunjawa-jepara",
    name: "Villa Tepi Pantai & Dermaga Kayu Karimunjawa",
    region: "Jepara & Kudus",
    category: "Villa & Penginapan",
    cost: 950000,
    costLabel: "Rp 750.000 – 1.400.000 / malam",
    bestTime: "Senja 17.00 WIB • Pagi 06.30 WIB",
    mustTry: "Dermaga Privat di Atas Air Jernih Laut Jawa",
    summary:
      "Penginapan bernuansa tropis kayu di pesisir barat Karimunjawa dengan dermaga pribadi menghadap laut jernih dan gugusan pulau kecil.",
    route:
      "Berada di pesisir barat Pulau Karimunjawa, Kabupaten Jepara (±10 menit berkendara dari Pelabuhan Karimunjawa).",
    tips: [
      "Pilih periode bulan April–Oktober saat gelombang Laut Jawa relatif tenang.",
      "Manfaatkan dermaga penginapan untuk menyaksikan matahari terbenam tanpa keramaian.",
      "Pastikan jadwal penyeberangan kapal dari Pelabuhan Kartini Jepara sudah dikonfirmasi."
    ],
    image:
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "villa-guci-tegal",
    name: "Villa Air Panas Alami Guci Tegal",
    region: "Tegal & Brebes",
    category: "Villa & Penginapan",
    cost: 700000,
    costLabel: "Rp 550.000 – 950.000 / malam",
    bestTime: "Malam 19.00 WIB • Pagi 06.30 WIB",
    mustTry: "Kolam Rendam Air Panas Belerang Privat",
    summary:
      "Villa bernuansa kayu di kawasan wisata Guci, Bumijawa yang dilengkapi kolam rendam air panas alami langsung dari mata air Gunung Slamet.",
    route:
      "Terletak di Desa Rembul / Guci, Kecamatan Bumijawa, Kabupaten Tegal (±1 jam 15 menit dari pusat Kota Tegal).",
    tips: [
      "Berendam air hangat pada pukul 20.00 WIB saat udara luar menyentuh 15°C memberikan efek relaksasi maksimal.",
      "Cocok untuk liburan keluarga lintas generasi.",
      "Pagi hari sempatkan berjalan ke kebun stroberi dan sayuran milik warga sekitar."
    ],
    image:
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "villa-kledung-temanggung",
    name: "Villa Lembah Sindoro–Sumbing (Kledung Pass)",
    region: "Temanggung & Banjarnegara",
    category: "Villa & Penginapan",
    cost: 650000,
    costLabel: "Rp 500.000 – 850.000 / malam",
    bestTime: "Subuh 05.00 WIB • Sore 16.30 WIB",
    mustTry: "Jendela Kamar Menghadap Dua Gunung Kembar",
    summary:
      "Penginapan di pelana jalan antara Gunung Sindoro dan Gunung Sumbing dengan panorama megah kedua gunung dari teras kamar.",
    route:
      "Berada di jalur Parakan – Wonosobo KM 12, Kecamatan Kledung, Kabupaten Temanggung (±5 menit dari Embung Kledung).",
    tips: [
      "Sangat strategis sebagai titik menginap sebelum naik ke Posong atau melanjutkan perjalanan ke Dieng.",
      "Nikmati seduhan kopi arabika Temanggung di beranda saat kabut turun sore hari.",
      "Pastikan membawa jaket tebal karena angin lembah bertiup cukup dingin."
    ],
    image:
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "villa-heritage-solo",
    name: "Roemahkoe Heritage Hotel & Villa Laweyan",
    region: "Solo",
    category: "Villa & Penginapan",
    cost: 750000,
    costLabel: "Rp 600.000 – 1.100.000 / malam",
    bestTime: "Sore 16.00 WIB • Pagi 08.00 WIB",
    mustTry: "Arsitektur Rumah Saudagar Batik Abad ke-19",
    summary:
      "Penginapan cagar budaya dengan lantai tegel kunci antik, perabot kayu jati kuno, dan pelataran tenang di jantung Kampung Batik Laweyan.",
    route:
      "Terletak di Jl. Dr. Rajiman No. 501, Laweyan, Solo (±10 menit dari Stasiun Purwosari).",
    tips: [
      "Jelajahi lorong-lorong Kampung Batik Laweyan tepat di luar gerbang penginapan.",
      "Nikmati teh sore di teras pendopo sambil mendengarkan suasana kota Solo yang tenang.",
      "Tersedia parkir dalam area yang aman."
    ],
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "villa-menganti-kebumen",
    name: "Villa Tebing Karst & Pondok Pantai Menganti",
    region: "Kebumen & Cilacap",
    category: "Villa & Penginapan",
    cost: 450000,
    costLabel: "Rp 350.000 – 600.000 / malam",
    bestTime: "Senja 17.00 WIB • Pagi 05.45 WIB",
    mustTry: "Suara Ombak Samudra Hindia dari Bukit Karst",
    summary:
      "Pondok menginap sederhana nan nyaman di atas perbukitan hijau Pantai Menganti dengan pemandangan langsung ke teluk dan jembatan merah.",
    route:
      "Berada di kawasan wisata Pantai Menganti, Desa Karangduwur, Kecamatan Ayah, Kebumen (±1 jam dari Gombong).",
    tips: [
      "Menginap semalam memungkinkan Anda menikmati matahari terbenam sekaligus terbit di pantai tanpa terburu-buru.",
      "Bawa penerangan kecil jika berjalan menuju area warung pantai pada malam hari.",
      "Pesan hidangan laut segar langsung dari nelayan setempat."
    ],
    image:
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1000&q=80"
  },

  // === TEMPAT MAKAN & KULINER KHAS JAWA TENGAH ===
  {
    id: "kuliner-tengkleng-klewer-solo",
    name: "Tengkleng Klewer Bu Edi & Kuliner Pasar Gede",
    region: "Solo",
    category: "Tempat Makan & Kuliner",
    cost: 50000,
    costLabel: "Rp 35.000 – 65.000",
    bestTime: "12.00 – 14.30 WIB",
    mustTry: "Tengkleng Iga Kambing Kuah Rempah & Es Dawet Telasih",
    summary:
      "Ikon kuliner legendaris Kota Solo berupa olahan tulang dan daging kambing berkuah rempah gurih yang disajikan di atas pincuk daun pisang.",
    route:
      "Berada di kawasan Gapura Pasar Klewer (sisi utara), Surakarta (±5 menit dari Keraton Kasunanan Surakarta).",
    tips: [
      "Datang tepat pukul 12.00 WIB saat lapak baru dibuka agar tidak kehabisan bagian iga favorit.",
      "Lanjutkan berjalan kaki ke Pasar Gede Hardjonagoro untuk mencicipi es dawet telasih dan lenjongan.",
      "Gunakan transportasi daring atau becak wisata karena area sekitar pasar cukup padat."
    ],
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kuliner-selat-vien-solo",
    name: "Selat Vien's Pusat Solo",
    region: "Solo",
    category: "Tempat Makan & Kuliner",
    cost: 35000,
    costLabel: "Rp 20.000 – 45.000",
    bestTime: "11.00 – 15.00 WIB",
    mustTry: "Selat Daging Bistik, Timlo Solo & Sup Matahari",
    summary:
      "Rumah makan keluarga khas Solo yang menyajikan perpaduan kuliner Jawa-Eropa berupa daging bistik empuk, kentang goreng, sayuran segar, dan kuah manis gurih.",
    route:
      "Terletak di Jl. Hasanudin No. 99, Punggawan, Banjarsari, Solo (±5 menit dari Stasiun Solo Balapan).",
    tips: [
      "Pesan kombinasi Selat Daging Cacah atau Iga bersama Sup Matahari yang hangat.",
      "Porsinya pas dan ramah untuk semua usia, termasuk anak-anak dan orang tua.",
      "Tersedia area parkir yang tertata di depan maupun sisi jalan."
    ],
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kuliner-lumpia-gang-lombok-semarang",
    name: "Lumpia Gang Lombok & Kuliner Pecinan Semarang",
    region: "Semarang",
    category: "Tempat Makan & Kuliner",
    cost: 45000,
    costLabel: "Rp 25.000 – 65.000",
    bestTime: "09.00 – 14.00 WIB",
    mustTry: "Lumpia Rebung Asli Semarang & Saus Bawang Kental",
    summary:
      "Kedai lumpia tertua di Semarang yang berdiri sejak abad ke-19 di samping Kelenteng Tay Kak Sie dengan isian rebung manis gurih tanpa bau menyengat.",
    route:
      "Terletak di Gang Lombok No. 11, Purwodinatan, Semarang Tengah (±8 menit dari kawasan Kota Lama).",
    tips: [
      "Tersedia pilihan lumpia basah untuk langsung disantap dan lumpia goreng untuk dibawa pulang.",
      "Datang sebelum tengah hari agar tidak terlalu lama mengantre.",
      "Sambil berjalan keluar gang, cicipi juga es cao atau kue moaci khas Semarang."
    ],
    image:
      "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kuliner-tahu-gimbal-semarang",
    name: "Tahu Gimbal Pak Edy & Kampung Laut Semarang",
    region: "Semarang",
    category: "Tempat Makan & Kuliner",
    cost: 40000,
    costLabel: "Rp 25.000 – 60.000",
    bestTime: "17.00 – 21.00 WIB",
    mustTry: "Tahu Goreng, Gimbal Udang Renyah & Bumbu Kacang Petis",
    summary:
      "Sajian khas pesisir Semarang yang memadukan potongan tahu goreng, bakwan udang (gimbal), kol segar, lontong, dan siraman bumbu kacang petis.",
    route:
      "Berada di Jl. Pandanaran No. 2 (Taman Indonesia Kaya / dekat Simpang Lima), Semarang Tengah.",
    tips: [
      "Minta tingkat kepedasan bumbu kacang sesuai selera sebelum diulek.",
      "Paling nikmat disantap sore menjelang malam sambil menikmati suasana pusat kota Semarang.",
      "Bisa juga dilanjutkan makan malam hidangan laut di kawasan Puri Maerokoco."
    ],
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kuliner-kupat-tahu-magelang",
    name: "Kupat Tahu Pojok Magelang",
    region: "Magelang",
    category: "Tempat Makan & Kuliner",
    cost: 25000,
    costLabel: "Rp 18.000 – 30.000",
    bestTime: "08.00 – 13.00 WIB",
    mustTry: "Kupat Tahu Kuah Kacang Bawang & Bakwan Hangat",
    summary:
      "Warung legendaris sejak 1942 di jantung Kota Magelang dengan racikan ketupat lembut, tahu putih goreng hangat, tauge, dan kuah kacang manis-gurih.",
    route:
      "Terletak di Jl. Sutopo No. 15, Cacaban, Magelang Tengah (persis di sudut selatan Alun-alun Kota Magelang).",
    tips: [
      "Tambahkan telur dadar atau kerupuk bawang untuk melengkapi tekstur sajian.",
      "Cocok untuk sarapan maupun makan siang ringan sebelum melanjutkan perjalanan ke Borobudur atau Sumbing.",
      "Porsinya mengenyangkan dengan harga sangat bersahabat."
    ],
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kuliner-mie-ongklok-wonosobo",
    name: "Mie Ongklok Longkrang Wonosobo",
    region: "Dieng / Wonosobo",
    category: "Tempat Makan & Kuliner",
    cost: 30000,
    costLabel: "Rp 20.000 – 40.000",
    bestTime: "11.00 – 16.00 WIB",
    mustTry: "Mie Kuah Kental Kanji, Sate Sapi & Tempe Kemul",
    summary:
      "Kuliner wajib setelah turun dari Dataran Tinggi Dieng berupa mie rebus bersiram kuah kental gurih dengan taburan kucai, sate sapi manis, dan tempe kemul.",
    route:
      "Berada di Jl. Pasukan Ronggolawe No. 14, Longkrang, Wonosobo Timur (±5 menit dari Alun-alun Wonosobo).",
    tips: [
      "Santap selagi kuah kanji masih panas agar kekentalan dan aromanya tetap optimal.",
      "Selalu pasangkan dengan tempe kemul garing khas Wonosobo yang baru digoreng.",
      "Sangat menghangatkan tubuh setelah terkena udara dingin Dieng."
    ],
    image:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kuliner-soto-sokaraja-banyumas",
    name: "Soto Sutri Sokaraja & Pusat Getuk Goreng",
    region: "Purwokerto & Banyumas",
    category: "Tempat Makan & Kuliner",
    cost: 30000,
    costLabel: "Rp 20.000 – 35.000",
    bestTime: "09.00 – 15.00 WIB",
    mustTry: "Soto Kuah Kacang Ketupat & Getuk Goreng Asli",
    summary:
      "Soto khas Banyumasan yang unik karena menggunakan ketupat, kerupuk cantir warna-warni, dan sambal kacang gurih yang diaduk ke dalam kaldu.",
    route:
      "Terletak di Jl. Pramuka / kawasan Sokaraja Kulon, Kabupaten Banyumas (±15 menit ke arah timur dari pusat Kota Purwokerto).",
    tips: [
      "Aduk sambal kacang hingga menyatu dengan kuah kaldu sapi atau ayam kampung.",
      "Sepanjang jalan Sokaraja Anda juga bisa langsung membeli getuk goreng hangat untuk oleh-oleh.",
      "Tersedia pilihan daging sapi empuk maupun ayam kampung suwir."
    ],
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kuliner-nasi-megono-pekalongan",
    name: "Nasi Megono & Garang Asem H. Masduki Pekalongan",
    region: "Pekalongan & Batang",
    category: "Tempat Makan & Kuliner",
    cost: 35000,
    costLabel: "Rp 20.000 – 45.000",
    bestTime: "08.00 – 14.00 WIB",
    mustTry: "Nasi Cacahan Nangka Muda, Cumi Hitam & Garang Asem",
    summary:
      "Hidangan khas pesisir Pekalongan berupa nasi hangat dengan cacahan nangka muda berbumbu kelapa sangrai, ditemani cumi masak tinta hitam dan mendoan.",
    route:
      "Berada di kawasan Alun-alun / Jl. Jenderal Sudirman, Kota Pekalongan (±10 menit dari Stasiun Pekalongan).",
    tips: [
      "Padukan nasi megono dengan cumi hitam dan garang asem daging sapi berkuah kluwek segar.",
      "Cocok disantap untuk sarapan mengenyangkan maupun makan siang.",
      "Kunjungi Museum Batik Pekalongan yang berjarak tidak jauh dari pusat kuliner kota."
    ],
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kuliner-sate-kambing-tegal",
    name: "Sate Kambing Muda Batibul & Teh Poci Tegal",
    region: "Tegal & Brebes",
    category: "Tempat Makan & Kuliner",
    cost: 65000,
    costLabel: "Rp 45.000 – 85.000",
    bestTime: "12.00 – 20.00 WIB",
    mustTry: "Sate Kambing Bawah Tiga Bulan Tanpa Bumbu Kecap Berlebih",
    summary:
      "Sate daging kambing muda super empuk khas Tegal yang dibakar polos tanpa rendaman bumbu berlebih sehingga rasa gurih alami dagingnya menonjol.",
    route:
      "Tersebar di sepanjang jalur Slawi – Kota Tegal, salah satunya di Jl. Raya Talang / Jl. Jenderal Sudirman Tegal.",
    tips: [
      "Sate disajikan di atas hotplate hangat lengkap dengan sambal kecap irisan cabai, tomat, dan bawang merah.",
      "Tutup santap malam dengan sepoci teh poci panas bergula batu yang sepet-manis.",
      "Jika melintas di Brebes, sempatkan juga mencicipi sate blengong dan telur asin bakar."
    ],
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kuliner-sop-ayam-pak-min-klaten",
    name: "Sop Ayam Pecok Pak Min Klaten",
    region: "Klaten & Boyolali",
    category: "Tempat Makan & Kuliner",
    cost: 25000,
    costLabel: "Rp 15.000 – 30.000",
    bestTime: "07.30 – 14.00 WIB",
    mustTry: "Kuah Kaldu Ayam Kampung Bening & Daging Pecok",
    summary:
      "Warung sop ayam kampung asli Klaten dengan kuah kaldu bening nan gurih dan potongan daging ayam kampung yang dicacah (pecok) bersama tulang mudanya.",
    route:
      "Berada di Jl. Mayor Kusmanto No. 25, Semangkak, Klaten Tengah (±5 menit dari Stasiun Klaten).",
    tips: [
      "Pilih bagian dada pecok atau paha atas untuk perpaduan daging lembut dan kaldu kaya rasa.",
      "Tambahkan perasan jeruk nipis segar dan sedikit sambal rebus.",
      "Sangat pas disinggahi dalam perjalanan darat antara Solo dan Yogyakarta."
    ],
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kuliner-garang-asem-kudus",
    name: "Garang Asem Sari Rasa & Soto Kudus Blok M",
    region: "Jepara & Kudus",
    category: "Tempat Makan & Kuliner",
    cost: 45000,
    costLabel: "Rp 30.000 – 55.000",
    bestTime: "11.00 – 15.00 WIB",
    mustTry: "Garang Asem Ayam Kukus Daun Pisang & Soto Kerbau",
    summary:
      "Olahan ayam kampung yang dikukus dalam bungkusan daun pisang bersama santan ringan, belimbing wuluh segar, dan cabai rawit utuh khas Kudus.",
    route:
      "Terletak di Jl. Agil Kusumadya No. 20, Jati, Kabupaten Kudus (±5 menit dari Gerbang Kudus Kota Kretek).",
    tips: [
      "Buka bungkusan daun pisang perlahan agar kuah segar belimbing wuluhnya tidak tumpah.",
      "Jangan lewatkan juga Soto Kudus mangkuk kecil dengan taburan bawang putih goreng melimpah.",
      "Beli jenang kudus sebagai buah tangan di sekitar pusat kota."
    ],
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kuliner-nasi-gandul-pati",
    name: "Nasi Gandul Romantis H. Sardi Pati",
    region: "Rembang & Pati",
    category: "Tempat Makan & Kuliner",
    cost: 30000,
    costLabel: "Rp 20.000 – 35.000",
    bestTime: "11.00 – 20.00 WIB",
    mustTry: "Nasi Daun Pisang Kuah Gurih Rempah & Empal Daging",
    summary:
      "Sajian ikonik Kabupaten Pati berupa nasi putih beralas daun pisang yang disiram kuah santan-kaldu rempah kecokelatan dengan potongan empal daging empuk.",
    route:
      "Terletak di Desa Gajahmati, Kecamatan Pati, Kabupaten Pati (±10 menit dari Alun-alun Simpang Lima Pati).",
    tips: [
      "Secara tradisional, nasi gandul disantap menggunakan sendok dari daun pisang (suru).",
      "Pilih lauk pendamping seperti empal daging, perkedel kentang, dan tempe goreng garing.",
      "Sangat cocok menjadi titik makan siang saat melintasi jalur Pantura Timur."
    ],
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kuliner-sate-amabal-kebumen",
    name: "Sate Ambal Pak Kasman & Nasi Penggel Kebumen",
    region: "Kebumen & Cilacap",
    category: "Tempat Makan & Kuliner",
    cost: 30000,
    costLabel: "Rp 20.000 – 35.000",
    bestTime: "07.00 – 14.00 WIB",
    mustTry: "Sate Ayam Bumbu Tempe Halus & Nasi Penggel Pagi",
    summary:
      "Sate ayam kampung khas Ambal, Kebumen dengan bumbu kental unik yang terbuat dari tempe rebus tumbuk halus berpadu rempah manis gurih.",
    route:
      "Berada di Jl. Daendels / Desa Ambalresmi, Kecamatan Ambal, Kabupaten Kebumen (±25 menit ke selatan dari pusat Kota Kebumen).",
    tips: [
      "Sate disajikan bersama ketupat hangat dan kuah bumbu tempe yang melimpah.",
      "Jika datang pagi hari ke pusat Kota Kebumen, cicipi juga Nasi Penggel (nasi bulat seukuran bola pingpong dengan sayur nangka).",
      "Jalur Daendels memudahkan akses menuju pesisir selatan Jawa Tengah."
    ],
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "kuliner-soto-kriyik-purbalingga",
    name: "Soto Kriyik Bu Karsini Purbalingga",
    region: "Purbalingga & Pemalang",
    category: "Tempat Makan & Kuliner",
    cost: 28000,
    costLabel: "Rp 18.000 – 32.000",
    bestTime: "09.00 – 15.00 WIB",
    mustTry: "Soto Kuah Kacang dengan Taburan Ayam Goreng Kriyik",
    summary:
      "Soto legendaris Purbalingga yang terkenal dengan taburan potongan ayam goreng kering nan renyah ('kriyik') serta siraman sambal kacang gurih.",
    route:
      "Terletak di Jl. MT Haryono, Karangsentul, Padamara, Kabupaten Purbalingga (±10 menit dari Alun-alun Purbalingga).",
    tips: [
      "Minta taburan kriyik ayam disajikan terpisah bila ingin teksturnya tetap garing hingga suapan terakhir.",
      "Cocok disantap sebelum naik ke kawasan wisata Goa Lawa atau Desa Wisata Serang.",
      "Lengkapi dengan mendoan hangat dan teh manis."
    ],
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1000&q=80"
  }
];

export const INITIAL_GUEST_NOTES = [
  {
    id: "note-1",
    name: "Raka Pradipta",
    style: "Wisata Alam",
    message:
      "Berangkat ke Sikunir pukul 03.30 pagi dari Wonosobo terbayar lunas saat kabut pecah di balik Sindoro dan Sumbing."
  },
  {
    id: "note-2",
    name: "Nadia Kusuma",
    style: "Ngopi & Santai",
    message:
      "Duduk di beranda Kopi Ampirono menjelang magrib sambil menyantap geblek hangat adalah definisi pulang paling tenang."
  },
  {
    id: "note-3",
    name: "Dimas Aryo",
    style: "Ngopi & Santai",
    message:
      "Malam di Wedangan Pendopo Solo selalu punya cerita sendiri—jadha bakar dan wedang uwuh tidak pernah salah."
  }
];
