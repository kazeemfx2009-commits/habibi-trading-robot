
"use strict";

/*
 * HABIBI TRADING ROBOT
 * Stage 1: Market Data Integration
 * Educational simulation only.
 */

const title = document.getElementById("page-title");
const eventTitle = document.getElementById("event-title");
const eventCopy = document.getElementById("event-copy");
const eventTag = document.getElementById("event-tag");
const bias = document.getElementById("bias");
const biasNote = document.getElementById("bias-note");

const views = {
  overview: "Overview",
  scanner: "Market scanner",
  agents: "AI agents",
  signals: "Signal journal",
  risk: "Risk laboratory"
};

const modulesReady =
  window.HabibiDataCore &&
  window.HabibiMarketData;

function updateEvent(tag, heading, message) {
  eventTag.textContent = tag;
  eventTitle.textContent = heading;
  eventCopy.textContent = message;
}

// Dashboard navigation
document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    const selectedView =
      views[button.dataset.view] || "Overview";

    title.textContent = selectedView;

    updateEvent(
      "FOUNDATION",
      selectedView + " selected",
      "This educational section is under development."
    );
  });
});

// Fictional demonstration candles
const demoCandles = [
  {
    timestamp: 1798502400000,
    open: 100,
    high: 105,
    low: 98,
    close: 103,
    volume: 1200
  },
  {
    timestamp: 1798506000000,
    open: 103,
    high: 108,
    low: 101,
    close: 106,
    volume: 1500
  },
  {
    timestamp: 1798509600000,
    open: 106,
    high: 109,
    low: 102,
    close: 104,
    volume: 1350
  },
  {
    timestamp: 1798513200000,
    open: 104,
    high: 107,
    low: 100,
    close: 102,
    volume: 1100
  }
];

// Validate educational market data
function runDataCheck() {
  if (!modulesReady) {
    updateEvent(
      "MODULE ERROR",
      "Market modules unavailable",
      "Check that data-engine.js and market-data.js load before app.js."
    );
    return;
  }

  try {
    const result = window.HabibiMarketData.ingestCandles({
      assetClass: "CRYPTO",
      symbol: "DEMO/USDT",
      timeframe: "1H",
      source: "FICTIONAL_SAMPLE_DATA",
      candles: demoCandles
    });

    const validation = result.validation;

    // Match the actual validation engine output.
    const received = validation.received;
    const valid = validation.accepted;
    const invalid = validation.rejected;

    const passed =
      validation.ok &&
      received > 0 &&
      valid > 0;

    updateEvent(
      passed ? "VALIDATION PASSED" : "VALIDATION FAILED",
      "Educational data check completed",
      "Asset: " + result.assetClass +
      " | Symbol: " + result.symbol +
      " | Received candles: " + received +
      " | Valid candles: " + valid +
      " | Invalid candles: " + invalid +
      " | Duplicates: " + validation.duplicates +
      " | Fictional sample data."
    );

    return passed;

  } catch (error) {
    updateEvent(
      "ERROR",
      "Data processing failed",
      error.message
    );

    return false;
  }
}

// Demo analysis button
document.getElementById("scan-button").addEventListener("click", () => {
  bias.textContent = "WAIT";
  biasNote.textContent = "Educational demonstration only";

  const passed = runDataCheck();

  if (passed) {
    updateEvent(
      "DEMO RESULT",
      "Market data validation passed",
      "Trend Agent: awaiting analysis. Momentum Agent: awaiting analysis. Risk Agent: awaiting analysis. Consensus Agent: WAIT. The sample candles passed structural validation. No live market prediction is being generated."
    );
  }
});

// Initial application status
if (modulesReady) {
  updateEvent(
    "READY",
    "Workspace initialized",
    "Market validation and ingestion modules loaded successfully. Fictional demonstration data is available."
  );
} else {
  updateEvent(
    "MODULE ERROR",
    "Module loading check failed",
    "One or more market-data modules could not be loaded."
  );
}
