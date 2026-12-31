import { Language } from "@/types/portfolio";

export interface TranslationDictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
    experience: string;
    projects: string;
    skills: string;
    gallery: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    switchThemeToLight: string;
    switchThemeToDark: string;
    skipToContent: string;
    activeLabel: string;
  };
  hero: {
    eyebrow: string;
    headlineLines: [string, string, string];
    supportingText: string;
    primaryCta: string;
    secondaryCta: string;
    floatingLabelTop: string;
    floatingLabelBottom: string;
    portraitCaption: string;
    portraitSubCaption: string;
    scrollPrompt: string;
  };
  marquee: {
    items: string[];
    pauseLabel: string;
    playLabel: string;
  };
  about: {
    sectionNumber: string;
    eyebrow: string;
    headline: string;
    paragraphs: string[];
    pillarsTitle: string;
    timelineTitle: string;
    photoCaption: string;
    philosophyLabel: string;
    philosophyQuote: string;
  };
  experience: {
    sectionNumber: string;
    eyebrow: string;
    headline: string;
    intro: string;
    majorTitle: string;
    entrepreneurshipTitle: string;
    entrepreneurshipSubtitle: string;
    secondaryTitle: string;
    showDetails: string;
    hideDetails: string;
    viewDocs: string;
    hideDocs: string;
    editableBadge: string;
  };
  projects: {
    sectionNumber: string;
    eyebrow: string;
    headline: string;
    intro: string;
    countSuffix: string;
    viewDetails: string;
    closeModal: string;
    modalTechLabel: string;
    modalConceptLabel: string;
    modalRoleLabel: string;
    modalOwnershipLabel: string;
    modalLinksLabel: string;
    viewRepository: string;
    openLiveDemo: string;
    githubConnectedBadge: string;
    placeholderDisabledNote: string;
    featuredBadge: string;
    modalFeaturesLabel: string;
    modalArchitectureLabel: string;
    modalEndpointsLabel: string;
    screenshotBadge: string;
    slideLabel: string;
  };
  skills: {
    sectionNumber: string;
    eyebrow: string;
    headline: string;
    intro: string;
    lensAll: string;
    noRatingsNote: string;
  };
  achievements: {
    sectionNumber: string;
    eyebrow: string;
    headline: string;
    intro: string;
    viewCertificatePlaceholder: string;
    hideCertificatePlaceholder: string;
    viewEvidencePhoto: string;
    hideEvidencePhoto: string;
    unconfirmedYearBadge: string;
    certificatesTitle: string;
    certificatesSubtitle: string;
    certificatesCountSuffix: string;
    previewCertificate: string;
    openOriginalPdf: string;
    openOriginalImage: string;
    closeCertificateModal: string;
    credentialIdLabel: string;
    issuerLabel: string;
    roleLabel: string;
    dateLabel: string;
    docsTitle: string;
    docsSubtitle: string;
    docsCountSuffix: string;
    openGallery: string;
    closeGallery: string;
    itemsUnit: string;
  };
  gallery: {
    sectionNumber: string;
    eyebrow: string;
    headline: string;
    intro: string;
    slideHint: string;
  };
  contact: {
    sectionNumber: string;
    eyebrow: string;
    headline: string;
    supportingText: string;
    emailCta: string;
    copyEmail: string;
    copiedEmail: string;
    emailLabel: string;
    phoneLabel: string;
    socialLabel: string;
    linktreeCta: string;
    closingStatement: string;
    pendingUrlNote: string;
  };
  footer: {
    tagline: string;
    backToTop: string;
    rightsNote: string;
    navigationTitle: string;
    editionLabel: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  id: {
    meta: {
      title: "Ziyad Raziq | Kepemimpinan, Bisnis & Teknologi",
      description:
        "Portofolio personal Ziyad Raziq Lahitidra Afey, mengeksplorasi titik temu antara kepemimpinan, bisnis, teknologi, dan inovasi.",
    },
    nav: {
      about: "Tentang",
      experience: "Pengalaman",
      projects: "Proyek",
      skills: "Keahlian",
      gallery: "Galeri",
      contact: "Kontak",
      openMenu: "Buka menu navigasi",
      closeMenu: "Tutup menu navigasi",
      switchThemeToLight: "Ubah ke tema terang",
      switchThemeToDark: "Ubah ke tema gelap",
      skipToContent: "Langsung ke konten utama",
      activeLabel: "Aktif",
    },
    hero: {
      eyebrow: "PORTOFOLIO PERSONAL // EDISI 2026",
      headlineLines: ["MEMBANGUN IDE.", "MEMIMPIN ORANG.", "MENCIPTAKAN DAMPAK."],
      supportingText:
        "Saya tertarik menghubungkan manusia, gagasan, dan teknologi untuk menciptakan dampak yang bermakna. Dengan fondasi di rekayasa perangkat lunak serta pengalaman memimpin organisasi, saya senang mengeksplorasi bagaimana pemikiran strategis dan kolaborasi dapat mengubah ide menjadi nilai nyata.",
      primaryCta: "Jelajahi Karya",
      secondaryCta: "Hubungi Saya",
      floatingLabelTop: "STRATEGIS · KOLABORATIF",
      floatingLabelBottom: "ZR // IDENTITAS DIGITAL",
      portraitCaption: "Ziyad Raziq · ITS Surabaya",
      portraitSubCaption: "Rekayasa Perangkat Lunak · Kepemimpinan & Kewirausahaan",
      scrollPrompt: "Gulir untuk menelusuri",
    },
    marquee: {
      items: ["KEPEMIMPINAN", "BISNIS", "TEKNOLOGI", "INOVASI"],
      pauseLabel: "Jeda teks berjalan",
      playLabel: "Putar teks berjalan",
    },
    about: {
      sectionNumber: "01",
      eyebrow: "TENTANG SAYA",
      headline: "LEBIH DARI SEKADAR ORANG TEKNIS.",
      paragraphs: [
        "Saya percaya kemajuan yang bermakna terjadi ketika manusia, ide, dan teknologi bergerak bersama secara selaras.",
        "Latar belakang saya di bidang Rekayasa Perangkat Lunak melatih cara berpikir yang sistematis dalam memecahkan masalah. Di sisi lain, pengalaman memimpin di berbagai organisasi membentuk pemahaman saya tentang dinamika manusia, kolaborasi, tanggung jawab, dan eksekusi.",
        "Saya memiliki ketertarikan khusus pada titik temu antara bisnis dan teknologi—ruang di mana pemikiran strategis mampu mengubah gagasan menjadi hasil yang bernilai dan berdampak.",
      ],
      pillarsTitle: "Fokus Utama",
      timelineTitle: "Ringkasan Identitas",
      photoCaption: "Ziyad Raziq · Kampus ITS Surabaya",
      philosophyLabel: "PRINSIP KERJA",
      philosophyQuote: "Tidak biasa dalam tampilan, intuitif dalam interaksi—terstruktur dalam pemikiran, membumi dalam eksekusi.",
    },
    experience: {
      sectionNumber: "02",
      eyebrow: "PENGALAMAN & KEPEMIMPINAN",
      headline: "TEMPAT IDE BERTEMU EKSEKUSI.",
      intro:
        "Perjalanan keterlibatan organisasi, manajemen tim, pengembangan bisnis, dan tanggung jawab eksekusi lintas program.",
      majorTitle: "Peran Kepemimpinan Utama",
      entrepreneurshipTitle: "Wirausaha & Bisnis Mahasiswa",
      entrepreneurshipSubtitle:
        "Inisiatif kewirausahaan nyata mulai dari operasi Lapola di BEM FTEIC & HMTC, layanan minuman Starling HMTC, hingga produk Ubi Chips.",
      secondaryTitle: "Pengalaman Organisasi & Kepanitiaan Lainnya",
      showDetails: "Lihat Detail & Dokumentasi",
      hideDetails: "Sembunyikan Detail",
      viewDocs: "Lihat Dokumentasi",
      hideDocs: "Tutup Dokumentasi",
      editableBadge: "Konten dapat diedit",
    },
    projects: {
      sectionNumber: "03",
      eyebrow: "PROYEK & EKSPLORASI",
      headline: "IDE YANG DIWUJUDKAN MENJADI NYATA.",
      intro:
        "Kumpulan karya rekayasa backend, aplikasi web, inovasi produk, analisis perangkat lunak, hingga riset interaksi yang mencerminkan cara berpikir terstruktur.",
      countSuffix: "proyek ditampilkan",
      viewDetails: "Detail Proyek",
      closeModal: "Tutup detail proyek",
      modalTechLabel: "Teknologi & Pendekatan",
      modalConceptLabel: "Konsep & Sorotan Teknis",
      modalRoleLabel: "Peran",
      modalOwnershipLabel: "Catatan Kontribusi",
      modalLinksLabel: "Tautan & Aset",
      viewRepository: "Buka Repository GitHub",
      openLiveDemo: "Buka Live Demo",
      githubConnectedBadge: "Terhubung GitHub",
      placeholderDisabledNote: "Tautan resmi belum tersedia dan sengaja tidak dibuat fiktif.",
      featuredBadge: "Sorotan",
      modalFeaturesLabel: "Fitur & Kapabilitas Terimplementasi",
      modalArchitectureLabel: "Analisis Kode & Arsitektur",
      modalEndpointsLabel: "Endpoint / Modul Terverifikasi",
      screenshotBadge: "Screenshot UI",
      slideLabel: "Tampilan",
    },
    skills: {
      sectionNumber: "04",
      eyebrow: "KAPABILITAS MULTIDISIPLIN",
      headline: "APA YANG SAYA BAWA KE MEJA.",
      intro:
        "Kombinasi kepemimpinan, kepekaan bisnis, fondasi rekayasa perangkat lunak, dan pola pikir analitis untuk menjembatani visi serta implementasi.",
      lensAll: "Semua Domain",
      noRatingsNote: "Ditampilkan berdasarkan domain kapabilitas, tanpa angka persentase artifisial.",
    },
    achievements: {
      sectionNumber: "05",
      eyebrow: "PENCAPAIAN & DOKUMENTASI",
      headline: "PENCAPAIAN YANG BERMAKNA.",
      intro:
        "Rekam jejak pencapaian kepemimpinan organisasi, kompetisi internasional, arsip sertifikat resmi, serta dokumentasi lapangan dan liputan kegiatan.",
      viewCertificatePlaceholder: "Lihat Placeholder Bukti / Sertifikat",
      hideCertificatePlaceholder: "Tutup Placeholder",
      viewEvidencePhoto: "Lihat Bukti Penghargaan",
      hideEvidencePhoto: "Tutup Bukti",
      unconfirmedYearBadge: "Tahun menunggu konfirmasi",
      certificatesTitle: "Arsip Sertifikat & Kredensial Resmi",
      certificatesSubtitle:
        "Seluruh sertifikat terverifikasi dari kompetisi, organisasi, kepanitiaan, pengaderan, bootcamp kompetensi, dan seminar teknis.",
      certificatesCountSuffix: "sertifikat ditampilkan",
      previewCertificate: "Pratinjau",
      openOriginalPdf: "Buka PDF",
      openOriginalImage: "Buka Gambar",
      closeCertificateModal: "Tutup pratinjau sertifikat",
      credentialIdLabel: "Nomor Kredensial",
      issuerLabel: "Penerbit",
      roleLabel: "Peran / Status",
      dateLabel: "Tanggal",
      docsTitle: "Dokumentasi Kegiatan & Liputan",
      docsSubtitle:
        "Kumpulan foto, publikasi resmi HMTC/BEM FTEIC/TERBITS/Schematics, serta video dokumentasi dari folder Data & Dokum.",
      docsCountSuffix: "album dokumentasi",
      openGallery: "Buka Galeri",
      closeGallery: "Tutup galeri dokumentasi",
      itemsUnit: "item",
    },
    gallery: {
      sectionNumber: "06",
      eyebrow: "GALERI DOKUMENTASI",
      headline: "REKAM VISUAL PERJALANAN.",
      intro:
        "Seluruh dokumentasi kegiatan kepemimpinan, kewirausahaan (Starling HMTC, Lapola HMTC & BEM FTEIC), tim, potret kampus, hingga video momen acara. Klik panah untuk menggeser slide atau perbesar album.",
      slideHint: "Geser slide",
    },
    contact: {
      sectionNumber: "07",
      eyebrow: "KONTAK & KOLABORASI",
      headline: "MARI CIPTAKAN SESUATU YANG BERMAKNA.",
      supportingText:
        "Baik untuk kolaborasi, peluang profesional, maupun sekadar berdiskusi tentang kepemimpinan, bisnis, dan teknologi, saya akan senang terhubung.",
      emailCta: "Kirim Email",
      copyEmail: "Salin Alamat Email",
      copiedEmail: "Email Tersalin!",
      emailLabel: "Surel Resmi",
      phoneLabel: "Telepon / WhatsApp",
      socialLabel: "Kanal & Tautan",
      linktreeCta: "Buka Linktree",
      closingStatement: "Terbuka untuk kolaborasi strategis, peran kepemimpinan proyek, dan diskusi pengembangan produk.",
      pendingUrlNote: "Placeholder hingga tautan resmi tersedia",
    },
    footer: {
      tagline: "MEMBANGUN IDE. MEMIMPIN ORANG. MENCIPTAKAN DAMPAK.",
      backToTop: "Kembali ke Atas",
      rightsNote: "Dirancang sebagai identitas digital personal Ziyad Raziq Lahitidra Afey.",
      navigationTitle: "Navigasi Cepat",
      editionLabel: "Surabaya · ID / EN",
    },
  },
  en: {
    meta: {
      title: "Ziyad Raziq | Leadership, Business & Technology",
      description:
        "Personal portfolio of Ziyad Raziq Lahitidra Afey, exploring the intersection of leadership, business, technology, and innovation.",
    },
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      gallery: "Gallery",
      contact: "Contact",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      switchThemeToLight: "Switch to light theme",
      switchThemeToDark: "Switch to dark theme",
      skipToContent: "Skip to main content",
      activeLabel: "Active",
    },
    hero: {
      eyebrow: "PERSONAL PORTFOLIO // ED. 2026",
      headlineLines: ["BUILDING IDEAS.", "LEADING PEOPLE.", "CREATING IMPACT."],
      supportingText:
        "I am interested in connecting people, ideas, and technology to create meaningful impact. With a foundation in software engineering and experience in organizational leadership, I enjoy exploring how strategic thinking and collaboration can turn ideas into something valuable.",
      primaryCta: "Explore My Work",
      secondaryCta: "Get In Touch",
      floatingLabelTop: "STRATEGIC · COLLABORATIVE",
      floatingLabelBottom: "ZR // DIGITAL IDENTITY",
      portraitCaption: "Ziyad Raziq · ITS Surabaya",
      portraitSubCaption: "Software Engineering · Leadership & Entrepreneurship",
      scrollPrompt: "Scroll to explore",
    },
    marquee: {
      items: ["LEADERSHIP", "BUSINESS", "TECHNOLOGY", "INNOVATION"],
      pauseLabel: "Pause marquee",
      playLabel: "Play marquee",
    },
    about: {
      sectionNumber: "01",
      eyebrow: "ABOUT ME",
      headline: "MORE THAN JUST A TECH PERSON.",
      paragraphs: [
        "I believe meaningful progress happens when people, ideas, and technology work together.",
        "My background in Software Engineering has taught me to approach problems systematically. Meanwhile, my experiences in organizational leadership have shaped how I understand people, collaboration, responsibility, and execution.",
        "I am particularly interested in the intersection of business and technology, where strategic thinking can transform ideas into meaningful outcomes.",
      ],
      pillarsTitle: "Core Pillars",
      timelineTitle: "Identity Overview",
      photoCaption: "Ziyad Raziq · ITS Campus Surabaya",
      philosophyLabel: "OPERATING PRINCIPLE",
      philosophyQuote: "Unconventional in appearance, intuitive in interaction—structured in thinking, grounded in execution.",
    },
    experience: {
      sectionNumber: "02",
      eyebrow: "EXPERIENCE & LEADERSHIP",
      headline: "WHERE IDEAS MEET EXECUTION.",
      intro:
        "A record of organizational leadership, team coordination, business development, and cross-program execution.",
      majorTitle: "Major Leadership Roles",
      entrepreneurshipTitle: "Entrepreneurship & Student Ventures",
      entrepreneurshipSubtitle:
        "Hands-on student venture operations across Lapola BEM FTEIC & HMTC, Starling HMTC beverage stand, and Ubi Chips product execution.",
      secondaryTitle: "Other Organizational & Committee Experiences",
      showDetails: "View Details & Context",
      hideDetails: "Hide Details",
      viewDocs: "View Documentation",
      hideDocs: "Hide Documentation",
      editableBadge: "Editable placeholder",
    },
    projects: {
      sectionNumber: "03",
      eyebrow: "PROJECTS & EXPLORATIONS",
      headline: "IDEAS TURNED INTO REALITY.",
      intro:
        "Selected work across backend architecture, web applications, product innovation proposals, software analysis, and interaction concepts.",
      countSuffix: "projects shown",
      viewDetails: "Project Details",
      closeModal: "Close project details",
      modalTechLabel: "Technology & Approach",
      modalConceptLabel: "Concept & Technical Highlight",
      modalRoleLabel: "Role",
      modalOwnershipLabel: "Contribution Note",
      modalLinksLabel: "Links & Assets",
      viewRepository: "Open GitHub Repository",
      openLiveDemo: "Open Live Demo",
      githubConnectedBadge: "GitHub Linked",
      placeholderDisabledNote: "Official links are not yet provided and are intentionally not fabricated.",
      featuredBadge: "Spotlight",
      modalFeaturesLabel: "Implemented Features & Capabilities",
      modalArchitectureLabel: "Deep Code & Architecture Analysis",
      modalEndpointsLabel: "Verified Endpoints / Modules",
      screenshotBadge: "UI Screenshot",
      slideLabel: "View",
    },
    skills: {
      sectionNumber: "04",
      eyebrow: "MULTIDISCIPLINARY CAPABILITIES",
      headline: "WHAT I BRING TO THE TABLE.",
      intro:
        "An integrated blend of leadership, business awareness, software engineering foundations, and analytical thinking.",
      lensAll: "All Domains",
      noRatingsNote: "Presented by capability domain without artificial percentage bars.",
    },
    achievements: {
      sectionNumber: "05",
      eyebrow: "MILESTONES & DOCUMENTATION",
      headline: "MILESTONES THAT MATTER.",
      intro:
        "Recognitions across organizational leadership and international competition, alongside verified certificates and activity documentation.",
      viewCertificatePlaceholder: "View Certificate / Evidence Placeholder",
      hideCertificatePlaceholder: "Hide Placeholder",
      viewEvidencePhoto: "View Award Evidence",
      hideEvidencePhoto: "Hide Evidence",
      unconfirmedYearBadge: "Year pending confirmation",
      certificatesTitle: "Verified Certificates & Credentials",
      certificatesSubtitle:
        "A curated archive of official certificates across competitions, organizational roles, leadership training, bootcamps, and tech talks.",
      certificatesCountSuffix: "certificates shown",
      previewCertificate: "Preview",
      openOriginalPdf: "Open PDF",
      openOriginalImage: "Open Image",
      closeCertificateModal: "Close certificate preview",
      credentialIdLabel: "Credential ID",
      issuerLabel: "Issuer",
      roleLabel: "Role / Status",
      dateLabel: "Date",
      docsTitle: "Activity Documentation & Features",
      docsSubtitle:
        "Official features, event documentation photos, and highlight videos across HMTC, BEM FTEIC, TERBITS, Schematics, and student ventures.",
      docsCountSuffix: "albums shown",
      openGallery: "Open Gallery",
      closeGallery: "Close documentation gallery",
      itemsUnit: "items",
    },
    gallery: {
      sectionNumber: "06",
      eyebrow: "DOCUMENTATION GALLERY",
      headline: "VISUAL RECORD OF THE JOURNEY.",
      intro:
        "Complete documentation across leadership, entrepreneurship (Starling HMTC, Lapola HMTC & BEM FTEIC), team gatherings, campus portraits, and event highlight videos. Use the slide arrows or open the full album modal.",
      slideHint: "Slide view",
    },
    contact: {
      sectionNumber: "07",
      eyebrow: "CONTACT & COLLABORATION",
      headline: "LET'S MAKE SOMETHING MEANINGFUL.",
      supportingText:
        "Whether it is a collaboration, an opportunity, or simply a conversation, I would be glad to connect.",
      emailCta: "Send Email",
      copyEmail: "Copy Email Address",
      copiedEmail: "Email Copied!",
      emailLabel: "Direct Email",
      phoneLabel: "Phone / WhatsApp",
      socialLabel: "Channels & Links",
      linktreeCta: "Open Linktree",
      closingStatement: "Open to strategic collaborations, project leadership roles, and product conversations.",
      pendingUrlNote: "Placeholder until official URL is provided",
    },
    footer: {
      tagline: "BUILDING IDEAS. LEADING PEOPLE. CREATING IMPACT.",
      backToTop: "Back to Top",
      rightsNote: "Crafted as the personal digital identity of Ziyad Raziq Lahitidra Afey.",
      navigationTitle: "Quick Navigation",
      editionLabel: "Surabaya · ID / EN",
    },
  },
};
