
"use strict";

/*
 * HABIBI TRADING ROBOT
 * Stage 3C: Trend Analysis Integration
 *
 * Fictional historical data only.
 * Educational demonstration. No live trading or execution.
 */

(function () {
  const title = document.getElementById("page-title");
  const eventTitle = document.getElementById("event-title");
  const eventCopy = document.getElementById("event-copy");
  const eventTag = document.getElementById("event-tag");
  const bias = document.getElementById("bias");
  const biasNote = document.getElementById("bias-note");
  const scanButton = document.getElementById("scan-button");

  function showEvent(heading, message, tag) {
    if (eventTitle) eventTitle.textContent = heading;
    if (eventCopy) eventCopy.textContent = message;
    if (eventTag) eventTag.textContent = tag;
  }

  function checkModules() {
    const required = {
      DataCore: window.HabibiDataCore,
      MarketData: window.HabibiMarketData,
      Indicators: window.HabibiIndicators,
      RSI: window.HabibiRSI,
      TrendEngine: window.HabibiTrendEngine
    };

    const missing = Object.keys(required).filter(
      name => !required[name]
    );

    return {
      ok: missing.length === 0,
      missing: missing
    };
  }

  function createDemoCandles() {
    const candles = [];
    let price = 100;

    for (let i = 0; i < 60; i++) {
      const open = price;
      const change = 0.15 + (i * 0.008);
      const close = open + change;

      candles.push({
        timestamp: 1700000000 + (i * 3600),
        open: open,
        high: close + 0.12,
        low: open - 0.10,
        close: close,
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
          "Missing modules: " + modules.missing.join(", "),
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

      // Validation results are nested inside ingestion.validation.
      const validation = ingestion && ingestion.validation;

      if (!validation || !validation.ok) {
        const reason = validation &&
          validation.errors &&
          validation.errors.length
          ? validation.errors.join("; ")
          : "The sample data did not pass validation.";

        showEvent(
          "DATA VALIDATION FAILED",
          reason,
          "ERROR"
        );
        return;
      }

      // Use the validated candles returned by the validation engine.
      const candles = validation.candles;

      if (!Array.isArray(candles) || candles.length < 51) {
        showEvent(
          "INSUFFICIENT DATA",
          "At least 51 validated candles are required for this demo.",
          "ERROR"
        );
        return;
      }

      const closes = candles.map(candle => candle.close);

      const ema20 =
        window.HabibiIndicators.calculateEMA20(closes);

      const ema50 =
        window.HabibiIndicators.calculateEMA50(closes);

      const rsi14 =
        window.HabibiRSI.calculateRSI14(closes);

      if (!ema20.ok || !ema50.ok || !rsi14.ok) {
        showEvent(
          "INDICATOR CALCULATION FAILED",
          "One or more educational indicators could not be calculated.",
          "ERROR"
        );
        return;
      }

      const trend = window.HabibiTrendEngine.analyzeTrend(
        ema20.value,
        ema50.value,
        rsi14.value
      );

      if (!trend.ok) {
        showEvent(
          "TREND ANALYSIS FAILED",
          trend.reason || "Trend analysis could not be completed.",
          "ERROR"
        );
        return;
      }

      if (bias) bias.textContent = trend.trend;
      if (biasNote) biasNote.textContent = trend.summary;

      showEvent(
        "TREND ANALYSIS COMPLETED",
        "Asset: DEMO/USDT | Historical candles: " +
          candles.length +
          " | EMA 20: " +
          ema20.value.toFixed(4) +
          " | EMA 50: " +
          ema50.value.toFixed(4) +
          " | RSI 14: " +
          rsi14.value.toFixed(2) +
          " | Trend: " +
          trend.trend +
          " | Momentum: " +
          trend.momentum +
          ". Fictional educational data only.",
        "SIMULATION"
      );

    } catch (error) {
      showEvent(
        "SYSTEM ERROR",
        error.message || "An unexpected error occurred.",
        "ERROR"
      );
    }
  }

  // Navigation
  document.querySelectorAll("[data-view]").forEach(button => {
    button.addEventListener("click", () => {
      const view = button.getAttribute("data-view");

      document.querySelectorAll("[data-view]").forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      if (title && view) {
        title.textContent =
          view.charAt(0).toUpperCase() + view.slice(1);
      }
    });
  });

  // Analysis button
  if (scanButton) {
    scanButton.addEventListener("click", runAnalysis);
  }

  // Initial module check
  const modules = checkModules();

  if (modules.ok) {
    showEvent(
      "SYSTEM READY",
      "All five educational analysis modules loaded successfully.",
      "READY"
    );
  } else {
    showEvent(
      "SYSTEM CHECK",
      "Waiting for modules: " + modules.missing.join(", "),
      "CHECK"
    );
  }
})();
