"use strict";

/*
 * HABIBI TRADING ROBOT
 * Stage 5A: Multi-Agent Intelligence Engine
 *
 * Four independent rule-based educational agents.
 * Fictional sample data only.
 * No live market signals or trade execution.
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

  const journal = [];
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

  // AGENT 1: TREND ANALYSIS
  function trendAgent(ema20, ema50, trendEngine) {
    const result = trendEngine.analyzeTrend(
      ema20,
      ema50,
      trendEngine.rsiValue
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

  // AGENT 2: MOMENTUM ANALYSIS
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

  // AGENT 3: DATA QUALITY AND RISK EDUCATION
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

  // AGENT 4: COMBINED EDUCATIONAL REVIEW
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
        </div>

        <article class="panel">
          <div class="panel-head">
            <h3>Educational market scan</h3>
            <span class="tag">SIMULATION</span>
          </div>
          <p>Calculate EMA20, EMA50, RSI14 and agent observations.</p>
          <button class="primary" id="scanner-run">
            Run demo scan
          </button>
          <p id="scanner-result">Waiting for analysis...</p>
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
          <span class="tag">RULE-BASED SIMULATION</span>
        </article>
      `
    ),

    signals: createView(
      "view-signals",
      "SIGNAL JOURNAL",
      "A record of completed educational analysis sessions.",
      `
        <article class="panel">
          <div class="panel-head">
            <h3>Analysis history</h3>
            <span class="tag">SESSION DEMO</span>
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
      {
        key: "trend",
        result: report.trend
      },
      {
        key: "momentum",
        result: report.momentum
      },
      {
        key: "risk",
        result: report.risk
      },
      {
        key: "consensus",
        result: report.consensus
      }
    ];

    agents.forEach(agent => {
      const status = document.getElementById(
        agent.key + "-status"
      );

      const output = document.getElementById(
        agent.key + "-report"
      );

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
  }

  // SESSION JOURNAL
  function addJournalEntry(report) {
    journal.unshift({
      number: journal.length + 1,
      time: new Date().toLocaleTimeString(),
      trend: report.trend.classification,
      momentum: report.momentum.classification,
      consensus: report.consensus.classification
    });

    const list = document.getElementById("journal-list");
    const empty = document.getElementById("journal-empty");

    if (!list) return;

    if (empty) empty.hidden = true;

    const entry = document.createElement("article");
    entry.className = "agent-row";

    const details = document.createElement("div");

    const heading = document.createElement("b");
    heading.textContent = "Demo analysis #" + journal.length;

    const time = document.createElement("small");
    time.textContent = report.time;

    const summary = document.createElement("p");
    summary.textContent =
      "Trend: " + report.trend.classification +
      " | Momentum: " + report.momentum.classification +
      " | Consensus: " + report.consensus.classification;

    details.appendChild(heading);
    details.appendChild(document.createElement("br"));
    details.appendChild(time);
    details.appendChild(summary);

    entry.appendChild(details);
    list.prepend(entry);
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
          candles: createDemoCandles()
        });

      if (!ingestion || !ingestion.validation) {
        throw new Error("Market data validation unavailable.");
      }

      const validation = ingestion.validation;

      if (!validation.ok) {
        throw new Error("Sample candle validation failed.");
      }

      const candles = validation.candles;
      const closes = candles.map(candle => candle.close);

      const ema20 =
        window.HabibiIndicators.calculateEMA20(closes);

      const ema50 =
        window.HabibiIndicators.calculateEMA50(closes);

      const rsi14 =
        window.HabibiRSI.calculateRSI14(closes);

      if (
        !ema20 || !ema20.ok ||
        !ema50 || !ema50.ok ||
        !rsi14 || !rsi14.ok
      ) {
        throw new Error("Indicator calculations failed.");
      }

      const trendEngine = window.HabibiTrendEngine;

      const trend = trendAgent(
        ema20.value,
        ema50.value,
        {
          rsiValue: rsi14.value,
          analyzeTrend: trendEngine.analyzeTrend
        }
      );

      const momentum = momentumAgent(rsi14.value);

      const risk = riskAgent(candles, validation);

      const consensus = consensusAgent(
        trend,
        momentum,
        risk
      );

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
        time: new Date().toLocaleTimeString()
      };

      latestReport = report;

      updateAgentDisplay(report);
      addJournalEntry(report);

      if (bias) {
        bias.textContent = trend.classification;
      }

      if (biasNote) {
        biasNote.textContent = trend.observation;
      }

      const scannerResult =
        document.getElementById("scanner-result");

      if (scannerResult) {
        scannerResult.textContent =
          "EMA20: " + ema20.value.toFixed(4) +
          " | EMA50: " + ema50.value.toFixed(4) +
          " | RSI14: " + rsi14.value.toFixed(2) +
          " | Trend: " + trend.classification;
      }

      const riskDetail =
        document.getElementById("risk-detail");

      if (riskDetail) {
        riskDetail.textContent =
          "Accepted candles: " + risk.accepted +
          " | Rejected candles: " + risk.rejected +
          " | Average candle range: " +
          risk.averageRange.toFixed(4) +
          " | Illustrative range percentage: " +
          risk.rangePercent.toFixed(3) + "%.";
      }

      showEvent(
        "FOUR AGENTS COMPLETED",
        "Trend: " + trend.classification +
        " | Momentum: " + momentum.classification +
        " | Risk: " + risk.classification +
        " | Consensus: " + consensus.classification +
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

  const scannerButton =
    document.getElementById("scanner-run");

  if (scannerButton) {
    scannerButton.addEventListener("click", runAnalysis);
  }

  // INITIALIZATION
  openView("overview");

  const modules = checkModules();

  showEvent(
    modules.ok ? "SYSTEM READY" : "SYSTEM CHECK",
    modules.ok
      ? "All five educational modules loaded. Four analysis agents ready."
      : "Waiting for: " + modules.missing.join(", "),
    modules.ok ? "READY" : "CHECK"
  );

})();