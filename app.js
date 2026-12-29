
"use strict";

/*
 * HABIBI TRADING ROBOT
 * Stage 2C: EMA + RSI Diagnostic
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

function updateEvent(tag, heading, message) {
  eventTag.textContent = tag;
  eventTitle.textContent = heading;
  eventCopy.textContent = message;
}

function checkModules() {
  return {
    data: typeof window.HabibiDataCore,
    market: typeof window.HabibiMarketData,
    ema: typeof window.HabibiIndicators,
    rsi: typeof window.HabibiRSI
  };
}

const modules = checkModules();

const modulesReady =
  modules.data === "object" &&
  modules.market === "object" &&
  modules.ema === "object" &&
  modules.rsi === "object";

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
      "This educational interface will receive its dedicated workflow in a later stage."
    );
  });
});

/*
 * Generate 60 fictional historical candles.
 * These are test values, not live market data.
 */

const demoCandles = Array.from({ length: 60 }, (_, i) => {
  const close =
    100 + (i * 0.15) + Math.sin(i / 4) * 1.2;

  const previousClose = i === 0
    ? close - 0.2
    : 100 + ((i - 1) * 0.15) +
      Math.sin((i - 1) / 4) * 1.2;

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
    const current = checkModules();

    updateEvent(
      "MODULE ERROR",
      "Required module unavailable",
      "Data Core: " + current.data +
      " | Market: " + current.market +
      " | EMA: " + current.ema +
      " | RSI: " + current.rsi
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

    const closes = validation.candles.map(
      candle => candle.close
    );

    const ema20 =
      window.HabibiIndicators.calculateEMA20(closes);

    const ema50 =
      window.HabibiIndicators.calculateEMA50(closes);

    const rsi14 =
      window.HabibiRSI.calculateRSI14(closes);

    if (!ema20.ok || !ema50.ok || !rsi14.ok) {
      throw new Error(
        "One or more indicator calculations failed."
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
      " | Data validation passed. Fictional educational data only."
    );

    return true;

  } catch (error) {
    updateEvent(
      "ERROR",
      "Analysis failed",
      error.message
    );

    return false;
  }
}

document.getElementById("scan-button").addEventListener("click", () => {
  bias.textContent = "WAIT";
  biasNote.textContent = "Educational demonstration only";

  runDataCheck();
});

/*
 * Initial module diagnostic.
 */

updateEvent(
  "MODULE DIAGNOSTIC",
  "JavaScript module check",
  "Data Core: " + modules.data +
  " | Market: " + modules.market +
  " | EMA: " + modules.ema +
  " | RSI: " + modules.rsi
);
