"use client";

import React, { useCallback, useEffect, useState } from "react";

/** Intro: foto meja -> layar laptop menyala -> kamera masuk ke layar. */
export function Intro() {
  const [done, setDone] = useState(false);

  const finish = useCallback(() => {
    document.documentElement.classList.remove("zr-intro");
    try {
      sessionStorage.setItem("zr-intro-seen", "1");
    } catch {
      // Abaikan jika storage diblokir
    }
    setDone(true);
  }, []);

  useEffect(() => {
    // Kelas "zr-intro" dipasang oleh script di layout.tsx jika intro perlu diputar
    const play = document.documentElement.classList.contains("zr-intro");
    const timer = window.setTimeout(finish, play ? 4400 : 0);
    return () => window.clearTimeout(timer);
  }, [finish]);

  if (done) return null;

  return (
    <div className="intro">
      <div className="intro-fit">
        <div className="intro-scene">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/story/moon.jpg" alt="" width={1280} height={860} />
          <div className="intro-screen">
            <div className="intro-boot">
              <span className="intro-logo">ZR</span>
              <span className="intro-bar"><i /></span>
            </div>
            <div className="intro-flash" />
          </div>
        </div>
      </div>
      <button type="button" onClick={finish} className="intro-skip">
        Lewati intro
      </button>
    </div>
  );
}
