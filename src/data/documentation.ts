import {
  DocumentationCategoryId,
  DocumentationCollection,
  LocalizedText,
} from "@/types/portfolio";

export const documentationCategories: {
  id: DocumentationCategoryId;
  label: LocalizedText;
}[] = [
  {
    id: "all",
    label: { id: "Semua Dokumentasi", en: "All Documentation" },
  },
  {
    id: "leadership",
    label: { id: "Kepemimpinan & Organisasi", en: "Leadership & Organization" },
  },
  {
    id: "entrepreneurship",
    label: { id: "Kewirausahaan & Bisnis", en: "Entrepreneurship & Ventures" },
  },
  {
    id: "campus",
    label: { id: "Kepanitiaan & Kampus", en: "Committees & Campus" },
  },
  {
    id: "team",
    label: { id: "Tim & Potret", en: "Team & Portraits" },
  },
];

export const documentationCollections: DocumentationCollection[] = [
  {
    id: "best-kabiro-hmtc",
    number: "01",
    category: "leadership",
    categoryLabel: {
      id: "Kepemimpinan & Organisasi",
      en: "Leadership & Organization",
    },
    title: {
      id: "Apresiasi Best Kabiro HMTC ITS (96,25%)",
      en: "HMTC Appreciation — Best Bureau Head (96.25%)",
    },
    organization: "HMTC ITS · Personalia Bureau",
    period: { id: "September 2026", en: "September 2026" },
    summary: {
      id: "Publikasi resmi HMTC Appreciation atas terpilihnya Ziyad Raziq sebagai Best Kabiro dari Departemen Entrepreneurship Development dengan ketercapaian 96,25%.",
      en: "Official HMTC Appreciation feature recognizing Ziyad Raziq as Best Kabiro from the Entrepreneurship Development Department with a 96.25% score.",
    },
    coverImage: "/images/documentation/best-kabiro-ziyad.webp",
    slides: [
      {
        type: "image",
        src: "/images/documentation/best-kabiro-ziyad.webp",
        caption: {
          id: "Kartu penghargaan resmi Best Kabiro — Ketercapaian 96,25%.",
          en: "Official Best Kabiro appreciation card — 96.25% achievement score.",
        },
      },
      {
        type: "image",
        src: "/images/documentation/best-kabiro-cover.webp",
        caption: {
          id: "Sampul publikasi HMTC Appreciation: Best Kabiro & Wakabiro.",
          en: "HMTC Appreciation publication cover: Best Kabiro & Wakabiro.",
        },
      },
    ],
  },
  {
    id: "edd-hmtc-kabinet",
    number: "02",
    category: "leadership",
    categoryLabel: {
      id: "Kepemimpinan & Organisasi",
      en: "Leadership & Organization",
    },
    title: {
      id: "Entrepreneurship Development Department (EDD) HMTC",
      en: "Entrepreneurship Development Department (EDD) HMTC",
    },
    organization: "HMTC ITS · Creative Media Information",
    period: { id: "2025–2026", en: "2025–2026" },
    summary: {
      id: "Dokumentasi profil departemen EDD HMTC ITS, termasuk pengenalan Kepala & Wakil Kepala Biro Research and Development serta jajaran tim lengkap.",
      en: "Departmental profile documentation for EDD HMTC ITS, featuring the Head & Vice Head of R&D Bureau and full department team.",
    },
    coverImage: "/images/documentation/edd-hmtc-2.webp",
    slides: [
      {
        type: "image",
        src: "/images/documentation/edd-hmtc-2.webp",
        caption: {
          id: "Ziyad Raziq (Head of R&D Bureau) bersama Farrel Ahmad Lazuardi (Vice Head of R&D Bureau).",
          en: "Ziyad Raziq (Head of R&D Bureau) with Farrel Ahmad Lazuardi (Vice Head of R&D Bureau).",
        },
      },
      {
        type: "image",
        src: "/images/documentation/edd-hmtc-1.webp",
        caption: {
          id: "Pengenalan Departemen Entrepreneurship Development HMTC ITS.",
          en: "Introduction to Entrepreneurship Development Department, HMTC ITS.",
        },
      },
      {
        type: "image",
        src: "/images/documentation/edd-hmtc-3.webp",
        caption: {
          id: "Foto formasi penuh tim EDD HMTC ITS.",
          en: "Full team portrait of EDD HMTC ITS.",
        },
      },
    ],
  },
  {
    id: "tcatalyst-life-hmtc",
    number: "03",
    category: "leadership",
    categoryLabel: {
      id: "Kepemimpinan & Organisasi",
      en: "Leadership & Organization",
    },
    title: {
      id: "TCatalyst HMTC — Project Officer & Pemateri",
      en: "TCatalyst HMTC — Project Officer & Speaker",
    },
    organization: "HMTC ITS · Life at HMTC",
    period: { id: "2026", en: "2026" },
    summary: {
      id: "Liputan lengkap #LifeatHMTC mengenai penyelenggaraan TCatalyst (Financial Literacy & Business Development), wawancara Project Officer Ziyad Raziq, serta publikasi pembicara.",
      en: "Complete #LifeatHMTC coverage of TCatalyst, featuring Project Officer interview insights with Ziyad Raziq and speaker reveal graphics.",
    },
    coverImage: "/images/documentation/tcatalyst-2.jpg",
    slides: [
      {
        type: "image",
        src: "/images/documentation/tcatalyst-2.jpg",
        caption: {
          id: "Wawancara Ziyad Raziq sebagai Project Officer TCatalyst tentang merancang sesi finansial yang interaktif.",
          en: "Interview with Project Officer Ziyad Raziq on making financial literacy sessions engaging and interactive.",
        },
      },
      {
        type: "image",
        src: "/images/documentation/tcatalyst-speaker-1.webp",
        caption: {
          id: "Publikasi resmi Pemateri Business TCatalyst: Ziyad Raziq (RPL 2024).",
          en: "Official TCatalyst Business Speaker reveal: Ziyad Raziq (RPL 2024).",
        },
      },
      {
        type: "image",
        src: "/images/documentation/tcatalyst-1.jpg",
        caption: { id: "Slide 1 — Gagas Inovasi, Bidik Investasi di TCatalyst.", en: "Slide 1 — Innovate & Aim for Investment at TCatalyst." },
      },
      {
        type: "image",
        src: "/images/documentation/tcatalyst-3.jpg",
        caption: { id: "Slide 3 — Cerita tim panitia TCatalyst.", en: "Slide 3 — TCatalyst committee reflections." },
      },
      {
        type: "image",
        src: "/images/documentation/tcatalyst-4.jpg",
        caption: { id: "Slide 4 — Dokumentasi sesi dan panitia TCatalyst.", en: "Slide 4 — TCatalyst session & committee documentation." },
      },
      {
        type: "image",
        src: "/images/documentation/tcatalyst-5.jpg",
        caption: { id: "Slide 5 — Antusiasme peserta dan diskusi.", en: "Slide 5 — Participant engagement and discussion." },
      },
      {
        type: "image",
        src: "/images/documentation/tcatalyst-6.jpg",
        caption: { id: "Slide 6 — Momen interaktif acara TCatalyst.", en: "Slide 6 — Interactive moments at TCatalyst." },
      },
      {
        type: "image",
        src: "/images/documentation/tcatalyst-7.jpg",
        caption: { id: "Slide 7 — Penyelenggaraan dan kolaborasi tim.", en: "Slide 7 — Execution and team collaboration." },
      },
      {
        type: "image",
        src: "/images/documentation/tcatalyst-8.jpg",
        caption: { id: "Slide 8 — Penutup: Dari memahami finansial hingga berani mengeksekusi ide.", en: "Slide 8 — Closing: From financial literacy to executing ideas." },
      },
      {
        type: "image",
        src: "/images/documentation/tcatalyst-speaker-2.webp",
        caption: { id: "Teaser pembicara TCatalyst.", en: "TCatalyst speaker reveal teaser." },
      },
    ],
  },
  {
    id: "lapola-business-feature",
    number: "04",
    category: "entrepreneurship",
    categoryLabel: {
      id: "Kewirausahaan & Bisnis",
      en: "Entrepreneurship & Ventures",
    },
    title: {
      id: "Lapola.id — Apresiasi Bisnis BEM FTEIC & Buletin HMTC",
      en: "Lapola.id — BEM FTEIC & HMTC Business Features",
    },
    organization: "BEM FTEIC ITS & HMTC ITS",
    period: { id: "2019–2025", en: "2019–2025" },
    summary: {
      id: "Liputan usaha cetak foto Polaroid Lapola (dirintis sejak 2019) oleh BEM FTEIC dan Buletin HMTC, termasuk foto produk Instax dan testimoni pelanggan.",
      en: "Business profile features of Lapola Polaroid printing venture (founded 2019) by BEM FTEIC and HMTC Bulletin, plus product and customer feedback photos.",
    },
    coverImage: "/images/documentation/lapola-fteic-1.jpg",
    slides: [
      {
        type: "image",
        src: "/images/documentation/lapola-fteic-1.jpg",
        caption: { id: "Apresiasi Bisnis BEM FTEIC — Pengenalan pebisnis muda.", en: "BEM FTEIC Business Appreciation — Young entrepreneur spotlight." },
      },
      {
        type: "image",
        src: "/images/documentation/lapola-fteic-2.jpg",
        caption: { id: "Introducing Lapola — Jasa cetak foto polaroid estetik.", en: "Introducing Lapola — Aesthetic polaroid printing service." },
      },
      {
        type: "image",
        src: "/images/documentation/lapola-fteic-3.jpg",
        caption: { id: "Kisah awal Lapola dirintis Ziyad Raziq sejak kelas 10 SMA (2019).", en: "Origin story of Lapola founded by Ziyad Raziq in high school (2019)." },
      },
      {
        type: "image",
        src: "/images/documentation/lapola-fteic-4.jpg",
        caption: { id: "Detail layanan dan keunggulan cetak Lapola.", en: "Lapola service highlights and value proposition." },
      },
      {
        type: "image",
        src: "/images/documentation/lapola-fteic-5.jpg",
        caption: { id: "Penutup Apresiasi Bisnis BEM FTEIC ITS.", en: "Closing slide of BEM FTEIC Business Appreciation." },
      },
      {
        type: "image",
        src: "/images/documentation/lapola-hmtc-1.jpg",
        caption: { id: "Buletin HMTC — Cetak Foto Polaroid Estetik di Lapola.", en: "HMTC Bulletin — Aesthetic Polaroid Print at Lapola." },
      },
      {
        type: "image",
        src: "/images/documentation/lapola-hmtc-2.jpg",
        caption: { id: "About Me — Profil Ziyad Raziq & perjalanan Lapola.", en: "About Me — Ziyad Raziq profile & Lapola journey." },
      },
      {
        type: "image",
        src: "/images/documentation/lapola-hmtc-3.jpg",
        caption: { id: "Buletin HMTC Slide 3 — Proses dan kualitas cetak Instax.", en: "HMTC Bulletin Slide 3 — Instax printing process & quality." },
      },
      {
        type: "image",
        src: "/images/documentation/lapola-hmtc-4.jpg",
        caption: { id: "Buletin HMTC Slide 4 — Strategi pemasaran & jangkauan pelanggan.", en: "HMTC Bulletin Slide 4 — Marketing strategy & customer reach." },
      },
      {
        type: "image",
        src: "/images/documentation/lapola-hmtc-5.jpg",
        caption: { id: "Buletin HMTC Slide 5 — Penutup profil bisnis.", en: "HMTC Bulletin Slide 5 — Closing business profile." },
      },
      {
        type: "image",
        src: "/images/documentation/lapola-order-instax.jpg",
        caption: { id: "Hasil cetak nyata Instax Share SP-2 dan kemasan order Lapola.", en: "Real Instax Share SP-2 prints and Lapola order packaging." },
      },
      {
        type: "image",
        src: "/images/documentation/lapola-testimonial.png",
        caption: { id: "Testimoni pelanggan Lapola di Batam (@lapola.btm).", en: "Customer testimonial for Lapola in Batam (@lapola.btm)." },
      },
    ],
  },
  {
    id: "starling-hmtc-feature",
    number: "05",
    category: "entrepreneurship",
    categoryLabel: {
      id: "Kewirausahaan & Bisnis",
      en: "Entrepreneurship & Ventures",
    },
    title: {
      id: "Starling HMTC — Cerita Bisnis Mahasiswa",
      en: "Starling HMTC — Student Business Feature",
    },
    organization: "HMTC ITS · Suar Peradaban",
    period: { id: "2024–2025", en: "2024–2025" },
    summary: {
      id: "Liputan Suar Peradaban HMTC tentang inisiatif jualan kopi keliling (Starling) sejak semester 1 dengan konsep nostalgia radio tape dan kaset pita serta standar kualitas higienis.",
      en: "HMTC Suar Peradaban feature on launching a mobile coffee stand in semester 1 with a nostalgic cassette-radio concept and strict product quality standards.",
    },
    coverImage: "/images/documentation/starling-hmtc-1.jpg",
    slides: [
      {
        type: "image",
        src: "/images/documentation/starling-hmtc-1.jpg",
        caption: { id: "Slide 1 — Semester 1 Gabut? Jualan Aja!", en: "Slide 1 — Turning freshman spare time into a mobile coffee venture." },
      },
      {
        type: "image",
        src: "/images/documentation/starling-hmtc-2.jpg",
        caption: { id: "Slide 2 — Diferensiasi lewat konsep nostalgia radio tape & kaset pita.", en: "Slide 2 — Differentiation through a nostalgic cassette-radio concept." },
      },
      {
        type: "image",
        src: "/images/documentation/starling-hmtc-3.jpg",
        caption: { id: "Slide 3 — Standar kualitas: bersih, aman, dan cek tanggal kedaluwarsa.", en: "Slide 3 — Quality standard: clean, safe, and expiry-checked." },
      },
      {
        type: "image",
        src: "/images/documentation/starling-hmtc-4.jpg",
        caption: { id: "Slide 4 — Pengelolaan operasional & pembelajaran di lapangan.", en: "Slide 4 — Field operations and practical lessons." },
      },
      {
        type: "image",
        src: "/images/documentation/starling-hmtc-5.jpg",
        caption: { id: "Slide 5 — Penutup cerita bisnis mahasiswa.", en: "Slide 5 — Closing student entrepreneurship story." },
      },
    ],
  },
  {
    id: "terbits-forda-batam",
    number: "06",
    category: "campus",
    categoryLabel: {
      id: "Kepanitiaan & Kampus",
      en: "Committees & Campus",
    },
    title: {
      id: "TERBITS / INI LHO ITS! Forda Batam (2025–2026)",
      en: "TERBITS / INI LHO ITS! Forda Batam (2025–2026)",
    },
    organization: "INI LHO ITS! Forda Batam",
    period: { id: "2025–2026", en: "2025–2026" },
    summary: {
      id: "Dokumentasi publikasi tim resmi TERBITS / INI LHO ITS! Forda Batam: dari Staff Divisi Visit (2025) hingga Head of Sponsor Finance (2026).",
      en: "Official team reveal documentation for TERBITS / INI LHO ITS! Forda Batam: from Visit Division Staff (2025) to Head of Sponsor (2026).",
    },
    coverImage: "/images/documentation/terbits-finance-2026.webp",
    slides: [
      {
        type: "image",
        src: "/images/documentation/terbits-finance-2026.webp",
        caption: { id: "Meet Our Team Finance TERBITS 2026 — Head of Sponsor.", en: "Meet Our Team Finance TERBITS 2026 — Head of Sponsor." },
      },
      {
        type: "image",
        src: "/images/documentation/terbits-visit-2025.jpg",
        caption: { id: "Meet Our Team Event Visit TERBITS 2025 — Staff Visit.", en: "Meet Our Team Event Visit TERBITS 2025 — Staff Visit." },
      },
    ],
  },
  {
    id: "schematics-bst-nlc",
    number: "07",
    category: "campus",
    categoryLabel: {
      id: "Kepanitiaan & Kampus",
      en: "Committees & Campus",
    },
    title: {
      id: "Schematics ITS — Tim BST & Panitia NLC",
      en: "Schematics ITS — BST Team & NLC Committee",
    },
    organization: "Schematics HMTC ITS",
    period: { id: "2024–2025", en: "2024–2025" },
    summary: {
      id: "Dokumentasi keterlibatan di Schematics ITS: profil dan video perkenalan tim BST (Bootcamp & Seminar of Technology) serta foto lapangan panitia NLC 2024.",
      en: "Schematics ITS involvement: BST team reveal poster and intro video alongside on-site NLC 2024 committee documentation.",
    },
    coverImage: "/images/documentation/schematics-bst-team.webp",
    slides: [
      {
        type: "image",
        src: "/images/documentation/schematics-bst-team.webp",
        caption: { id: "Publikasi resmi Staff BST Schematics.", en: "Official BST Staff team reveal graphic." },
      },
      {
        type: "video",
        src: "/videos/documentation/schematics-bst-team.mp4",
        caption: { id: "Video perkenalan tim BST Schematics.", en: "Schematics BST team introduction video." },
      },
      {
        type: "image",
        src: "/images/documentation/schematics-nlc-2024.jpg",
        caption: { id: "Dokumentasi lapangan panitia magang Schematics NLC 2024.", en: "On-site documentation as Schematics NLC 2024 intern committee." },
      },
    ],
  },
  {
    id: "osis-sman20-batam",
    number: "08",
    category: "leadership",
    categoryLabel: {
      id: "Kepemimpinan & Organisasi",
      en: "Leadership & Organization",
    },
    title: {
      id: "OSIS SMA Negeri 20 Batam — Arkana Gardapati",
      en: "OSIS SMA Negeri 20 Batam — Arkana Gardapati",
    },
    organization: "OSIS SMAN 20 Batam",
    period: { id: "2022–2024", en: "2022–2024" },
    summary: {
      id: "Dokumentasi pelepasan pengurus OSIS SMAN 20 Batam sebagai Koordinator Sarana Prasarana (2023–2024) dan Anggota Bidang Seni & Olahraga (2022–2023).",
      en: "Official farewell cards for OSIS SMAN 20 Batam as Facilities & Infrastructure Coordinator (2023–2024) and Arts & Sports member (2022–2023).",
    },
    coverImage: "/images/documentation/osis-2023-2024.jpg",
    slides: [
      {
        type: "image",
        src: "/images/documentation/osis-2023-2024.jpg",
        caption: { id: "Koordinator Sarana Prasarana — Arkana Gardapati (2023–2024).", en: "Facilities & Infrastructure Coordinator — Arkana Gardapati (2023–2024)." },
      },
      {
        type: "image",
        src: "/images/documentation/osis-2022-2023.webp",
        caption: { id: "Anggota Sekbid Seni dan Olahraga (2022–2023).", en: "Arts and Sports Division Member (2022–2023)." },
      },
    ],
  },
  {
    id: "campus-activities-archive",
    number: "09",
    category: "campus",
    categoryLabel: {
      id: "Kepanitiaan & Kampus",
      en: "Committees & Campus",
    },
    title: {
      id: "Dokumentasi Pengaderan, Seminar, UKM & Produk",
      en: "Training, Seminars, Club & Product Mockup",
    },
    organization: "ITS · HMTC · UKM Softball · Proyek Produk",
    period: { id: "2024", en: "2024" },
    summary: {
      id: "Kumpulan dokumentasi kegiatan lapangan: OKKBK HMTC 2024 (foto & video), LKMM Pra-TD V, Software Talk I & II, UKM Softball ITS, serta desain kemasan Ubi Chips.",
      en: "Field documentation archive: OKKBK HMTC 2024 (photo & video), LKMM Pra-TD V, Software Talk I & II, ITS Softball Club, and Ubi Chips packaging mockup.",
    },
    coverImage: "/images/documentation/okkbk-hmtc-2024.jpg",
    slides: [
      {
        type: "image",
        src: "/images/documentation/okkbk-hmtc-2024.jpg",
        caption: { id: "OKKBK HMTC 2024 — Day 2 Informatika ITS.", en: "OKKBK HMTC 2024 — Day 2 Informatics ITS." },
      },
      {
        type: "video",
        src: "/videos/documentation/okkbk-2024-moment.mp4",
        caption: { id: "Video dokumentasi kegiatan mahasiswa Agustus 2024.", en: "Student activity video documentation (August 2024)." },
      },
      {
        type: "image",
        src: "/images/documentation/lkmm-pratd-2024.jpg",
        caption: { id: "LKMM Pra-TD V FTEIC ITS — Kelas 17 Sheri.", en: "LKMM Pra-TD V FTEIC ITS — Class 17 Sheri." },
      },
      {
        type: "image",
        src: "/images/documentation/software-talk-1.jpg",
        caption: { id: "Dokumentasi seminar Software Talk I — TIF 107 ITS.", en: "Software Talk I seminar documentation — TIF 107 ITS." },
      },
      {
        type: "image",
        src: "/images/documentation/software-talk-2.jpg",
        caption: { id: "Dokumentasi seminar Software Talk II — TIF 107 ITS.", en: "Software Talk II seminar documentation — TIF 107 ITS." },
      },
      {
        type: "image",
        src: "/images/documentation/ukm-softball-its.jpg",
        caption: { id: "Dokumentasi latihan UKM Softball ITS.", en: "ITS Softball Club training documentation." },
      },
      {
        type: "image",
        src: "/images/documentation/ubi-chips-casava.png",
        caption: { id: "Mockup desain kemasan produk Ubi Chips (Cassava Chips Original).", en: "Product packaging mockup — Ubi Chips (Cassava Chips Original)." },
      },
    ],
  },
  {
    id: "team-and-portraits",
    number: "10",
    category: "team",
    categoryLabel: {
      id: "Tim & Potret",
      en: "Team & Portraits",
    },
    title: {
      id: "Potret Personal & Kebersamaan Tim",
      en: "Personal Portraits & Team Gatherings",
    },
    organization: "ITS Surabaya · Komunitas & Tim",
    period: { id: "Nov–Des 2026", en: "Nov–Dec 2026" },
    summary: {
      id: "Dokumentasi potret personal di lingkungan kampus ITS serta momen kebersamaan bersama rekan tim dalam agenda kolaborasi akhir tahun.",
      en: "Personal campus portraits at ITS alongside team gathering moments during year-end collaboration sessions.",
    },
    coverImage: "/images/documentation/portrait-rektorat-its.jpg",
    slides: [
      {
        type: "image",
        src: "/images/documentation/portrait-rektorat-its.jpg",
        caption: { id: "Potret resmi dengan jas almamater ITS di depan Gedung Rektorat ITS.", en: "Official portrait in ITS alma mater jacket in front of the ITS Rectorate." },
      },
      {
        type: "image",
        src: "/images/documentation/portrait-campus-stairs.jpg",
        caption: { id: "Potret kasual di area kampus ITS Surabaya.", en: "Casual portrait around the ITS Surabaya campus." },
      },
      {
        type: "image",
        src: "/images/documentation/team-gathering-1.jpg",
        caption: { id: "Kebersamaan tim — Momen diskusi dan makan malam bersama.", en: "Team gathering — Discussion and dinner together." },
      },
      {
        type: "image",
        src: "/images/documentation/team-gathering-2.jpg",
        caption: { id: "Kebersamaan tim — Pose santai bersama seluruh rekan.", en: "Team gathering — Casual group shot." },
      },
      {
        type: "image",
        src: "/images/documentation/team-gathering-3.jpg",
        caption: { id: "Kebersamaan tim — Sesi foto bersama.", en: "Team gathering — Group photo session." },
      },
      {
        type: "image",
        src: "/images/documentation/team-gathering-4.jpg",
        caption: { id: "Kebersamaan tim — Dokumentasi kolaborasi tim.", en: "Team gathering — Team collaboration documentation." },
      },
      {
        type: "image",
        src: "/images/documentation/team-gathering-5.jpg",
        caption: { id: "Kebersamaan tim — Momen penutup pertemuan.", en: "Team gathering — Closing group photo." },
      },
    ],
  },
];
