window.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const isDesktop = window.innerWidth >= 768;
  const i18n = window.PORTO_I18N || null;

  // State bahasa & suasana
  let currentLang = "id";
  try {
    const saved = window.localStorage.getItem("ziyad_porto_lang");
    if (saved === "id" || saved === "en") currentLang = saved;
  } catch (err) {
    currentLang = "id";
  }

  let currentMood = "kalem";
  let activeCategory = "all";
  let showAllCerts = false;
  let sponsorAnimated = false;
  let panggungTween = null;

  // Helper aman membuat elemen DOM & membaca teks terlokalisasi
  const esc = (str) => {
    const div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  };
  const loc = (obj, lang, fallback = "") =>
    obj && typeof obj === "object" && obj[lang] ? obj[lang] : fallback;

  // Cek cv-en.pdf saat mode Inggris (fallback ke assets/cv.pdf)
  let enCvHref = "assets/cv.pdf";
  const resolveCvLinks = async (lang) => {
    if (lang === "en" && enCvHref === "assets/cv.pdf") {
      try {
        const res = await fetch("assets/cv-en.pdf", { method: "HEAD" });
        if (res.ok) enCvHref = "assets/cv-en.pdf";
      } catch (err) {
        enCvHref = "assets/cv.pdf";
      }
    }
    const targetHref = lang === "en" ? enCvHref : "assets/cv.pdf";
    document.querySelectorAll("[data-cv-link]").forEach((a) => {
      a.setAttribute("href", targetHref);
    });
  };

  // Render konten dinamis dari js/i18n.js
  const renderFeaturedProjects = (lang) => {
    const wrap = document.getElementById("featured-projects");
    if (!wrap || !i18n) return;
    const t = i18n.ui[lang].ngoding;
    const caseStudyBtnLabel = lang === "en" ? "Read full case study" : "Baca studi kasus lengkap";
    wrap.innerHTML = i18n.featuredProjects
      .map((p, idx) => {
        const titleText = loc(p.title, lang);
        const catText = loc(p.categoryLabel, lang);
        const typeText = loc(p.projectType, lang);
        const ctxText = loc(p.context, lang);
        const conceptText = loc(p.concept, lang);
        const roleText = loc(p.role, lang, typeText);
        const highlightText = loc(p.highlight, lang, typeText);
        const imgHtml = p.image
          ? `<img src="${esc(p.image)}" alt="${esc(titleText)}" loading="lazy" decoding="async" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">`
          : "";
        const fallbackStyle = p.image ? ' style="display:none"' : "";
        const repoHtml = p.repoUrl
          ? `<a href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="text-link">${esc(t.repoLabel)}</a>`
          : esc(t.noRepo);
        const metaLine = [ctxText, typeText].filter(Boolean).join(" · ");

        return `
          <article class="case-card">
            <div class="case-visual">
              ${imgHtml}
              <div class="visual-fallback"${fallbackStyle}>
                <span class="fallback-tag">0${idx + 1} · ${esc(catText)}</span>
                <strong>${esc(titleText)}</strong>
                <span>${esc(typeText)}</span>
              </div>
            </div>
            <div class="case-body">
              <div class="case-summary">
                <div>
                  <p class="case-meta">${esc(metaLine)}</p>
                  <h3>${esc(titleText)}</h3>
                  <p class="case-brief">${esc(conceptText)}</p>
                  <ul class="tech-tags" aria-label="Tech stack">
                    ${p.technologies.map((tech) => `<li>${esc(tech)}</li>`).join("")}
                  </ul>
                </div>
                <div class="case-actions-row">
                  <button type="button" class="case-toggle magnetic" aria-expanded="false" aria-controls="case-detail-${esc(p.id)}">
                    ${esc(t.openDetail)}
                  </button>
                  ${p.id === "event-ticketing-booking" ? `<a href="case-study.html" class="text-link">${esc(caseStudyBtnLabel)}</a>` : ""}
                </div>
              </div>
              <div id="case-detail-${esc(p.id)}" class="case-detail" hidden>
                <dl class="detail-grid">
                  <div><dt>${esc(t.conceptLabel)}</dt><dd>${esc(conceptText)}</dd></div>
                  <div><dt>${esc(t.roleLabel)}</dt><dd>${esc(roleText)}</dd></div>
                  <div><dt>${esc(t.highlightLabel)}</dt><dd>${esc(highlightText)}</dd></div>
                  <div><dt>${esc(t.repoLabel)}</dt><dd>${repoHtml}</dd></div>
                </dl>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    wrap.querySelectorAll(".case-toggle").forEach((button) => {
      button.addEventListener("click", () => {
        const targetId = button.getAttribute("aria-controls");
        const detailEl = targetId ? document.getElementById(targetId) : null;
        if (!detailEl) return;
        const expanded = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!expanded));
        button.textContent = expanded ? t.openDetail : t.closeDetail;
        detailEl.hidden = expanded;
      });
    });
  };

  const renderArchive = (lang) => {
    const filterWrap = document.getElementById("project-filters");
    const gridWrap = document.getElementById("archive-projects");
    if (!filterWrap || !gridWrap || !i18n) return;
    const t = i18n.ui[lang].ngoding;

    filterWrap.innerHTML = Object.entries(t.filters)
      .map(
        ([key, label]) =>
          `<button type="button" class="filter-btn${activeCategory === key ? " is-active" : ""}" data-filter="${esc(key)}" aria-pressed="${activeCategory === key}">${esc(label)}</button>`
      )
      .join("");

    filterWrap.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-filter") || "all";
        renderArchive(currentLang);
      });
    });

    const filtered = i18n.archiveProjects.filter(
      (p) => activeCategory === "all" || p.category === activeCategory
    );

    gridWrap.innerHTML = filtered
      .map((p) => {
        const titleText = loc(p.title, lang);
        const catText = loc(p.categoryLabel, lang);
        const conceptText = loc(p.concept, lang);
        const thumb = p.image
          ? `<div class="archive-thumb"><img src="${esc(p.image)}" alt="${esc(titleText)}" loading="lazy" decoding="async"></div>`
          : "";
        const repo = p.repoUrl
          ? `<a href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="text-link">${esc(t.repoLabel)}</a>`
          : "";
        return `
          <article class="archive-card">
            ${thumb}
            <span class="archive-meta">${esc(catText)}</span>
            <h4>${esc(titleText)}</h4>
            <p>${esc(conceptText)}</p>
            <ul class="tech-tags">${p.technologies.slice(0, 4).map((tech) => `<li>${esc(tech)}</li>`).join("")}</ul>
            ${repo}
          </article>
        `;
      })
      .join("");
  };

  const renderSkills = (lang) => {
    const wrap = document.getElementById("skill-rows");
    if (!wrap || !i18n) return;
    wrap.innerHTML = i18n.ui[lang].skill.rows
      .map(
        (r) => `
          <div class="skill-row">
            <span class="skill-cat">${esc(r.cat)}</span>
            <p class="skill-items">${esc(r.items)}</p>
          </div>
        `
      )
      .join("");
  };

  const renderExperiencesAndVentures = (lang) => {
    const listWrap = document.getElementById("leadership-list");
    if (listWrap && i18n) {
      listWrap.innerHTML = i18n.experiences
        .map((exp) => {
          let descHtml = esc(exp.desc[lang]);
          if (exp.sponsorAmount) {
            const amountText = lang === "en" ? "Rp15,000,000" : "Rp15.000.000";
            descHtml += `<strong class="sponsor-amount" id="sponsor-count" data-target="${exp.sponsorAmount}">${amountText}</strong>${esc(exp.sponsorSuffix[lang])}`;
          }
          return `
            <li>
              <span class="role-year">${esc(exp.year[lang])}</span>
              <div>
                <h3>${esc(exp.title[lang])}</h3>
                <p>${descHtml}</p>
              </div>
            </li>
          `;
        })
        .join("");
    }

    const ventureWrap = document.getElementById("venture-grid");
    if (ventureWrap && i18n) {
      ventureWrap.innerHTML = i18n.ventures
        .map(
          (v) => `
            <article class="venture-card">
              <div class="venture-thumb">
                <img src="${esc(v.image)}" alt="${esc(v.alt[lang])}" decoding="async">
              </div>
              <div class="venture-body">
                <span class="archive-meta">${esc(v.period[lang])}</span>
                <h4>${esc(v.title[lang])}</h4>
                <p>${esc(v.summary[lang])}</p>
              </div>
            </article>
          `
        )
        .join("");
    }
  };

  const renderStage = (lang) => {
    const wrap = document.getElementById("stage-grid");
    if (!wrap || !i18n) return;
    wrap.innerHTML = i18n.ui[lang].panggung.items
      .map(
        (item) => `
          <article class="stage-item">
            <p class="stage-year">${esc(item.year)}</p>
            <h3>${esc(item.title)}</h3>
            <p>${esc(item.desc)}</p>
          </article>
        `
      )
      .join("");
  };

  const renderCertificates = (lang) => {
    const grid = document.getElementById("cert-grid");
    const toggleBtn = document.getElementById("cert-toggle");
    if (!grid || !i18n) return;
    const t = i18n.ui[lang].certificates;
    const list = showAllCerts
      ? i18n.certificates
      : i18n.certificates.filter((c) => c.featured);

    grid.innerHTML = list
      .map((c) => {
        const thumb = c.image
          ? `<div class="cert-thumb"><img src="${esc(c.image)}" alt="${esc(c.title[lang])}" decoding="async"></div>`
          : "";
        const pdfLink = c.pdf
          ? `<a href="${esc(c.pdf)}" target="_blank" rel="noopener noreferrer" class="cert-link">${esc(t.viewPdf)}</a>`
          : "";
        return `
          <article class="cert-card">
            ${thumb}
            <div class="cert-body">
              <span class="archive-meta">${esc(c.date[lang])}</span>
              <h3>${esc(c.title[lang])}</h3>
              <p class="cert-meta">${esc(c.issuer)}</p>
              ${pdfLink}
            </div>
          </article>
        `;
      })
      .join("");

    if (toggleBtn) {
      toggleBtn.textContent = showAllCerts ? t.showLess : t.showAll;
    }
  };

  const renderGallery = (lang) => {
    const grid = document.getElementById("gallery-grid");
    if (!grid || !i18n) return;
    grid.innerHTML = i18n.gallery
      .map(
        (g) => `
          <figure class="gallery-card">
            <img src="${esc(g.src)}" alt="${esc(g.caption[lang])}" decoding="async">
            <figcaption>${esc(g.caption[lang])}</figcaption>
          </figure>
        `
      )
      .join("");
  };

  const renderExtras = (lang) => {
    const wrap = document.getElementById("extras-list");
    if (!wrap || !i18n) return;
    wrap.innerHTML = i18n.ui[lang].extras.items
      .map(
        (item) => `
          <li>
            <strong>${esc(item.title)}</strong>
            <span>${esc(item.period)}</span>
          </li>
        `
      )
      .join("");
  };

  const renderCaseStudy = (lang) => {
    const flow = document.getElementById("cs-flow");
    if (!flow || !i18n || !i18n.caseStudy) return;
    const cs = i18n.caseStudy[lang];
    if (!cs) return;
    document.title = cs.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", cs.metaDesc);

    const setEl = (id, text) => {
      const el = document.getElementById(id);
      if (el && text != null) el.textContent = text;
    };
    setEl("cs-skip", cs.skip);
    setEl("cs-back-nav", cs.backNav);
    setEl("cs-repo-nav", cs.repoNav);
    setEl("cs-cv-nav", cs.cvNav);
    setEl("cs-back-top", cs.backTop);
    setEl("cs-eyebrow", cs.eyebrow);
    setEl("cs-title", cs.title);
    setEl("cs-subtitle", cs.subtitle);

    const secMap = [
      ["cs-summary", cs.summary],
      ["cs-problem", cs.problem],
      ["cs-role", cs.role],
      ["cs-decisions", cs.decisions],
      ["cs-constraints", cs.constraints],
      ["cs-outcome", cs.outcome],
      ["cs-lessons", cs.lessons],
    ];
    secMap.forEach(([id, data]) => {
      const sec = document.getElementById(id);
      if (!sec || !data) return;
      const h2 = sec.querySelector("h2");
      if (h2) h2.textContent = data.heading;
      if (Array.isArray(data.bullets)) {
        const ul = sec.querySelector("ul");
        if (ul) ul.innerHTML = data.bullets.map((b) => `<li>${esc(b)}</li>`).join("");
      } else {
        const p = sec.querySelector("p");
        if (p) p.textContent = data.body;
      }
    });

    const diagSec = document.getElementById("cs-diagram");
    if (diagSec && cs.diagram) {
      const h2 = diagSec.querySelector("h2");
      if (h2) h2.textContent = cs.diagram.heading;
      setEl("cs-diagram-note", cs.diagram.note);
      setEl("cs-endpoints-title", cs.diagram.endpointsTitle);
      const archGrid = document.getElementById("cs-arch-grid");
      if (archGrid) {
        archGrid.innerHTML = cs.diagram.layers
          .map(
            (l, i) => `
              <div class="cs-layer-card">
                <span class="archive-meta">Layer 0${i + 1}</span>
                <h3>${esc(l.name)}</h3>
                <p>${esc(l.desc)}</p>
              </div>
            `
          )
          .join("");
      }
    }
  };

  const applyLanguage = (lang, persist = false) => {
    if (!i18n || !i18n.ui[lang]) return;
    currentLang = lang;
    if (persist) {
      try {
        window.localStorage.setItem("ziyad_porto_lang", lang);
      } catch (err) {
        // Abaikan jika storage diblokir
      }
    }

    const t = i18n.ui[lang];
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.metaDesc);

    document.querySelectorAll(".lang-btn[data-lang-target]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-target") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const skipLink = document.querySelector(".skip-link");
    if (skipLink) skipLink.textContent = t.skipLink;
    const curtainSkipBtn = document.getElementById("curtain-skip");
    if (curtainSkipBtn) curtainSkipBtn.textContent = t.curtainSkip;
    const navToggleEl = document.querySelector(".nav-toggle");
    if (navToggleEl) navToggleEl.setAttribute("aria-label", t.nav.menuLabel);

    const setText = (sel, val) => {
      const el = document.querySelector(sel);
      if (el && val != null) el.textContent = val;
    };

    setText('[data-i18n="nav.ngoding"]', t.nav.ngoding);
    setText('[data-i18n="nav.memimpin"]', t.nav.memimpin);
    setText('[data-i18n="nav.panggung"]', t.nav.panggung);
    setText('[data-i18n="nav.kontak"]', t.nav.kontak);
    setText('[data-i18n="nav.cv"]', t.nav.cv);
    setText(".btn-cv--mobile", t.nav.cvMobile);
    setText('[data-i18n="mood.label"]', t.mood.label);

    document.querySelectorAll('.mood-btn[data-mood-target="kalem"]').forEach((b) => {
      b.textContent = t.mood.kalem;
    });
    document.querySelectorAll('.mood-btn[data-mood-target="ceria"]').forEach((b) => {
      b.textContent = t.mood.ceria;
    });

    // Opening
    setText("#opening .eyebrow", t.opening.eyebrow);
    const headlineEl = document.getElementById("hero-headline");
    if (headlineEl) {
      headlineEl.innerHTML = t.opening.headlineWords
        .map((w) => `<span class="word-wrap"><span class="word">${esc(w)}</span></span>`)
        .join(" ");
    }
    const leadEl = document.querySelector("#opening .lead");
    if (leadEl) {
      leadEl.setAttribute("data-calm", t.opening.leadCalm);
      leadEl.setAttribute("data-cheerful", t.opening.leadCheerful);
      leadEl.textContent = currentMood === "ceria" ? t.opening.leadCheerful : t.opening.leadCalm;
    }
    setText('[data-i18n="opening.ctaStart"]', t.opening.ctaStart);
    setText('[data-i18n="opening.ctaCv"]', t.opening.ctaCv);
    const portraitImg = document.querySelector("#hero-portrait img");
    if (portraitImg) portraitImg.setAttribute("alt", t.opening.portraitAlt);

    // Scene titles & intros
    const syncSceneIntro = (sectionSel, eyebrow, title, calm, cheerful, sceneName) => {
      const sec = document.querySelector(sectionSel);
      if (!sec) return;
      if (sceneName) sec.setAttribute("data-scene", sceneName);
      setText(`${sectionSel} .eyebrow`, eyebrow);
      setText(`${sectionSel} h2`, title);
      const intro = sec.querySelector(".section-intro");
      if (intro && calm) {
        intro.setAttribute("data-calm", calm);
        intro.setAttribute("data-cheerful", cheerful || calm);
        intro.textContent = currentMood === "ceria" ? (cheerful || calm) : calm;
      }
    };

    syncSceneIntro("#ngoding", t.ngoding.eyebrow, t.ngoding.title, t.ngoding.introCalm, t.ngoding.introCheerful, t.ngoding.sceneName);
    setText("#archive-title", t.ngoding.archiveTitle);
    setText("#archive-sub", t.ngoding.archiveSub);

    syncSceneIntro("#skill", t.skill.eyebrow, t.skill.title, null, null, t.skill.sceneName);
    syncSceneIntro("#memimpin", t.memimpin.eyebrow, t.memimpin.title, t.memimpin.introCalm, t.memimpin.introCheerful, t.memimpin.sceneName);
    setText("#ventures-eyebrow", t.memimpin.venturesEyebrow);
    setText("#ventures-title", t.memimpin.venturesTitle);

    syncSceneIntro("#panggung", t.panggung.eyebrow, t.panggung.title, t.panggung.introCalm, t.panggung.introCheerful, t.panggung.sceneName);
    syncSceneIntro("#sertifikat", t.certificates.eyebrow, t.certificates.title, t.certificates.sub, t.certificates.sub, t.certificates.sceneName);
    syncSceneIntro("#galeri", t.gallery.eyebrow, t.gallery.title, t.gallery.sub, t.gallery.sub, t.gallery.sceneName);
    syncSceneIntro(".scene-extras", t.extras.eyebrow, t.extras.title, null, null, t.extras.sceneName);
    syncSceneIntro(".scene-credits", t.credits.eyebrow, t.credits.title, null, null, t.credits.sceneName);
    setText(".credits-text", t.credits.text);
    syncSceneIntro("#kontak", t.contact.eyebrow, t.contact.title, t.contact.introCalm, t.contact.introCheerful, t.contact.sceneName);
    setText("#footer-text", t.footer.text);
    setText("#footer-cv", t.footer.cv);
    const exploreLabel = lang === "en" ? "Explore 3D mode" : "Mode eksplorasi (3D)";
    setText("#explore-v3-link", exploreLabel);
    setText("#footer-explore", exploreLabel);
    setText("#secret-vault-title", lang === "en" ? "Other Deployed Portfolios" : "Arsip Portofolio Lainnya");
    setText("#secret-vault-close", lang === "en" ? "Close" : "Tutup");

    renderFeaturedProjects(lang);
    renderArchive(lang);
    renderSkills(lang);
    renderExperiencesAndVentures(lang);
    renderStage(lang);
    renderCertificates(lang);
    renderGallery(lang);
    renderExtras(lang);
    renderCaseStudy(lang);
    resolveCvLinks(lang);

    if (typeof window.ScrollTrigger !== "undefined") {
      window.ScrollTrigger.refresh();
    }
  };

  // Toggle panel tersembunyi portofolio lainnya di footer
  const vaultBtn = document.getElementById("secret-vault-btn");
  const vaultPanel = document.getElementById("secret-vault-panel");
  const vaultClose = document.getElementById("secret-vault-close");
  if (vaultBtn && vaultPanel) {
    const toggleVault = (open) => {
      vaultPanel.hidden = !open;
      vaultBtn.setAttribute("aria-expanded", String(open));
    };
    vaultBtn.addEventListener("click", () => toggleVault(vaultPanel.hidden));
    if (vaultClose) vaultClose.addEventListener("click", () => toggleVault(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !vaultPanel.hidden) toggleVault(false);
    });
  }

  // Toggle sertifikat 6 <-> 22
  const certToggleBtn = document.getElementById("cert-toggle");
  if (certToggleBtn) {
    certToggleBtn.addEventListener("click", () => {
      showAllCerts = !showAllCerts;
      renderCertificates(currentLang);
      if (typeof window.ScrollTrigger !== "undefined") {
        window.ScrollTrigger.refresh();
      }
    });
  }

  // Listener tombol bahasa ID / EN
  document.querySelectorAll(".lang-btn[data-lang-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-lang-target");
      if (target && target !== currentLang) {
        applyLanguage(target, true);
      }
    });
  });

  // Render awal sesuai bahasa tersimpan
  applyLanguage(currentLang, false);

  // Toggle menu mobile
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Saklar Kalem / Ceria (tersinkronisasi antara header & opening)
  const moodButtons = document.querySelectorAll(".mood-btn[data-mood-target]");
  const moodRipple = document.getElementById("mood-ripple");

  const updatePanggungScroll = (mood) => {
    if (typeof window.gsap === "undefined" || !window.ScrollTrigger) return;
    if (panggungTween) {
      if (panggungTween.scrollTrigger) panggungTween.scrollTrigger.kill();
      panggungTween.kill();
    }
    const startBg = mood === "ceria" ? "#F3E6D3" : "#222633";
    const startColor = mood === "ceria" ? "#171A23" : "#E9E6DF";
    panggungTween = window.gsap.fromTo(
      "#panggung",
      { backgroundColor: startBg, color: startColor },
      {
        backgroundColor: "#F2A65A",
        color: "#12151D",
        ease: "none",
        scrollTrigger: {
          trigger: "#panggung",
          start: "top 85%",
          end: "top 40%",
          scrub: true,
        },
      }
    );
  };

  const applyMood = (nextMood, triggerEl, event) => {
    if (nextMood === currentMood) return;
    currentMood = nextMood;

    const syncState = () => {
      if (nextMood === "ceria") {
        document.documentElement.setAttribute("data-mood", "ceria");
      } else {
        document.documentElement.removeAttribute("data-mood");
      }

      moodButtons.forEach((btn) => {
        const active = btn.getAttribute("data-mood-target") === nextMood;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      document.querySelectorAll("[data-calm][data-cheerful]").forEach((el) => {
        const copy = el.getAttribute(
          nextMood === "ceria" ? "data-cheerful" : "data-calm"
        );
        if (copy) el.textContent = copy;
      });

      updatePanggungScroll(nextMood);
    };

    if (
      prefersReducedMotion ||
      typeof window.gsap === "undefined" ||
      !moodRipple ||
      !triggerEl
    ) {
      syncState();
      return;
    }

    const rect = triggerEl.getBoundingClientRect();
    const originX = event && event.clientX ? event.clientX : rect.left + rect.width / 2;
    const originY = event && event.clientY ? event.clientY : rect.top + rect.height / 2;
    const maxDist = Math.hypot(
      Math.max(originX, window.innerWidth - originX),
      Math.max(originY, window.innerHeight - originY)
    );
    const targetScale = (maxDist * 2.1) / 24;
    const rippleColor = nextMood === "ceria" ? "#FBF4E9" : "#12151D";

    window.gsap.killTweensOf(moodRipple);
    window.gsap.set(moodRipple, {
      left: originX,
      top: originY,
      scale: 0,
      opacity: 0.92,
      backgroundColor: rippleColor,
    });

    window.gsap
      .timeline()
      .to(moodRipple, {
        scale: targetScale,
        duration: 0.48,
        ease: "power2.inOut",
      })
      .add(syncState, 0.22)
      .to(moodRipple, {
        opacity: 0,
        duration: 0.24,
        ease: "power1.out",
      });
  };

  moodButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const target = btn.getAttribute("data-mood-target");
      if (target) applyMood(target, btn, e);
    });
  });

  // Fallback jika GSAP tidak termuat atau reduced-motion aktif
  if (prefersReducedMotion || typeof window.gsap === "undefined") {
    const sceneThree = document.getElementById("panggung");
    if (sceneThree) sceneThree.classList.add("is-accent");
    return;
  }

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  // Smooth scroll Lenis (desktop saja)
  let lenis = null;
  if (isDesktop && typeof window.Lenis !== "undefined") {
    lenis = new window.Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    if (ScrollTrigger) {
      lenis.on("scroll", ScrollTrigger.update);
    }
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  // Pembuka tirai (<= 1.1 detik, bisa dilewati) + Judul per kata + Foto tersingkap
  const curtain = document.getElementById("curtain");
  const curtainSkip = document.getElementById("curtain-skip");

  const buildOpeningTimeline = () => {
    const openTl = gsap.timeline();
    openTl.fromTo(
      "#hero-headline .word",
      { yPercent: 85, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.035,
        ease: "power3.out",
        clearProps: "transform,opacity",
      },
      0
    );

    if (isDesktop) {
      openTl.fromTo(
        "#hero-portrait",
        { clipPath: "inset(100% 0% 0% 0%)", opacity: 0, y: 18 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "clipPath,opacity",
        },
        0.05
      );
    }
    return openTl;
  };

  if (isDesktop && curtain) {
    document.documentElement.classList.add("gsap-curtain");
    const tl = gsap.timeline({
      onComplete: () => {
        curtain.style.display = "none";
      },
    });
    tl.to(".curtain-title", { opacity: 0, y: -10, duration: 0.22, delay: 0.1 })
      .to(curtain, { yPercent: -100, duration: 0.45, ease: "power3.inOut" })
      .add(buildOpeningTimeline(), "-=0.2");

    if (curtainSkip) {
      curtainSkip.addEventListener("click", () => {
        tl.progress(1);
      });
    }
  } else if (isDesktop) {
    buildOpeningTimeline();
  }

  if (!ScrollTrigger) return;

  if (isDesktop) {
    gsap.to("#hero-portrait", {
      y: 48,
      ease: "none",
      scrollTrigger: {
        trigger: "#opening",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }

  gsap.to("#film-progress-bar", {
    scaleX: 1,
    ease: "none",
    scrollTrigger: {
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
    },
  });

  gsap.fromTo(
    "#timeline-fill",
    { scaleY: 0 },
    {
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger: ".timeline-wrap",
        start: "top 75%",
        end: "bottom 75%",
        scrub: true,
      },
    }
  );

  ScrollTrigger.create({
    trigger: ".timeline-wrap",
    start: "top 80%",
    once: true,
    onEnter: () => {
      const sponsorEl = document.getElementById("sponsor-count");
      if (!sponsorEl || sponsorAnimated) return;
      sponsorAnimated = true;
      const counter = { val: 0 };
      gsap.to(counter, {
        val: 15000000,
        duration: 1.2,
        ease: "power2.out",
        onUpdate: () => {
          const el = document.getElementById("sponsor-count");
          if (!el) return;
          const sep = currentLang === "en" ? "," : ".";
          const formatted = Math.round(counter.val)
            .toString()
            .replace(/\B(?=(\d{3})+(?!\d))/g, sep);
          el.textContent = "Rp" + formatted;
        },
      });
    },
  });

  updatePanggungScroll(currentMood);

  const sceneLabel = document.getElementById("scene-label");
  document.querySelectorAll("[data-scene]").forEach((sec) => {
    ScrollTrigger.create({
      trigger: sec,
      start: "top 55%",
      end: "bottom 55%",
      onEnter: () => {
        if (sceneLabel) sceneLabel.textContent = sec.getAttribute("data-scene") || "";
      },
      onEnterBack: () => {
        if (sceneLabel) sceneLabel.textContent = sec.getAttribute("data-scene") || "";
      },
    });
  });

  if (isDesktop && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const factor = currentMood === "ceria" ? 0.24 : 0.16;
        const dx = (e.clientX - rect.left - rect.width / 2) * factor;
        const dy = (e.clientY - rect.top - rect.height / 2) * factor;
        gsap.to(btn, { x: dx, y: dy, duration: 0.25, ease: "power2.out" });
      });
      btn.addEventListener("mouseleave", () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.35, ease: "power2.out" });
      });
    });
  }
});
