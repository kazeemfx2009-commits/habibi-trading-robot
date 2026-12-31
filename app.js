"use strict";

/*
 * HABIBI TRADING ROBOT
 * Stage 5A + Phase 1: Multi-Agent Intelligence Engine
 * Stability & Transparency improvements
 *
 * Four independent rule-based educational agents.
 * Fictional sample data only.
 * No live market signals or trade execution.
 *
 * Phase 1 additions:
 * - Improved realistic demo candle generator
 * - Transparent indicator value display
 * - Signal Journal persistence via localStorage
 * - Hardened module checks and clearer error surfaces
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

  // ---------- JOURNAL PERSISTENCE (Phase 1) ----------
  const JOURNAL_KEY = "habibi_signal_journal_v1";
  let journal = [];

  function loadJournal() {
    try {
      const raw = localStorage.getItem(JOURNAL_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          journal = parsed;
        }
      }
    } catch (e) {
      console.warn("HABIBI: Could not load journal from localStorage", e);
      journal = [];
    }
  }

  function saveJournal() {
    try {
      localStorage.setItem(JOURNAL_KEY, JSON.stringify(journal.slice(0, 50))); // keep last 50
    } catch (e) {
      console.warn("HABIBI: Could not save journal to localStorage", e);
    }
  }

  function renderJournal() {
    const list = document.getElementById("journal-list");
    const empty = document.getElementById("journal-empty");
    if (!list) return;

    list.innerHTML = "";

    if (journal.length === 0) {
      if (empty) empty.hidden = false;
      return;
    }

    if (empty) empty.hidden = true;

    journal.forEach((entry, idx) => {
      const article = document.createElement("article");
      article.className = "agent-row";

      const details = document.createElement("div");

      const heading = document.createElement("b");
      heading.textContent = "Demo analysis #" + (journal.length - idx);

      const time = document.createElement("small");
      time.textContent = entry.time || "";

      const summary = document.createElement("p");
      summary.textContent =
        "Trend: " + (entry.trend || "—") +
        " | Momentum: " + (entry.momentum || "—") +
        " | Consensus: " + (entry.consensus || "—");

      if (entry.ema20 != null) {
        summary.textContent +=
          " | EMA20: " + Number(entry.ema20).toFixed(4) +
          " | RSI14: " + Number(entry.rsi14).toFixed(2);
      }

      details.appendChild(heading);
      details.appendChild(document.createElement("br"));
      details.appendChild(time);
      details.appendChild(summary);

      article.appendChild(details);
      list.appendChild(article);
    });
  }

  loadJournal();

  let latestReport = null;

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

  // ---------- IMPROVED DEMO CANDLE GENERATOR (Phase 1) ----------
  // Produces more realistic educational OHLC with random-walk behaviour
  // while always generating valid candles for the validation engine.
  function createDemoCandles(count = 80) {
    const candles = [];
    let price = 100 + (Math.random() * 20 - 10); // start near 100
    let trend = (Math.random() > 0.5 ? 1 : -1) * 0.08;
    const baseTime = Math.floor(Date.now() / 1000) - (count * 3600);

    for (let i = 0; i < count; i++) {
      // occasional trend shift
      if (i > 0 && i % 18 === 0) {
        trend = (Math.random() > 0.45 ? 1 : -1) * (0.04 + Math.random() * 0.12);
      }

      const open = price;
      const drift = trend + (Math.random() - 0.5) * 0.35;
      let close = open + drift;

      // keep price positive and reasonable
      if (close < 5) close = 5 + Math.random();
      if (close > 300) close = 300 - Math.random() * 5;

      const range = Math.abs(close - open) + 0.15 + Math.random() * 0.6;
      const high = Math.max(open, close) + Math.random() * range * 0.6;
      const low = Math.min(open, close) - Math.random() * range * 0.6;

      candles.push({
        timestamp: baseTime + (i * 3600),
        open: Number(open.toFixed(5)),
        high: Number(high.toFixed(5)),
        low: Number(Math.max(0.01, low).toFixed(5)),
        close: Number(close.toFixed(5)),
        volume: Math.floor(800 + Math.random() * 2200 + i * 3)
      });

      price = close;
    }

    return candles;
  }

  // AGENT 1: TREND ANALYSIS (unchanged logic)
  function trendAgent(ema20, ema50, rsiValue) {
    const result = window.HabibiTrendEngine.analyzeTrend(
      ema20,
      ema50,
      rsiValue
    );

    if (!result || !result.ok) {
      throw new Error("Trend Agent could not complete its analysis.");
    }

    let observation = "Moving averages show a mixed structure.";

    if (ema20 > ema50) {
      observation = "EMA20 is above EMA50.";
    } else if (ema20 < ema50) {
      observation = "EMA20 is below EMA50.";
    }

    return {
      name: "Trend Agent",
      status: "COMPLETED",
      classification: result.trend,
      observation,
      summary: result.summary
    };
  }

  // AGENT 2: MOMENTUM ANALYSIS (unchanged)
  function momentumAgent(rsi) {
    let classification;
    let observation;

    if (rsi >= 70) {
      classification = "ELEVATED MOMENTUM";
      observation = "RSI is in the upper reference zone.";
    } else if (rsi <= 30) {
      classification = "LOWER MOMENTUM";
      observation = "RSI is in the lower reference zone.";
    } else {
      classification = "MODERATE MOMENTUM";
      observation = "RSI is between the reference boundaries.";
    }

    return {
      name: "Momentum Agent",
      status: "COMPLETED",
      classification,
      observation,
      value: rsi
    };
  }

  // AGENT 3: DATA QUALITY AND RISK EDUCATION (unchanged)
  function riskAgent(candles, validation) {
    const averageRange = candles.reduce(
      (total, candle) => {
        return total + (candle.high - candle.low);
      },
      0
    ) / candles.length;

    const finalPrice = candles[candles.length - 1].close;

    const rangePercent = finalPrice > 0
      ? (averageRange / finalPrice) * 100
      : 0;

    let classification = "DATA CHECK PASSED";
    let observation = "Sample candle data passed validation.";

    if (validation.rejected > 0) {
      classification = "DATA QUALITY WARNING";
      observation = "Some sample candles were rejected.";
    }

    return {
      name: "Risk Agent",
      status: "COMPLETED",
      classification,
      observation,
      accepted: validation.accepted,
      rejected: validation.rejected,
      averageRange: averageRange,
      rangePercent: rangePercent
    };
  }

  // AGENT 4: COMBINED EDUCATIONAL REVIEW (unchanged)
  function consensusAgent(trend, momentum, risk) {
    let classification = "MIXED OBSERVATIONS";
    let observation =
      "The agents report different aspects of the sample data. " +
      "Review each calculation independently.";

    const trendUp =
      trend.classification === "UPWARD STRUCTURE";

    const trendDown =
      trend.classification === "DOWNWARD STRUCTURE";

    const elevated =
      momentum.classification === "ELEVATED MOMENTUM";

    const lower =
      momentum.classification === "LOWER MOMENTUM";

    if (risk.rejected > 0) {
      classification = "DATA REVIEW REQUIRED";
      observation =
        "The sample contains rejected candles. " +
        "Data quality should be reviewed before interpreting results.";
    } else if (
      trendUp && momentum.classification === "MODERATE MOMENTUM"
    ) {
      classification = "PARTIALLY ALIGNED";
      observation =
        "Trend structure and moderate momentum show compatible observations.";
    } else if (
      trendDown && momentum.classification === "MODERATE MOMENTUM"
    ) {
      classification = "PARTIALLY ALIGNED";
      observation =
        "Downward structure and moderate momentum show compatible observations.";
    } else if (elevated || lower) {
      classification = "MOMENTUM EXTREME";
      observation =
        "Momentum is outside the central RSI reference zone. " +
        "This does not establish a future market direction.";
    }

    return {
      name: "Consensus Agent",
      status: "COMPLETED",
      classification,
      observation
    };
  }

  // CREATE DASHBOARD VIEWS
  const overview = document.createElement("section");
  overview.id = "view-overview";

  [
    ".notice",
    ".hero",
    ".metric-grid",
    ".content-grid",
    ".activity"
  ].forEach(selector => {
    const element = main.querySelector(selector);
    if (element) overview.appendChild(element);
  });

  main.insertBefore(overview, main.querySelector("footer"));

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
            <small>Fictional sample</small>
          </article>
          <article class="metric">
            <label>TIMEFRAME</label>
            <strong>1H</strong>
            <small>Illustrative period</small>
          </article>
          <article class="metric">
            <label>DATA SOURCE</label>
            <strong>DEMO</strong>
            <small>Sample candles</small>
          </article>
          <article class="metric">
            <label>LAST RSI14</label>
            <strong id="scanner-rsi">—</strong>
            <small>After last scan</small>
          </article>
        </div>

        <article class="panel">
          <div class="panel-head">
            <h3>Educational market scan</h3>
            <span class="tag">SIMULATION</span>
          </div>
          <p>Calculate EMA20, EMA50, RSI14 and agent observations. Values are shown transparently below.</p>
          <button class="primary" id="scanner-run">
            Run demo scan
          </button>
          <div id="scanner-result" class="indicator-result">
            Waiting for analysis...
          </div>
        </article>
      `
    ),

    agents: createView(
      "view-agents",
      "MULTI-AGENT INTELLIGENCE",
      "Four independent rule-based educational analysis agents.",
      `
        <div class="agent-row">
          <div class="agent-icon">⌁</div>
          <div>
            <b>Trend Agent</b>
            <small>EMA20, EMA50 and structure</small>
            <p id="trend-report">Waiting for analysis...</p>
          </div>
          <span class="agent-state" id="trend-status">READY</span>
        </div>

        <div class="agent-row">
          <div class="agent-icon">◉</div>
          <div>
            <b>Momentum Agent</b>
            <small>RSI14 and momentum classification</small>
            <p id="momentum-report">Waiting for analysis...</p>
          </div>
          <span class="agent-state" id="momentum-status">READY</span>
        </div>

        <div class="agent-row">
          <div class="agent-icon">◇</div>
          <div>
            <b>Risk Agent</b>
            <small>Data quality and candle range</small>
            <p id="risk-report">Waiting for analysis...</p>
          </div>
          <span class="agent-state" id="risk-status">READY</span>
        </div>

        <div class="agent-row">
          <div class="agent-icon">✧</div>
          <div>
            <b>Consensus Agent</b>
            <small>Combined educational observations</small>
            <p id="consensus-report">Waiting for analysis...</p>
          </div>
          <span class="agent-state" id="consensus-status">READY</span>
        </div>

        <article class="panel">
          <h3>Agent system information</h3>
          <p id="agent-system-info">
            Run demo analysis to activate all four agents.
          </p>
          <div id="agent-indicators" class="indicator-result" style="margin-top:12px;">
            Indicators will appear here after analysis.
          </div>
          <span class="tag">RULE-BASED SIMULATION</span>
        </article>
      `
    ),

    signals: createView(
      "view-signals",
      "SIGNAL JOURNAL",
      "A record of completed educational analysis sessions (persisted locally).",
      `
        <article class="panel">
          <div class="panel-head">
            <h3>Analysis history</h3>
            <span class="tag">LOCAL PERSISTENCE</span>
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
          <p id="risk-detail">
            Run demo analysis to review sample data quality and
            average candle range.
          </p>
        </article>
      `
    )
  };

  // DISPLAY AGENT REPORTS
  function updateAgentDisplay(report) {
    const agents = [
      { key: "trend", result: report.trend },
      { key: "momentum", result: report.momentum },
      { key: "risk", result: report.risk },
      { key: "consensus", result: report.consensus }
    ];

    agents.forEach(agent => {
      const status = document.getElementById(agent.key + "-status");
      const output = document.getElementById(agent.key + "-report");

      if (status) {
        status.textContent = agent.result.status;
      }

      if (output) {
        output.textContent =
          agent.result.classification +
          " — " +
          agent.result.observation;
      }
    });

    const info = document.getElementById("agent-system-info");
    if (info) {
      info.textContent =
        "Four agents completed their independent educational calculations.";
    }

    const ind = document.getElementById("agent-indicators");
    if (ind && report.ema20 != null) {
      ind.innerHTML =
        "<strong>Transparent indicators</strong><br>" +
        "EMA20: " + report.ema20.toFixed(4) +
        " &nbsp;|&nbsp; EMA50: " + report.ema50.toFixed(4) +
        " &nbsp;|&nbsp; RSI14: " + report.rsi14.toFixed(2);
    }
  }

  // SESSION JOURNAL
  function addJournalEntry(report) {
    const entry = {
      number: journal.length + 1,
      time: new Date().toLocaleString(),
      trend: report.trend.classification,
      momentum: report.momentum.classification,
      consensus: report.consensus.classification,
      ema20: report.ema20,
      ema50: report.ema50,
      rsi14: report.rsi14
    };

    journal.unshift(entry);
    if (journal.length > 50) journal.length = 50;

    saveJournal();
    renderJournal();
  }

  // MAIN ANALYSIS ENGINE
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

      const ingestion =
        window.HabibiMarketData.ingestCandles({
          assetClass: "CRYPTO",
          symbol: "DEMO/USDT",
          timeframe: "1H",
          source: "FICTIONAL_SAMPLE_DATA",
          candles: createDemoCandles(80)
        });

      if (!ingestion || !ingestion.validation) {
        throw new Error("Market data validation unavailable.");
      }

      const validation = ingestion.validation;

      if (!validation.ok && validation.accepted < 30) {
        throw new Error(
          "Sample candle validation failed. Accepted: " +
          validation.accepted +
          ", Rejected: " + validation.rejected
        );
      }

      const candles = validation.candles;
      const closes = candles.map(candle => candle.close);

      const ema20 = window.HabibiIndicators.calculateEMA20(closes);
      const ema50 = window.HabibiIndicators.calculateEMA50(closes);
      const rsi14 = window.HabibiRSI.calculateRSI14(closes);

      if (
        !ema20 || !ema20.ok ||
        !ema50 || !ema50.ok ||
        !rsi14 || !rsi14.ok
      ) {
        throw new Error(
          "Indicator calculations failed. " +
          (ema20 && ema20.reason ? ema20.reason : "") +
          (rsi14 && rsi14.reason ? " " + rsi14.reason : "")
        );
      }

      const trend = trendAgent(
        ema20.value,
        ema50.value,
        rsi14.value
      );

      const momentum = momentumAgent(rsi14.value);
      const risk = riskAgent(candles, validation);
      const consensus = consensusAgent(trend, momentum, risk);

      const report = {
        asset: "DEMO/USDT",
        candles: candles.length,
        ema20: ema20.value,
        ema50: ema50.value,
        rsi14: rsi14.value,
        trend,
        momentum,
        risk,
        consensus,
        time: new Date().toLocaleString()
      };

      latestReport = report;

      updateAgentDisplay(report);
      addJournalEntry(report);

      // Overview bias
      if (bias) {
        bias.textContent = trend.classification;
      }
      if (biasNote) {
        biasNote.textContent =
          "EMA20 " + ema20.value.toFixed(2) +
          " / EMA50 " + ema50.value.toFixed(2) +
          " · RSI " + rsi14.value.toFixed(1);
      }

      // Live indicator metrics (Overview)
      const elEma20 = document.getElementById("live-ema20");
      const elEma50 = document.getElementById("live-ema50");
      const elRsi = document.getElementById("live-rsi");
      if (elEma20) elEma20.textContent = ema20.value.toFixed(4);
      if (elEma50) elEma50.textContent = ema50.value.toFixed(4);
      if (elRsi) elRsi.textContent = rsi14.value.toFixed(2);

      // Scanner
      const scannerResult = document.getElementById("scanner-result");
      if (scannerResult) {
        scannerResult.innerHTML =
          "<strong>Transparent results</strong><br>" +
          "EMA20: " + ema20.value.toFixed(4) +
          " &nbsp;|&nbsp; EMA50: " + ema50.value.toFixed(4) +
          " &nbsp;|&nbsp; RSI14: " + rsi14.value.toFixed(2) +
          "<br>Trend: " + trend.classification +
          " · Momentum: " + momentum.classification +
          " · Candles used: " + candles.length;
      }

      const scannerRsi = document.getElementById("scanner-rsi");
      if (scannerRsi) scannerRsi.textContent = rsi14.value.toFixed(2);

      // Risk detail
      const riskDetail = document.getElementById("risk-detail");
      if (riskDetail) {
        riskDetail.textContent =
          "Accepted candles: " + risk.accepted +
          " | Rejected: " + risk.rejected +
          " | Average candle range: " + risk.averageRange.toFixed(4) +
          " | Range %: " + risk.rangePercent.toFixed(3) + "%.";
      }

      showEvent(
        "FOUR AGENTS COMPLETED",
        "Trend: " + trend.classification +
        " | Momentum: " + momentum.classification +
        " | Risk: " + risk.classification +
        " | Consensus: " + consensus.classification +
        ". EMA20=" + ema20.value.toFixed(2) +
        " RSI=" + rsi14.value.toFixed(1) +
        ". Fictional educational data only.",
        "SIMULATION"
      );

    } catch (error) {
      console.error("HABIBI analysis error:", error);

      showEvent(
        "ANALYSIS ERROR",
        error.message || "Unexpected analysis error.",
        "ERROR"
      );
    }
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

    const labels = {
      overview: "Overview",
      scanner: "Market Scanner",
      agents: "AI Agents",
      signals: "Signal Journal",
      risk: "Risk Laboratory"
    };

    if (title) title.textContent = labels[name];

    // re-render journal when opening signals view
    if (name === "signals") {
      renderJournal();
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

  // INITIALIZATION
  openView("overview");
  renderJournal(); // show any previously saved entries

  const modules = checkModules();

  showEvent(
    modules.ok ? "SYSTEM READY" : "SYSTEM CHECK",
    modules.ok
      ? "All five educational modules loaded. Four analysis agents ready. Journal persistence active."
      : "Waiting for: " + modules.missing.join(", "),
    modules.ok ? "READY" : "CHECK"
  );

})();
