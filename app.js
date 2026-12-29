
"use strict";

/*
 * HABIBI TRADING ROBOT
 * Stage 2C: EMA + RSI Integration
 * Historical educational simulation only.
 * No live trading or order execution.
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
  typeof window.HabibiDataCore !== "undefined" &&
  typeof window.HabibiMarketData !== "undefined" &&
  typeof window.HabibiIndicators !== "undefined" &&
  typeof window.HabibiRSI !== "undefined";

function updateEvent(tag, heading, message) {
  eventTag.textContent = tag;
  eventTitle.textContent = heading;
  eventCopy.textContent = message;
}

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
      "This educational interface will receive its dedicated workflow in a later stage."
    );
  });
});

/*
 * Generate 60 fictional historical candles.
 * These are test values, not live market data.
 */

const demoCandles = Array.from({ length: 60 }, (_, i) => {
  const close = 100 + (i * 0.15) + Math.sin(i / 4) * 1.2;

  const previousClose = i === 0
    ? close - 0.2
    : 100 + ((i - 1) * 0.15) + Math.sin((i - 1) / 4) * 1.2;

  const open = previousClose;

  return {
    timestamp: 1700000000000 + (i * 3600000),
    open: open,
    high: Math.max(open, close) + 0.8,
    low: Math.min(open, close) - 0.8,
    close: close,
    volume: 1000 + (i * 25)
  };
});

function runDataCheck() {
  if (!modulesReady) {
    updateEvent(
      "MODULE ERROR",
      "Market modules unavailable",
      "Check that data-engine.js, market-data.js, indicators.js and rsi.js load before app.js."
    );
    return false;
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

    const passed =
      validation.ok === true &&
      validation.accepted >= 50;

    if (!passed) {
      updateEvent(
        "VALIDATION FAILED",
        "Historical data check failed",
        "Received: " + validation.received +
        " | Accepted: " + validation.accepted +
        " | Rejected: " + validation.rejected
      );
      return false;
    }

    const closes = validation.candles.map(candle => candle.close);

    // Calculate EMA indicators.
    const ema20 = window.HabibiIndicators.calculateEMA20(closes);
    const ema50 = window.HabibiIndicators.calculateEMA50(closes);

    // Calculate RSI 14.
    const rsi14 = window.HabibiRSI.calculateRSI14(closes);

    if (!ema20.ok || !ema50.ok || !rsi14.ok) {
      throw new Error(
        "Indicator calculation failed. Check historical data length."
      );
    }

    updateEvent(
      "DEMO RESULT",
      "EMA and RSI calculations completed",
      "Asset: " + result.symbol +
      " | Historical candles: " + validation.accepted +
      " | EMA 20: " + ema20.value.toFixed(4) +
      " | EMA 50: " + ema50.value.toFixed(4) +
      " | RSI 14: " + rsi14.value.toFixed(2) +
      " | Validation passed. Fictional educational data only."
    );

    return true;

  } catch (error) {
    updateEvent("ERROR", "Analysis failed", error.message);
    return false;
  }
}

document.getElementById("scan-button").addEventListener("click", () => {
  bias.textContent = "WAIT";
  biasNote.textContent = "Educational demonstration only";

  const passed = runDataCheck();

  if (passed) {
    updateEvent(
      "DEMO RESULT",
      "Indicator analysis completed",
      eventCopy.textContent +
      " | EMA and RSI calculations passed. " +
      "No live market prediction or trading signal."
    );
  }
});

if (modulesReady) {
  updateEvent(
    "READY",
    "Workspace initialized",
    "Market validation, ingestion, EMA and RSI 14 modules loaded successfully."
  );
} else {
  updateEvent(
    "MODULE ERROR",
    "Module loading check failed",
    "One or more required JavaScript modules are missing."
  );
}
