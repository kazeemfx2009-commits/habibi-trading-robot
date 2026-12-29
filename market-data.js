
/*
 * HABIBI TRADING ROBOT
 * Stage 1: Market Data Ingestion
 *
 * Educational data processing only.
 * No broker connection or trade execution.
 */

(function (global) {
  "use strict";

  function ingestCandles(options) {
    const core = global.HabibiDataCore;

    if (!core || typeof core.validateCandles !== "function") {
      throw new Error("Data validation engine is not loaded.");
    }

    if (!options || typeof options !== "object") {
      throw new Error("Market data options are required.");
    }

    const assetClass = String(options.assetClass || "").toUpperCase();
    const symbol = String(options.symbol || "").trim();
    const timeframe = String(options.timeframe || "").trim();
    const candles = options.candles;

    if (!["CRYPTO", "FOREX"].includes(assetClass)) {
      throw new Error("Asset class must be CRYPTO or FOREX.");
    }

    if (!symbol) {
      throw new Error("A market symbol is required.");
    }

    if (!timeframe) {
      throw new Error("A timeframe is required.");
    }

    if (!Array.isArray(candles) || candles.length === 0) {
      throw new Error("No candle data was supplied.");
    }

    const validation = core.validateCandles(candles);

    return {
      assetClass: assetClass,
      symbol: symbol,
      timeframe: timeframe,
      receivedAt: new Date().toISOString(),
      source: options.source || "USER_SUPPLIED_DATA",
      validation: validation,
      processingMode: "EDUCATIONAL"
    };
  }

  global.HabibiMarketData = {
    ingestCandles: ingestCandles
  };

})(window);
