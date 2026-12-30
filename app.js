
"use strict";

/*
 * HABIBI TRADING ROBOT
 * Stage 3C: Validation and Trend Integration
 * Fictional educational data only.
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
          "The market data module did not return validation results.",
          "ERROR"
        );
        return;
      }

      const validation = ingestion.validation;

      if (!validation.ok) {
        showEvent(
          "DATA VALIDATION FAILED",
          JSON.stringify({
            received: validation.received,
            accepted: validation.accepted,
            rejected: validation.rejected,
            duplicates: validation.duplicates,
            errors: validation.errors
          }),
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
          "Unable to calculate the educational indicators.",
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
          "TREND ERROR",
          trend.reason,
          "ERROR"
        );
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

    } catch (error) {
      showEvent(
        "SYSTEM ERROR",
        error.message || "Unexpected error.",
        "ERROR"
      );
    }
  }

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

  if (scanButton) {
    scanButton.addEventListener("click", runAnalysis);
  }

  const modules = checkModules();

  showEvent(
    modules.ok ? "SYSTEM READY" : "SYSTEM CHECK",
    modules.ok
      ? "All five educational modules loaded."
      : "Waiting for: " + modules.missing.join(", "),
    modules.ok ? "READY" : "CHECK"
  );
})();
