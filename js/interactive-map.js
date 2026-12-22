/**
 * KoBold Metals — Interactive Real-Data Mingomba Copperbelt Map
 * Zero-framework, offline/file://-safe pan + zoom + animated fly-to waypoints
 * Built on real 4K Esri World Imagery + 30m SRTM Hillshade + GeoBoundaries ZM-DRC Border
 */
(function () {
  const BORDER_PTS = [
    [1033.9, 710.0], [1026.2, 677.6], [1020.6, 653.8], [1007.2, 628.4],
    [982.4, 608.9], [954.0, 612.7], [940.6, 603.1], [922.4, 596.4],
    [913.6, 590.6], [890.0, 581.3], [848.8, 559.4], [766.8, 500.3],
    [742.1, 456.1], [733.0, 439.2], [730.4, 429.0], [707.7, 392.9],
    [692.6, 385.6], [664.7, 381.3], [621.8, 370.2], [523.9, 360.0],
    [512.3, 357.4], [476.4, 344.3], [440.6, 339.9], [417.0, 340.8],
    [396.5, 347.2], [383.4, 365.8], [367.5, 395.5], [356.1, 402.5],
    [334.5, 412.1], [317.7, 425.8], [299.2, 440.6], [289.0, 449.7],
    [272.2, 466.3], [264.2, 472.4], [258.2, 477.3], [222.7, 492.5],
    [207.6, 491.9], [192.0, 489.8], [165.0, 484.3], [164.7, 484.5],
    [111.8, 479.5], [-46.6, 471.4]
  ];

  // Coordinates in 0..1000 normalized map space (x: West->East, y: North->South)
  const WAYPOINTS = [
    { id: "mingomba",    x: 437.1, y: 434.0, label: "Mingomba Deposit", flagship: true,  zoom: 2.25 },
    { id: "kasumbalesa", x: 328.4, y: 358.6, label: "Kasumbalesa · DRC", flagship: false, zoom: 2.35 },
    { id: "lubambe",     x: 462.1, y: 329.5, label: "Lubambe North",     flagship: false, zoom: 2.30 },
    { id: "konkola",     x: 359.7, y: 639.6, label: "Konkola · Chililabombwe", flagship: false, zoom: 2.20 },
    { id: "kafue",       x: 215.0, y: 835.0, label: "Kafue River Basin", flagship: false, zoom: 2.15 }
  ];

  class KoBoldInteractiveMap {
    constructor(mountEl, options) {
      this.mountEl = mountEl;
      this.onSelectSite = (options && options.onSelectSite) || function () {};
      this.onInteract = (options && options.onInteract) || function () {};

      this.zoom = 1.35;
      this.minZoom = 1.0;
      this.maxZoom = 3.6;
      // Map center in 0..1000 space (starts centered cleanly around Mingomba + border + Konkola)
      this.cx = 415;
      this.cy = 485;
      this.activeId = "mingomba";

      this.dragging = false;
      this.dragMoved = false;
      this.lastX = 0;
      this.lastY = 0;
      this.animRaf = null;
      this.hasInteracted = false;

      this._buildDOM();
      this._bindEvents();
      this.render();
    }

    _buildDOM() {
      this.mountEl.innerHTML = "";
      this.mountEl.classList.add("imap-viewport");

      // Transformable square map world (1000x1000 logical coordinate space)
      this.world = document.createElement("div");
      this.world.className = "imap-world";

      this.img = document.createElement("img");
      this.img.className = "imap-base-img";
      this.img.src = "./assets/geo/mingomba_sat_interactive.jpg";
      this.img.alt = "Interactive 38km satellite and SRTM relief map of Mingomba Copperbelt, Zambia";
      this.img.draggable = false;
      this.world.appendChild(this.img);

      // Crisp SVG vector overlay: exact Zambia-DRC border + Mingomba concentric halo + territory names
      const svgNS = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("viewBox", "0 0 1000 1000");
      svg.setAttribute("class", "imap-svg");

      const ptsStr = BORDER_PTS.map((p) => p[0] + "," + p[1]).join(" ");

      // Soft dark halo beneath white border dash for effortless legibility on bright terrain
      const borderShadow = document.createElementNS(svgNS, "polyline");
      borderShadow.setAttribute("points", ptsStr);
      borderShadow.setAttribute("fill", "none");
      borderShadow.setAttribute("stroke", "rgba(6, 10, 18, 0.55)");
      borderShadow.setAttribute("stroke-width", "5.5");
      borderShadow.setAttribute("stroke-dasharray", "12 9");
      svg.appendChild(borderShadow);

      const borderLine = document.createElementNS(svgNS, "polyline");
      borderLine.setAttribute("points", ptsStr);
      borderLine.setAttribute("fill", "none");
      borderLine.setAttribute("stroke", "rgba(255, 255, 255, 0.92)");
      borderLine.setAttribute("stroke-width", "2.6");
      borderLine.setAttribute("stroke-dasharray", "12 9");
      svg.appendChild(borderLine);

      // Mingomba mineralized trend ellipses (centered at 437.1, 434.0)
      [
        { rx: 22, ry: 30, stroke: "rgba(45, 212, 191, 0.94)", w: 2.2 },
        { rx: 48, ry: 64, stroke: "rgba(45, 212, 191, 0.48)", w: 1.5 }
      ].forEach((r) => {
        const el = document.createElementNS(svgNS, "ellipse");
        el.setAttribute("cx", "437.1");
        el.setAttribute("cy", "434.0");
        el.setAttribute("rx", String(r.rx));
        el.setAttribute("ry", String(r.ry));
        el.setAttribute("transform", "rotate(-16 437.1 434.0)");
        el.setAttribute("fill", "rgba(45, 212, 191, 0.10)");
        el.setAttribute("stroke", r.stroke);
        el.setAttribute("stroke-width", String(r.w));
        svg.appendChild(el);
      });

      // Subtle geographic country labels cleanly placed away from pins
      const lblDrc = document.createElementNS(svgNS, "text");
      lblDrc.setAttribute("x", "620");
      lblDrc.setAttribute("y", "265");
      lblDrc.setAttribute("class", "imap-country-lbl");
      lblDrc.textContent = "DR CONGO · HAUT-KATANGA";
      svg.appendChild(lblDrc);

      const lblZm = document.createElementNS(svgNS, "text");
      lblZm.setAttribute("x", "605");
      lblZm.setAttribute("y", "565");
      lblZm.setAttribute("class", "imap-country-lbl");
      lblZm.textContent = "ZAMBIA · COPPERBELT PROVINCE";
      svg.appendChild(lblZm);

      this.world.appendChild(svg);

      // Interactive Waypoint Markers (positioned in 0..1000 space, counter-scaled on zoom!)
      this.markerLayer = document.createElement("div");
      this.markerLayer.className = "imap-markers";
      this.markerNodes = {};

      WAYPOINTS.forEach((wp) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "imap-pin" + (wp.flagship ? " flagship" : "") + (wp.id === this.activeId ? " active" : "");
        btn.dataset.site = wp.id;
        btn.style.left = (wp.x / 10) + "%";
        btn.style.top = (wp.y / 10) + "%";
        btn.innerHTML =
          '<span class="imap-pin-dot"></span>' +
          '<span class="imap-pin-label">' + wp.label + "</span>";
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (this.dragMoved) return;
          this._markInteracted();
          this.focusSite(wp.id, true);
        });
        this.markerLayer.appendChild(btn);
        this.markerNodes[wp.id] = btn;
      });
      this.world.appendChild(this.markerLayer);
      this.mountEl.appendChild(this.world);

      // Floating Chrome: Interaction Hint + Zoom Controls + Dynamic Scale Bar
      this.hintPill = document.createElement("div");
      this.hintPill.className = "imap-hint";
      this.hintPill.innerHTML = "<span>✥ Drag to pan · Scroll to zoom · Click pins</span>";
      this.mountEl.appendChild(this.hintPill);

      const controls = document.createElement("div");
      controls.className = "imap-controls";
      controls.innerHTML =
        '<button type="button" class="imap-ctrl-btn" data-act="in" title="Zoom In">+</button>' +
        '<button type="button" class="imap-ctrl-btn" data-act="out" title="Zoom Out">−</button>' +
        '<button type="button" class="imap-ctrl-btn imap-ctrl-reset" data-act="reset" title="Reset Overview">Reset</button>';
      controls.addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        e.stopPropagation();
        this._markInteracted();
        const act = b.dataset.act;
        if (act === "in") this.animateTo(this.cx, this.cy, Math.min(this.maxZoom, this.zoom * 1.4), 280);
        if (act === "out") this.animateTo(this.cx, this.cy, Math.max(this.minZoom, this.zoom / 1.4), 280);
        if (act === "reset") this.animateTo(415, 485, 1.35, 450);
      });
      this.mountEl.appendChild(controls);

      const bottomBar = document.createElement("div");
      bottomBar.className = "imap-scale-bar";
      bottomBar.innerHTML =
        '<div class="imap-scale-tick"><span id="imapScaleText">5 km</span><span class="imap-scale-line" id="imapScaleLine"></span></div>' +
        '<div class="imap-attribution">38 × 38 km · Esri Satellite + 30m SRTM Hillshade · GeoBoundaries Border</div>';
      this.mountEl.appendChild(bottomBar);
      this.scaleLineEl = bottomBar.querySelector("#imapScaleLine");
      this.scaleTextEl = bottomBar.querySelector("#imapScaleText");
    }

    _markInteracted() {
      if (!this.hasInteracted) {
        this.hasInteracted = true;
        if (this.hintPill) this.hintPill.classList.add("dimmed");
      }
      this.onInteract();
    }

    _bindEvents() {
      const vp = this.mountEl;

      const onPointerDown = (clientX, clientY) => {
        if (this.animRaf) cancelAnimationFrame(this.animRaf);
        this.dragging = true;
        this.dragMoved = false;
        this.lastX = clientX;
        this.lastY = clientY;
        vp.classList.add("grabbing");
      };

      const onPointerMove = (clientX, clientY) => {
        if (!this.dragging) return;
        const dx = clientX - this.lastX;
        const dy = clientY - this.lastY;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
          this.dragMoved = true;
          this._markInteracted();
        }
        this.lastX = clientX;
        this.lastY = clientY;

        const basePx = this._worldPixelSize();
        this.cx -= (dx / basePx) * 1000;
        this.cy -= (dy / basePx) * 1000;
        this._clampCenter();
        this.render();
      };

      const onPointerUp = () => {
        this.dragging = false;
        vp.classList.remove("grabbing");
        setTimeout(() => { this.dragMoved = false; }, 20);
      };

      vp.addEventListener("mousedown", (e) => {
        if (e.target.closest(".imap-controls")) return;
        e.preventDefault();
        onPointerDown(e.clientX, e.clientY);
      });
      window.addEventListener("mousemove", (e) => onPointerMove(e.clientX, e.clientY));
      window.addEventListener("mouseup", onPointerUp);

      vp.addEventListener("touchstart", (e) => {
        if (e.target.closest(".imap-controls") || e.touches.length !== 1) return;
        onPointerDown(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      vp.addEventListener("touchmove", (e) => {
        if (!this.dragging || e.touches.length !== 1) return;
        e.preventDefault();
        onPointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: false });
      vp.addEventListener("touchend", onPointerUp);

      vp.addEventListener("wheel", (e) => {
        e.preventDefault();
        this._markInteracted();
        if (this.animRaf) cancelAnimationFrame(this.animRaf);
        const factor = e.deltaY < 0 ? 1.16 : 1 / 1.16;
        const newZoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.zoom * factor));
        if (newZoom === this.zoom) return;

        // Zoom smoothly toward mouse cursor position
        const rect = vp.getBoundingClientRect();
        const mx = e.clientX - rect.left - rect.width / 2;
        const my = e.clientY - rect.top - rect.height / 2;
        const oldPx = this._worldPixelSize();
        const mapX = this.cx + (mx / oldPx) * 1000;
        const mapY = this.cy + (my / oldPx) * 1000;

        this.zoom = newZoom;
        const newPx = this._worldPixelSize();
        this.cx = mapX - (mx / newPx) * 1000;
        this.cy = mapY - (my / newPx) * 1000;
        this._clampCenter();
        this.render();
      }, { passive: false });

      window.addEventListener("resize", () => {
        this._clampCenter();
        this.render();
      });
    }

    _worldPixelSize() {
      const w = this.mountEl.clientWidth || 800;
      const h = this.mountEl.clientHeight || 480;
      return Math.max(w, h) * this.zoom;
    }

    _clampCenter() {
      const w = this.mountEl.clientWidth || 800;
      const h = this.mountEl.clientHeight || 480;
      const px = this._worldPixelSize();
      const halfSpanX = (w / 2 / px) * 1000;
      const halfSpanY = (h / 2 / px) * 1000;
      this.cx = Math.max(halfSpanX, Math.min(1000 - halfSpanX, this.cx));
      this.cy = Math.max(halfSpanY, Math.min(1000 - halfSpanY, this.cy));
    }

    animateTo(targetCx, targetCy, targetZoom, durationMs) {
      if (this.animRaf) cancelAnimationFrame(this.animRaf);
      const startCx = this.cx;
      const startCy = this.cy;
      const startZoom = this.zoom;
      const t0 = performance.now();
      const dur = durationMs || 520;

      const step = (now) => {
        const u = Math.min(1, (now - t0) / dur);
        const ease = 1 - Math.pow(1 - u, 3);
        this.cx = startCx + (targetCx - startCx) * ease;
        this.cy = startCy + (targetCy - startCy) * ease;
        this.zoom = startZoom + (targetZoom - startZoom) * ease;
        this._clampCenter();
        this.render();
        if (u < 1) this.animRaf = requestAnimationFrame(step);
      };
      this.animRaf = requestAnimationFrame(step);
    }

    focusSite(siteId, animate) {
      const wp = WAYPOINTS.find((w) => w.id === siteId) || WAYPOINTS[0];
      this.activeId = wp.id;
      Object.keys(this.markerNodes).forEach((k) => {
        this.markerNodes[k].classList.toggle("active", k === wp.id);
      });
      if (animate) {
        this.animateTo(wp.x, wp.y, wp.zoom, 580);
      } else {
        this.cx = wp.x;
        this.cy = wp.y;
        this.zoom = wp.zoom;
        this._clampCenter();
        this.render();
      }
      this.onSelectSite(wp.id);
    }

    resetView() {
      this.animateTo(415, 485, 1.35, 500);
    }

    render() {
      const w = this.mountEl.clientWidth || 800;
      const h = this.mountEl.clientHeight || 480;
      const px = this._worldPixelSize();

      const tx = w / 2 - (this.cx / 1000) * px;
      const ty = h / 2 - (this.cy / 1000) * px;

      this.world.style.width = px + "px";
      this.world.style.height = px + "px";
      this.world.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;

      // Dynamic scale bar (38.24 km across full world pixel width)
      if (this.scaleLineEl && this.scaleTextEl) {
        const kmPerPx = 38.24 / px;
        const targetKm = this.zoom > 2.2 ? 2 : this.zoom > 1.4 ? 5 : 10;
        const barPx = Math.round(targetKm / kmPerPx);
        this.scaleLineEl.style.width = Math.max(28, Math.min(140, barPx)) + "px";
        this.scaleTextEl.textContent = targetKm + " km";
      }
    }
  }

  window.KoBoldInteractiveMap = KoBoldInteractiveMap;
})();
