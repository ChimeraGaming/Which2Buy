window.createStorage = function ({
  RULES, getFitModelProfile, getState
}) {
  function analyzeStorage(breakdown, fitModel) {
    const state = getState();
    const libraryTotals = breakdown.reduce((totals, entry) => {
      totals.low += entry.lowTotal;
      totals.avg += entry.avgTotal;
      totals.high += entry.highTotal;
      return totals;
    }, { low: 0, avg: 0, high: 0 });

    const fitProfile = getFitModelProfile(fitModel);
    const reserveScale = fitProfile.reserveScale || {};
    const internalNeed = fitProfile.internalNeed || {};
    const osReserve = state.advanced.osReserveGb * (reserveScale.os || 1);
    const appReserve = state.advanced.appReserveGb * (reserveScale.app || 1);
    const cacheBase = state.advanced.cacheBaseGb * (reserveScale.cacheBase || 1);
    const cachePerHundred = state.advanced.cachePerHundredGb * (reserveScale.cachePerHundred || 1);
    const safetyBase = RULES.clamp(
      state.advanced.safetyBufferPct + (reserveScale.safetyShift || 0),
      reserveScale.safetyMin || 20,
      reserveScale.safetyMax || 35
    );
    const safetyLow = RULES.clamp(
      safetyBase + RULES.storageThresholds.minimumLikelySafetyShift,
      reserveScale.safetyMin || 20,
      reserveScale.safetyMax || 35
    );
    const safetyHigh = RULES.clamp(
      safetyBase + RULES.storageThresholds.comfortableUpperSafetyShift,
      reserveScale.safetyMin || 20,
      reserveScale.safetyMax || 35
    );

    const cacheLow = cacheBase + ((libraryTotals.low / 100) * cachePerHundred * 0.8);
    const cacheAvg = cacheBase + ((libraryTotals.avg / 100) * cachePerHundred);
    const cacheHigh = cacheBase + ((libraryTotals.high / 100) * cachePerHundred * 1.1);
    const sdFriendlyTotals = breakdown.reduce((totals, entry) => {
      if (!isSdFriendlyStorageEntry(entry)) {
        return totals;
      }

      totals.low += entry.lowTotal;
      totals.avg += entry.avgTotal;
      totals.high += entry.highTotal;
      return totals;
    }, { low: 0, avg: 0, high: 0 });

    const minimumLikely = (libraryTotals.low + osReserve + appReserve + cacheLow) * (1 + (safetyLow / 100));
    const expectedAverage = (libraryTotals.avg + osReserve + appReserve + cacheAvg) * (1 + (safetyBase / 100));
    const comfortableUpper = (libraryTotals.high + osReserve + appReserve + cacheHigh) * (1 + (safetyHigh / 100));
    const sdCardSizeGb = state.useSdCard === "yes" ? state.sdCardSizeGb : 0;
    const internalCoreNeed = osReserve
      + appReserve
      + cacheAvg
      + (internalNeed.coreBase || 0)
      + Math.min(internalNeed.coreMax || 24, libraryTotals.avg * (internalNeed.coreFactor || 0.12));
    const internalComfortNeed = osReserve
      + appReserve
      + cacheHigh
      + (internalNeed.comfortBase || 0)
      + Math.min(internalNeed.comfortMax || 32, libraryTotals.high * (internalNeed.comfortFactor || 0.15));

    return {
      fitModel,
      libraryTotals,
      reserves: {
        osReserve,
        appReserve,
        cacheLow,
        cacheAvg,
        cacheHigh,
        safetyLow,
        safetyBase,
        safetyHigh
      },
      sdCardSizeGb,
      sdFriendlyTotals,
      sdFriendlyShare: libraryTotals.avg > 0 ? (sdFriendlyTotals.avg / libraryTotals.avg) : 0,
      internalCoreNeed,
      internalComfortNeed,
      minimumLikely,
      expectedAverage,
      comfortableUpper
    };
  }

  function isSdFriendlyStorageEntry(entry) {
    if (!entry || entry.type !== "system") {
      return false;
    }

    if (["android", "switch", "wii-u", "ps3"].includes(entry.id)) {
      return false;
    }

    if (entry.avgPerGame <= 1.5) {
      return true;
    }

    if (entry.avgPerGame <= 4 && entry.computeRank <= 3) {
      return true;
    }

    return entry.avgPerGame <= 8 && entry.computeRank <= 2;
  }

  function getSdOvershootPenalty(device, storage, performance) {
    if (!storage.sdCardSizeGb || device.storage < storage.internalCoreNeed) {
      return 0;
    }

    const baselineInternalTarget = Math.max(128, Math.ceil(storage.internalCoreNeed / 64) * 64);
    const overshoot = Math.max(0, device.storage - baselineInternalTarget);
    const lowDemandProfile = performance.computeFloorRank <= 2 && performance.recommendedRam <= 12;
    const scale = lowDemandProfile ? 1.15 : 0.7;

    return Math.min(18, Math.round((overshoot / 128) * 3 * scale));
  }

  function getDeviceStoragePool(device, storage) {
    if (device.cardStorage) {
      // A replacement microSD card does not expand the bundled card itself.
      return Math.max(device.storage, storage.sdCardSizeGb || 0);
    }
    return device.storage + (storage.sdCardSizeGb || 0);
  }

  return {
    analyzeStorage, getSdOvershootPenalty, getDeviceStoragePool
  };
};
