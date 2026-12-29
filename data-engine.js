

/* HABIBI TRADING ROBOT
   Stage 1A: Market Data Validation Core
*/

(function (root) {
  "use strict";

  function normalizeCandle(input) {
    if (!input || typeof input !== "object") {
      return { ok: false, reason: "Invalid candle object" };
    }

    const timestamp = Number(input.timestamp);
    const open = Number(input.open);
    const high = Number(input.high);
    const low = Number(input.low);
    const close = Number(input.close);
    const volume = input.volume == null ? null : Number(input.volume);

    if (![timestamp, open, high, low, close].every(Number.isFinite)) {
      return { ok: false, reason: "Invalid numeric data" };
    }

    if (timestamp <= 0 ||
        [open, high, low, close].some(v => v <= 0)) {
      return { ok: false, reason: "Invalid timestamp or price" };
    }

    if (high < low ||
        high < Math.max(open, close) ||
        low > Math.min(open, close)) {
      return { ok: false, reason: "Invalid OHLC relationship" };
    }

    if (volume !== null &&
        (!Number.isFinite(volume) || volume < 0)) {
      return { ok: false, reason: "Invalid volume" };
    }

    return {
      ok: true,
      candle: {
        timestamp: Math.trunc(timestamp),
        open, high, low, close, volume
      }
    };
  }

  function validateCandles(rows) {
    if (!Array.isArray(rows)) {
      return { ok: false, candles: [], errors: ["Expected array"] };
    }

    const accepted = [];
    const errors = [];
    let rejected = 0;

    rows.forEach((row, index) => {
      const result = normalizeCandle(row);

      if (result.ok) {
        accepted.push(result.candle);
      } else {
        rejected++;
        errors.push("Row " + index + ": " + result.reason);
      }
    });

    accepted.sort((a, b) => a.timestamp - b.timestamp);

    const unique = [];
    const seen = new Set();
    let duplicates = 0;

    accepted.forEach(candle => {
      if (seen.has(candle.timestamp)) {
        duplicates++;
      } else {
        seen.add(candle.timestamp);
        unique.push(candle);
      }
    });

    return {
      ok: rejected === 0,
      candles: unique,
      received: rows.length,
      accepted: unique.length,
      rejected,
      duplicates,
      errors
    };
  }

  function getDataStatus(lastTimestamp, nowMs, maxAgeMs, sourceStatus) {
    const allowed = ["LIVE", "DELAYED", "STALE", "OFFLINE"];
    const status = String(sourceStatus || "OFFLINE").toUpperCase();

    if (!allowed.includes(status) || status === "OFFLINE") {
      return "OFFLINE";
    }

    if (![lastTimestamp, nowMs, maxAgeMs].every(Number.isFinite)) {
      return "OFFLINE";
    }

    if (nowMs - lastTimestamp > maxAgeMs) {
      return "STALE";
    }

    return status;
  }

  const HabibiDataCore = {
    normalizeCandle,
    validateCandles,
    getDataStatus
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = HabibiDataCore;
  } else {
    root.HabibiDataCore = HabibiDataCore;
  }

})(typeof globalThis !== "undefined" ? globalThis : this);
