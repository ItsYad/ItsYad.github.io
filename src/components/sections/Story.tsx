"use client";

import React, { useState } from "react";
import Image from "next/image";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Reveal } from "@/components/ui/Reveal";

const story = {
  id: {
    chapter: "Bab",
    quietTitle: "Awalnya, aku kalem.",
    quietText: "Di pertemuan pertama mungkin aku lebih banyak mendengar. Tenang, itu cuma pemanasan.",
    openTitle: "Kalau sudah nyaman, ramai.",
    openText: "Aku bisa jadi ceria, suka bercanda, dan asik diajak ngobrol. Coba saja ajak bahas film.",
    quietButton: "Sudah kenal? Klik di sini",
    openButton: "Balik ke mode kalem",
    wallTitle: "Dinding yang ikut bercerita.",
    wallText: "Aku suka Marvel, film, dan drama Korea action. Kalau lagi butuh tenang, biasanya lagu-lagu Sal yang menemani.",
    deskTitle: "Dari meja ini, idenya dikerjakan.",
    deskText: "Mulai dari usaha cetak foto Lapola di 2019, gerobak kopi Starling, sampai dipercaya jadi CEO Flexoo Software House dan Kabiro R&D di EDD HMTC ITS.",
  },
  en: {
    chapter: "Chapter",
    quietTitle: "I start out quiet.",
    quietText: "When we first meet, I might listen more than I talk. Don't worry, I'm just warming up.",
    openTitle: "Once I'm comfortable, it gets lively.",
    openText: "I can be cheerful, joke around, and chat for ages. Try bringing up movies.",
    quietButton: "Know me already? Click here",
    openButton: "Back to quiet mode",
    wallTitle: "A wall that tells stories.",
    wallText: "I love Marvel, films, and Korean action dramas. When I need some calm, Sal's songs keep me company.",
    deskTitle: "Ideas get built at this desk.",
    deskText: "From Lapola, the photo printing business I started in 2019, to the Starling coffee cart, to being trusted as CEO of Flexoo Software House and R&D head at EDD HMTC ITS.",
  },
};

const wrap = "mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8";
const title = "font-display text-4xl leading-tight sm:text-6xl";

export function Story() {
  const { language } = usePortfolio();
  const [open, setOpen] = useState(false);
  const s = story[language];

  return (
    <div id="story">
      <section className={`transition-colors duration-500 ${open ? "bg-[#ffd9a8] text-[#151817]" : "bg-[var(--surface-muted)]"}`}>
        <Reveal className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <p className="mb-4 text-sm">{s.chapter} 1</p>
          <h2 className={title} aria-live="polite">{open ? s.openTitle : s.quietTitle}</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed">{open ? s.openText : s.quietText}</p>
          <button
            type="button"
            aria-pressed={open}
            onClick={() => setOpen((v) => !v)}
            className="mt-8 min-h-12 cursor-pointer rounded-full border border-current px-6"
          >
            {open ? s.openButton : s.quietButton}
          </button>
        </Reveal>
      </section>

      <section>
        <Reveal className={wrap}>
          <Image src="/images/story/dinding.jpg" alt="Dinding kamar berisi poster film dan stiker di atas meja belajar" width={720} height={958} className="mx-auto w-full max-w-lg rounded-xl" />
          <div>
            <p className="mb-4 text-sm">{s.chapter} 2</p>
            <h2 className={title}>{s.wallTitle}</h2>
            <p className="mt-6 text-lg leading-relaxed">{s.wallText}</p>
          </div>
        </Reveal>
      </section>

      <section className="bg-[#151817] text-[#f3f4f2]">
        <Reveal className={wrap}>
          <div>
            <p className="mb-4 text-sm">{s.chapter} 3</p>
            <h2 className={title}>{s.deskTitle}</h2>
            <p className="mt-6 text-lg leading-relaxed">{s.deskText}</p>
          </div>
          <Image src="/images/story/malam.jpg" alt="Meja kerja di malam hari dengan laptop dan lampu meja" width={1200} height={806} className="w-full rounded-xl" />
        </Reveal>
      </section>
    </div>
  );
}
