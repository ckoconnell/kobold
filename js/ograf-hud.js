/**
 * KoBold Metals — Scientific Telemetry HUD (Web Runtime Mirror of Resolve OGraf v1)
 * Identical Shadow DOM markup, CSS tokens, and localization data as
 * ograf/kobold-telemetry-hud/kobold-telemetry-hud.mjs — wrapped cleanly so it runs
 * both on GitHub Pages HTTPS and direct local file:// double-click with zero CORS friction.
 */
(function () {
  const LOCALE_DATA = {
    EN: {
      siteTag: "MINGOMBA // ZAMBIA · 12.40°S 27.83°E",
      scaleLabel: "BLOCK MODEL 1,000m · DEPTH -650m",
      histTitle: "EPISTEMIC UNCERTAINTY",
      histMetricA: "GRADE ESTIMATE (Cu)",
      histMetricB: "CONFIDENCE",
      histAxisLow: "0.5%",
      histAxisHigh: "5.0% Cu",
      stages: {
        PRIOR: {
          step: "01 / PRIOR HYPOTHESIS",
          headline: "Quantifying uncertainty before the first drill.",
          sub: "TERRASHED® LEGACY ARCHIVES + BAYESIAN PRIORS",
          grade: "1.9% ± 1.4%",
          confidence: "32%",
          sigma: "σ = 0.68",
          bars: [0.22, 0.34, 0.48, 0.60, 0.72, 0.80, 0.84, 0.82, 0.74, 0.62, 0.50, 0.36, 0.24, 0.16],
          peakIdx: [5, 6, 7, 8]
        },
        HYPERPOD_DRILL: {
          step: "02 / HYPERPOD™ + TARGETED DRILLING",
          headline: "Every measurement updates the subsurface model.",
          sub: "AIRBORNE LIDAR · SPECTROMETRY · MACHINE PROSPECTOR®",
          grade: "3.1% ± 0.6%",
          confidence: "71%",
          sigma: "σ = 0.29",
          bars: [0.06, 0.10, 0.16, 0.26, 0.42, 0.64, 0.84, 0.96, 0.88, 0.68, 0.44, 0.22, 0.10, 0.05],
          peakIdx: [6, 7, 8]
        },
        POSTERIOR_MINE: {
          step: "03 / POSTERIOR LOCK + KOBOMINE™",
          headline: "From statistical prediction to engineered mine.",
          sub: "OPTIMIZED SHAFT, DECLINE & EXTRACTION SCHEDULE",
          grade: "3.64% ± 0.18%",
          confidence: "94%",
          sigma: "σ = 0.06",
          bars: [0.02, 0.03, 0.04, 0.06, 0.10, 0.18, 0.42, 0.86, 1.00, 0.76, 0.26, 0.08, 0.03, 0.02],
          peakIdx: [7, 8, 9]
        }
      }
    },
    FR: {
      siteTag: "BAIE-JAMES // QUÉBEC & RDC · EXPLORATION",
      scaleLabel: "MODÈLE DE BLOCS 1 000m · PROF. -650m",
      histTitle: "INCERTITUDE ÉPISTÉMIQUE",
      histMetricA: "TENEUR ESTIMÉE (Cu)",
      histMetricB: "CONFIANCE",
      histAxisLow: "0,5%",
      histAxisHigh: "5,0% Cu",
      stages: {
        PRIOR: {
          step: "01 / HYPOTHÈSE A PRIORI",
          headline: "Quantifier l'incertitude avant le premier forage.",
          sub: "ARCHIVES TERRASHED® + DISTRIBUTIONS BAYÉSIENNES",
          grade: "1,9% ± 1,4%",
          confidence: "32%",
          sigma: "σ = 0,68",
          bars: [0.22, 0.34, 0.48, 0.60, 0.72, 0.80, 0.84, 0.82, 0.74, 0.62, 0.50, 0.36, 0.24, 0.16],
          peakIdx: [5, 6, 7, 8]
        },
        HYPERPOD_DRILL: {
          step: "02 / HYPERPOD™ + FORAGE CIBLÉ",
          headline: "Chaque mesure affine le modèle du sous-sol.",
          sub: "LIDAR AÉROPORTÉ · SPECTROMÉTRIE · MACHINE PROSPECTOR®",
          grade: "3,1% ± 0,6%",
          confidence: "71%",
          sigma: "σ = 0,29",
          bars: [0.06, 0.10, 0.16, 0.26, 0.42, 0.64, 0.84, 0.96, 0.88, 0.68, 0.44, 0.22, 0.10, 0.05],
          peakIdx: [6, 7, 8]
        },
        POSTERIOR_MINE: {
          step: "03 / CONVERGENCE + KOBOMINE™",
          headline: "De la prédiction statistique au design minier.",
          sub: "PUITS, RAMPE ET PLANIFICATION OPTIMISÉS",
          grade: "3,64% ± 0,18%",
          confidence: "94%",
          sigma: "σ = 0,06",
          bars: [0.02, 0.03, 0.04, 0.06, 0.10, 0.18, 0.42, 0.86, 1.00, 0.76, 0.26, 0.08, 0.03, 0.02],
          peakIdx: [7, 8, 9]
        }
      }
    },
    FI: {
      siteTag: "SODANKYLÄ // SUOMI · 67.41°N 26.59°E",
      scaleLabel: "LOHKOMALLI 1 000m · SYVYYS -650m",
      histTitle: "EPISTEEMINEN EPÄVARMUUS",
      histMetricA: "PITOISUUSARVIO (Cu)",
      histMetricB: "LUOTTAMUSTASO",
      histAxisLow: "0,5%",
      histAxisHigh: "5,0% Cu",
      stages: {
        PRIOR: {
          step: "01 / PRIORIHYPOTEESI",
          headline: "Epävarmuuden kvantifiointi ennen kairausta.",
          sub: "TERRASHED® AINEISTOT + BAYESILAINEN MALLINNUS",
          grade: "1,9% ± 1,4%",
          confidence: "32%",
          sigma: "σ = 0,68",
          bars: [0.22, 0.34, 0.48, 0.60, 0.72, 0.80, 0.84, 0.82, 0.74, 0.62, 0.50, 0.36, 0.24, 0.16],
          peakIdx: [5, 6, 7, 8]
        },
        HYPERPOD_DRILL: {
          step: "02 / HYPERPOD™ + KOHDENNETTU KAIRAUS",
          headline: "Jokainen mittaus tarkentaa kallioperämallia.",
          sub: "LENTO-LIDAR · SPEKTROMETRIA · MACHINE PROSPECTOR®",
          grade: "3,1% ± 0,6%",
          confidence: "71%",
          sigma: "σ = 0,29",
          bars: [0.06, 0.10, 0.16, 0.26, 0.42, 0.64, 0.84, 0.96, 0.88, 0.68, 0.44, 0.22, 0.10, 0.05],
          peakIdx: [6, 7, 8]
        },
        POSTERIOR_MINE: {
          step: "03 / POSTERIORI + KOBOMINE™",
          headline: "Tilastollisesta ennusteesta kaivossuunnitelmaksi.",
          sub: "OPTIMOITU KUILU, VINOTUNNELI JA TUOTANTOAIKATAULU",
          grade: "3,64% ± 0,18%",
          confidence: "94%",
          sigma: "σ = 0,06",
          bars: [0.02, 0.03, 0.04, 0.06, 0.10, 0.18, 0.42, 0.86, 1.00, 0.76, 0.26, 0.08, 0.03, 0.02],
          peakIdx: [7, 8, 9]
        }
      }
    }
  };

  const clamp01 = (x) => Math.max(0, Math.min(1, x));
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);

  const STYLES = `
    :host {
      display: block; position: relative; width: 100%; height: 100%; overflow: hidden;
      container-type: size; pointer-events: none;
      --kb-blue: #0F2D52; --kb-blue-bright: #0284C7; --kb-cyan: #38BDF8; --kb-orange: #14B8A6;
      --kb-surface: rgba(6, 11, 20, 0.80); --kb-white: #FFFFFF; --kb-muted: #9BB0CC;
      --kb-hairline: rgba(53, 127, 214, 0.42);
      --kb-font-display: 'Inter Tight', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      --kb-font-mono: 'IBM Plex Mono', Consolas, 'Courier New', monospace;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    .hud-canvas { position: absolute; inset: 0; padding: 3.6cqw 3.8cqw; font-family: var(--kb-font-display); color: var(--kb-white); }
    .reticle { position: absolute; width: 1.4cqw; height: 1.4cqw; border-color: rgba(53, 127, 214, 0.55); border-style: solid; }
    .reticle.tl { top: 2.0cqw; left: 2.0cqw; border-width: 1px 0 0 1px; }
    .reticle.tr { top: 2.0cqw; right: 2.0cqw; border-width: 1px 1px 0 0; }
    .reticle.bl { bottom: 2.0cqw; left: 2.0cqw; border-width: 0 0 1px 1px; }
    .reticle.br { bottom: 2.0cqw; right: 2.0cqw; border-width: 0 1px 1px 0; }
    .top-right-meta { position: absolute; top: 3.6cqw; right: 3.8cqw; display: flex; flex-direction: column; align-items: flex-end; gap: 0.45cqw; font-family: var(--kb-font-mono); font-size: 0.72cqw; letter-spacing: 0.12em; text-transform: uppercase; color: var(--kb-muted); }
    .scale-bar-wrap { display: flex; align-items: center; gap: 0.7cqw; }
    .scale-ticks { width: 7.5cqw; height: 0.38cqw; border-bottom: 1px solid var(--kb-blue-bright); border-left: 1px solid var(--kb-blue-bright); border-right: 1px solid var(--kb-blue-bright); position: relative; }
    .scale-ticks::after { content: ""; position: absolute; left: 50%; bottom: 0; height: 60%; width: 1px; background: var(--kb-orange); }
    .lang-pill { display: inline-flex; align-items: center; gap: 0.45cqw; padding: 0.25cqw 0.55cqw; border: 1px solid var(--kb-hairline); background: var(--kb-surface); color: var(--kb-white); font-size: 0.68cqw; }
    .lang-pill .dot { width: 0.42cqw; height: 0.42cqw; background: var(--kb-orange); }
    .telemetry-card { position: absolute; top: 3.6cqw; left: 3.8cqw; max-width: 35cqw; background: var(--kb-surface); border: 1px solid var(--kb-hairline); border-left: 0.24cqw solid var(--kb-orange); padding: 1.25cqw 1.55cqw; backdrop-filter: blur(8px); }
    .eyebrow-row { display: flex; align-items: center; gap: 0.55cqw; font-family: var(--kb-font-mono); font-size: 0.70cqw; letter-spacing: 0.11em; text-transform: uppercase; color: var(--kb-orange); margin-bottom: 0.45cqw; }
    .live-dot { width: 0.45cqw; height: 0.45cqw; background: var(--kb-orange); box-shadow: 0 0 0.6cqw var(--kb-orange); }
    .step-tag { font-family: var(--kb-font-mono); font-size: 0.72cqw; letter-spacing: 0.10em; text-transform: uppercase; color: var(--kb-cyan); margin-bottom: 0.35cqw; }
    .headline { font-size: 1.72cqw; font-weight: 400; line-height: 1.14; letter-spacing: 0.01em; color: var(--kb-white); margin-bottom: 0.65cqw; }
    .sub-line { font-family: var(--kb-font-mono); font-size: 0.64cqw; letter-spacing: 0.09em; text-transform: uppercase; color: var(--kb-muted); padding-top: 0.55cqw; border-top: 1px solid rgba(255,255,255,0.12); }
    .histogram-card { position: absolute; bottom: 3.6cqw; right: 3.8cqw; width: 25cqw; background: var(--kb-surface); border: 1px solid var(--kb-hairline); padding: 1.15cqw 1.35cqw; backdrop-filter: blur(8px); }
    .hist-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.85cqw; font-family: var(--kb-font-mono); font-size: 0.68cqw; letter-spacing: 0.10em; text-transform: uppercase; }
    .hist-title { color: var(--kb-white); }
    .hist-sigma { color: var(--kb-orange); }
    .bars-grid { display: grid; grid-template-columns: repeat(14, 1fr); align-items: end; gap: 0.28cqw; height: 6.2cqw; padding-bottom: 0.35cqw; border-bottom: 1px solid rgba(53, 127, 214, 0.45); margin-bottom: 0.35cqw; }
    .bar { width: 100%; height: 100%; background: var(--kb-blue); transform-origin: bottom center; transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.45s ease; }
    .bar.peak { background: var(--kb-orange); box-shadow: 0 0 0.7cqw rgba(20, 184, 166, 0.55); }
    .hist-axis { display: flex; justify-content: space-between; font-family: var(--kb-font-mono); font-size: 0.58cqw; color: var(--kb-muted); margin-bottom: 0.85cqw; }
    .hist-metrics { display: grid; grid-template-columns: 1fr auto; gap: 0.75cqw; padding-top: 0.65cqw; border-top: 1px solid rgba(255,255,255,0.12); }
    .metric-label { font-family: var(--kb-font-mono); font-size: 0.58cqw; letter-spacing: 0.08em; text-transform: uppercase; color: var(--kb-muted); margin-bottom: 0.18cqw; }
    .metric-val { font-family: var(--kb-font-mono); font-size: 1.08cqw; color: var(--kb-white); }
    .metric-val.accent { color: var(--kb-orange); }
    .lower-third { position: absolute; bottom: 3.6cqw; left: 3.8cqw; background: var(--kb-surface); border: 1px solid var(--kb-hairline); border-left: 0.28cqw solid var(--kb-orange); padding: 1.0cqw 1.6cqw; backdrop-filter: blur(8px); }
    .lt-name { font-size: 1.55cqw; font-weight: 400; letter-spacing: 0.02em; color: var(--kb-white); margin-bottom: 0.25cqw; }
    .lt-title { font-family: var(--kb-font-mono); font-size: 0.68cqw; letter-spacing: 0.11em; text-transform: uppercase; color: var(--kb-cyan); }
    .hidden { display: none !important; }
  `;

  class KoBoldTelemetryHUD extends HTMLElement {
    constructor() {
      super();
      this._shadow = this.attachShadow({ mode: "open" });
      this._data = {
        language: "EN",
        stage: "HYPERPOD_DRILL",
        showTelemetry: true,
        showHistogram: true,
        showScaleFrame: true,
        showLowerThird: false,
        speakerName: "Chris O'Connell",
        speakerTitle: "SCIENCE MEDIA PRODUCER · CREATIVE VISION"
      };
      this._rafId = null;
      this._bars = [];
    }

    async load(params = {}) {
      if (params.data) this._data = { ...this._data, ...params.data };
      this._mountDOM();
      this._renderData();
      this._applyTimeProgress(1);
      return { statusCode: 200 };
    }

    async updateAction(params = {}) {
      if (params.data) this._data = { ...this._data, ...params.data };
      this._renderData();
      this._applyTimeProgress(1);
      return { statusCode: 200 };
    }

    async playAction() {
      if (this._rafId) cancelAnimationFrame(this._rafId);
      const t0 = performance.now();
      const tick = (now) => {
        const p = clamp01((now - t0) / 850);
        this._applyTimeProgress(p);
        if (p < 1) this._rafId = requestAnimationFrame(tick);
      };
      this._rafId = requestAnimationFrame(tick);
      return { statusCode: 200 };
    }

    _mountDOM() {
      this._shadow.innerHTML = `
        <style>${STYLES}</style>
        <div class="hud-canvas">
          <div class="reticle tl"></div><div class="reticle tr"></div>
          <div class="reticle bl"></div><div class="reticle br"></div>
          <div class="top-right-meta" id="metaBox">
            <div class="scale-bar-wrap"><span id="scaleLabel"></span><div class="scale-ticks"></div></div>
            <div class="lang-pill"><span class="dot"></span><span id="langBadge"></span></div>
          </div>
          <div class="telemetry-card" id="telemetryCard">
            <div class="eyebrow-row"><span class="live-dot"></span><span id="eyebrowText"></span></div>
            <div class="step-tag" id="stepTag"></div>
            <div class="headline" id="headlineText"></div>
            <div class="sub-line" id="subLine"></div>
          </div>
          <div class="lower-third" id="lowerThird">
            <div class="lt-name" id="ltName"></div>
            <div class="lt-title" id="ltTitle"></div>
          </div>
          <div class="histogram-card" id="histCard">
            <div class="hist-header"><span class="hist-title" id="histTitle"></span><span class="hist-sigma" id="histSigma"></span></div>
            <div class="bars-grid" id="barsGrid"></div>
            <div class="hist-axis"><span id="histAxisLow"></span><span id="histAxisHigh"></span></div>
            <div class="hist-metrics">
              <div><div class="metric-label" id="metricLabelA"></div><div class="metric-val" id="metricValA"></div></div>
              <div style="text-align:right"><div class="metric-label" id="metricLabelB"></div><div class="metric-val accent" id="metricValB"></div></div>
            </div>
          </div>
        </div>`;
      const grid = this._shadow.getElementById("barsGrid");
      this._bars = [];
      for (let i = 0; i < 14; i++) {
        const b = document.createElement("div");
        b.className = "bar";
        grid.appendChild(b);
        this._bars.push(b);
      }
    }

    _renderData() {
      const langKey = LOCALE_DATA[this._data.language] ? this._data.language : "EN";
      const loc = LOCALE_DATA[langKey];
      const st = loc.stages[this._data.stage] || loc.stages.HYPERPOD_DRILL;
      const $ = (id) => this._shadow.getElementById(id);
      $("eyebrowText").textContent = loc.siteTag;
      $("stepTag").textContent = st.step;
      $("headlineText").textContent = st.headline;
      $("subLine").textContent = st.sub;
      $("scaleLabel").textContent = loc.scaleLabel;
      $("langBadge").textContent = `OGRAF // ${langKey}`;
      $("histTitle").textContent = loc.histTitle;
      $("histSigma").textContent = st.sigma;
      $("histAxisLow").textContent = loc.histAxisLow;
      $("histAxisHigh").textContent = loc.histAxisHigh;
      $("metricLabelA").textContent = loc.histMetricA;
      $("metricValA").textContent = st.grade;
      $("metricLabelB").textContent = loc.histMetricB;
      $("metricValB").textContent = st.confidence;
      $("ltName").textContent = this._data.speakerName;
      $("ltTitle").textContent = this._data.speakerTitle;
      $("lowerThird").classList.toggle("hidden", !this._data.showLowerThird);
      this._currentBars = st.bars;
      this._currentPeaks = st.peakIdx;
    }

    _applyTimeProgress(raw) {
      const $ = (id) => this._shadow.getElementById(id);
      const pMain = easeOutCubic(raw);
      const pHist = easeOutCubic((raw - 0.14) / 0.86);
      const pLT   = easeOutCubic((raw - 0.22) / 0.78);
      $("telemetryCard").style.opacity = pMain.toFixed(3);
      $("telemetryCard").style.transform = `translate3d(${((1 - pMain) * -22).toFixed(1)}px, 0, 0)`;
      $("metaBox").style.opacity = pMain.toFixed(3);
      this._shadow.querySelectorAll(".reticle").forEach((r) => (r.style.opacity = (pMain * 0.85).toFixed(3)));
      $("histCard").style.opacity = pHist.toFixed(3);
      $("histCard").style.transform = `translate3d(0, ${((1 - pHist) * 18).toFixed(1)}px, 0)`;
      this._bars.forEach((bar, i) => {
        const bp = easeOutCubic((raw - 0.18 - (i / 14) * 0.35) / 0.62);
        bar.style.transform = `scaleY(${Math.max(0.03, this._currentBars[i] * bp).toFixed(3)})`;
        bar.classList.toggle("peak", this._currentPeaks.includes(i));
      });
      $("lowerThird").style.opacity = pLT.toFixed(3);
      $("lowerThird").style.transform = `translate3d(${((1 - pLT) * -18).toFixed(1)}px, 0, 0)`;
    }
  }

  if (!customElements.get("kobold-telemetry-hud")) {
    customElements.define("kobold-telemetry-hud", KoBoldTelemetryHUD);
  }
})();
