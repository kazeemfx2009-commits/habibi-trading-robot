
/*
 * HABIBI TRADING ROBOT
 * Stage 2B: RSI Calculation Engine
 *
 * Historical educational data only.
 * No live trading or order execution.
 */

(function (global) {
  "use strict";

  function calculateRSI(values, period = 14) {
    if (!Array.isArray(values)) {
      return {
        ok: false,
        reason: "Price data must be an array."
      };
    }

    if (!Number.isInteger(period) || period <= 0) {
      return {
        ok: false,
        reason: "Invalid RSI period."
      };
    }

    if (values.length < period + 1) {
      return {
        ok: false,
        reason: "Insufficient data for RSI calculation."
      };
    }

    const prices = values.map(Number);

    if (!prices.every(Number.isFinite) ||
        prices.some(price => price <= 0)) {
      return {
        ok: false,
        reason: "Invalid price data."
      };
    }

    let gains = 0;
    let losses = 0;

    for (let i = 1; i <= period; i++) {
      const change = prices[i] - prices[i - 1];

      if (change > 0) {
        gains += change;
      } else {
        losses += Math.abs(change);
      }
    }

    let averageGain = gains / period;
    let averageLoss = losses / period;

    for (let i = period + 1; i < prices.length; i++) {
      const change = prices[i] - prices[i - 1];

      const gain = Math.max(change, 0);
      const loss = Math.max(-change, 0);

      averageGain =
        ((averageGain * (period - 1)) + gain) / period;

      averageLoss =
        ((averageLoss * (period - 1)) + loss) / period;
    }

    let rsi;

    if (averageGain === 0 && averageLoss === 0) {
      rsi = 50;
    } else if (averageLoss === 0) {
      rsi = 100;
    } else if (averageGain === 0) {
      rsi = 0;
    } else {
      const relativeStrength = averageGain / averageLoss;
      rsi = 100 - (100 / (1 + relativeStrength));
    }

    return {
      ok: true,
      period: period,
      value: rsi,
      averageGain: averageGain,
      averageLoss: averageLoss
    };
  }

  function calculateRSI14(values) {
    return calculateRSI(values, 14);
  }

  global.HabibiRSI = {
    calculateRSI: calculateRSI,
    calculateRSI14: calculateRSI14
  };

})(typeof window !== "undefined" ? window : globalThis);
