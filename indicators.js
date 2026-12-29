
/*
 * HABIBI TRADING ROBOT
 * Stage 2A: Technical Indicators Engine
 *
 * EMA calculations using historical educational data.
 * No live trading or order execution.
 */

(function (global) {
  "use strict";

  function calculateEMA(values, period) {
    if (!Array.isArray(values) || values.length < period) {
      return {
        ok: false,
        reason: "Insufficient data for EMA calculation."
      };
    }

    if (!Number.isInteger(period) || period <= 0) {
      return {
        ok: false,
        reason: "Invalid EMA period."
      };
    }

    const numbers = values.map(Number);

    if (!numbers.every(Number.isFinite)) {
      return {
        ok: false,
        reason: "Invalid price data."
      };
    }

    const multiplier = 2 / (period + 1);

    let ema = numbers
      .slice(0, period)
      .reduce((sum, value) => sum + value, 0) / period;

    for (let i = period; i < numbers.length; i++) {
      ema = (numbers[i] - ema) * multiplier + ema;
    }

    return {
      ok: true,
      period: period,
      value: ema
    };
  }

  function calculateEMA20(values) {
    return calculateEMA(values, 20);
  }

  function calculateEMA50(values) {
    return calculateEMA(values, 50);
  }

  global.HabibiIndicators = {
    calculateEMA: calculateEMA,
    calculateEMA20: calculateEMA20,
    calculateEMA50: calculateEMA50
  };

})(typeof window !== "undefined" ? window : globalThis);
