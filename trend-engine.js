
/*
 * HABIBI TRADING ROBOT
 * Stage 3A: Trend Analysis Engine
 *
 * Educational analysis using historical data only.
 * No live trading, financial advice, or order execution.
 */

(function (global) {
  "use strict";

  function analyzeTrend(ema20, ema50, rsi14) {
    const shortEMA = Number(ema20);
    const longEMA = Number(ema50);
    const rsi = Number(rsi14);

    if (
      !Number.isFinite(shortEMA) ||
      !Number.isFinite(longEMA) ||
      !Number.isFinite(rsi) ||
      rsi < 0 ||
      rsi > 100
    ) {
      return {
        ok: false,
        reason: "Invalid indicator values."
      };
    }

    let trend;
    let momentum;
    let summary;

    // Describe the relationship between the EMAs.
    if (shortEMA > longEMA) {
      trend = "UPWARD STRUCTURE";
    } else if (shortEMA < longEMA) {
      trend = "DOWNWARD STRUCTURE";
    } else {
      trend = "MIXED STRUCTURE";
    }

    // Describe RSI without producing a trading instruction.
    if (rsi >= 70) {
      momentum = "ELEVATED MOMENTUM";
    } else if (rsi <= 30) {
      momentum = "LOWER MOMENTUM";
    } else {
      momentum = "MODERATE MOMENTUM";
    }

    summary =
      trend + " with " + momentum.toLowerCase() + ".";

    return {
      ok: true,
      trend: trend,
      momentum: momentum,
      summary: summary,
      details: {
        ema20: shortEMA,
        ema50: longEMA,
        rsi14: rsi,
        method: "EMA relationship and RSI description",
        dataType: "Educational historical data"
      }
    };
  }

  global.HabibiTrendEngine = {
    analyzeTrend: analyzeTrend
  };

})(typeof window !== "undefined" ? window : globalThis);
