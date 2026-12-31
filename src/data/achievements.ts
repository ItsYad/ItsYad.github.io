import {
  AchievementItem,
  CertificateCategoryId,
  CertificateItem,
  LocalizedText,
} from "@/types/portfolio";

export const achievementsData: AchievementItem[] = [
  {
    id: "best-kabiro-edd",
    number: "01",
    title: {
      id: "Best Kabiro EDD HMTC ITS",
      en: "Best Kabiro EDD HMTC ITS",
    },
    issuer: "HMTC ITS · Personalia Bureau",
    dateOrYear: {
      id: "10 September 2026 · Ketercapaian 96,25%",
      en: "10 September 2026 · 96.25% Score",
    },
    detail: {
      id: "Penghargaan kinerja kepemimpinan biro terbaik di Entrepreneurship Development Department HMTC ITS dengan tingkat ketercapaian 96,25%.",
      en: "Best Bureau Head recognition within the Entrepreneurship Development Department of HMTC ITS with a 96.25% achievement score.",
    },
    certificatePlaceholder: "[CERTIFICATE PLACEHOLDER — Best Kabiro EDD HMTC ITS]",
    imagePath: "/images/achievements/best-kabiro-edd.webp",
    isConfirmedYear: true,
  },
  {
    id: "seamo-gold-2019",
    number: "02",
    title: {
      id: "Medali Emas — SEAMO (Southeast Asian Mathematical Olympiad)",
      en: "Gold Medal — SEAMO (Southeast Asian Mathematical Olympiad)",
    },
    issuer: "SEAMO",
    dateOrYear: {
      id: "2019 · Kategori: Paper D (Top 8%)",
      en: "2019 · Category: Paper D (Top 8%)",
    },
    detail: {
      id: "Perolehan Medali Emas pada kompetisi olimpiade matematika tingkat Asia Tenggara kategori Paper D (Top 8% dari ribuan peserta regional).",
      en: "Gold Medal recipient in the Southeast Asian Mathematical Olympiad, Paper D category (top 8% of thousands of regional participants).",
    },
    certificatePlaceholder: "[CERTIFICATE PLACEHOLDER — SEAMO Gold Medal Paper D 2019]",
    imagePath: "/images/achievements/seamo-gold-2019.png",
    isConfirmedYear: true,
  },
  {
    id: "ilits-sponsorship",
    number: "03",
    title: {
      id: "Penggalangan Sponsorship Rp15.000.000 — ILITS Forda Batam",
      en: "Rp15,000,000 Sponsorship Fundraising — ILITS Forda Batam",
    },
    issuer: "TERBITS / ILITS Forda Batam",
    dateOrYear: {
      id: "2026 · Head of Sponsor Sub-Division",
      en: "2026 · Head of Sponsor Sub-Division",
    },
    detail: {
      id: "Memimpin sub-divisi sponsor di Divisi Finance dan berhasil menghimpun dukungan sponsorship sebesar Rp15.000.000 untuk pelaksanaan kegiatan.",
      en: "Led the Sponsor Sub-Division in Finance and secured Rp15,000,000 in sponsorship support toward event execution.",
    },
    certificatePlaceholder: "[EVIDENCE PLACEHOLDER — ILITS Forda Batam Sponsorship Documentation]",
    imagePath: "/images/experiences/ilits-sponsor.webp",
    isConfirmedYear: true,
  },
];

export const certificateCategories: {
  id: CertificateCategoryId;
  label: LocalizedText;
}[] = [
  {
    id: "all",
    label: { id: "Semua Sertifikat", en: "All Certificates" },
  },
  {
    id: "competition",
    label: { id: "Kompetisi & Penghargaan", en: "Competitions & Awards" },
  },
  {
    id: "organization",
    label: { id: "Organisasi & Kepanitiaan", en: "Organization & Committee" },
  },
  {
    id: "leadership",
    label: { id: "Kepemimpinan & Pengaderan", en: "Leadership & Development" },
  },
  {
    id: "training",
    label: { id: "Bootcamp & Kompetensi", en: "Bootcamp & Competency" },
  },
  {
    id: "seminar",
    label: { id: "Seminar & Tech Talk", en: "Seminars & Tech Talks" },
  },
];

export const certificatesData: CertificateItem[] = [
  {
    id: "pemateri-tcatalyst-2026",
    number: "01",
    title: {
      id: "TCatalyst 2026: Financial Literacy & Business Development — Pemateri",
      en: "TCatalyst 2026: Financial Literacy & Business Development — Speaker",
    },
    category: "organization",
    categoryLabel: {
      id: "Organisasi & Kepanitiaan",
      en: "Organization & Committee",
    },
    issuer: "EDD HMTC ITS",
    role: {
      id: "Pemateri & Ketua Pelaksana TCatalyst HMTC 2026",
      en: "Speaker & Event Chair (TCatalyst HMTC 2026)",
    },
    date: {
      id: "Juni 2026",
      en: "June 2026",
    },
    credentialNumber: "003/SRTF/TCS/EDD/HMTC/VI/2026",
    summary: {
      id: "Penghargaan atas kontribusi, dedikasi, serta penyampaian materi bisnis pada kegiatan TCatalyst 2026: Financial Literacy & Business Development.",
      en: "Certificate of appreciation for speaking and leading TCatalyst 2026: Financial Literacy & Business Development.",
    },
    imagePath: "/images/achievements/pemateri-tcatalyst-2026.png",
    pdfPath: "/certificates/pemateri-tcatalyst-2026.pdf",
  },
  {
    id: "bpc-ei-innovative-ub-2026",
    number: "02",
    title: {
      id: "Business Plan Competition — Ei Innovative Series 2026",
      en: "Business Plan Competition — Ei Innovative Series 2026",
    },
    category: "competition",
    categoryLabel: {
      id: "Kompetisi & Penghargaan",
      en: "Competitions & Awards",
    },
    issuer: "Ei Lab · Fakultas Ilmu Administrasi Universitas Brawijaya",
    role: {
      id: "Peserta Kompetisi (Proposal SEAVERA)",
      en: "Competition Participant (SEAVERA Proposal)",
    },
    date: {
      id: "2026",
      en: "2026",
    },
    credentialNumber: "024/Esertif/Ei Lab/FIA/2026",
    summary: {
      id: "Sertifikat partisipasi pada ajang Business Plan Competition Ei Innovative Series 2026 yang diselenggarakan oleh Entrepreneurship & Innovation Laboratory FIA UB.",
      en: "Certificate of participation in the Business Plan Competition during Ei Innovative Series 2026 organized by FIA Universitas Brawijaya.",
    },
    imagePath: "/images/achievements/bpc-ei-innovative-ub-2026.png",
  },
  {
    id: "schematics-bst-staff-2025",
    number: "03",
    title: {
      id: "Schematics 2025 — Sertifikat Panitia (Staff BST)",
      en: "Schematics 2025 — Committee Certificate (BST Staff)",
    },
    category: "organization",
    categoryLabel: {
      id: "Organisasi & Kepanitiaan",
      en: "Organization & Committee",
    },
    issuer: "HMTC — Departemen Teknik Informatika ITS",
    role: {
      id: "Staff BST (Bootcamp & Seminar of Technology)",
      en: "BST Staff (Bootcamp & Seminar of Technology)",
    },
    date: {
      id: "16 April – 31 Desember 2025",
      en: "16 April – 31 December 2025",
    },
    credentialNumber: "3692/E/SCHEMATICS/HMTC/I/2026",
    summary: {
      id: "Sertifikat kepanitiaan resmi sebagai Staff BST pada rangkaian Schematics 2025 (diterbitkan Januari 2026).",
      en: "Official committee certificate as BST Staff for Schematics 2025 (issued January 2026).",
    },
    imagePath: "/images/achievements/schematics-bst-staff-2025.png",
    pdfPath: "/certificates/schematics-bst-staff-2025.pdf",
  },
  {
    id: "specialskill-data-analyst-2025",
    number: "04",
    title: {
      id: "Bootcamp Data Analyst — Intensive Camp",
      en: "Data Analyst Bootcamp — Intensive Camp",
    },
    category: "training",
    categoryLabel: {
      id: "Bootcamp & Kompetensi",
      en: "Bootcamp & Competency",
    },
    issuer: "Special Skill Indonesia",
    role: {
      id: "Peserta (12 Jam Pembelajaran & Praktik)",
      en: "Participant (12 Hours Learning & Practice)",
    },
    date: {
      id: "27 Juli 2025",
      en: "27 July 2025",
    },
    credentialNumber: "SSB18P082",
    summary: {
      id: "Menyelesaikan 12 jam pembelajaran dan praktik Data Analyst menggunakan Microsoft Excel dan Tableau (statistik dasar, data cleaning, EDA, visualisasi data, dan pelaporan).",
      en: "Completed 12 hours of Data Analyst training and practice using Microsoft Excel and Tableau (basic statistics, data cleaning, EDA, data visualization, and reporting).",
    },
    imagePath: "/images/achievements/specialskill-data-analyst-2025.png",
    pdfPath: "/certificates/specialskill-data-analyst-2025.pdf",
  },
  {
    id: "tutas-contributor-2025",
    number: "05",
    title: {
      id: "Tutas Batch 2 — Kontributor Pemasaran & Komunikasi",
      en: "Tutas Batch 2 — Marketing & Communication Contributor",
    },
    category: "organization",
    categoryLabel: {
      id: "Organisasi & Kepanitiaan",
      en: "Organization & Committee",
    },
    issuer: "Tutas Institut Teknologi Sepuluh Nopember",
    role: {
      id: "Marketing & Communication Contributor",
      en: "Marketing & Communication Contributor",
    },
    date: {
      id: "12 Juli 2025",
      en: "12 July 2025",
    },
    credentialNumber: "TUTAS-CONTRIB-B2-2025-001",
    summary: {
      id: "Mendukung eksekusi komunikasi publik, distribusi informasi, dan kampanye edukasi melalui media sosial dan platform digital dalam program Tutas Batch 2.",
      en: "Supported public communications execution, information distribution, and educational campaigns across social media and digital platforms in Tutas Batch 2.",
    },
    imagePath: "/images/achievements/tutas-contributor-2025.png",
    pdfPath: "/certificates/tutas-contributor-2025.pdf",
  },
  {
    id: "ilits-visit-batam-2025",
    number: "06",
    title: {
      id: "INI LHO ITS! 2025 — Staff Divisi Visit Forda Batam",
      en: "INI LHO ITS! 2025 — Visit Division Staff (Forda Batam)",
    },
    category: "organization",
    categoryLabel: {
      id: "Organisasi & Kepanitiaan",
      en: "Organization & Committee",
    },
    issuer: "Kementerian Hubungan Luar BEM ITS Surabaya",
    role: {
      id: "Staff Divisi Visit Forda Batam",
      en: "Visit Division Staff (Forda Batam)",
    },
    date: {
      id: "18 Januari 2025",
      en: "18 January 2025",
    },
    credentialNumber: "10200/SERTIF/ILITS/BEM-ITS/II/2025",
    summary: {
      id: "Berpartisipasi sebagai staf Divisi Visit Forda Batam dalam rangkaian sosialisasi dan pengenalan kampus ITS kepada pelajar daerah.",
      en: "Served as Visit Division staff for Forda Batam in the INI LHO ITS! 2025 campus outreach initiative organized by BEM ITS.",
    },
    imagePath: "/images/achievements/ilits-visit-batam-2025.png",
    pdfPath: "/certificates/ilits-visit-batam-2025.pdf",
  },
  {
    id: "ukm-softball-its-2024",
    number: "07",
    title: {
      id: "Surat Keterangan Anggota Aktif UKM Softball ITS",
      en: "Active Member Certificate — ITS Softball Club",
    },
    category: "organization",
    categoryLabel: {
      id: "Organisasi & Kepanitiaan",
      en: "Organization & Committee",
    },
    issuer: "UKM Softball ITS (Stingray Softball)",
    role: {
      id: "Anggota Aktif (Lampiran 3 No. 529)",
      en: "Active Member (Appendix 3 No. 529)",
    },
    date: {
      id: "20 Desember 2024",
      en: "20 December 2024",
    },
    credentialNumber: "041/A/SURATKETERANGAN/SOFTBALL-ITS/XII/2024",
    summary: {
      id: "Tercatat resmi sebagai anggota aktif yang berpartisipasi dalam latihan UKM Softball ITS (tercantum pada Lampiran 3 No. 529, halaman 20).",
      en: "Officially recorded as an active member participating in ITS Softball Club training activities (listed in Appendix 3 No. 529, page 20).",
    },
    imagePath: "/images/achievements/ukm-softball-its-2024.png",
    pdfPath: "/certificates/ukm-softball-its-2024.pdf",
  },
  {
    id: "lkmw-its-2024",
    number: "08",
    title: {
      id: "Latihan Keterampilan Mahasiswa Wirausaha (LKMW) ITS",
      en: "Student Entrepreneurship Skills Training (LKMW) ITS",
    },
    category: "leadership",
    categoryLabel: {
      id: "Kepemimpinan & Pengaderan",
      en: "Leadership & Development",
    },
    issuer: "Direktorat Kemahasiswaan ITS",
    role: {
      id: "Peserta",
      en: "Participant",
    },
    date: {
      id: "16–24 November 2024",
      en: "16–24 November 2024",
    },
    credentialNumber: "4960/IT2.I.3/B/DL.07.00/XII/2024",
    summary: {
      id: "Mengikuti pelatihan keterampilan kewirausahaan mahasiswa tingkat institut yang diselenggarakan oleh Direktorat Kemahasiswaan ITS (terbit 16 Desember 2024).",
      en: "Completed the institute-level student entrepreneurship skills training organized by the Directorate of Student Affairs, ITS (issued 16 December 2024).",
    },
    imagePath: "/images/achievements/lkmw-its-2024.png",
    pdfPath: "/certificates/lkmw-its-2024.pdf",
  },
  {
    id: "lkmm-pratd-fteic-2024",
    number: "09",
    title: {
      id: "LKMM Pra-Tingkat Dasar V FTEIC ITS",
      en: "LKMM Pre-Basic Level V — FTEIC ITS",
    },
    category: "leadership",
    categoryLabel: {
      id: "Kepemimpinan & Pengaderan",
      en: "Leadership & Development",
    },
    issuer: "BAKOR & BEM FTEIC ITS",
    role: {
      id: "Peserta — Lulus (SK No. 011/SK/BEMFTEIC-ITS/XII/2024)",
      en: "Participant — Passed (Decree No. 011/SK/BEMFTEIC-ITS/XII/2024)",
    },
    date: {
      id: "29 November – 1 Desember 2024",
      en: "29 November – 1 December 2024",
    },
    credentialNumber: "2603/SRTF/LKMM-PRA-TD-V/BAKOR/BEMFTEIC-ITS/XII/2024",
    summary: {
      id: "Menyelesaikan dan dinyatakan lulus dalam Latihan Keterampilan Manajemen Mahasiswa Pra-Tingkat Dasar V Fakultas Teknologi Elektro dan Informatika Cerdas ITS.",
      en: "Completed and passed the Pre-Basic Student Management Skills Training (LKMM Pra-TD V) at FTEIC ITS.",
    },
    imagePath: "/images/achievements/lkmm-pratd-fteic-2024.png",
    pdfPath: "/certificates/lkmm-pratd-fteic-2024.pdf",
  },
  {
    id: "se-talk-2-2024",
    number: "10",
    title: {
      id: "Software Talk II — Cocomo II & Grey Wolf Optimizer",
      en: "Software Talk II — Cocomo II & Grey Wolf Optimizer",
    },
    category: "seminar",
    categoryLabel: {
      id: "Seminar & Tech Talk",
      en: "Seminars & Tech Talks",
    },
    issuer: "Rekayasa Perangkat Lunak, Dept. Teknik Informatika ITS",
    role: {
      id: "Peserta",
      en: "Participant",
    },
    date: {
      id: "1 November 2024",
      en: "1 November 2024",
    },
    summary: {
      id: "Seminar teknis mengenai peningkatan performa Cocomo II menggunakan metode Grey Wolf Optimizer (GWO) dalam manajemen proyek perangkat lunak.",
      en: "Technical seminar on Cocomo II performance improvement using the Grey Wolf Optimizer (GWO) method in software project management.",
    },
    imagePath: "/images/achievements/se-talk-2-2024.png",
    pdfPath: "/certificates/se-talk-2-2024.pdf",
  },
  {
    id: "schematics-bst-seminar-2024",
    number: "11",
    title: {
      id: "Schematics 2024 — Seminar BST: Start Career in IT Industry",
      en: "Schematics 2024 — BST Seminar: Start Career in IT Industry",
    },
    category: "seminar",
    categoryLabel: {
      id: "Seminar & Tech Talk",
      en: "Seminars & Tech Talks",
    },
    issuer: "HMTC — Departemen Teknik Informatika ITS",
    role: {
      id: "Peserta Seminar",
      en: "Seminar Participant",
    },
    date: {
      id: "12 Oktober 2024",
      en: "12 October 2024",
    },
    credentialNumber: "3827/E/SCHEMATICS/HMTC/X/2024",
    summary: {
      id: "Mengikuti seminar Bootcamp and Seminar of Technology (BST) 2024 bertema \"Get Your Chance to Start Career in IT Industry\".",
      en: "Attended the Bootcamp and Seminar of Technology (BST) 2024 seminar themed \"Get Your Chance to Start Career in IT Industry\".",
    },
    imagePath: "/images/achievements/schematics-bst-seminar-2024.png",
    pdfPath: "/certificates/schematics-bst-seminar-2024.pdf",
  },
  {
    id: "schematics-nlc-magang-2024",
    number: "12",
    title: {
      id: "Schematics 2024 — Panitia Magang National Logic Competition",
      en: "Schematics 2024 — National Logic Competition Intern Committee",
    },
    category: "organization",
    categoryLabel: {
      id: "Organisasi & Kepanitiaan",
      en: "Organization & Committee",
    },
    issuer: "HMTC — Departemen Teknik Informatika ITS",
    role: {
      id: "Panitia Magang NLC 2024",
      en: "NLC 2024 Intern Committee",
    },
    date: {
      id: "7 Oktober 2024",
      en: "7 October 2024",
    },
    credentialNumber: "3540/E/SCHEMATICS/HMTC/X/2024",
    summary: {
      id: "Berkontribusi sebagai panitia magang dalam penyelenggaraan National Logic Competition (NLC) pada rangkaian Schematics 2024.",
      en: "Contributed as an intern committee member in organizing the National Logic Competition (NLC) at Schematics 2024.",
    },
    imagePath: "/images/achievements/schematics-nlc-magang-2024.png",
    pdfPath: "/certificates/schematics-nlc-magang-2024.pdf",
  },
  {
    id: "se-talk-1-2024",
    number: "13",
    title: {
      id: "Software Talk I — Personalized Scaffolding Adaptive LMS",
      en: "Software Talk I — Personalized Scaffolding Adaptive LMS",
    },
    category: "seminar",
    categoryLabel: {
      id: "Seminar & Tech Talk",
      en: "Seminars & Tech Talks",
    },
    issuer: "Rekayasa Perangkat Lunak, Dept. Teknik Informatika ITS",
    role: {
      id: "Peserta",
      en: "Participant",
    },
    date: {
      id: "20 September 2024",
      en: "20 September 2024",
    },
    summary: {
      id: "Mengikuti seminar teknis bertopik \"Personalized Scaffolding Adaptive LMS\" yang diselenggarakan oleh program studi Rekayasa Perangkat Lunak ITS.",
      en: "Attended the technical seminar on \"Personalized Scaffolding Adaptive LMS\" organized by the Software Engineering program at ITS.",
    },
    imagePath: "/images/achievements/se-talk-1-2024.png",
    pdfPath: "/certificates/se-talk-1-2024.pdf",
  },
  {
    id: "schematics-bst-bootcamp-2024",
    number: "14",
    title: {
      id: "Schematics 2024 — Bootcamp Advance BST: Front-End Programming",
      en: "Schematics 2024 — Advance BST Bootcamp: Front-End Programming",
    },
    category: "training",
    categoryLabel: {
      id: "Bootcamp & Kompetensi",
      en: "Bootcamp & Competency",
    },
    issuer: "HMTC — Departemen Teknik Informatika ITS",
    role: {
      id: "Peserta Bootcamp Advance",
      en: "Advance Bootcamp Participant",
    },
    date: {
      id: "31 Agustus – 21 September 2024",
      en: "31 August – 21 September 2024",
    },
    credentialNumber: "426/E/SCHEMATICS/HMTC/IX/2024",
    summary: {
      id: "Menyelesaikan bootcamp intensif 4 hari \"Front-End Programming for Everyone: Level Up Your Web Development Skills in 4 Days\".",
      en: "Completed the 4-day intensive bootcamp \"Front-End Programming for Everyone: Level Up Your Web Development Skills in 4 Days\".",
    },
    imagePath: "/images/achievements/schematics-bst-bootcamp-2024.png",
    pdfPath: "/certificates/schematics-bst-bootcamp-2024.pdf",
  },
  {
    id: "okkbk-hmtc-2024",
    number: "15",
    title: {
      id: "OKKBK HMTC 2024 — Orientasi Mahasiswa Informatika ITS",
      en: "OKKBK HMTC 2024 — Informatics Student Orientation",
    },
    category: "leadership",
    categoryLabel: {
      id: "Kepemimpinan & Pengaderan",
      en: "Leadership & Development",
    },
    issuer: "HMTC — Departemen Teknik Informatika ITS",
    role: {
      id: "Peserta",
      en: "Participant",
    },
    date: {
      id: "14–16 Agustus 2024",
      en: "14–16 August 2024",
    },
    credentialNumber: "304/SRTF/OKKBK/SRD/HMTC/I/2025",
    summary: {
      id: "Mengikuti Orientasi Kehidupan Kampus Berbasis Kompetensi (OKKBK) yang diselenggarakan oleh Himpunan Mahasiswa Teknik Computer-Informatika ITS.",
      en: "Completed the Competency-Based Campus Life Orientation (OKKBK) organized by HMTC ITS.",
    },
    imagePath: "/images/achievements/okkbk-hmtc-2024.png",
    pdfPath: "/certificates/okkbk-hmtc-2024.pdf",
  },
  {
    id: "inclenation-2024",
    number: "16",
    title: {
      id: "INCLENATION 2024 — Pengenalan Fakultas FTEIC ITS",
      en: "INCLENATION 2024 — FTEIC ITS Faculty Orientation",
    },
    category: "leadership",
    categoryLabel: {
      id: "Kepemimpinan & Pengaderan",
      en: "Leadership & Development",
    },
    issuer: "BEM FTEIC ITS",
    role: {
      id: "Peserta",
      en: "Participant",
    },
    date: {
      id: "Agustus 2024",
      en: "August 2024",
    },
    credentialNumber: "1443/SRTF/INCLENATION/PSDM/BEMFTEIC-ITS/VIII/2024",
    summary: {
      id: "Berpartisipasi dalam kegiatan pengaderan dan orientasi mahasiswa baru tingkat fakultas INCLENATION 2024 BEM FTEIC ITS.",
      en: "Participated in INCLENATION 2024 faculty orientation organized by BEM FTEIC ITS.",
    },
    imagePath: "/images/achievements/inclenation-2024.png",
    pdfPath: "/certificates/inclenation-2024.pdf",
  },
  {
    id: "osis-sman20-batam-2024",
    number: "17",
    title: {
      id: "OSIS SMA Negeri 20 Batam — Koordinator Sarana & Prasarana",
      en: "Student Council (OSIS) SMAN 20 Batam — Facilities Coordinator",
    },
    category: "organization",
    categoryLabel: {
      id: "Organisasi & Kepanitiaan",
      en: "Organization & Committee",
    },
    issuer: "SMA Negeri 20 Batam",
    role: {
      id: "Koordinator Sarana dan Prasarana (Periode 2023–2024)",
      en: "Facilities & Infrastructure Coordinator (2023–2024 Term)",
    },
    date: {
      id: "25 Januari 2024",
      en: "25 January 2024",
    },
    credentialNumber: "49/MPKOSIS/SMAN20BATAM/I/2024",
    summary: {
      id: "Sertifikat apresiasi atas partisipasi aktif dan pengabdian sebagai Koordinator Sarana dan Prasarana OSIS SMAN 20 Batam periode 2023–2024.",
      en: "Certificate of appreciation for active leadership as Facilities & Infrastructure Coordinator at OSIS SMAN 20 Batam (2023–2024).",
    },
    imagePath: "/images/achievements/osis-sman20-batam-2024.png",
    pdfPath: "/certificates/osis-sman20-batam-2024.pdf",
  },
  {
    id: "seamo-gold-2019",
    number: "18",
    title: {
      id: "Gold Medal — SEAMO (Southeast Asian Mathematical Olympiad)",
      en: "Gold Medal — SEAMO (Southeast Asian Mathematical Olympiad)",
    },
    category: "competition",
    categoryLabel: {
      id: "Kompetisi & Penghargaan",
      en: "Competitions & Awards",
    },
    issuer: "SEAMO (Southeast Asian Mathematical Olympiad)",
    role: {
      id: "Peraih Medali Emas · Top 8% Regional (Paper D)",
      en: "Gold Medalist · Top 8% Regional (Paper D)",
    },
    date: {
      id: "2019",
      en: "2019",
    },
    summary: {
      id: "Certificate of Achievement atas perolehan Medali Emas dalam ajang Southeast Asian Mathematical Olympiad (Paper D) 2019, menempati peringkat 8% teratas.",
      en: "Certificate of Achievement for attaining a Gold Medal in the Southeast Asian Mathematical Olympiad (Paper D) 2019, ranking in the top 8% regionally.",
    },
    imagePath: "/images/achievements/seamo-gold-2019.png",
    pdfPath: "/certificates/seamo-gold-2019.pdf",
  },
  {
    id: "oracle-academy-2026",
    number: "19",
    title: {
      id: "Oracle Academy Student Day — ITS",
      en: "Oracle Academy Student Day — ITS",
    },
    category: "seminar",
    categoryLabel: {
      id: "Seminar & Tech Talk",
      en: "Seminars & Tech Talks",
    },
    issuer: "Oracle Academy · Institut Teknologi Sepuluh Nopember",
    role: {
      id: "Peserta — Award of Participation",
      en: "Participant — Award of Participation",
    },
    date: {
      id: "5 Oktober 2026",
      en: "5 October 2026",
    },
    summary: {
      id: "Penghargaan partisipasi resmi dalam Oracle Academy Student Day di Institut Teknologi Sepuluh Nopember, ditandatangani oleh Danny Gooris (Senior Director, Oracle Academy APAC & EMEA).",
      en: "Official Award of Participation for attending Oracle Academy Student Day at Institut Teknologi Sepuluh Nopember, signed by Danny Gooris (Senior Director, Oracle Academy APAC & EMEA).",
    },
    imagePath: "/images/achievements/oracle-academy-2026.png",
    pdfPath: "/certificates/oracle-academy-2026.pdf",
  },
  {
    id: "toyota-tdic-2026",
    number: "20",
    title: {
      id: "Toyota Indonesia Digital Innovation Challenge (TDIC) — Software Guest Lecture",
      en: "Toyota Indonesia Digital Innovation Challenge (TDIC) — Software Guest Lecture",
    },
    category: "seminar",
    categoryLabel: {
      id: "Seminar & Tech Talk",
      en: "Seminars & Tech Talks",
    },
    issuer: "PT Toyota Motor Manufacturing Indonesia (TMMIN)",
    role: {
      id: "Peserta Kuliah Tamu Industri",
      en: "Industry Guest Lecture Participant",
    },
    date: {
      id: "17 November 2026",
      en: "17 November 2026",
    },
    credentialNumber: "NO. CC/TDIC/EXT/26/017",
    summary: {
      id: "Sertifikat partisipasi pada Software Guest Lecture dalam rangka program Toyota Indonesia Digital Innovation Challenge (TDIC) bersama PT Toyota Motor Manufacturing Indonesia.",
      en: "Certificate of participation in the Software Guest Lecture under the Toyota Indonesia Digital Innovation Challenge (TDIC) program with PT Toyota Motor Manufacturing Indonesia.",
    },
    imagePath: "/images/achievements/toyota-tdic-2026.png",
    pdfPath: "/certificates/toyota-tdic-2026.pdf",
  },
  {
    id: "dicoding-kiro-2026",
    number: "21",
    title: {
      id: "Spec-Driven Development dengan Kiro",
      en: "Spec-Driven Development with Kiro",
    },
    category: "training",
    categoryLabel: {
      id: "Bootcamp & Kompetensi",
      en: "Bootcamp & Competency",
    },
    issuer: "Dicoding Indonesia · AWS",
    role: {
      id: "Sertifikat Kompetensi Kelulusan (10 Jam)",
      en: "Certificate of Competency (10 Hours)",
    },
    date: {
      id: "30 Desember 2026",
      en: "30 December 2026",
    },
    credentialNumber: "EYX4OQLJJXDL",
    summary: {
      id: "Sertifikat kompetensi kelulusan kelas Spec-Driven Development dengan Kiro (kolaborasi Dicoding & AWS), mencakup perancangan spesifikasi aplikasi, alur pengembangan AI-assisted dengan Kiro, dan penjagaan kualitas kode.",
      en: "Certificate of competency for completing Spec-Driven Development with Kiro (Dicoding & AWS collaboration), covering structured application specifications, AI-assisted development workflows with Kiro, and code quality practices.",
    },
    imagePath: "/images/achievements/dicoding-kiro-2026.png",
    pdfPath: "/certificates/dicoding-kiro-2026.pdf",
  },
  {
    id: "dicoding-aws-cloud-genai-2026",
    number: "22",
    title: {
      id: "Belajar Dasar Cloud dan Gen AI di AWS",
      en: "Cloud and Generative AI Fundamentals on AWS",
    },
    category: "training",
    categoryLabel: {
      id: "Bootcamp & Kompetensi",
      en: "Bootcamp & Competency",
    },
    issuer: "Dicoding Indonesia · AWS",
    role: {
      id: "Sertifikat Kompetensi Kelulusan (13 Jam)",
      en: "Certificate of Competency (13 Hours)",
    },
    date: {
      id: "30 Desember 2026",
      en: "30 December 2026",
    },
    credentialNumber: "RVZKM037EXD5",
    summary: {
      id: "Sertifikat kompetensi kelulusan kelas Belajar Dasar Cloud dan Gen AI di AWS (kolaborasi Dicoding & AWS), mencakup komputasi cloud AWS, jaringan, penyimpanan, keamanan IAM, arsitektur Well-Architected, dan dukungan Generative AI.",
      en: "Certificate of competency for completing Cloud and Gen AI Fundamentals on AWS (Dicoding & AWS collaboration), covering AWS compute, networking, storage, IAM security, Well-Architected Framework, and Generative AI services.",
    },
    imagePath: "/images/achievements/dicoding-aws-cloud-genai-2026.png",
    pdfPath: "/certificates/dicoding-aws-cloud-genai-2026.pdf",
  },
];
