import type { Metadata, Viewport } from "next";
import { Newsreader, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PortfolioProvider } from "@/components/providers/PortfolioProvider";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Ziyad Raziq | Leadership, Business & Technology",
  description:
    "Personal portfolio of Ziyad Raziq Lahitidra Afey, exploring the intersection of leadership, business, technology, and innovation.",
  keywords: [
    "Ziyad Raziq",
    "Ziyad Raziq Lahitidra Afey",
    "Leadership",
    "Business",
    "Technology",
    "Software Engineering",
    "Surabaya",
    "Portfolio",
  ],
  authors: [{ name: "Ziyad Raziq Lahitidra Afey" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Ziyad Raziq | Leadership, Business & Technology",
    description:
      "Personal portfolio of Ziyad Raziq Lahitidra Afey, exploring the intersection of leadership, business, technology, and innovation.",
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    siteName: "Ziyad Raziq",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ziyad Raziq | Leadership, Business & Technology",
    description:
      "Personal portfolio of Ziyad Raziq Lahitidra Afey, exploring the intersection of leadership, business, technology, and innovation.",
  },
};

const themeAndLangInitScript = `
(function() {
  try {
    var savedTheme = localStorage.getItem('zr-theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = savedTheme === 'dark' || (!savedTheme && prefersDark);
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    var savedLang = localStorage.getItem('zr-lang');
    if (savedLang === 'en' || savedLang === 'id') {
      document.documentElement.lang = savedLang;
    } else {
      document.documentElement.lang = 'id';
    }
  } catch (e) {}
  try {
    // Intro hanya untuk layar lebar, sekali per kunjungan, dan bukan untuk reduced motion
    var wide = window.matchMedia('(min-width: 900px)').matches;
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (wide && !calm && !sessionStorage.getItem('zr-intro-seen') && !location.hash) {
      document.documentElement.style.setProperty('--intro-scale', Math.max(innerWidth / 1280, innerHeight / 860));
      document.documentElement.classList.add('zr-intro');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeAndLangInitScript }} />
      </head>
      <body className="min-h-screen antialiased ">
        <div className="grain-overlay" aria-hidden="true" />
        <PortfolioProvider>{children}</PortfolioProvider>
      </body>
    </html>
  );
}
