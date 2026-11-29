import type { IconName } from "@/components/icon";

export const site = {
  cabinet: "Kabinet Senyawa Berlabuh",
  tagline: "Senyawa Merekat, Berlabuh Bermanfaat",
  greeting: "Salam Berlabuh",
  title: "Kabinet Senyawa Berlabuh — Daniel & Kaylila | BEM FSM Undip 2027",
  description:
    "Grand Design Organization Kabinet Senyawa Berlabuh (Daniel Lamganda Tua Gultom & Kaylila Alexandra Nesta), pasangan calon Ketua dan Wakil Ketua BEM FSM Universitas Diponegoro 2027. Senyawa Merekat, Berlabuh Bermanfaat.",
  domain: "https://www.senyawaberlabuh.my.id",
  gdoPdfUrl: "/gdo-senyawa-berlabuh.pdf",
  instagramUrl: "https://www.instagram.com/senyawa_berlabuh",
  /** Tanggal mulai dan akhir pemilihan Pemira BEM FSM Undip 2027 (WIB). */
  electionAt: "2026-12-08T08:00:00+07:00",
  electionEndAt: "2026-12-10T17:00:00+07:00",
  electionDateLabel: "8–10 Desember 2026",
};

export const navLinks = [
  { href: "#beranda", label: "Beranda" },
  { href: "#tentang", label: "Kabinet" },
  { href: "#isu-strategis", label: "Isu Strategis" },
  { href: "#visi", label: "Visi & Misi" },
  { href: "#program", label: "Program" },
  { href: "#faq", label: "FAQ" },
];

export const pills: { icon: IconName; title: string; text: string }[] = [
  { icon: "zap", title: "Proaktif", text: "Inisiatif & berorientasi solusi" },
  { icon: "handshake", title: "Mutual Respect", text: "Setara & saling menghargai" },
  { icon: "sprout", title: "Suportif", text: "Saling menguatkan & bertumbuh" },
];

export const cabinetPhilosophy = {
  quote:
    "Dalam titik terendah, kautampar angkuh nestapa. Jiwa-jiwa yang resah kauubah bermakna.",
  quoteSource: "Senyawa Berlabuh — The Marsoedi",
  senyawa: {
    word: "Senyawa",
    phonetic: "/se·nya·wa/",
    meaning:
      "Peleburan harmoni dari keberagaman latar belakang, potensi, dan tujuh program studi di FSM Undip menjadi satu kekuatan murni yang solid, utuh, dan selaras demi kebermanfaatan bersama.",
  },
  berlabuh: {
    word: "Berlabuh",
    phonetic: "/ber·la·buh/",
    meaning:
      "Kepastian arah gerak, rasa aman, dan pengabdian tulus—bukan sekadar tempat bekerja, melainkan ruang kembali yang suportif hingga seluruh amanah kepengurusan diselesaikan dengan tuntas.",
  },
  logoMeanings: [
    {
      icon: "sailboat" as IconName,
      title: "Layar",
      description:
        "Dua bidang layar merepresentasikan keberagaman latar belakang, potensi, dan program studi mahasiswa FSM yang saling melengkapi untuk menghasilkan satu kekuatan kolektif.",
    },
    {
      icon: "waves" as IconName,
      title: "Ombak",
      description:
        "Menggambarkan dinamika kehidupan, aspirasi, dan tantangan mahasiswa FSM serta komitmen kabinet untuk selalu adaptif, responsif, dan berdampak berkelanjutan.",
    },
    {
      icon: "sparkles" as IconName,
      title: "Bintang",
      description:
        "Simbol arah dan pedoman perjalanan kabinet yang menegaskan setiap gerak organisasi memiliki tujuan jelas, berlandaskan nilai, dan bermuara pada dampak nyata.",
    },
    {
      icon: "compass" as IconName,
      title: "Keseluruhan Kapal",
      description:
        "Representasi BEM FSM sebagai rumah bersama yang aman, suportif, dan terbuka bagi mahasiswa untuk menyampaikan aspirasi, bertumbuh, dan menuntaskan tanggung jawab.",
    },
  ],
};

export const profiles = [
  {
    role: "Calon Ketua BEM FSM Undip 2027 · Informatika 2024",
    name: "Daniel Lamganda Tua Gultom",
    summary:
      "Mahasiswa aktif Informatika FSM Undip yang berfokus pada teknologi, kepemimpinan, dan kerja sama tim.",
    points: [
      "Ketua Bidang Sosial dan Politik BEM FSM 2026",
      "Ketua Divisi Media dan Eksternal IFTHEN 2026",
      "Ketua Pelaksana Grand Opening Research (GORe) FSM 2025",
      "Best Grand Design Organization LKMM-TD FISIP Undip 2025",
    ],
  },
  {
    role: "Calon Wakil Ketua BEM FSM Undip 2027 · Kimia 2024",
    name: "Kaylila Alexandra Nesta",
    summary:
      "Mahasiswi Kimia Undip yang aktif dalam kepemimpinan organisasi, riset, dan pengelolaan kegiatan.",
    points: [
      "Ketua Himpunan Mahasiswa Kimia Undip 2026",
      "Staf Muda Riset dan Keilmuan BEM Undip 2025",
      "Koordinator Lapangan Orientasi Diponegoro Muda 2025",
      "Duta Anak Provinsi Banten dan Duta Anak Kota Serang 2022",
    ],
  },
];

export const strategicIssues: { icon: IconName; title: string; description: string }[] = [
  {
    icon: "clipboard-check",
    title: "Kepastian Tindak Lanjut Aspirasi",
    description:
      "Menghadirkan pelaporan berkala dan pelacakan (tracking) aspirasi secara transparan, mengawal kesesuaian honorarium aslab/asprak (Pertor No. 6/2022), sarana laboratorium, serta efisiensi birokrasi proposal.",
  },
  {
    icon: "shield-check",
    title: "Perlindungan Mahasiswa & Ruang Aman",
    description:
      "Merumuskan dan menyosialisasikan pedoman baku dukungan awal serta alur rujukan penanganan kasus kekerasan secara profesional dan humanis bersama Satgas PPK Undip dan pihak berwenang.",
  },
  {
    icon: "scale",
    title: "Pemerataan Program & PSDKU Rembang",
    description:
      "Memperluas akses informasi, kegiatan kemahasiswaan, pendampingan langsung, dan pengawalan fasilitas secara setara bagi seluruh 7 program studi termasuk PSDKU Informatika Rembang.",
  },
];

export const vision =
  "BEM FSM Undip 2027 sebagai ruang berlabuh dan bertumbuh yang menyatukan keberagaman mahasiswa secara adil dalam gerak kolektif yang profesional, adaptif, dan inklusif, dilandasi sikap proaktif, saling menghargai, dan saling mendukung, serta berdampak berkelanjutan bagi FSM Undip, Undip, dan masyarakat";

export const missions = [
  "Menguatkan tata kelola internal BEM FSM yang profesional, adaptif, dan akuntabel sebagai landasan gerak kolektif dengan membangun budaya kerja yang proaktif, saling menghargai, dan suportif agar BEM FSM menjadi organisasi yang dipercaya mahasiswa.",
  "Menghadirkan advokasi yang responsif dan berpihak kepada mahasiswa dengan mengawal aspirasi secara transparan serta memperkuat perlindungan hak dan kesejahteraan mahasiswa agar kampus menjadi ruang yang aman dan humanis.",
  "Menumbuhkan ruang berkembang yang inklusif bagi mahasiswa melalui program akademik dan nonakademik, minat dan bakat, kewirausahaan, serta pengembangan karier agar setiap mahasiswa memiliki kesempatan bertumbuh sesuai kebutuhannya.",
  "Menyatukan keberagaman mahasiswa FSM secara adil dengan mempererat kolaborasi antarlembaga, menyelaraskan agenda, dan memastikan akses partisipasi yang setara bagi seluruh program studi, termasuk PSDKU Rembang, agar tidak ada mahasiswa yang tertinggal dari gerak bersama.",
  "Menjaga keberlanjutan organisasi dengan menjalankan kaderisasi yang terarah, memperluas kemitraan dan jejaring alumni, serta mengelola sumber daya dan pendanaan secara transparan dan bertanggung jawab agar manfaat program tetap terasa lintas kepengurusan.",
  "Memperluas dampak bagi Undip dan masyarakat dengan menggerakkan kolaborasi tingkat universitas dan pengabdian masyarakat yang berkelanjutan agar kehadiran BEM FSM dirasakan di luar lingkungan fakultas.",
];

export const values = [
  {
    title: "Profesional",
    description:
      "Kompeten, berintegritas, disiplin, transparan, dan berorientasi pada standar mutu kerja.",
  },
  {
    title: "Inklusif",
    description:
      "Terbuka dan setara dalam menerima serta melibatkan keberagaman latar belakang tanpa diskriminasi.",
  },
  {
    title: "Adaptif",
    description:
      "Lincah membaca dinamika kampus, kebutuhan mahasiswa, dan perkembangan teknologi secara kontekstual.",
  },
  {
    title: "Stewardship",
    description:
      "Memandang jabatan dan sumber daya sebagai amanah yang dikelola bertanggung jawab serta berkelanjutan lintas periode.",
  },
  {
    title: "Equity",
    description:
      "Adil secara proporsional dengan mempertimbangkan perbedaan kebutuhan, kapasitas, dan hambatan setiap pihak.",
  },
];

export type ProgramItem = {
  icon: IconName;
  title: string;
  owner: string;
  timeline: string;
  summary: string;
  specific: string;
  measurable: string[];
  achievable: string;
  relevant: string;
  timeBound: string;
};

export const programs: ProgramItem[] = [
  {
    icon: "sprout",
    title: "Senyawa Bertumbuh",
    owner: "Unit PMO & Pimpinan Inti",
    timeline: "Awal / Pertengahan Periode",
    summary:
      "Upgrading internal BEM untuk memperkuat keterikatan, penyelarasan nilai-budaya, dan refleksi kolektif.",
    specific:
      "Menyelenggarakan kegiatan upgrading internal BEM melalui Senyawa Bertumbuh yang berfokus pada penguatan keterikatan antarfungsionaris, penyelarasan nilai dan budaya organisasi, kapabilitas fungsionaris, serta refleksi dinamika kepengurusan lewat aktivitas kolaboratif dan diskusi reflektif lintas bidang.",
    measurable: [
      "Terlaksana minimal 1 kali kegiatan Senyawa Bertumbuh dalam satu periode kepengurusan.",
      "Terlibat minimal 85% fungsionaris dari total fungsionaris BEM FSM Undip.",
      "Tersusun minimal 1 hasil refleksi dan komitmen bersama penguatan nilai dan budaya organisasi.",
    ],
    achievable:
      "Memanfaatkan sumber daya internal melalui kolaborasi Unit PMO, Koordinator Bidang/Biro, serta Ketua dan Wakil Ketua BEM dengan metode interaktif dan partisipatif.",
    relevant:
      "Membangun internal organisasi yang solid, meningkatkan rasa memiliki, serta menyelaraskan pemahaman nilai dan budaya Kabinet Senyawa Berlabuh.",
    timeBound:
      "Dilaksanakan pada awal atau pertengahan periode kepengurusan sebagai fondasi maupun penguatan ritme kerja fungsionaris.",
  },
  {
    icon: "compass",
    title: "LKMM-TD FSM Undip",
    owner: "Bidang K&PSDM",
    timeline: "Mei 2027",
    summary:
      "Pengembangan kepemimpinan dan manajemen organisasi melalui tahapan pra, hari H, dan social project.",
    specific:
      "Menyelenggarakan Latihan Keterampilan Manajemen Mahasiswa Tingkat Dasar (LKMM-TD) FSM sebagai wadah pengembangan kapasitas kepemimpinan, manajemen organisasi, serta pemahaman isu lingkungan kampus dan sosial politik melalui tahapan pra, hari H, dan pasca.",
    measurable: [
      "Terlibatnya mahasiswa FSM Undip angkatan 2025 dan 2026 sebagai peserta kegiatan.",
      "Minimal 92% peserta yang mengikuti rangkaian kegiatan dinyatakan lulus LKMM-TD FSM.",
      "Terlaksananya minimal 1 social project sebagai bentuk implementasi hasil pembelajaran peserta.",
    ],
    achievable:
      "Kolaborasi antara Bidang K&PSDM, seluruh Ormawa FSM terkait mekanisme pendelegasian yang transparan, serta pemateri internal maupun eksternal sesuai substansi.",
    relevant:
      "Mempersiapkan mahasiswa agar memiliki keterampilan manajerial, kepemimpinan, serta kepekaan sosial yang langsung diwujudkan dalam aksi nyata.",
    timeBound:
      "Dilaksanakan pada Mei 2027 melalui tiga tahapan terstruktur: pra-kegiatan, pelaksanaan hari H, dan pasca-kegiatan.",
  },
  {
    icon: "megaphone",
    title: "FSM Advocacy Forum",
    owner: "Bidang Harmonisasi Kampus",
    timeline: "September 2027",
    summary:
      "Penyaluran aspirasi berbasis survei, pemetaan isu, dan dialog langsung bersama mitra fakultas.",
    specific:
      "Menyelenggarakan forum advokasi mahasiswa FSM melalui penghimpunan aspirasi berbasis survei yang dapat dipertanggungjawabkan, identifikasi serta pemetaan isu prioritas, pemaparan di forum, dan dialog dua arah bersama mitra fakultas.",
    measurable: [
      "Terhimpunnya aspirasi mahasiswa FSM melalui survei sebagai dasar pemetaan isu.",
      "Minimal 5 mahasiswa dari setiap jurusan di FSM hadir sebagai peserta forum.",
      "Terpenuhinya kehadiran mitra fakultas yang relevan dengan isu yang dibahas.",
      "Tersampaikannya isu serta diperolehnya tanggapan dan dokumentasi rencana tindak lanjut.",
    ],
    achievable:
      "Kolaborasi Bidang Harmonisasi Kampus, perwakilan mahasiswa tiap jurusan, serta mitra fakultas yang berwenang memberikan tanggapan.",
    relevant:
      "Memastikan isu yang diadvokasikan berasal dari persoalan nyata mahasiswa dan membuka ruang penyelesaian masalah yang responsif serta transparan.",
    timeBound:
      "Dilaksanakan secara luring pada September 2027 (survei pra-forum, dialog forum, serta dokumentasi dan pemantauan tindak lanjut pasca-kegiatan).",
  },
  {
    icon: "trees",
    title: "Desa Mitra (Desmit)",
    owner: "Bidang Pengabdian Masyarakat",
    timeline: "Sepanjang Periode · Renstra 3 Tahun",
    summary:
      "Pemberdayaan berkelanjutan masyarakat Dusun Indrokilo melalui POKDARWIS dan edukasi anak.",
    specific:
      "Menyelenggarakan pemberdayaan masyarakat Dusun Indrokilo, Desa Lerep, Ungaran Barat melalui pengoptimalan potensi SDA dan SDM, pengembangan Kelompok Sadar Wisata (POKDARWIS), edukasi anak, serta kolaborasi lintas HMD/PS yang berorientasi PPK ORMAWA.",
    measurable: [
      "Terjalinnya kerja sama berkelanjutan dengan Dusun Indrokilo dalam MOU/Renstra 3 tahun.",
      "Terlaksananya program pengembangan POKDARWIS dan peningkatan kapabilitas SDM.",
      "Minimal 50% volunteer berasal dari delegasi pengabdian masyarakat HMD/PS di FSM.",
      "Tersusun minimal 1 gagasan program yang berpotensi menjadi usulan PPK ORMAWA FSM.",
    ],
    achievable:
      "Kolaborasi multidisipliner antara BEM FSM, masyarakat Dusun Indrokilo, dan bidang pengabdian masyarakat HMD/PS FSM berbasis pemetaan potensi lokal.",
    relevant:
      "Mengaktualisasikan pengabdian masyarakat berbasis keilmuan yang terukur dampaknya serta berkelanjutan lintas periode kepengurusan.",
    timeBound:
      "Dilaksanakan sepanjang satu periode kepengurusan dalam kerangka kerja sama berkelanjutan selama tiga tahun.",
  },
  {
    icon: "graduation-cap",
    title: "Beasiswa Senyawa Berlabuh",
    owner: "Bidang Kesejahteraan Mahasiswa",
    timeline: "Berkelanjutan · Menjelang UKT",
    summary:
      "Bantuan finansial UKT bagi mahasiswa FSM melalui penggalangan donasi kelas dan QRIS daring.",
    specific:
      "Menyelenggarakan program bantuan finansial bagi mahasiswa FSM yang terkendala pembayaran Uang Kuliah Tunggal (UKT) melalui penghimpunan donasi langsung ke kelas-kelas maupun daring via QRIS, seleksi verifikasi kebutuhan, dan penyaluran transparan.",
    measurable: [
      "Minimal 5 mahasiswa FSM yang mengalami kendala pembayaran UKT memperoleh bantuan finansial.",
      "Terlaksananya penggalangan dana secara langsung minimal 1 kali setiap minggu.",
      "Terlaksananya publikasi penggalangan dana daring secara berkala melalui media sosial.",
      "Tersusunnya laporan penghimpunan dan penyaluran dana secara terbuka dan akuntabel.",
    ],
    achievable:
      "Dikelola secara non-kepanitiaan lewat kolaborasi internal BEM FSM serta dua kanal kontribusi (kaleng donasi langsung dan QRIS daring) yang mudah diakses donatur.",
    relevant:
      "Menjawab persoalan kesejahteraan finansial mahasiswa FSM agar tetap dapat melanjutkan studi sekaligus menumbuhkan solidaritas kolektif.",
    timeBound:
      "Penghimpunan dana berjalan mingguan sepanjang periode, dengan penyaluran dan pelaporan menjelang periode pembayaran UKT atau pergantian semester.",
  },
  {
    icon: "microscope",
    title: "Research School 2 with Bootcamp",
    owner: "Bidang Riset & Keilmuan",
    timeline: "Mei 2027",
    summary:
      "Kaderisasi riset lanjutan selama dua minggu dengan bootcamp pilar riset dan pendampingan KTI.",
    specific:
      "Menyelenggarakan kaderisasi riset lanjutan selama dua minggu berpedoman pada buku panduan riset, mencakup pemaparan pilar riset, bootcamp intensif, pendampingan kakak pembimbing, penyusunan Karya Tulis Ilmiah (KTI), dan praktik teknik presentasi.",
    measurable: [
      "Terlibatnya minimal 70 peserta mahasiswa FSM angkatan 2025 dan 2026.",
      "Terlaksananya rangkaian kaderisasi riset selama dua minggu sesuai pedoman.",
      "Terlaksananya pemberian materi, bootcamp pilar riset, pendampingan KTI, dan praktik presentasi.",
      "Peserta menghasilkan luaran berupa rancangan atau draf KTI.",
    ],
    achievable:
      "Kolaborasi Bidang Riset Keilmuan bersama kakak pembimbing dan narasumber profesional dengan alur pembinaan bertahap selama dua minggu.",
    relevant:
      "Membangun ekosistem riset FSM dengan membekali mahasiswa keterampilan berpikir kritis, menulis karya ilmiah, dan mempresentasikan hasil riset.",
    timeBound:
      "Dilaksanakan pada Mei 2027 selama dua minggu dari tahap pembekalan konsep hingga penyusunan draf KTI.",
  },
  {
    icon: "mic",
    title: "Labuh Wicara",
    owner: "Bidang Riset & Keilmuan",
    timeline: "September–November 2027",
    summary:
      "Pembinaan debat dan penalaran kritis tiga tahap menuju lahirnya kader debat FSM Undip.",
    specific:
      "Menyelenggarakan pengembangan kapasitas debat dan penalaran kritis melalui tiga tahapan: pengenalan & pembekalan dasar debat (September), simulasi & pendampingan intensif (Oktober), dan kompetisi debat tingkat fakultas (November).",
    measurable: [
      "Terlibatnya minimal 2–3 perangkat Himpunan Mahasiswa Program Studi sebagai peserta wajib.",
      "Terlibatnya minimal 20 mahasiswa dari seluruh program studi dalam rangkaian kegiatan.",
      "Terbentuknya kader debat FSM sebagai hasil proses pembinaan dan pendampingan.",
      "Minimal 70% peserta memberikan respons positif terhadap peningkatan kemampuan berpikir kritis.",
    ],
    achievable:
      "Kolaborasi Bidang Riset Keilmuan BEM FSM, Ketua Bidang Riset HMD/PS, serta praktisi debat dan penalaran kritis.",
    relevant:
      "Meningkatkan kapasitas intelektual, retorika, dan argumentasi logis mahasiswa sekaligus menyiapkan delegasi debat FSM ke tingkat universitas dan nasional.",
    timeBound:
      "Dilaksanakan pada September–November 2027 dalam tiga tahapan berurutan hingga publikasi hasil pengembangan.",
  },
  {
    icon: "landmark",
    title: "Sekolah Politik",
    owner: "Bidang Sosial Politik",
    timeline: "Oktober 2027",
    summary:
      "Pendidikan dan pencerdasan sosial-politik melalui seminar, kelas divisi, dan kampanye isu.",
    specific:
      "Menyelenggarakan wadah pendidikan dan pencerdasan sosial-politik bagi mahasiswa FSM maupun eksternal melalui rangkaian seminar kontekstual, kelas divisi diskusi interaktif, serta kampanye isu sebagai bentuk perumusan sikap kolektif.",
    measurable: [
      "Terlibatnya minimal 25 peserta dari mahasiswa FSM maupun eksternal FSM.",
      "Terlaksananya rangkaian seminar, kelas divisi, dan kampanye isu.",
      "Partisipasi aktif peserta dalam diskusi serta terumuskannya sikap kolektif terhadap isu yang dibahas.",
      "Terdokumentasikannya hasil diskusi dan implementasi kampanye isu sebagai luaran.",
    ],
    achievable:
      "Kolaborasi Divisi Aksi Pencerdasan Politik, pemateri kompeten di bidang sosial-politik, serta jejaring mahasiswa lintas organisasi.",
    relevant:
      "Meningkatkan literasi sosial-politik dan kemampuan analisis mahasiswa agar mampu mengartikulasikan pandangan yang bertanggung jawab terhadap isu publik.",
    timeBound:
      "Dilaksanakan pada Oktober 2027 menyesuaikan perencanaan program dan urgensi isu sosial-politik yang berkembang.",
  },
];

export const gallery = [
  { className: "big i1 im", label: "Daniel dan Kaylila di depan Widya Puraya Undip", position: "50% 55%" },
  { className: "i4 im", label: "Daniel dan Kaylila di taman kampus FSM Undip", position: "50% 32%" },
  { className: "i5 im", label: "Potret resmi Daniel dan Kaylila Kabinet Senyawa Berlabuh", position: "50% 20%" },
  { className: "i2 im", label: "Daniel dan Kaylila di tangga kampus Undip", position: "50% 42%" },
  { className: "i6 im", label: "Potret duduk Daniel dan Kaylila Kabinet Senyawa Berlabuh", position: "50% 46%" },
];

export const stakeholders: { icon: IconName; domain: string; partners: string }[] = [
  {
    icon: "heart-handshake",
    domain: "Ranah Pelayanan",
    partners:
      "Dekanat & Mahasiswa FSM, HMD/PS & UKM-F, Kesma & Harkam BEM Undip/Fakultas se-Undip, Satgas PPK Undip, IKA FSM & Prodi, Perusahaan/Industri, Lembaga Beasiswa.",
  },
  {
    icon: "megaphone",
    domain: "Ranah Pergerakan",
    partners:
      "Dekanat & Mahasiswa FSM, Ormawa & LPM se-Undip, Sospol BEM Undip & Bidang Pergerakan Fakultas, Aliansi BEM Fakultas se-Undip Raya, Forum Komunikasi Mahasiswa, Masyarakat.",
  },
  {
    icon: "users",
    domain: "Ranah Pengabdian",
    partners:
      "Dekanat & Mahasiswa FSM, Sosmas & Lingkungan Hidup BEM Undip, Bidang Pengabdian Fakultas se-Undip, Dinas Lingkungan Hidup Kota Semarang, Dusun Indrokilo (Desa Lerep, Ungaran Barat), Masyarakat.",
  },
];

export const faqs = [
  {
    question: "Kapan pelaksanaan Pemira BEM FSM Undip 2027?",
    answer:
      "Pemilihan Umum Raya (Pemira) BEM FSM Undip 2027 dilaksanakan pada 8–10 Desember 2026.",
  },
  {
    question: "Siapa saja yang berhak memberikan suara?",
    answer:
      "Seluruh mahasiswa aktif Fakultas Sains dan Matematika (FSM) Universitas Diponegoro dari tujuh program studi, termasuk mahasiswa PSDKU Informatika Rembang.",
  },
  {
    question: "Apa makna nama Kabinet Senyawa Berlabuh?",
    answer:
      "Senyawa melambangkan peleburan harmoni keberagaman potensi dan program studi di FSM menjadi satu kesatuan yang solid, sedangkan Berlabuh bermakna kepastian arah gerak, ruang aman yang suportif, dan pengabdian tulus hingga seluruh amanah selesai tuntas.",
  },
  {
    question: "Apa isu strategis utama yang dikawal BEM FSM Undip 2027?",
    answer:
      "Isu Kesejahteraan Mahasiswa dengan tiga fokus utama: kepastian dan transparansi tindak lanjut aspirasi (termasuk honorarium aslab/asprak, sarana laboratorium, dan birokrasi proposal), penyusunan pedoman dukungan awal serta rujukan kasus kekerasan bersama Satgas PPK Undip, serta pemerataan akses kemahasiswaan hingga PSDKU Informatika Rembang.",
  },
  {
    question: "Apa peran Unit Penjamin Mutu Organisasi (PMO) dalam kabinet ini?",
    answer:
      "Unit PMO menjaga mutu tata kelola internal BEM FSM melalui KPI yang objektif, sistem apresiasi formal yang adil dan transparan, pembekalan bersama lintas perangkat, serta pendampingan dokumentasi dan regenerasi organisasi.",
  },
  {
    question: "Di mana saya dapat membaca dokumen GDO secara lengkap?",
    answer:
      "Dokumen lengkap Grand Design Organization (GDO) Kabinet Senyawa Berlabuh dapat diakses dan diunduh langsung melalui tombol Baca GDO pada halaman ini.",
  },
];

export const socials: { href: string; label: string; icon: IconName }[] = [
  {
    href: "https://www.instagram.com/senyawa_berlabuh",
    label: "Instagram @senyawa_berlabuh",
    icon: "instagram",
  },
];
