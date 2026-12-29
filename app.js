
"use strict";

/*
 * HABIBI TRADING ROBOT
 * Stage 1: Market Data Integration
 *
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

// Check whether the two market modules loaded.
const modulesReady =
  typeof window.HabibiDataCore !== "undefined" &&
  typeof window.HabibiMarketData !== "undefined";

function updateEvent(tag, heading, message) {
  eventTag.textContent = tag;
  eventTitle.textContent = heading;
  eventCopy.textContent = message;
}

// Dashboard navigation.
document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    const selectedView = views[button.dataset.view] || "Overview";

    title.textContent = selectedView;

    updateEvent(
      "FOUNDATION",
      selectedView + " selected",
      "This section is part of the educational interface. Its dedicated workflow will be developed in a later stage."
    );
  });
});

// Demonstration candle dataset.
// These values are fictional and are not live market data.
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

// Run educational data validation.
function runDataCheck() {
  if (!modulesReady) {
    updateEvent(
      "MODULE ERROR",
      "Market modules unavailable",
      "Check that data-engine.js and market-data.js exist and load before app.js."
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

    updateEvent(
      validation.valid ? "VALIDATION PASSED" : "VALIDATION FAILED",
      "Educational data check completed",
      "Asset: " + result.assetClass +
      " | Symbol: " + result.symbol +
      " | Received candles: " + validation.total +
      " | Valid candles: " + validation.validCount +
      " | Invalid candles: " + validation.invalidCount +
      " | This is fictional sample data."
    );

  } catch (error) {
    updateEvent(
      "ERROR",
      "Data processing failed",
      error.message
    );
  }
}

// Demo analysis button.
document.getElementById("scan-button").addEventListener("click", () => {
  bias.textContent = "WAIT";
  biasNote.textContent = "Educational demonstration only";

  if (!modulesReady) {
    updateEvent(
      "MODULE ERROR",
      "Required modules not loaded",
      "The data validation and ingestion modules could not be found."
    );

    return;
  }

  runDataCheck();

  if (eventTag.textContent === "VALIDATION PASSED") {
    updateEvent(
      "DEMO RESULT",
      "Demo analysis completed",
      "Trend Agent: mixed structure. Momentum Agent: neutral strength. Risk Agent: insufficient confirmation. Consensus Agent: WAIT. Data validation passed using fictional sample candles. This is not a live market prediction."
    );
  }
});

// Initial application status.
if (modulesReady) {
  updateEvent(
    "READY",
    "Workspace initialized",
    "Market validation and ingestion modules loaded successfully. The dashboard is using fictional sample data."
  );
} else {
  updateEvent(
    "MODULE ERROR",
    "Module loading check failed",
    "One or more market-data modules are missing or failed to load."
  );
}
