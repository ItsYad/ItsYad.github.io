import { LocalizedText } from "@/types/portfolio";

export const profileData = {
  fullName: "Ziyad Raziq Lahitidra Afey",
  displayName: "ZIYAD RAZIQ",
  monogram: "ZR",
  location: "Surabaya, Indonesia",
  email: "ziyadraziq01@gmail.com",
  phoneDisplay: "+62 812 7554 3340",
  phoneHref: "tel:+6281275543340",
  linktreeUrl: "https://linktr.ee/ZiyadRaziq",
  githubUrl: "https://github.com/ItsYad",
  githubHandle: "ItsYad",
  linkedinUrl: "https://www.linkedin.com/in/ziyad-raziq-lahitidra-afey-98a27b194/",
  linkedinHandle: "ziyad-raziq-lahitidra-afey-98a27b194",
  linkedinPlaceholder: {
    id: "[URL LINKEDIN — Menunggu tautan resmi]",
    en: "[LINKEDIN URL PLACEHOLDER — Pending official URL]",
  } satisfies LocalizedText,
  heroPortraitPlaceholder: "[PORTRAIT PLACEHOLDER]",
  aboutPhotoPlaceholder: "[EDITORIAL PHOTO PLACEHOLDER]",
  roleTagline: {
    id: "Mahasiswa Rekayasa Perangkat Lunak | Kepemimpinan | Bisnis | Teknologi",
    en: "Software Engineering Student | Leadership | Business | Technology",
  } satisfies LocalizedText,
  brandPillars: [
    {
      id: "leadership",
      number: "01",
      title: {
        id: "Kepemimpinan & Pengembangan Manusia",
        en: "Leadership & People Development",
      },
      description: {
        id: "Membangun koordinasi tim yang jelas, rasa tanggung jawab bersama, serta eksekusi organisasi yang berkelanjutan.",
        en: "Building clear team coordination, shared responsibility, and sustainable organizational execution.",
      },
    },
    {
      id: "business",
      number: "02",
      title: {
        id: "Bisnis & Pemikiran Strategis",
        en: "Business & Strategic Thinking",
      },
      description: {
        id: "Menghubungkan arah produk, peluang kemitraan, dan nilai bisnis agar inisiatif dapat bertumbuh nyata.",
        en: "Connecting product direction, partnership opportunities, and business value so initiatives grow meaningfully.",
      },
    },
    {
      id: "technology",
      number: "03",
      title: {
        id: "Teknologi & Rekayasa Sistem",
        en: "Technology & Systems Engineering",
      },
      description: {
        id: "Memanfaatkan fondasi rekayasa perangkat lunak untuk berpikir terstruktur dan mewujudkan solusi digital yang andal.",
        en: "Leveraging a software engineering foundation to think systematically and deliver reliable digital solutions.",
      },
    },
  ],
  identityTimeline: [
    {
      label: {
        id: "Fondasi Akademik",
        en: "Academic Foundation",
      },
      value: {
        id: "Rekayasa Perangkat Lunak — Institut Teknologi Sepuluh Nopember (ITS), Surabaya",
        en: "Software Engineering — Institut Teknologi Sepuluh Nopember (ITS), Surabaya",
      },
    },
    {
      label: {
        id: "Kepemimpinan & Bisnis",
        en: "Leadership & Venture",
      },
      value: {
        id: "CEO Flexoo Software House & Kepala Biro R&D EDD HMTC ITS",
        en: "CEO at Flexoo Software House & Head of R&D Bureau at EDD HMTC ITS",
      },
    },
    {
      label: {
        id: "Fokus Eksplorasi",
        en: "Core Exploration",
      },
      value: {
        id: "Titik Temu Bisnis, Strategi, Kepemimpinan, dan Inovasi Teknologi",
        en: "The Intersection of Business, Strategy, Leadership, and Technological Innovation",
      },
    },
  ],
};
