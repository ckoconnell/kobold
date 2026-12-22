/**
 * KoBold Metals Tailored Portfolio — Interactive Controller (V4)
 * Handles:
 *  1. Band 1: Act 1 Scientific Visual Proof video & chapter bar
 *  2. Band 2: Act 2 Strategy 5-Beat interactive preview stage
 *  3. Band 3: Fused Interactive Lab with Auto-Tour progress bar:
 *       - Tab 1 (Default): Exploded Hyperpod™ CAD + Frame-Synced OGraf SVG Callouts
 *       - Tab 2: Live Multilingual Resolve Bayesian OGraf HUD (EN / FR / FI)
 *       - Tab 3: True Drag-Pan-Zoom Interactive Copperbelt Map + 3D Flyover Lightbox
 *  4. Full-Resolution Stills + 24fps Cycles Video Lightbox
 */
document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------------
     1. UNIFIED 2-ACT HERO VIDEO & LIVING PREVIEW LOOP (OPTION 1)
     ------------------------------------------------------------------------ */
  const videoEl = document.getElementById("heroVideo");
  const previewLoopEl = document.getElementById("heroPreviewLoop");
  const overlayCta = document.getElementById("videoOverlay");
  const statusTag = document.getElementById("videoStatusTag");
  const playBtn = document.getElementById("heroPlayBtn");

  // Respect prefers-reduced-motion on the silent Hero Living Preview loop
  if (previewLoopEl && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    previewLoopEl.removeAttribute("autoplay");
    previewLoopEl.pause();
  }

  // Exact Bridge dark-to-light wipe timestamp in Teaser_DocuMaster_v4 (frame 1590 @ 24fps = 66.25s)
  const ACT2_START_SEC = 66.25;

  function getAct2Time() {
    if (videoEl && Number.isFinite(videoEl.duration) && videoEl.duration > 0 && videoEl.duration < 70) {
      return Math.floor(videoEl.duration / 2);
    }
    return ACT2_START_SEC;
  }

  function playHeroAt(seconds) {
    if (!videoEl) return;
    if (overlayCta) overlayCta.classList.add("hidden");
    if (previewLoopEl) {
      previewLoopEl.pause();
      previewLoopEl.style.display = "none";
    }
    videoEl.style.display = "block";

    const seekAndPlay = () => {
      const target = typeof seconds === "number" ? seconds : 0;
      const clamped = Number.isFinite(videoEl.duration)
        ? Math.min(Math.max(0, target), Math.max(0, videoEl.duration - 0.5))
        : target;
      try { videoEl.currentTime = clamped; } catch (_) {}
      videoEl.play().catch(() => {});
    };

    if (videoEl.readyState >= 1) {
      seekAndPlay();
    } else {
      videoEl.addEventListener("loadedmetadata", seekAndPlay, { once: true });
      videoEl.load();
    }
  }

  if (playBtn) playBtn.addEventListener("click", () => playHeroAt(0));

  document.querySelectorAll(".chapter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".chapter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const key = btn.dataset.chapter;
      if (key === "act2") {
        if (statusTag) statusTag.textContent = "ACT 02 · CONTENT & BRAND STRATEGY (1:06)";
        playHeroAt(getAct2Time());
      } else {
        if (statusTag) statusTag.textContent = "ACT 01 · CREATIVE VISION (0:00)";
        playHeroAt(0);
      }
    });
  });

  if (videoEl) {
    videoEl.addEventListener("timeupdate", () => {
      const activeKey = videoEl.currentTime >= getAct2Time() - 0.25 ? "act2" : "act1";
      document.querySelectorAll(".chapter-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.chapter === activeKey);
      });
    });
  }

  // Band 2 quick-jump pill ("Watch Act 02 in Hero Player")
  const jumpAct2Btn = document.getElementById("jumpAct2Btn");
  if (jumpAct2Btn) {
    jumpAct2Btn.addEventListener("click", () => {
      const heroSec = document.getElementById("video-showcase");
      if (heroSec) heroSec.scrollIntoView({ behavior: "smooth" });
      document.querySelectorAll(".chapter-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.chapter === "act2");
      });
      setTimeout(() => playHeroAt(getAct2Time()), 420);
    });
  }

  /* ------------------------------------------------------------------------
     1B. INTERACTIVE 3-CYCLE SOIL STRATA & BAYESIAN PROBABILITY EXPLORER
     ------------------------------------------------------------------------ */
  const soilSvg = document.getElementById("soilStrataSvg");
  if (soilSvg) {
    const SOIL_CYCLES = [
      {
        tag: "CYCLE 01 · WIDE PRIOR UNCERTAINTY",
        conf: "32% Confidence",
        kicker: "Cycle 01 · Prior Model",
        title: "Wide, flat bars = high risk.",
        desc: "Before new field data arrives, the model honestly maps everything we don't know yet: a wide subsurface ghost zone and flat probability spreads across all four physical properties.",
        cloud: { rx: 108, ry: 64, op: 0.85 },
        ore: { scale: "translate(174, 228) scale(1.26, 1.12)", op: 0.32 },
        drillOp: 0,
        labels: ["±42% SPREAD", "±38% SPREAD", "±46% SPREAD", "±40% SPREAD"],
        // 11 normalized bar heights (0..1) per histogram: wide & flat!
        bars: [
          [0.34, 0.42, 0.50, 0.56, 0.60, 0.58, 0.52, 0.48, 0.44, 0.36, 0.28],
          [0.30, 0.44, 0.52, 0.54, 0.52, 0.56, 0.48, 0.46, 0.40, 0.34, 0.26],
          [0.38, 0.46, 0.44, 0.52, 0.58, 0.54, 0.50, 0.46, 0.42, 0.38, 0.30],
          [0.32, 0.40, 0.48, 0.52, 0.50, 0.54, 0.56, 0.48, 0.44, 0.36, 0.28]
        ]
      },
      {
        tag: "CYCLE 02 · AERIAL + CORE ASSIMILATION",
        conf: "68% Confidence",
        kicker: "Cycle 02 · Information Gain",
        title: "Each new dataset pulls the curve tighter.",
        desc: "Airborne spectrometry, EM swaths, and first-pass drill core eliminate false hypotheses—collapsing the ghost zone and concentrating probability around the true mineralized horizon.",
        cloud: { rx: 70, ry: 42, op: 0.58 },
        ore: { scale: "translate(174, 228) scale(0.96, 0.88)", op: 0.66 },
        drillOp: 0.72,
        labels: ["±19% SPREAD", "±16% SPREAD", "±21% SPREAD", "±18% SPREAD"],
        bars: [
          [0.08, 0.14, 0.28, 0.54, 0.78, 0.84, 0.68, 0.42, 0.22, 0.12, 0.06],
          [0.10, 0.18, 0.34, 0.62, 0.82, 0.76, 0.54, 0.32, 0.16, 0.10, 0.06],
          [0.08, 0.12, 0.24, 0.46, 0.74, 0.86, 0.72, 0.44, 0.20, 0.10, 0.06],
          [0.10, 0.16, 0.30, 0.52, 0.76, 0.82, 0.64, 0.38, 0.18, 0.10, 0.06]
        ]
      },
      {
        tag: "CYCLE 03 · HIGH-CONFIDENCE DRILL LOCK",
        conf: "94% Confidence",
        kicker: "Cycle 03 · Decision-Grade Target",
        title: "Tall, sharp spikes = drill-ready certainty.",
        desc: "All four independent physical properties converge on one tight, high-grade orebody—maximizing capital efficiency while minimizing surface disturbance and wasted drill pads.",
        cloud: { rx: 44, ry: 28, op: 0.24 },
        ore: { scale: "translate(174, 228) scale(0.76, 0.72)", op: 0.96 },
        drillOp: 1,
        labels: ["±5% LOCKED", "±4% LOCKED", "±6% LOCKED", "±5% LOCKED"],
        bars: [
          [0.04, 0.04, 0.06, 0.14, 0.58, 1.00, 0.62, 0.16, 0.06, 0.04, 0.04],
          [0.04, 0.04, 0.08, 0.22, 0.96, 0.68, 0.20, 0.08, 0.04, 0.04, 0.04],
          [0.04, 0.04, 0.06, 0.12, 0.48, 1.00, 0.54, 0.14, 0.06, 0.04, 0.04],
          [0.04, 0.04, 0.06, 0.16, 0.64, 0.98, 0.50, 0.14, 0.06, 0.04, 0.04]
        ]
      }
    ];

    const HIST_COLORS = ["#0F2D52", "#0284C7", "#0D9488", "#C67C2B"];
    const SVG_NS = "http://www.w3.org/2000/svg";
    const histBarEls = [[], [], [], []];

    // Initialize 4 x 11 SVG histogram bars cleanly
    for (let h = 0; h < 4; h++) {
      const grp = document.getElementById("histBars" + h);
      if (!grp) continue;
      for (let b = 0; b < 11; b++) {
        const rect = document.createElementNS(SVG_NS, "rect");
        rect.setAttribute("class", "soil-hist-bar");
        rect.setAttribute("x", String(b * 24));
        rect.setAttribute("width", "18");
        rect.setAttribute("rx", "3");
        rect.setAttribute("fill", HIST_COLORS[h]);
        grp.appendChild(rect);
        histBarEls[h].push(rect);
      }
    }

    const cycleBtns = document.querySelectorAll(".soil-cycle-btn");
    const cycleSlider = document.getElementById("soilCycleSlider");
    const cloudEl = document.getElementById("soilUncertainCloud");
    const oreGrp = document.getElementById("soilOreGroup");
    const oreShape = document.getElementById("soilOreShape");
    const drillEl = document.getElementById("soilDrillRig");

    function setSoilCycle(idx) {
      const i = Math.max(0, Math.min(2, Number(idx) || 0));
      const st = SOIL_CYCLES[i];

      cycleBtns.forEach((b) => {
        const on = Number(b.dataset.cycle) === i;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", String(on));
      });
      if (cycleSlider) cycleSlider.value = String(i);

      if (cloudEl) {
        cloudEl.setAttribute("rx", String(st.cloud.rx));
        cloudEl.setAttribute("ry", String(st.cloud.ry));
        cloudEl.setAttribute("opacity", String(st.cloud.op));
      }
      if (oreGrp) oreGrp.setAttribute("transform", st.ore.scale);
      if (oreShape) oreShape.setAttribute("opacity", String(st.ore.op));
      if (drillEl) drillEl.setAttribute("opacity", String(st.drillOp));

      const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
      setTxt("soilCycleTag", st.tag);
      setTxt("soilConfPill", st.conf);
      setTxt("soilStateKicker", st.kicker);
      setTxt("soilStateTitle", st.title);
      setTxt("soilStateDesc", st.desc);

      const maxBarH = 44;
      for (let h = 0; h < 4; h++) {
        setTxt("histLbl" + h, st.labels[h]);
        for (let b = 0; b < 11; b++) {
          const rect = histBarEls[h][b];
          if (!rect) continue;
          const bh = Math.max(3, Math.round(st.bars[h][b] * maxBarH));
          rect.setAttribute("y", String(maxBarH - bh));
          rect.setAttribute("height", String(bh));
          rect.setAttribute("opacity", (0.35 + st.bars[h][b] * 0.65).toFixed(2));
        }
      }
    }

    let soilIdx = 0;
    let soilAutoActive = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    let soilVisible = false;
    let soilTimer = null;

    function stopSoilAuto() {
      soilAutoActive = false;
      if (soilTimer) {
        clearTimeout(soilTimer);
        soilTimer = null;
      }
    }

    function scheduleSoilNext() {
      if (soilTimer) clearTimeout(soilTimer);
      if (!soilAutoActive || !soilVisible) return;
      const delay = soilIdx === 2 ? 4800 : 3600;
      soilTimer = setTimeout(() => {
        if (!soilAutoActive || !soilVisible) return;
        soilIdx = (soilIdx + 1) % 3;
        setSoilCycle(soilIdx);
        scheduleSoilNext();
      }, delay);
    }

    cycleBtns.forEach((b) => b.addEventListener("click", () => {
      stopSoilAuto();
      soilIdx = Number(b.dataset.cycle) || 0;
      setSoilCycle(soilIdx);
    }));
    if (cycleSlider) {
      cycleSlider.addEventListener("pointerdown", stopSoilAuto);
      cycleSlider.addEventListener("input", () => {
        stopSoilAuto();
        soilIdx = Number(cycleSlider.value) || 0;
        setSoilCycle(soilIdx);
      });
    }

    setSoilCycle(0);

    const soilBox = document.getElementById("soilCycleExplorer");
    if (soilAutoActive && "IntersectionObserver" in window && soilBox) {
      const soilIo = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          soilVisible = entry.isIntersecting;
          if (soilVisible) scheduleSoilNext();
          else if (soilTimer) { clearTimeout(soilTimer); soilTimer = null; }
        });
      }, { threshold: 0.35 });
      soilIo.observe(soilBox);
    }
  }

  /* ------------------------------------------------------------------------
     2. SINGLE-ROW VISUAL REEL SLIDER CONTROLS (BAND 4)
     ------------------------------------------------------------------------ */
  const sliderEl = document.getElementById("visualSlider");
  const prevSlideBtn = document.getElementById("sliderPrevBtn");
  const nextSlideBtn = document.getElementById("sliderNextBtn");

  if (sliderEl && prevSlideBtn && nextSlideBtn) {
    prevSlideBtn.addEventListener("click", () => {
      sliderEl.scrollBy({ left: -390, behavior: "smooth" });
    });
    nextSlideBtn.addEventListener("click", () => {
      sliderEl.scrollBy({ left: 390, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     3. INTERACTIVE LAB: SHARED STATE, TAB SWITCHER & AUTO-TOUR CONTROLLER
     ------------------------------------------------------------------------ */
  let sharedLang = "EN";
  let hud = null;
  let cadHud = null;
  let cadSyncRaf = null;
  let interactiveMap = null;

  const TAB_ORDER = ["panel-cad", "panel-bayesian", "panel-mingomba"];
  let currentTabIdx = 0;

  // Auto-Tour state (gently advances every 9.5s to signal multi-tab interactivity; pauses on any user interaction!)
  const TOUR_MS = 9500;
  let tourActive = true;
  let tourElapsed = 0;
  let tourLastTs = performance.now();
  let labVisible = false;

  const tourBtn = document.getElementById("tourToggleBtn");
  const labShell = document.getElementById("interactiveLabShell");
  const tabBtns = document.querySelectorAll(".lab-tab-btn");
  const tabPanels = document.querySelectorAll(".lab-panel");
  const cadVideo = document.getElementById("cadVideo");

  function pauseTour() {
    if (!tourActive) return;
    tourActive = false;
    if (tourBtn) tourBtn.textContent = "Resume Tour";
    document.querySelectorAll(".tab-progress-fill").forEach((el) => { el.style.width = "0%"; });
  }

  function resumeTour() {
    tourActive = true;
    tourElapsed = 0;
    tourLastTs = performance.now();
    if (tourBtn) tourBtn.textContent = "Pause Tour";
  }

  if (tourBtn) {
    tourBtn.addEventListener("click", () => {
      if (tourActive) pauseTour();
      else resumeTour();
    });
  }

  function triggerCadSyncPlayback() {
    if (!cadVideo || !cadHud) return;
    if (cadSyncRaf) cancelAnimationFrame(cadSyncRaf);
    cadVideo.currentTime = 0;
    cadHud.goToTime({ timestamp: 0 });
    cadVideo.play().catch(() => {
      cadHud.playAction();
    });
    const syncLoop = () => {
      if (!cadVideo.paused && !cadVideo.ended) {
        cadHud.goToTime({ timestamp: cadVideo.currentTime * 1000 });
        cadSyncRaf = requestAnimationFrame(syncLoop);
      } else if (cadVideo.ended) {
        cadHud.goToTime({ timestamp: 5000 });
      }
    };
    cadSyncRaf = requestAnimationFrame(syncLoop);
  }

  function activateTab(targetId) {
    currentTabIdx = Math.max(0, TAB_ORDER.indexOf(targetId));
    tourElapsed = 0;

    tabBtns.forEach((b) => {
      const isOn = b.dataset.tab === targetId;
      b.classList.toggle("active", isOn);
      b.setAttribute("aria-selected", String(isOn));
      const fill = b.querySelector(".tab-progress-fill");
      if (fill && !isOn) fill.style.width = "0%";
    });
    tabPanels.forEach((p) => p.classList.toggle("active", p.id === targetId));

    if (targetId === "panel-cad") {
      triggerCadSyncPlayback();
    } else if (cadVideo && !cadVideo.paused) {
      cadVideo.pause();
    }
    if (targetId === "panel-bayesian" && hud) {
      hud.playAction();
    }
    if (targetId === "panel-mingomba" && interactiveMap) {
      requestAnimationFrame(() => interactiveMap.render());
    }
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      pauseTour();
      activateTab(btn.dataset.tab);
    });
  });

  // Pause auto-tour immediately when user clicks inside any inspector panel
  document.querySelectorAll(".inspector-panel").forEach((panel) => {
    panel.addEventListener("pointerdown", () => pauseTour());
  });

  // Only tick Auto-Tour while the Interactive Lab is visible in the viewport!
  if ("IntersectionObserver" in window && labShell) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        labVisible = entry.isIntersecting;
        if (labVisible && currentTabIdx === 0 && cadVideo && cadVideo.paused && cadVideo.currentTime === 0) {
          triggerCadSyncPlayback();
        }
      });
    }, { threshold: 0.25 });
    io.observe(labShell);
  } else {
    labVisible = true;
  }

  function tourLoop(now) {
    const dt = now - tourLastTs;
    tourLastTs = now;
    if (tourActive && labVisible) {
      tourElapsed += dt;
      const pct = Math.min(100, (tourElapsed / TOUR_MS) * 100);
      const activeBtn = tabBtns[currentTabIdx];
      if (activeBtn) {
        const fill = activeBtn.querySelector(".tab-progress-fill");
        if (fill) fill.style.width = pct.toFixed(1) + "%";
      }
      if (tourElapsed >= TOUR_MS) {
        const nextId = TAB_ORDER[(currentTabIdx + 1) % TAB_ORDER.length];
        activateTab(nextId);
      }
    }
    requestAnimationFrame(tourLoop);
  }
  requestAnimationFrame(tourLoop);

  /* ------------------------------------------------------------------------
     4. TAB 1 (DEFAULT): EXPLODED HYPERPOD CAD + SYNCED OGRAF CALLOUTS
     ------------------------------------------------------------------------ */
  const cadState = { language: "EN", showHeader: true };
  const cadMount = document.getElementById("ografCadMount");
  if (cadMount && customElements.get("kobold-cad-annotations")) {
    cadHud = document.createElement("kobold-cad-annotations");
    cadMount.appendChild(cadHud);
    cadHud.load({ data: cadState });

    const playCadBtn = document.getElementById("playCadSyncBtn");
    if (playCadBtn) {
      playCadBtn.addEventListener("click", () => {
        pauseTour();
        triggerCadSyncPlayback();
      });
    }

    document.querySelectorAll("#cadHeaderGroup .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        pauseTour();
        document.querySelectorAll("#cadHeaderGroup .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        cadState.showHeader = btn.dataset.hdr === "on";
        cadHud.updateAction({ data: cadState });
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. TAB 2: MULTILINGUAL BAYESIAN RESOLVE OGRAF HUD
     ------------------------------------------------------------------------ */
  const hudState = {
    language: "EN",
    stage: "HYPERPOD_DRILL",
    showLowerThird: false,
    speakerName: "Chris O'Connell",
    speakerTitle: "SCIENCE MEDIA PRODUCER · CREATIVE VISION"
  };

  const STAGE_RENDERS = {
    PRIOR: "./assets/renders/poc_f001_prior.png",
    HYPERPOD_DRILL: "./assets/renders/poc_f060_drilling.png",
    POSTERIOR_MINE: "./assets/renders/poc_f120_posterior_mine.png"
  };

  const SPEAKERS = {
    CHRIS: { name: "Chris O'Connell", title: "SCIENCE MEDIA PRODUCER · PORTFOLIO" },
    FIELD: { name: "Dr. Sitwala Mulonda", title: "GEOLOGY MANAGER · MINGOMBA, ZAMBIA" }
  };

  const ografMount = document.getElementById("ografMount");
  const bgRender = document.getElementById("ografBgRender");

  if (ografMount && customElements.get("kobold-telemetry-hud")) {
    hud = document.createElement("kobold-telemetry-hud");
    ografMount.appendChild(hud);
    hud.load({ data: hudState });

    function bindGroup(groupId, onSelect) {
      const grp = document.getElementById(groupId);
      if (!grp) return;
      grp.querySelectorAll(".seg-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          pauseTour();
          grp.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          onSelect(btn);
        });
      });
    }

    bindGroup("stageGroup", (btn) => {
      hudState.stage = btn.dataset.stage;
      if (bgRender && STAGE_RENDERS[hudState.stage]) bgRender.src = STAGE_RENDERS[hudState.stage];
      hud.updateAction({ data: hudState });
      hud.playAction();
    });

    bindGroup("ltGroup", (btn) => {
      const mode = btn.dataset.lt;
      if (mode === "OFF") {
        hudState.showLowerThird = false;
      } else {
        hudState.showLowerThird = true;
        hudState.speakerName = SPEAKERS[mode].name;
        hudState.speakerTitle = SPEAKERS[mode].title;
      }
      hud.updateAction({ data: hudState });
    });

    const replayBtn = document.getElementById("replayHudBtn");
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        pauseTour();
        hud.playAction();
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. TAB 3: INTERACTIVE CLICK-DRAG-ZOOM COPPERBELT MAP
     ------------------------------------------------------------------------ */
  const MAP_COPY = {
    EN: {
      sites: {
        mingomba: {
          coords: "12°16′28″S · 27°50′21″E · ZCCM-IH JOINT PARTNER",
          name: "Mingomba High-Grade Copper Deposit",
          desc: "KoBold's flagship discovery—fast-tracked from AI-guided drilling into full-scale underground mine development using KoBoMine™.",
          stat: "$200M+ Local Investment · 550+ Zambian Team · 300k t/yr Target"
        },
        kasumbalesa: {
          coords: "12°14′55″S · 27°48′04″E · ZAMBIA–DRC BORDER GATEWAY",
          name: "Kasumbalesa Border & DRC Expansion",
          desc: "Sits ~5 km NW of Mingomba right on the official Zambia–DRC border—linking KoBold's Zambian flagship toward its 2026 DRC exploration program and Université de Lubumbashi partnership.",
          stat: "2026 DRC Launch · TerraShed® Multilingual Archives"
        },
        lubambe: {
          coords: "12°14′19″S · 27°50′53″E · ELEVATION 1,389m SRTM",
          name: "Lubambe / Konkola North Structural Trend",
          desc: "Mingomba lies directly along the deep stratiform copper-sulfide structural corridor bridging Konkola North/Lubambe and Konkola.",
          stat: "Sediment-Hosted Copperbelt Ore Shale · Deep High-Grade Ribbon"
        },
        konkola: {
          coords: "12°20′42″S · 27°48′43″E · CHILILABOMBWE DISTRICT",
          name: "Konkola & Chililabombwe Mining Hub",
          desc: "Established Copperbelt mining district providing experienced underground talent, local suppliers, power, and transport infrastructure.",
          stat: "Established District Workforce · Local Supplier Ecosystem"
        },
        kafue: {
          coords: "12°24′S · 27°45′E · KAFUE RIVER WATERSHED",
          name: "Kafue River Ecological & Community Basin",
          desc: "Major watershed winding across the southwest edge of the district—central to environmental stewardship, water management, and local community trust.",
          stat: "Environmental Context · Responsible Mine Development"
        }
      }
    },
    FR: {
      sites: {
        mingomba: {
          coords: "12°16′28″S · 27°50′21″E · PARTENARIAT ZCCM-IH",
          name: "Gisement à Haute Teneur de Mingomba",
          desc: "Découverte phare de KoBold—passée du forage guidé par l'IA au développement minier souterrain optimisé par KoBoMine™.",
          stat: "200 M$+ Investis · 550+ Talents Zambiens · Objectif 300k t/an"
        },
        kasumbalesa: {
          coords: "12°14′55″S · 27°48′04″E · FRONTIÈRE ZAMBIE–RDC",
          name: "Kasumbalesa & Expansion en RDC (2026)",
          desc: "Situé à ~5 km au nord-ouest de Mingomba sur la frontière officielle Zambie–RDC, reliant le projet vers l'Université de Lubumbashi.",
          stat: "Lancement RDC 2026 · Archives Multilingues TerraShed®"
        },
        lubambe: {
          coords: "12°14′19″S · 27°50′53″E · ALTITUDE 1 389 m SRTM",
          name: "Corridor Lubambe / Konkola Nord",
          desc: "Mingomba s'inscrit directement dans le corridor sulfuré cuprifère stratiforme reliant Konkola Nord/Lubambe et Konkola.",
          stat: "Shale Cuprifère Stratiforme · Haute Teneur en Profondeur"
        },
        konkola: {
          coords: "12°20′42″S · 27°48′43″E · DISTRICT DE CHILILABOMBWE",
          name: "District Minier de Konkola & Chililabombwe",
          desc: "District minier historique offrant une main-d'œuvre souterraine expérimentée, des fournisseurs locaux et un accès logistique direct.",
          stat: "Main-d'Œuvre Qualifiée · Écosystème Fournisseurs Locaux"
        },
        kafue: {
          coords: "12°24′S · 27°45′E · BASSIN DE LA RIVIÈRE KAFUE",
          name: "Bassin Hydrographique de la Kafue",
          desc: "Bassin majeur au sud-ouest du district—essentiel à la gestion environnementale et à la confiance des communautés locales.",
          stat: "Contexte Environnemental · Développement Minier Responsable"
        }
      }
    },
    FI: {
      sites: {
        mingomba: {
          coords: "12°16′28″S · 27°50′21″E · ZCCM-IH YHTEISTYÖ",
          name: "Mingomban Korkeapitoinen Kupariesiintymä",
          desc: "KoBoldin läpimurtolöytö—tekoälyohjatusta kairauksesta täyden mittakaavan maanalaiseen kaivossuunnitteluun KoBoMine™-alustalla.",
          stat: "$200M+ Paikallinen Panos · 550+ Asiantuntijaa · 300k t/v Tavoite"
        },
        kasumbalesa: {
          coords: "12°14′55″S · 27°48′04″E · SAMBIA–KDT-RAJAKÄYTÄVÄ",
          name: "Kasumbalesan Raja & KDT:n Ohjelma (2026)",
          desc: "Sijaitsee ~5 km Mingombasta luoteeseen virallisella Sambia–KDT-rajalla, yhdistäen alueen vuoden 2026 KDT-ohjelmaan.",
          stat: "2026 KDT-Avaus · TerraShed® Monikieliset Arkistot"
        },
        lubambe: {
          coords: "12°14′19″S · 27°50′53″E · KORKEUS 1 389 m SRTM",
          name: "Lubamben / Pohjois-Konkolan Vyöhyke",
          desc: "Mingomba sijaitsee suoraan syvällä kerrostuneessa kuparisulfidivyöhykkeessä Lubamben ja Konkolan välissä.",
          stat: "Kerrostunut Kupariliuske · Korkeapitoinen Malmio"
        },
        konkola: {
          coords: "12°20′42″S · 27°48′43″E · CHILILABOMBWEN ALUE",
          name: "Konkolan & Chililabombwen Kaivosalue",
          desc: "Vakiintunut kuparivyöhykkeen kaivosyhteisö, joka tarjoaa kokenutta osaamista, paikallisia toimittajia ja liikenneyhteydet.",
          stat: "Kokenut Työvoima · Paikallinen Arvoketju"
        },
        kafue: {
          coords: "12°24′S · 27°45′E · KAFUE-JOEN VALUMA-ALUE",
          name: "Kafue-joen Ympäristö- ja Vesistöalue",
          desc: "Keskeinen vesistöalue alueen lounaislaidalla—avainasemassa ympäristövastuussa ja paikallisyhteisön luottamuksessa.",
          stat: "Ympäristökonteksti · Vastuullinen Kaivossuunnittelu"
        }
      }
    }
  };

  let currentMapSite = "mingomba";
  const mapSiteBtns = document.querySelectorAll("#mapSiteGroup .seg-btn");

  function renderMapDossier() {
    const loc = MAP_COPY[sharedLang] || MAP_COPY.EN;
    const site = loc.sites[currentMapSite] || loc.sites.mingomba;
    const set = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    set("dossierCoords", site.coords);
    set("dossierName", site.name);
    set("dossierDesc", site.desc);
    set("dossierStat", site.stat);
    mapSiteBtns.forEach((b) => b.classList.toggle("active", b.dataset.site === currentMapSite));
  }

  const mapMount = document.getElementById("interactiveMapMount");
  if (mapMount && window.KoBoldInteractiveMap) {
    interactiveMap = new window.KoBoldInteractiveMap(mapMount, {
      onSelectSite: (siteId) => {
        currentMapSite = siteId;
        renderMapDossier();
      },
      onInteract: () => pauseTour()
    });
  }

  mapSiteBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      pauseTour();
      currentMapSite = btn.dataset.site;
      renderMapDossier();
      if (interactiveMap) interactiveMap.focusSite(currentMapSite, true);
    });
  });

  renderMapDossier();

  /* ------------------------------------------------------------------------
     7. CROSS-TAB SYNCED LANGUAGE SWITCHING (EN / FR / FI)
     ------------------------------------------------------------------------ */
  function setSharedLanguage(lang) {
    sharedLang = lang;
    hudState.language = lang;
    cadState.language = lang;

    document.querySelectorAll(".js-sync-lang .seg-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
    renderMapDossier();
    if (hud) hud.updateAction({ data: hudState });
    if (cadHud) cadHud.updateAction({ data: cadState });
  }

  document.querySelectorAll(".js-sync-lang .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      pauseTour();
      setSharedLanguage(btn.dataset.lang);
    });
  });

  /* ------------------------------------------------------------------------
     8. FULL-RES STILLS & 24FPS CYCLES VIDEO LIGHTBOX
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("cyclesLightbox");
  const lbImg = document.getElementById("lbImg");
  const lbVideo = document.getElementById("lbVideo");
  const lbTitle = document.getElementById("lbTitle");
  const lbClose = document.getElementById("lbClose");

  function openLightbox({ imgSrc, videoSrc, caption }) {
    if (!lightbox) return;
    lbTitle.textContent = caption || "VISUAL STUDY PREVIEW";
    if (videoSrc) {
      lbImg.style.display = "none";
      lbVideo.style.display = "block";
      lbVideo.src = videoSrc;
      lbVideo.currentTime = 0;
      lbVideo.play().catch(() => {});
    } else {
      lbVideo.pause();
      lbVideo.removeAttribute("src");
      lbVideo.style.display = "none";
      lbImg.style.display = "block";
      lbImg.src = imgSrc;
    }
    lightbox.classList.add("open");
  }

  document.querySelectorAll(".js-lightbox-trigger, .cycles-card").forEach((card) => {
    card.addEventListener("click", () => {
      if (!card.dataset.fullsrc && !card.dataset.video) return;
      openLightbox({
        imgSrc: card.dataset.fullsrc,
        videoSrc: card.dataset.video,
        caption: card.dataset.caption
      });
    });
  });

  const mapLbBtn = document.getElementById("mapLightboxBtn");
  if (mapLbBtn) {
    mapLbBtn.addEventListener("click", () => {
      pauseTour();
      openLightbox({
        imgSrc: "./assets/renders/mingomba_map_regional.png",
        videoSrc: "./assets/clips/08_mingomba_map_flyover.mp4",
        caption: "SCENE 08 // MINGOMBA 3D AERIAL FLYOVER — REAL SATELLITE & ELEVATION CONTEXT"
      });
    });
  }

  function closeLb() {
    lightbox.classList.remove("open");
    if (lbVideo) {
      lbVideo.pause();
      lbVideo.removeAttribute("src");
    }
  }
  if (lbClose) lbClose.addEventListener("click", closeLb);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLb();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLb();
  });
});
