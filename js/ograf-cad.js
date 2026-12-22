/**
 * KoBold Metals — Exploded CAD Annotations (Web Runtime Mirror of Resolve OGraf v1)
 * Identical Shadow DOM, Vectary-inspired dark-ink editorial typography, and
 * animated SVG elbow leader lines as ograf/kobold-cad-annotations/kobold-cad-annotations.mjs.
 * Syncs frame-accurately with 06_hyperpod_exploded_cad.mp4 via goToTime({ timestamp }).
 */
(function () {
  const COPY = {
    EN: {
      eyebrow: "PROPRIETARY HARDWARE // HYPERPOD™",
      title: "Multi-sensor airborne architecture.",
      sub: "10× FASTER TURNAROUND THAN COMMERCIAL SATELLITES",
      pins: [
        { id: "p1", code: "01", title: "Composite Airframe & Pylon", detail: "Aerodynamic ribbed cowl with aircraft hardpoint mount" },
        { id: "p2", code: "02", title: "Onboard Edge Compute Core", detail: "Real-time telemetry storage, copper heatpipes & inference PCB" },
        { id: "p3", code: "03", title: "CNC Aluminum Chassis", detail: "Shock-isolated structural frame with precision bushings" },
        { id: "p4", code: "04", title: "Triple-Aperture Sensor Bay", detail: "Optical camera, imaging spectrometer & airborne LiDAR" }
      ]
    },
    FR: {
      eyebrow: "MATÉRIEL PROPRIÉTAIRE // HYPERPOD™",
      title: "Architecture aéroportée multicapteur.",
      sub: "TRAITEMENT 10× PLUS RAPIDE QUE LES SATELLITES",
      pins: [
        { id: "p1", code: "01", title: "Carénage Composite & Pylône", detail: "Coque aérodynamique à montage sous aéronef" },
        { id: "p2", code: "02", title: "Calcul Embarqué Haute Vitesse", detail: "Stockage télémétrique, caloducs en cuivre et carte PCB" },
        { id: "p3", code: "03", title: "Châssis Aluminium CNC", detail: "Structure antivibratoire usinée de haute précision" },
        { id: "p4", code: "04", title: "Baie Optique Triple Capteur", detail: "Caméra optique, spectromètre imageur et LiDAR aéroporté" }
      ]
    },
    FI: {
      eyebrow: "OMA LAITTEISTO // HYPERPOD™",
      title: "Monisensorinen lentoarkkitehtuuri.",
      sub: "10× NOPEAMPI KÄSITTELY KUIN SATELLIITEILLA",
      pins: [
        { id: "p1", code: "01", title: "Komposiittirunko & Ripustin", detail: "Aerodynaaminen kuori ja ilma-aluksen kiinnityspalkki" },
        { id: "p2", code: "02", title: "Reunalaskentayksikkö", detail: "Reaaliaikainen telemetria, kuparilämpöputket ja PCB" },
        { id: "p3", code: "03", title: "CNC-Alumiinirunko", detail: "Tärinävaimennettu tarkkuustyöstetty tukikehikko" },
        { id: "p4", code: "04", title: "Kolmoissensorimoduuli", detail: "Optinen kamera, spektrometri ja lento-LiDAR" }
      ]
    }
  };

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);

  const STYLES = `
    :host {
      display: block; position: relative; width: 100%; height: 100%; overflow: hidden;
      container-type: size; pointer-events: none;
      --ink: #0F172A; --muted: #334155; --blue: #0F2D52; --orange: #0D9488;
      --font-display: 'Inter Tight', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      --font-mono: 'IBM Plex Mono', Consolas, 'Courier New', monospace;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    .stage { position: absolute; inset: 0; font-family: var(--font-display); color: var(--ink); }
    .header-block { position: absolute; top: 5.5cqh; left: 4.0cqw; max-width: 26cqw; will-change: transform, opacity; }
    .eyebrow { display: flex; align-items: center; gap: 0.5cqw; font-family: var(--font-mono); font-size: 0.70cqw; letter-spacing: 0.12em; text-transform: uppercase; color: var(--orange); margin-bottom: 0.55cqw; }
    .eyebrow .dot { width: 0.45cqw; height: 0.45cqw; border-radius: 50%; background: var(--orange); }
    .title { font-size: 2.30cqw; font-weight: 500; line-height: 1.06; letter-spacing: -0.01em; color: var(--ink); margin-bottom: 0.7cqw; }
    .sub { font-family: var(--font-mono); font-size: 0.64cqw; letter-spacing: 0.09em; text-transform: uppercase; color: var(--blue); padding-top: 0.55cqw; border-top: 1px solid rgba(15, 23, 42, 0.18); }
    svg.leaders { position: absolute; inset: 0; width: 100%; height: 100%; }
    .callout { position: absolute; max-width: 21.5cqw; will-change: transform, opacity; }
    .callout.right { text-align: left; }
    .callout.left  { text-align: right; }
    .c-head { display: inline-flex; align-items: center; gap: 0.45cqw; font-family: var(--font-mono); font-size: 0.68cqw; letter-spacing: 0.09em; text-transform: uppercase; color: var(--blue); margin-bottom: 0.22cqw; }
    .c-code { background: var(--orange); color: #FFFFFF; padding: 0.10cqw 0.35cqw; font-weight: 500; border-radius: 0.18cqw; }
    .c-title { font-size: 1.15cqw; font-weight: 500; line-height: 1.15; color: var(--ink); margin-bottom: 0.22cqw; }
    .c-detail { font-size: 0.78cqw; line-height: 1.38; color: var(--muted); }
    #pin-p1 { top: 15.5cqh; right: 4.0cqw; }
    #pin-p2 { top: 36.5cqh; left: 4.0cqw; }
    #pin-p3 { top: 53.5cqh; right: 4.0cqw; }
    #pin-p4 { top: 73.5cqh; left: 4.0cqw; }
    .hidden { display: none !important; }
  `;

  class KoBoldCadAnnotations extends HTMLElement {
    constructor() {
      super();
      this._shadow = this.attachShadow({ mode: "open" });
      this._data = { language: "EN", showHeader: true };
      this._raf = null;
      this._timeMs = 3600;
    }

    async load(params = {}) {
      if (params && params.data) this._data = { ...this._data, ...params.data };
      this._mount();
      this._renderText();
      this._applyTime(3600);
      return { statusCode: 200 };
    }

    async updateAction(params = {}) {
      if (params && params.data) this._data = { ...this._data, ...params.data };
      this._renderText();
      this._applyTime(this._timeMs);
      return { statusCode: 200 };
    }

    async goToTime(params = {}) {
      if (this._raf) cancelAnimationFrame(this._raf);
      this._timeMs = typeof params.timestamp === "number" ? params.timestamp : 0;
      this._applyTime(this._timeMs);
      return { statusCode: 200 };
    }

    async playAction() {
      if (this._raf) cancelAnimationFrame(this._raf);
      const t0 = performance.now();
      const tick = (now) => {
        const ms = Math.min(3600, now - t0);
        this._timeMs = ms;
        this._applyTime(ms);
        if (ms < 3600) this._raf = requestAnimationFrame(tick);
      };
      this._raf = requestAnimationFrame(tick);
      return { statusCode: 200 };
    }

    _mount() {
      this._shadow.innerHTML = `
        <style>${STYLES}</style>
        <div class="stage">
          <div class="header-block" id="headerBlock">
            <div class="eyebrow"><span class="dot"></span><span id="eyebrowTxt"></span></div>
            <div class="title" id="titleTxt"></div>
            <div class="sub" id="subTxt"></div>
          </div>

          <svg class="leaders" viewBox="0 0 1920 1080" preserveAspectRatio="none">
            <path id="line-p1" d="M 1190 250 L 1320 200 L 1435 200" fill="none" stroke="#0F172A" stroke-width="2" stroke-dasharray="420" stroke-dashoffset="420" />
            <circle id="dot-p1" cx="1190" cy="250" r="6" fill="#0D9488" opacity="0" />
            <path id="line-p2" d="M 790 385 L 650 425 L 495 425" fill="none" stroke="#0F172A" stroke-width="2" stroke-dasharray="420" stroke-dashoffset="420" />
            <circle id="dot-p2" cx="790" cy="385" r="6" fill="#0284C7" opacity="0" />
            <path id="line-p3" d="M 1215 605 L 1335 612 L 1435 612" fill="none" stroke="#0F172A" stroke-width="2" stroke-dasharray="420" stroke-dashoffset="420" />
            <circle id="dot-p3" cx="1215" cy="605" r="6" fill="#0F2D52" opacity="0" />
            <path id="line-p4" d="M 800 715 L 640 825 L 495 825" fill="none" stroke="#0F172A" stroke-width="2" stroke-dasharray="460" stroke-dashoffset="460" />
            <circle id="dot-p4" cx="800" cy="715" r="6" fill="#0D9488" opacity="0" />
          </svg>

          <div class="callout right" id="pin-p1">
            <div class="c-head"><span class="c-code" id="c-p1">01</span><span>AIRFRAME</span></div>
            <div class="c-title" id="t-p1"></div>
            <div class="c-detail" id="d-p1"></div>
          </div>
          <div class="callout left" id="pin-p2">
            <div class="c-head"><span>COMPUTE</span><span class="c-code" id="c-p2">02</span></div>
            <div class="c-title" id="t-p2"></div>
            <div class="c-detail" id="d-p2"></div>
          </div>
          <div class="callout right" id="pin-p3">
            <div class="c-head"><span class="c-code" id="c-p3">03</span><span>STRUCTURE</span></div>
            <div class="c-title" id="t-p3"></div>
            <div class="c-detail" id="d-p3"></div>
          </div>
          <div class="callout left" id="pin-p4">
            <div class="c-head"><span>OPTICS</span><span class="c-code" id="c-p4">04</span></div>
            <div class="c-title" id="t-p4"></div>
            <div class="c-detail" id="d-p4"></div>
          </div>
        </div>
      `;
    }

    _renderText() {
      const loc = COPY[this._data.language] || COPY.EN;
      const $ = (id) => this._shadow.getElementById(id);
      $("eyebrowTxt").textContent = loc.eyebrow;
      $("titleTxt").textContent = loc.title;
      $("subTxt").textContent = loc.sub;
      $("headerBlock").classList.toggle("hidden", this._data.showHeader === false);
      loc.pins.forEach((p) => {
        $(`c-${p.id}`).textContent = p.code;
        $(`t-${p.id}`).textContent = p.title;
        $(`d-${p.id}`).textContent = p.detail;
      });
    }

    _applyTime(ms) {
      const $ = (id) => this._shadow.getElementById(id);
      if (!$("headerBlock")) return;
      const ph = easeOut((ms - 150) / 750);
      $("headerBlock").style.opacity = ph.toFixed(3);
      $("headerBlock").style.transform = `translate3d(0, ${((1 - ph) * 16).toFixed(1)}px, 0)`;

      const schedule = [
        { id: "p1", start: 1200, len: 420, dir: 1 },
        { id: "p2", start: 1600, len: 420, dir: -1 },
        { id: "p3", start: 2000, len: 420, dir: 1 },
        { id: "p4", start: 2400, len: 460, dir: -1 }
      ];
      schedule.forEach(({ id, start, len, dir }) => {
        const pLine = easeOut((ms - start) / 550);
        const pText = easeOut((ms - (start + 220)) / 500);
        const line = $(`line-${id}`);
        const dot = $(`dot-${id}`);
        const box = $(`pin-${id}`);
        if (line) line.style.strokeDashoffset = (len * (1 - pLine)).toFixed(1);
        if (dot) dot.setAttribute("opacity", pLine.toFixed(3));
        if (box) {
          box.style.opacity = pText.toFixed(3);
          box.style.transform = `translate3d(${((1 - pText) * 16 * dir).toFixed(1)}px, 0, 0)`;
        }
      });
    }
  }

  if (!customElements.get("kobold-cad-annotations")) {
    customElements.define("kobold-cad-annotations", KoBoldCadAnnotations);
  }
})();
