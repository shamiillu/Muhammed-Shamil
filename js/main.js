/* ==========================================================================
   SHAMIL — VISUALS IN MOTION
   Interactive Portfolio Controller
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "shamil_portfolio_projects_v1";
  const baseData = window.PORTFOLIO_DATA;
  if (!baseData) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Load saved local edits if present
  function loadProjects() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {
      // Ignore storage errors
    }
    return structuredClone(baseData.projects);
  }

  let state = {
    projects: loadProjects(),
    activeCategory: "all",
    activeProjectId: null,
    lightboxIndex: 0,
    filteredProjects: []
  };

  function getFilteredProjects() {
    if (state.activeCategory === "all") return state.projects;
    return state.projects.filter((p) => p.category === state.activeCategory);
  }

  /* ========================================================================
     1. CUSTOM DESKTOP CURSOR
     ======================================================================== */
  function initCursor() {
    const cursor = document.getElementById("customCursor");
    const labelEl = document.getElementById("cursorLabel");
    if (!cursor || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    document.body.classList.add("has-custom-cursor");

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;

    window.addEventListener("mousemove", (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      cursor.style.setProperty("--cx", `${targetX}px`);
      cursor.style.setProperty("--cy", `${targetY}px`);
      cursor.classList.add("visible");
    });

    window.addEventListener("mouseleave", () => {
      cursor.classList.remove("visible");
    });

    document.addEventListener("mouseover", (e) => {
      const target = e.target.closest("[data-cursor]");
      if (target) {
        labelEl.textContent = target.getAttribute("data-cursor") || "VIEW";
        cursor.classList.add("active-label");
      } else {
        cursor.classList.remove("active-label");
      }
    });

    function tick() {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      cursor.style.setProperty("--rx", `${ringX}px`);
      cursor.style.setProperty("--ry", `${ringY}px`);
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ========================================================================
     2. HEADER, MOBILE MENU & SCROLL REVEALS
     ======================================================================== */
  function initNavigation() {
    const header = document.getElementById("siteHeader");
    const toggle = document.getElementById("mobileMenuToggle");
    const drawer = document.getElementById("mobileDrawer");

    window.addEventListener(
      "scroll",
      () => {
        header.classList.toggle("scrolled", window.scrollY > 32);
      },
      { passive: true }
    );

    function setDrawer(open) {
      toggle.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
      drawer.classList.toggle("open", open);
      document.body.style.overflow = open ? "hidden" : "";
    }

    toggle.addEventListener("click", () => {
      const isOpen = drawer.classList.contains("open");
      setDrawer(!isOpen);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawer(false));
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) {
        setDrawer(false);
      }
    });

    // Reveal observer
    const reveals = document.querySelectorAll(".reveal-up");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("in-view"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      reveals.forEach((el) => observer.observe(el));
    }
  }

  /* ========================================================================
     3. HERO VIDEO & ATMOSPHERIC FILM DUST CANVAS
     ======================================================================== */
  function initHeroMedia() {
    const heroVideo = document.getElementById("heroBgVideo");
    const videoSrc = baseData.identity.hero.backgroundVideo;
    if (heroVideo && videoSrc && videoSrc.trim() !== "") {
      heroVideo.src = videoSrc;
      heroVideo.classList.add("has-video");
      heroVideo.play().catch(() => {});
    }

    const canvas = document.getElementById("heroAmbientCanvas");
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    const particles = Array.from({ length: 28 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.00025,
      vy: -0.00015 - Math.random() * 0.0003,
      alpha: 0.12 + Math.random() * 0.35
    }));

    function resize() {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -0.05) p.y = 1.05;
        if (p.x < -0.05) p.x = 1.05;
        if (p.x > 1.05) p.x = -0.05;

        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240, 240, 236, ${p.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* ========================================================================
     4. CREATIVE SKILLS & PROCEDURAL MONOCHROME VISUAL CARDS
     ======================================================================== */
  function drawSkillArt(canvas, type) {
    const size = 420;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#070707";
    ctx.fillRect(0, 0, size, size);

    if (type === "wave") {
      // Organic ink / timeline silhouette wave
      for (let i = 0; i < 64; i++) {
        const y = (i / 64) * size;
        ctx.beginPath();
        for (let x = 0; x <= size; x += 6) {
          const amp = Math.sin(x * 0.015 + i * 0.14) * 34 + Math.cos(i * 0.25) * 18;
          const py = y + amp;
          if (x === 0) ctx.moveTo(x, py);
          else ctx.lineTo(x, py);
        }
        ctx.strokeStyle = `rgba(242, 242, 240, ${i % 4 === 0 ? 0.45 : 0.12})`;
        ctx.lineWidth = i % 5 === 0 ? 1.8 : 0.8;
        ctx.stroke();
      }
    } else if (type === "lens") {
      // Optical concentric disc / vinyl motion study
      const cx = size / 2;
      const cy = size / 2;
      for (let r = 18; r < 195; r += 4) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        const lum = Math.floor(140 + Math.sin(r * 0.14) * 105);
        ctx.strokeStyle = `rgba(${lum}, ${lum}, ${lum}, ${r % 12 === 0 ? 0.8 : 0.28})`;
        ctx.lineWidth = r % 16 === 0 ? 2.2 : 1;
        ctx.stroke();
      }
      // Anamorphic light wedge
      const grad = ctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0, "rgba(255,255,255,0.22)");
      grad.addColorStop(0.5, "rgba(255,255,255,0)");
      grad.addColorStop(1, "rgba(255,255,255,0.24)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(cx, cy);
      ctx.lineTo(0, size * 0.45);
      ctx.closePath();
      ctx.fill();
    } else if (type === "beams") {
      // Brushed radial light streaks
      const cx = size * 0.5;
      const cy = size * 0.48;
      for (let a = 0; a < 240; a++) {
        const angle = (a / 240) * Math.PI * 2;
        const len = 110 + Math.sin(a * 7) * 95;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(angle) * len, cy + Math.sin(angle) * len);
        ctx.strokeStyle = `rgba(240, 240, 236, ${0.05 + (a % 7) * 0.04})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    } else {
      // Architectural halftone / streetwear fabric grid
      const step = 12;
      for (let y = 0; y < size; y += step) {
        for (let x = 0; x < size; x += step) {
          const dist = Math.hypot(x - size * 0.5, y - size * 0.5);
          const wave = Math.sin(dist * 0.035) * 0.5 + 0.5;
          const radius = wave * 4.2;
          ctx.beginPath();
          ctx.arc(x + 4, y + 4, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(236, 236, 232, ${0.18 + wave * 0.55})`;
          ctx.fill();
        }
      }
    }

    // Center twin-square reticle
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(size / 2 - 8, size / 2 - 3, 5, 5);
    ctx.fillRect(size / 2 + 3, size / 2 - 3, 5, 5);
  }

  function renderSkills() {
    const grid = document.getElementById("skillsCardsGrid");
    if (!grid) return;

    grid.innerHTML = baseData.skills
      .map(
        (skill, idx) => `
      <article class="skill-card reveal-up in-view" style="--delay:${idx * 70}ms">
        <div class="skill-visual-box">
          <canvas class="skill-canvas" data-art="${skill.visualType}" aria-hidden="true"></canvas>
        </div>
        <div class="skill-card-body">
          <div class="skill-card-header">
            <span class="twin-squares" aria-hidden="true"><span></span><span></span></span>
            <h3 class="skill-card-title">${skill.title}</h3>
          </div>
          <span class="micro-copy muted">${skill.number} // ${skill.tagline}</span>
          <p class="skill-card-desc">${skill.description}</p>
          <ul class="skill-tags-list">
            ${skill.items.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
      </article>
    `
      )
      .join("");

    grid.querySelectorAll(".skill-canvas").forEach((canvas) => {
      drawSkillArt(canvas, canvas.getAttribute("data-art"));
    });
  }

  /* ========================================================================
     5. SELECTED PROJECTS (FILTER + SPLIT INDEX + LARGE GALLERY)
     ======================================================================== */
  function renderCategoryFilters() {
    const bar = document.getElementById("categoryFilterBar");
    const descEl = document.getElementById("categoryDescription");
    if (!bar) return;

    bar.innerHTML = baseData.categories
      .map(
        (cat) => `
      <button
        type="button"
        class="cat-pill ${state.activeCategory === cat.id ? "active" : ""}"
        data-category="${cat.id}"
        role="tab"
        aria-selected="${state.activeCategory === cat.id}"
      >
        ${cat.label}
      </button>
    `
      )
      .join("");

    const activeCatObj = baseData.categories.find((c) => c.id === state.activeCategory);
    if (descEl && activeCatObj) {
      descEl.textContent = activeCatObj.description;
    }

    bar.querySelectorAll(".cat-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCategory = btn.getAttribute("data-category");
        renderCategoryFilters();
        renderProjects();
      });
    });
  }

  function updateLivePreview(project) {
    if (!project) return;
    state.activeProjectId = project.id;

    const mediaWrap = document.getElementById("activePreviewMediaWrap");
    const catEl = document.getElementById("activePreviewCat");
    const yearEl = document.getElementById("activePreviewYear");
    const titleEl = document.getElementById("activePreviewTitle");
    const descEl = document.getElementById("activePreviewDesc");
    const durEl = document.getElementById("activePreviewDuration");

    if (project.mediaType === "video") {
      mediaWrap.innerHTML = `<video src="${project.mediaSrc}" autoplay muted loop playsinline poster="${project.thumbnail || ""}"></video>`;
    } else {
      mediaWrap.innerHTML = `<img src="${project.thumbnail || project.mediaSrc}" alt="${project.title}" />`;
    }

    catEl.textContent = project.categoryLabel;
    yearEl.textContent = project.year;
    titleEl.textContent = project.title;
    descEl.textContent = project.description;
    durEl.textContent = project.duration || "PROJECT";

    // Highlight active row
    document.querySelectorAll(".work-index-row").forEach((row) => {
      row.classList.toggle("active", row.getAttribute("data-id") === project.id);
    });
  }

  function renderProjects() {
    const filtered = getFilteredProjects();
    state.filteredProjects = filtered;

    const indexList = document.getElementById("workIndexList");
    const visualGrid = document.getElementById("projectsVisualGrid");
    const countLabel = document.getElementById("projectCountLabel");

    if (countLabel) {
      countLabel.textContent = `${String(filtered.length).padStart(2, "0")} PROJECTS`;
    }

    if (filtered.length === 0) {
      indexList.innerHTML = `<p class="micro-copy muted" style="padding:24px 0;">No projects in this category yet. Click [ + UPLOAD / EDIT PROJECT ] to add one.</p>`;
      visualGrid.innerHTML = "";
      return;
    }

    if (!filtered.some((p) => p.id === state.activeProjectId)) {
      state.activeProjectId = filtered[0].id;
    }

    // 1. Reference-inspired Index List
    indexList.innerHTML = filtered
      .map(
        (p) => `
      <button
        type="button"
        class="work-index-row ${p.id === state.activeProjectId ? "active" : ""}"
        data-id="${p.id}"
        data-cursor="VIEW"
      >
        <span class="row-title-wrap">
          <span class="row-sq" aria-hidden="true"><i></i><i></i></span>
          <span class="row-title">${p.title}</span>
        </span>
        <span class="row-cat">${p.categoryLabel}</span>
        <span class="row-year">${p.year}</span>
      </button>
    `
      )
      .join("");

    indexList.querySelectorAll(".work-index-row").forEach((row, idx) => {
      const proj = filtered[idx];
      row.addEventListener("mouseenter", () => updateLivePreview(proj));
      row.addEventListener("focus", () => updateLivePreview(proj));
      row.addEventListener("click", () => openLightbox(idx));
    });

    const activeProj = filtered.find((p) => p.id === state.activeProjectId) || filtered[0];
    updateLivePreview(activeProj);

    // 2. Large Thumbnail Visual Gallery Grid
    visualGrid.innerHTML = filtered
      .map(
        (p, idx) => `
      <article class="project-card" data-project-idx="${idx}" data-cursor="${p.mediaType === "video" ? "PLAY" : "VIEW"}">
        <div class="project-thumb-wrap">
          ${
            p.mediaType === "video"
              ? `<video src="${p.mediaSrc}" muted loop playsinline preload="metadata" poster="${p.thumbnail || ""}"></video>`
              : `<img src="${p.thumbnail || p.mediaSrc}" alt="${p.title}" loading="lazy" />`
          }
          <div class="project-card-badges">
            <span class="badge-chip">${p.categoryLabel}</span>
            ${
              p.isPlaceholder
                ? `<span class="badge-chip badge-placeholder">EDITABLE SLOT</span>`
                : `<span class="badge-chip">${p.year}</span>`
            }
          </div>
          <div class="project-play-overlay">
            <span class="play-pill">${p.mediaType === "video" ? "[ PLAY VIDEO ]" : "[ OPEN PREVIEW ]"}</span>
          </div>
        </div>

        <div class="project-card-body">
          <div class="project-card-top">
            <h3 class="project-card-title">${p.title}</h3>
            <span class="micro-copy muted">${p.duration || p.year}</span>
          </div>
          <span class="micro-copy muted">${p.role}</span>
          <p class="project-card-desc">${p.description}</p>
          <div class="project-card-footer">
            <button type="button" class="bracket-btn card-open-btn" data-idx="${idx}">
              [ INTERACTIVE PREVIEW &rarr; ]
            </button>
            <button type="button" class="bracket-btn card-edit-btn" data-edit-id="${p.id}">
              [ EDIT ]
            </button>
          </div>
        </div>
      </article>
    `
      )
      .join("");

    // Hover video playback + lightbox click
    visualGrid.querySelectorAll(".project-card").forEach((card) => {
      const idx = Number(card.getAttribute("data-project-idx"));
      const vid = card.querySelector("video");
      if (vid) {
        card.addEventListener("mouseenter", () => vid.play().catch(() => {}));
        card.addEventListener("mouseleave", () => vid.pause());
      }
      card.querySelector(".project-thumb-wrap").addEventListener("click", () => openLightbox(idx));
      card.querySelector(".card-open-btn").addEventListener("click", () => openLightbox(idx));
      card.querySelector(".card-edit-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        openEditorDrawer(card.querySelector(".card-edit-btn").getAttribute("data-edit-id"));
      });
    });
  }

  /* ========================================================================
     6. LIGHTBOX MODAL
     ======================================================================== */
  const lightboxModal = document.getElementById("lightboxModal");
  let lastFocusedEl = null;

  function renderLightboxItem() {
    const project = state.filteredProjects[state.lightboxIndex];
    if (!project) return;

    document.getElementById("lightboxCategory").textContent = project.categoryLabel;
    document.getElementById("lightboxYear").textContent = `${project.year} // ${project.duration || ""}`;
    document.getElementById("lightboxTitle").textContent = project.title;
    document.getElementById("lightboxRole").textContent = project.role;
    document.getElementById("lightboxDescription").textContent = project.description;

    const toolsEl = document.getElementById("lightboxTools");
    toolsEl.innerHTML = (project.tools || []).map((t) => `<span>${t}</span>`).join("");

    const extLink = document.getElementById("lightboxExternalLink");
    extLink.href = project.externalUrl || "#contact";

    const stage = document.getElementById("lightboxMediaStage");
    if (project.mediaType === "video") {
      stage.innerHTML = `<video src="${project.mediaSrc}" controls autoplay loop playsinline></video>`;
    } else {
      stage.innerHTML = `<img src="${project.mediaSrc || project.thumbnail}" alt="${project.title}" />`;
    }
  }

  function openLightbox(index) {
    if (!state.filteredProjects.length) return;
    lastFocusedEl = document.activeElement;
    state.lightboxIndex = (index + state.filteredProjects.length) % state.filteredProjects.length;
    renderLightboxItem();
    lightboxModal.classList.add("open");
    lightboxModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("lightboxCloseBtn").focus();
  }

  function openStandaloneLightbox(title, imageSrc, subtitle, description) {
    lastFocusedEl = document.activeElement;
    document.getElementById("lightboxCategory").textContent = subtitle || "SHOWCASE";
    document.getElementById("lightboxYear").textContent = "2026";
    document.getElementById("lightboxTitle").textContent = title;
    document.getElementById("lightboxRole").textContent = "BRANDING & IDENTITY";
    document.getElementById("lightboxDescription").textContent = description;
    document.getElementById("lightboxTools").innerHTML = "<span>Illustrator</span><span>Photoshop</span>";
    document.getElementById("lightboxExternalLink").href = "#contact";
    document.getElementById("lightboxMediaStage").innerHTML = `<img src="${imageSrc}" alt="${title}" />`;
    lightboxModal.classList.add("open");
    lightboxModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("lightboxCloseBtn").focus();
  }

  function closeLightbox() {
    const vid = lightboxModal.querySelector("video");
    if (vid) vid.pause();
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  function initLightbox() {
    document.getElementById("lightboxCloseBtn").addEventListener("click", closeLightbox);
    document.getElementById("lightboxBackdrop").addEventListener("click", closeLightbox);
    document.getElementById("lightboxPrevBtn").addEventListener("click", () => {
      if (!state.filteredProjects.length) return;
      state.lightboxIndex =
        (state.lightboxIndex - 1 + state.filteredProjects.length) % state.filteredProjects.length;
      renderLightboxItem();
    });
    document.getElementById("lightboxNextBtn").addEventListener("click", () => {
      if (!state.filteredProjects.length) return;
      state.lightboxIndex = (state.lightboxIndex + 1) % state.filteredProjects.length;
      renderLightboxItem();
    });

    document.getElementById("openActiveLightboxBtn").addEventListener("click", () => {
      const idx = state.filteredProjects.findIndex((p) => p.id === state.activeProjectId);
      openLightbox(idx >= 0 ? idx : 0);
    });

    document.getElementById("activePreviewMediaWrap").addEventListener("click", () => {
      const idx = state.filteredProjects.findIndex((p) => p.id === state.activeProjectId);
      openLightbox(idx >= 0 ? idx : 0);
    });

    window.addEventListener("keydown", (e) => {
      if (!lightboxModal.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") document.getElementById("lightboxPrevBtn").click();
      if (e.key === "ArrowRight") document.getElementById("lightboxNextBtn").click();
    });
  }

  /* ========================================================================
     7. URBAN EDGE BRANDING CASE STUDY
     ======================================================================== */
  function initUrbanEdge() {
    const ue = baseData.brandingShowcase;
    const deliverablesList = document.getElementById("ueDeliverableList");
    if (deliverablesList) {
      deliverablesList.innerHTML = ue.deliverables.map((d) => `<li>${d}</li>`).join("");
    }

    const paletteGrid = document.getElementById("uePaletteGrid");
    if (paletteGrid) {
      paletteGrid.innerHTML = ue.palette
        .map(
          (swatch) => `
        <button type="button" class="swatch-card" data-hex="${swatch.hex}" title="Click to copy ${swatch.hex}">
          <div class="swatch-color" style="background:${swatch.hex}"></div>
          <div class="swatch-info">
            <span class="swatch-name">${swatch.name}</span>
            <span class="swatch-hex">${swatch.hex} &middot; ${swatch.role}</span>
          </div>
        </button>
      `
        )
        .join("");

      paletteGrid.querySelectorAll(".swatch-card").forEach((card) => {
        card.addEventListener("click", () => {
          const hex = card.getAttribute("data-hex");
          navigator.clipboard?.writeText(hex).catch(() => {});
          const hexSpan = card.querySelector(".swatch-hex");
          const prev = hexSpan.textContent;
          hexSpan.textContent = `COPIED ${hex}`;
          setTimeout(() => {
            hexSpan.textContent = prev;
          }, 1200);
        });
      });
    }

    document.querySelectorAll(".ue-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-ue-tab");
        document.querySelectorAll(".ue-tab").forEach((t) => {
          t.classList.toggle("active", t === tab);
          t.setAttribute("aria-selected", String(t === tab));
        });
        document.querySelectorAll(".ue-panel").forEach((panel) => {
          panel.classList.toggle("active", panel.id === `ue-panel-${target}`);
        });
      });
    });

    const zoomBtn = document.getElementById("ueZoomBtn");
    if (zoomBtn) {
      zoomBtn.addEventListener("click", () => {
        openStandaloneLightbox(
          "URBAN EDGE — STREETWEAR CONCEPT",
          ue.heroImage,
          "BRANDING & IDENTITY",
          ue.summary
        );
      });
    }
  }

  /* ========================================================================
     8. PHILOSOPHY, CONTACT CHANNELS, SOCIAL ICONS & FORM
     ======================================================================== */
  function renderPhilosophy() {
    const list = document.getElementById("philosophyList");
    if (!list) return;
    list.innerHTML = baseData.philosophy
      .map(
        (quote, i) => `
      <li class="philosophy-item reveal-up in-view">
        <span class="philosophy-num">FRAME 0${i + 1}</span>
        <p class="philosophy-quote">&ldquo;${quote}&rdquo;</p>
        <span class="twin-squares" aria-hidden="true"><span></span><span></span></span>
      </li>
    `
      )
      .join("");
  }

  const SOCIAL_SVGS = {
    INSTAGRAM: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
    EMAIL: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 7l9 6 9-6"/></svg>`,
    BEHANCE: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h6a2.5 2.5 0 010 5H3V7zm0 5h6.5a2.5 2.5 0 010 5H3v-5zm12.5-3h5M14 14.5a3.5 3.5 0 107 0c0-1.9-1.4-3-3.5-3s-3.5 1.3-3.5 3zm0 0h7"/></svg>`,
    YOUTUBE: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="5.5" width="19" height="13" rx="3"/><path d="M10 9l5.5 3-5.5 3V9z" fill="currentColor" stroke="none"/></svg>`,
    WHATSAPP: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 11.5a8.5 8.5 0 01-12.6 7.4L3 20l1.2-4.2A8.5 8.5 0 1120 11.5z"/><path d="M9.5 9c.3 2 2.4 4.2 4.5 4.8l1.2-.9 1.6.9-.4 1.3c-.7.5-2.1.4-3.8-.5-1.8-1-3.4-2.8-4-4.6-.3-.9.1-1.9.7-2.2l.9 1.2z"/></svg>`
  };

  function renderContactAndFooter() {
    const list = document.getElementById("contactChannelsList");
    const dirLinks = document.getElementById("directorySocialLinks");
    const footerIcons = document.getElementById("footerSocialIcons");

    const channels = baseData.contact.channels;

    if (list) {
      list.innerHTML = channels
        .map(
          (ch) => `
        <a
          href="${ch.url}"
          target="${ch.url.startsWith("mailto:") ? "_self" : "_blank"}"
          rel="noopener noreferrer"
          class="channel-row"
          title="${ch.placeholderNote}"
          data-cursor="OPEN"
        >
          <span class="channel-label">${ch.label}</span>
          <span class="channel-handle">${ch.handle} &nearr;</span>
        </a>
      `
        )
        .join("");
    }

    if (dirLinks) {
      dirLinks.innerHTML = channels
        .map(
          (ch) => `
        <a href="${ch.url}" target="${ch.url.startsWith("mailto:") ? "_self" : "_blank"}" rel="noopener noreferrer">
          [ ${ch.label} ]
        </a>
      `
        )
        .join("");
    }

    if (footerIcons) {
      footerIcons.innerHTML = channels
        .map(
          (ch) => `
        <a
          href="${ch.url}"
          target="${ch.url.startsWith("mailto:") ? "_self" : "_blank"}"
          rel="noopener noreferrer"
          class="social-icon-btn"
          aria-label="${ch.label}"
          title="${ch.label}: ${ch.handle}"
        >
          ${SOCIAL_SVGS[ch.label] || ""}
        </a>
      `
        )
        .join("");
    }

    const form = document.getElementById("contactForm");
    const statusEl = document.getElementById("formStatus");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        if (!name || !email || !subject || !message) {
          statusEl.textContent = "PLEASE COMPLETE ALL FIELDS BEFORE SENDING.";
          return;
        }

        statusEl.textContent = `THANK YOU, ${name.toUpperCase()}. YOUR BRIEF HAS BEEN PREPARED — CONNECT DIRECTLY VIA EMAIL OR INSTAGRAM FOR INSTANT REPLY.`;
        form.reset();
      });
    }
  }

  /* ========================================================================
     9. EDITABLE PROJECT MANAGER DRAWER (LIVE UPLOAD & JSON EXPORT)
     ======================================================================== */
  const editorDrawer = document.getElementById("editorDrawer");

  function populateEditorSelect() {
    const select = document.getElementById("editProjectSelect");
    select.innerHTML = `<option value="__new__">+ CREATE NEW PROJECT</option>`;
    state.projects.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = `${p.title} (${p.categoryLabel})`;
      select.appendChild(opt);
    });
  }

  function fillEditorForm(projectId) {
    const proj = state.projects.find((p) => p.id === projectId);
    document.getElementById("editProjectSelect").value = proj ? proj.id : "__new__";
    document.getElementById("editTitle").value = proj ? proj.title : "";
    document.getElementById("editCategory").value = proj ? proj.category : "cinematic-edits";
    document.getElementById("editYear").value = proj ? proj.year : "2026";
    document.getElementById("editDuration").value = proj ? proj.duration || "" : "";
    document.getElementById("editRole").value = proj ? proj.role : "";
    document.getElementById("editMediaUrl").value = proj ? proj.mediaSrc : "";
    document.getElementById("editExternalUrl").value = proj ? proj.externalUrl || "" : "";
    document.getElementById("editDescription").value = proj ? proj.description : "";
    document.getElementById("editMediaFile").value = "";
    document.getElementById("editorFeedback").textContent = "";
  }

  function openEditorDrawer(projectId = "__new__") {
    populateEditorSelect();
    fillEditorForm(projectId);
    editorDrawer.classList.add("open");
    editorDrawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeEditorDrawer() {
    editorDrawer.classList.remove("open");
    editorDrawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function initEditorDrawer() {
    const openBtns = [
      document.getElementById("openEditorBtn"),
      document.getElementById("mobileEditorBtn"),
      document.getElementById("workOpenEditorBtn")
    ];
    openBtns.forEach((btn) => btn?.addEventListener("click", () => openEditorDrawer("__new__")));

    document.getElementById("closeEditorBtn").addEventListener("click", closeEditorDrawer);
    document.getElementById("editorBackdrop").addEventListener("click", closeEditorDrawer);

    document.getElementById("editProjectSelect").addEventListener("change", (e) => {
      fillEditorForm(e.target.value);
    });

    let uploadedBlobUrl = null;
    let uploadedMediaType = null;

    document.getElementById("editMediaFile").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      uploadedBlobUrl = URL.createObjectURL(file);
      uploadedMediaType = file.type.startsWith("video/") ? "video" : "image";
      document.getElementById("editMediaUrl").value = uploadedBlobUrl;
      document.getElementById("editorFeedback").textContent = `LOADED LOCAL ${uploadedMediaType.toUpperCase()}: ${file.name}`;
    });

    document.getElementById("projectEditorForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const selectedId = document.getElementById("editProjectSelect").value;
      const catId = document.getElementById("editCategory").value;
      const catObj = baseData.categories.find((c) => c.id === catId);
      const mediaUrl = document.getElementById("editMediaUrl").value.trim() || "assets/images/cinema-still.jpg";

      const isVideo =
        uploadedMediaType === "video" || /\.(mp4|webm|mov|m4v)(\?|$)/i.test(mediaUrl);

      const newEntry = {
        id:
          selectedId !== "__new__"
            ? selectedId
            : `project-${Date.now().toString(36)}`,
        title: document.getElementById("editTitle").value.trim().toUpperCase(),
        category: catId,
        categoryLabel: catObj ? catObj.label : "Cinematic Edits",
        year: document.getElementById("editYear").value.trim() || "2026",
        duration: document.getElementById("editDuration").value.trim() || "NEW",
        role: document.getElementById("editRole").value.trim().toUpperCase() || "CREATIVE DIRECTION",
        tools: ["Premiere Pro", "After Effects"],
        mediaType: isVideo ? "video" : "image",
        mediaSrc: mediaUrl,
        thumbnail: isVideo ? "assets/images/cinema-still.jpg" : mediaUrl,
        externalUrl: document.getElementById("editExternalUrl").value.trim() || "#contact",
        description:
          document.getElementById("editDescription").value.trim() ||
          "Custom project entry added via portfolio studio.",
        isPlaceholder: false
      };

      if (selectedId !== "__new__") {
        const idx = state.projects.findIndex((p) => p.id === selectedId);
        if (idx >= 0) state.projects[idx] = newEntry;
      } else {
        state.projects.unshift(newEntry);
      }

      uploadedBlobUrl = null;
      uploadedMediaType = null;

      try {
        // Persist non-blob projects
        if (!newEntry.mediaSrc.startsWith("blob:")) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state.projects));
        }
      } catch (_) {}

      state.activeCategory = "all";
      state.activeProjectId = newEntry.id;
      renderCategoryFilters();
      renderProjects();
      populateEditorSelect();
      document.getElementById("editorFeedback").textContent = "PROJECT SAVED TO LIVE PORTFOLIO PREVIEW.";
    });

    document.getElementById("exportJsonBtn").addEventListener("click", () => {
      const jsonText = JSON.stringify(state.projects, null, 2);
      navigator.clipboard?.writeText(jsonText).catch(() => {});
      document.getElementById("editorFeedback").textContent =
        "COPIED PROJECTS JSON TO CLIPBOARD — PASTE INTO data/portfolio-data.js.";
    });

    document.getElementById("resetDataBtn").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      state.projects = structuredClone(baseData.projects);
      renderProjects();
      populateEditorSelect();
      fillEditorForm("__new__");
      document.getElementById("editorFeedback").textContent = "RESTORED DEFAULT PLACEHOLDERS.";
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && editorDrawer.classList.contains("open")) {
        closeEditorDrawer();
      }
    });
  }

  /* ========================================================================
     INIT ALL MODULES
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    initCursor();
    initNavigation();
    initHeroMedia();
    renderSkills();
    renderCategoryFilters();
    renderProjects();
    initLightbox();
    initUrbanEdge();
    renderPhilosophy();
    renderContactAndFooter();
    initEditorDrawer();
  });
})();
