"use strict";

/*
 * HABIBI TRADING ROBOT
 * Stage 4: Functional Dashboard Navigation
 * Educational simulation only.
 */

(function () {
  const main = document.querySelector(".main");
  const title = document.getElementById("page-title");
  const scanButton = document.getElementById("scan-button");

  const eventTitle = document.getElementById("event-title");
  const eventCopy = document.getElementById("event-copy");
  const eventTag = document.getElementById("event-tag");

  const bias = document.getElementById("bias");
  const biasNote = document.getElementById("bias-note");

  if (!main) return;

  function showEvent(heading, message, tag) {
    if (eventTitle) eventTitle.textContent = heading;
    if (eventCopy) eventCopy.textContent = message;
    if (eventTag) eventTag.textContent = tag;
  }

  function checkModules() {
    const required = [
      "HabibiDataCore",
      "HabibiMarketData",
      "HabibiIndicators",
      "HabibiRSI",
      "HabibiTrendEngine"
    ];

    const missing = required.filter(name => !window[name]);

    return {
      ok: missing.length === 0,
      missing
    };
  }

  function createDemoCandles() {
    const candles = [];
    let price = 100;

    for (let i = 0; i < 60; i++) {
      const open = price;
      const close = open + 0.15 + (i * 0.008);

      candles.push({
        timestamp: 1700000000 + (i * 3600),
        open,
        high: close + 0.12,
        low: open - 0.10,
        close,
        volume: 1000 + (i * 10)
      });

      price = close;
    }

    return candles;
  }

  function runAnalysis() {
    try {
      const modules = checkModules();

      if (!modules.ok) {
        showEvent(
          "MODULE CHECK FAILED",
          "Missing: " + modules.missing.join(", "),
          "ERROR"
        );
        return;
      }

      const ingestion = window.HabibiMarketData.ingestCandles({
        assetClass: "CRYPTO",
        symbol: "DEMO/USDT",
        timeframe: "1H",
        source: "FICTIONAL_SAMPLE_DATA",
        candles: createDemoCandles()
      });

      if (!ingestion || !ingestion.validation) {
        showEvent(
          "INGESTION ERROR",
          "Market data validation was unavailable.",
          "ERROR"
        );
        return;
      }

      const validation = ingestion.validation;

      if (!validation.ok) {
        showEvent(
          "DATA VALIDATION FAILED",
          JSON.stringify(validation),
          "ERROR"
        );
        return;
      }

      const candles = validation.candles;
      const closes = candles.map(candle => candle.close);

      const ema20 =
        window.HabibiIndicators.calculateEMA20(closes);

      const ema50 =
        window.HabibiIndicators.calculateEMA50(closes);

      const rsi14 =
        window.HabibiRSI.calculateRSI14(closes);

      if (!ema20.ok || !ema50.ok || !rsi14.ok) {
        showEvent(
          "INDICATOR ERROR",
          "Unable to calculate educational indicators.",
          "ERROR"
        );
        return;
      }

      const trend =
        window.HabibiTrendEngine.analyzeTrend(
          ema20.value,
          ema50.value,
          rsi14.value
        );

      if (!trend.ok) {
        showEvent("TREND ERROR", trend.reason, "ERROR");
        return;
      }

      if (bias) bias.textContent = trend.trend;
      if (biasNote) biasNote.textContent = trend.summary;

      showEvent(
        "TREND ANALYSIS COMPLETED",
        "Asset: DEMO/USDT | Candles: " +
        candles.length +
        " | EMA20: " + ema20.value.toFixed(4) +
        " | EMA50: " + ema50.value.toFixed(4) +
        " | RSI14: " + rsi14.value.toFixed(2) +
        " | Trend: " + trend.trend +
        " | Momentum: " + trend.momentum +
        ". Fictional educational data only.",
        "SIMULATION"
      );

      const result = document.getElementById("scanner-result");

      if (result) {
        result.textContent =
          "Trend: " + trend.trend +
          " | Momentum: " + trend.momentum +
          " | RSI14: " + rsi14.value.toFixed(2);
      }

    } catch (error) {
      showEvent(
        "SYSTEM ERROR",
        error.message || "Unexpected error.",
        "ERROR"
      );
    }
  }

  // CREATE DASHBOARD VIEWS
  const overview = document.createElement("section");
  overview.id = "view-overview";

  const originalElements = [
    ".notice",
    ".hero",
    ".metric-grid",
    ".content-grid",
    ".activity"
  ];

  originalElements.forEach(selector => {
    const element = main.querySelector(selector);
    if (element) overview.appendChild(element);
  });

  main.insertBefore(overview, main.querySelector("footer"));

  const views = {
    overview,
    scanner: createView(
      "view-scanner",
      "MARKET SCANNER",
      "Explore fictional market data and educational indicators.",
      `
        <div class="metric-grid">
          <article class="metric">
            <label>DEMO ASSET</label>
            <strong>DEMO/USDT</strong>
            <small>Sample market</small>
          </article>
          <article class="metric">
            <label>TIMEFRAME</label>
            <strong>1H</strong>
            <small>Illustrative period</small>
          </article>
          <article class="metric">
            <label>DATA SOURCE</label>
            <strong>DEMO</strong>
            <small>Fictional candles</small>
          </article>
        </div>

        <article class="panel">
          <div class="panel-head">
            <h3>Educational market scan</h3>
            <span class="tag">SIMULATION</span>
          </div>
          <p>Run the demo analysis to calculate EMA20, EMA50, RSI14 and trend structure.</p>
          <button class="primary" id="scanner-run">Run demo scan</button>
          <p id="scanner-result">Waiting for analysis...</p>
        </article>
      `
    ),

    agents: createView(
      "view-agents",
      "AI AGENTS",
      "Four independent educational analysis modules.",
      `
        <div class="agent-row">
          <div class="agent-icon">⌁</div>
          <div>
            <b>Trend Agent</b>
            <small>Studies direction and market structure.</small>
          </div>
          <span class="agent-state">READY</span>
        </div>

        <div class="agent-row">
          <div class="agent-icon">◉</div>
          <div>
            <b>Momentum Agent</b>
            <small>Studies indicator strength and momentum.</small>
          </div>
          <span class="agent-state">READY</span>
        </div>

        <div class="agent-row">
          <div class="agent-icon">◇</div>
          <div>
            <b>Risk Agent</b>
            <small>Explains uncertainty and risk concepts.</small>
          </div>
          <span class="agent-state">READY</span>
        </div>

        <div class="agent-row">
          <div class="agent-icon">✧</div>
          <div>
            <b>Consensus Agent</b>
            <small>Compares the educational agent reports.</small>
          </div>
          <span class="agent-state">READY</span>
        </div>
      `
    ),

    signals: createView(
      "view-signals",
      "SIGNAL JOURNAL",
      "A record of educational analysis sessions.",
      `
        <article class="panel">
          <div class="panel-head">
            <h3>Analysis history</h3>
            <span class="tag">DEMO</span>
          </div>
          <p id="journal-empty">
            No analysis sessions recorded yet.
          </p>
          <div id="journal-list"></div>
        </article>
      `
    ),

    risk: createView(
      "view-risk",
      "RISK LABORATORY",
      "Learn how hypothetical risk measurements work.",
      `
        <div class="metric-grid">
          <article class="metric">
            <label>VIRTUAL EQUITY</label>
            <strong>$10,000</strong>
            <small>Fictional balance</small>
          </article>

          <article class="metric">
            <label>RISK PROFILE</label>
            <strong>CONSERVATIVE</strong>
            <small>Educational preset</small>
          </article>
        </div>

        <article class="panel">
          <h3>Risk education</h3>
          <p>
            Risk management involves understanding uncertainty,
            potential losses and the relationship between exposure
            and available capital.
          </p>
          <p>
            This laboratory is an educational demonstration.
            It does not calculate or recommend real trades.
          </p>
        </article>
      `
    )
  };

  function createView(id, heading, description, content) {
    const section = document.createElement("section");
    section.id = id;
    section.hidden = true;

    section.innerHTML = `
      <article class="panel">
        <div class="eyebrow">HABIBI INTELLIGENCE TERMINAL</div>
        <h3>${heading}</h3>
        <p>${description}</p>
      </article>
      ${content}
    `;

    main.insertBefore(section, main.querySelector("footer"));

    return section;
  }

  // NAVIGATION
  function openView(name) {
    if (!views[name]) return;

    Object.keys(views).forEach(key => {
      views[key].hidden = key !== name;
    });

    document.querySelectorAll("[data-view]").forEach(button => {
      button.classList.toggle(
        "active",
        button.getAttribute("data-view") === name
      );
    });

    if (title) {
      title.textContent =
        name === "overview"
          ? "Overview"
          : name === "scanner"
          ? "Market Scanner"
          : name === "agents"
          ? "AI Agents"
          : name === "signals"
          ? "Signal Journal"
          : "Risk Laboratory";
    }
  }

  document.querySelectorAll("[data-view]").forEach(button => {
    button.addEventListener("click", function () {
      openView(this.getAttribute("data-view"));
    });
  });

  // ANALYSIS BUTTONS
  if (scanButton) {
    scanButton.addEventListener("click", runAnalysis);
  }

  const scannerButton = document.getElementById("scanner-run");

  if (scannerButton) {
    scannerButton.addEventListener("click", runAnalysis);
  }

  // INITIAL STATE
  openView("overview");

  const modules = checkModules();

  showEvent(
    modules.ok ? "SYSTEM READY" : "SYSTEM CHECK",
    modules.ok
      ? "All five educational modules loaded."
      : "Waiting for: " + modules.missing.join(", "),
    modules.ok ? "READY" : "CHECK"
  );

})();