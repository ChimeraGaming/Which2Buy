window.createScoring = function ({
  FIT_SCORE_WEIGHTS, RULES, getValidPrice, getPriceContext, getPriceAffordability,
  getRamTargetByRank, getRecommendationDevicePool, getDeviceBrandId, getBrandName,
  getSdOvershootPenalty, getDeviceStoragePool, formatFormFactorLabel,
  calculateDualScreenNeed, analyzeAccuracy, getLibraryCompatibilitySummary,
  buildCompatibilityStrengthLine, buildCompatibilityCautionLine, getExperienceFitBreakdown,
  buildExperienceNotes, getRoleIntensity, getPerformanceUsageBand, getPerformanceUsageScale,
  getTierWeightByRank, isNearNextRamThreshold, dedupeEntriesById, dedupeStrings, getState
}) {
  function analyzePerformance(breakdown, fitModel) {
    const state = getState();
    if (!breakdown.length) {
      return {
        fitModel,
        computeFloorRank: 1,
        minimumRamRank: 1,
        recommendedRamRank: 1,
        minimumRam: getRamTargetByRank(1, fitModel),
        recommendedRam: getRamTargetByRank(1, fitModel),
        ramScore: 1,
        bumpReasons: [],
        futureProofBump: false
      };
    }

    let computeFloorRank = 1;
    let ramScoreTotal = 0;
    let ramScoreWeight = 0;
    let peakPressure = 0;
    const bumpReasons = [];

    breakdown.forEach((entry) => {
      const performanceUsageBand = getPerformanceUsageBand(entry);
      const performanceScale = getPerformanceUsageScale(entry);
      const adjustedComputeRank = performanceUsageBand === "edge" && entry.computeRank === 4 ? 3 : entry.computeRank;
      computeFloorRank = Math.max(computeFloorRank, adjustedComputeRank);

      const roleIntensity = getRoleIntensity(performanceUsageBand);
      const scale = performanceScale;
      const effectiveRamScore = 1 + ((entry.performanceWeight - 1) * roleIntensity);
      ramScoreTotal += effectiveRamScore * scale;
      ramScoreWeight += scale;
    });

    const ramScore = ramScoreWeight ? (ramScoreTotal / ramScoreWeight) : 1;
    const minimumRamRank = RULES.ramTierRankFromScore(ramScore);
    const minimumTierWeight = getTierWeightByRank(minimumRamRank);

    breakdown.forEach((entry) => {
      const performanceUsageBand = getPerformanceUsageBand(entry);
      const performanceScale = getPerformanceUsageScale(entry);
      const pressure = Math.max(0, entry.performanceWeight - minimumTierWeight)
        * RULES.usageWeight(performanceUsageBand)
        * performanceScale;

      if (pressure > peakPressure) {
        peakPressure = pressure;
      }

      if (pressure > RULES.performanceThresholds.bumpPressure) {
        bumpReasons.push(entry);
      }
    });

    let recommendedRamRank = minimumRamRank;
    let futureProofBump = false;

    if (peakPressure > RULES.performanceThresholds.bumpPressure) {
      recommendedRamRank += 1;
    }

    if (state.futureProofBias >= 75 && minimumRamRank < 4 && isNearNextRamThreshold(ramScore, minimumRamRank)) {
      recommendedRamRank += 1;
      futureProofBump = true;
    }

    recommendedRamRank = RULES.clamp(recommendedRamRank, minimumRamRank, 4);

    // Miyoo documents these systems on its 128 MB Mini Plus. Keep the normal
    // recommendation target and limit the lower minimum to this light workload.
    const lightLibrary = fitModel === "retro-lite" && minimumRamRank === 1
      && breakdown.every((entry) => ["nes", "snes", "gb-gbc-gba"].includes(entry.id));

    return {
      fitModel,
      computeFloorRank,
      minimumRamRank,
      recommendedRamRank,
      minimumRam: lightLibrary ? 0.125 : getRamTargetByRank(minimumRamRank, fitModel),
      recommendedRam: getRamTargetByRank(recommendedRamRank, fitModel),
      ramScore,
      bumpReasons: dedupeEntriesById(bumpReasons),
      futureProofBump
    };
  }

  function scoreDevices(breakdown, storage, performance, accuracy) {
    const state = getState();
    const dualScreenNeed = calculateDualScreenNeed(breakdown);
    const budgetWeight = (100 - state.futureProofBias) / 100;
    const futureWeight = state.futureProofBias / 100;
    const retroLiteModel = performance.fitModel === "retro-lite";
    const candidateDevices = getRecommendationDevicePool();
    const priceContext = getPriceContext(candidateDevices);

    const allScores = candidateDevices.map((device) => {
      const strengths = [];
      const cautions = [];
      let rankScore = 0;
      const totalStoragePool = getDeviceStoragePool(device, storage);
      const sdCardMode = storage.sdCardSizeGb > 0;

      const computeDelta = device.computeRank - performance.computeFloorRank;
      if (computeDelta < 0) {
        rankScore -= 130 + (Math.abs(computeDelta) * 35);
        cautions.push("Falls below the performance floor for your heaviest systems.");
      } else if (computeDelta === 0) {
        rankScore += 42;
        strengths.push("Matches the performance floor.");
      } else {
        rankScore += (computeDelta === 1 ? 28 : 22) + (futureWeight * 12) - (budgetWeight * Math.max(0, computeDelta - 1) * 6);
        strengths.push(computeDelta === 1 ? "Adds useful performance headroom." : "Carries a lot of performance headroom.");
        if (computeDelta > 1 && budgetWeight > 0.55) {
          cautions.push("Carries more performance than your library strictly needs.");
        }
      }

      const ramDeltaFromRecommended = device.ram - performance.recommendedRam;
      if (ramDeltaFromRecommended >= 0) {
        rankScore += 34 - Math.min(12, ramDeltaFromRecommended / 2);
        strengths.push(device.ram === performance.recommendedRam ? "Lines up with the recommended RAM tier." : "Keeps extra RAM headroom.");
      } else if (device.ram >= performance.minimumRam) {
        rankScore += 10;
        cautions.push("Meets the minimum RAM tier, but not the recommended tier.");
      } else {
        rankScore -= 95;
        cautions.push("Drops below the minimum RAM tier.");
      }

      if (device.storage < storage.internalCoreNeed) {
        rankScore -= 24;
        cautions.push("Internal storage is tight even before leaning on an SD card.");
      }

      if (sdCardMode) {
        if (totalStoragePool >= storage.comfortableUpper) {
          rankScore += 12;
          strengths.push("Your total storage pool covers the comfortable upper estimate.");
        } else if (totalStoragePool >= storage.expectedAverage) {
          rankScore += 8;
          cautions.push("Current planned storage fits, but the upper range may still feel tight.");
        } else if (totalStoragePool >= storage.minimumLikely) {
          rankScore += 3;
          cautions.push("Meets the likely minimum, but you will manage installs sooner.");
        } else {
          rankScore -= 30;
          cautions.push("Current planned storage still falls short of the likely minimum.");
        }

        if (device.storage >= storage.internalCoreNeed) {
          rankScore += 4;
          strengths.push("Internal storage still leaves enough room for core daily use.");
        }

        const internalOvershootPenalty = getSdOvershootPenalty(device, storage, performance);
        if (internalOvershootPenalty > 0) {
          rankScore -= internalOvershootPenalty;
          cautions.push("Carries more internal storage than this setup needs once the SD card is counted.");
        }
      } else if (totalStoragePool >= storage.comfortableUpper) {
        rankScore += 28;
        strengths.push("Internal storage covers the comfortable upper estimate.");
      } else if (totalStoragePool >= storage.expectedAverage) {
        rankScore += 16;
        cautions.push("Average use fits internally, but the upper range may lean on a card.");
      } else if (totalStoragePool >= storage.minimumLikely) {
        rankScore += 8;
        cautions.push("Meets the likely minimum, but you will manage installs sooner.");
      } else {
        rankScore -= 30;
        cautions.push("Internal storage falls short of the likely minimum.");
      }

      const currentStoreStorageAdjustment = getCurrentStoreStorageAdjustment(device);
      rankScore += currentStoreStorageAdjustment.rankScore;
      if (currentStoreStorageAdjustment.note) {
        cautions.push(currentStoreStorageAdjustment.note);
      }

      const experienceNotes = buildExperienceNotes(getExperienceFitBreakdown(device, accuracy));
      experienceNotes.positives.forEach((note) => strengths.push(note));
      experienceNotes.cautions.forEach((note) => cautions.push(note));

      const clearsCoreFloor = device.computeRank >= performance.computeFloorRank
        && device.ram >= performance.minimumRam;
      const preferenceWeight = clearsCoreFloor ? 1.4 : 1;

      if (state.brandPreference !== "any") {
        if (getDeviceBrandId(device) === state.brandPreference) {
          rankScore += Math.round(24 * preferenceWeight);
          strengths.push(`Matches your ${getBrandName(state.brandPreference)} brand preference.`);
        } else {
          rankScore -= Math.round(9 * preferenceWeight);
          cautions.push(`Misses your preferred ${getBrandName(state.brandPreference)} brand.`);
        }
      }

      if (state.formFactor === "horizontal") {
        if (device.formFactor === "horizontal") {
          rankScore += Math.round(10 * preferenceWeight);
          strengths.push("Matches your horizontal preference.");
        } else {
          rankScore -= Math.round(4 * preferenceWeight);
          cautions.push("Misses your preferred form factor.");
        }
      }

      if (state.formFactor === "vertical") {
        if (device.formFactor === "vertical") {
          rankScore += Math.round(10 * preferenceWeight);
          strengths.push("Matches your vertical preference.");
        } else {
          rankScore -= Math.round(4 * preferenceWeight);
          cautions.push("Misses your preferred form factor.");
        }
      }

      if (state.formFactor === "clamshell") {
        if (device.formFactor === "clamshell") {
          rankScore += Math.round(12 * preferenceWeight);
          strengths.push("Matches your clamshell preference.");
        } else {
          rankScore -= Math.round(5 * preferenceWeight);
          cautions.push("Misses your preferred form factor.");
        }
      }

      if (dualScreenNeed > 0.15) {
        if (device.dualScreen) {
          rankScore += 18 * dualScreenNeed;
          strengths.push("Dual screens help your DS or 3DS mix.");
        } else {
          rankScore -= 10 * dualScreenNeed;
          cautions.push("A second screen would help for DS or 3DS.");
        }
      }

      rankScore += getPriceAffordability(device, priceContext) * 30 * budgetWeight;

      if (device.positioning === "balanced" && budgetWeight > 0.45 && performance.computeFloorRank === 3) {
        rankScore += 6;
      }

      if (device.positioning === "premium" && futureWeight > 0.65) {
        rankScore += 8;
      }

      if (device.positioning === "dual-screen" && state.formFactor === "clamshell") {
        rankScore += 6;
      }

      if (retroLiteModel) {
        if (device.computeRank <= 2) {
          rankScore += 10;
          strengths.push("Stays in a lighter retro power class.");
        } else {
          rankScore -= 18;
          cautions.push("Carries heavier Android style headroom than this retro lane really needs.");
        }

        if (device.ram > 4) {
          rankScore -= Math.min(10, 2 + ((device.ram - 4) * 0.75));
        }
      }

      const meetsMinimumCore = device.computeRank >= performance.computeFloorRank && device.ram >= performance.minimumRam;
      const meetsRecommendedCore = meetsMinimumCore && device.ram >= performance.recommendedRam;
      const fitBreakdown = buildFitScoreBreakdown(
        device,
        storage,
        performance,
        accuracy,
        totalStoragePool,
        dualScreenNeed,
        budgetWeight,
        futureWeight,
        priceContext,
        breakdown
      );
      const { entries } = fitBreakdown.compatibility;
      if (entries.length) {
        const warnings = entries.some(entry => !entry.playability.grade || entry.playability.limited);
        const line = "Playability estimate for " + window.Playability.summary(entries) + ".";
        (warnings ? cautions : strengths).unshift(line);
      }
      const compatibilityStrength = buildCompatibilityStrengthLine(fitBreakdown.compatibility);
      const compatibilityCaution = buildCompatibilityCautionLine(fitBreakdown.compatibility);
      if (compatibilityStrength) {
        strengths.push(compatibilityStrength);
      }
      if (compatibilityCaution) {
        cautions.push(compatibilityCaution);
      }

      return {
        device,
        score: fitBreakdown.total,
        rankScore,
        fitBreakdown,
        compatibility: fitBreakdown.compatibility,
        strengths: dedupeStrings(strengths).slice(0, 4),
        cautions: dedupeStrings(cautions).slice(0, 4),
        meetsMinimumCore,
        meetsRecommendedCore
      };
    }).sort((left, right) => {
      if (right.score !== left.score) {
        return right.score - left.score;
      }

      return right.rankScore - left.rankScore;
    });

    // Apply the ceiling before brand overrides, fallback selection and ranking.
    const budget = state.useBudget ? state.budgetUsd : null;
    const scored = budget ? allScores.filter(item =>
      item.meetsMinimumCore && (getValidPrice(item.device) ?? Infinity) <= budget
    ) : allScores;

    // Prefer a documented fit when one clears the recommended hardware targets.
    const qualified = scored.filter(item => item.meetsRecommendedCore);
    const covered = qualified.filter(item => item.compatibility.entries.every(({ playability }) =>
      playability.grade && !playability.limited
    ));
    const recommendedPool = covered.length ? covered : qualified;
    const minimumPool = scored.filter((item) => item.meetsMinimumCore);
    const bestPool = recommendedPool.length ? recommendedPool : minimumPool.length ? minimumPool : scored;
    const recommendationSelection = selectRecommendedCandidate(
      bestPool,
      covered.length ? covered : minimumPool.length ? minimumPool : scored,
      storage
    );
    const recommended = recommendationSelection.candidate;
    const alternatives = minimumPool.filter(item => item !== recommended && preservesPlayability(item, recommended));
    const futurePool = budget ? allScores.filter(item => item.meetsMinimumCore && getValidPrice(item.device)
      && item !== recommended && (!recommended || preservesPlayability(item, recommended))) : alternatives;
    const futureProofOption = recommended
      ? getFutureProofOption(recommended, futurePool, performance.computeFloorRank)
      : futurePool[0] || null;
    const optionalFitPool = alternatives.filter((candidate) => {
      return getDeviceStoragePool(candidate.device, storage) >= storage.expectedAverage
        && candidate.device.storage >= storage.internalCoreNeed
        && (!recommended || candidate.device.id !== recommended.device.id);
    });

    return {
      scored,
      recommended,
      preferenceApplied: recommendationSelection.preferenceApplied,
      preferenceReason: recommendationSelection.reason,
      optionalFit: getOptionalFit(recommended, optionalFitPool),
      budgetAlternative: getOptionalFit(recommended, optionalFitPool.filter(item => item.device.priceUsd < recommended.device.priceUsd)),
      futureProofOption,
      budget,
      overBudget: Boolean(budget && futureProofOption && futureProofOption.device.priceUsd > budget),
      topCandidates: buildTopCandidates(recommended, alternatives)
    };
  }

  function buildFitScoreBreakdown(device, storage, performance, accuracy, totalStoragePool, dualScreenNeed, budgetWeight, futureWeight, priceContext, breakdown) {
    const performanceBreakdown = getPerformanceFitPoints(device, performance, budgetWeight, futureWeight, breakdown);
    const performanceScore = performanceBreakdown.total;
    const ramScore = getRamFitPoints(device, performance, budgetWeight, futureWeight);
    const storageScore = getStorageFitPoints(device, storage, performance, totalStoragePool);
    const valueScore = getValueFitPoints(device, performance, budgetWeight, futureWeight, priceContext);
    const preferenceScore = getPreferenceFitPoints(device, dualScreenNeed);
    const experienceScore = getExperienceFitBreakdown(device, accuracy).total;
    const total = RULES.clamp(
      performanceScore + ramScore + storageScore + valueScore + preferenceScore + experienceScore,
      0,
      100
    );

    return {
      performance: performanceScore,
      performanceBase: performanceBreakdown.base,
      performanceCompatibility: performanceBreakdown.compatibilityScore,
      compatibility: performanceBreakdown.compatibility,
      ram: ramScore,
      storage: storageScore,
      value: valueScore,
      preference: preferenceScore,
      experience: experienceScore,
      total
    };
  }

  function buildDisplayScoreBreakdown(fitBreakdown) {
    const parts = [
      { key: "performance", value: fitBreakdown.performance, max: FIT_SCORE_WEIGHTS.performance },
      { key: "ram", value: fitBreakdown.ram, max: FIT_SCORE_WEIGHTS.ram },
      { key: "storage", value: fitBreakdown.storage, max: FIT_SCORE_WEIGHTS.storage },
      { key: "value", value: fitBreakdown.value, max: FIT_SCORE_WEIGHTS.value },
      { key: "preference", value: fitBreakdown.preference, max: FIT_SCORE_WEIGHTS.preference },
      { key: "experience", value: fitBreakdown.experience, max: FIT_SCORE_WEIGHTS.experience }
    ].map((part) => ({
      ...part,
      points: Math.floor(part.value),
      fraction: part.value - Math.floor(part.value)
    }));

    let remaining = Math.round(fitBreakdown.total) - parts.reduce((sum, part) => sum + part.points, 0);

    if (remaining > 0) {
      [...parts]
        .sort((left, right) => right.fraction - left.fraction)
        .forEach((part) => {
          if (remaining > 0 && part.points < part.max) {
            part.points += 1;
            remaining -= 1;
          }
        });
    } else if (remaining < 0) {
      [...parts]
        .sort((left, right) => left.fraction - right.fraction)
        .forEach((part) => {
          if (remaining < 0 && part.points > 0) {
            part.points -= 1;
            remaining += 1;
          }
        });
    }

    return {
      performance: parts.find((part) => part.key === "performance").points,
      ram: parts.find((part) => part.key === "ram").points,
      storage: parts.find((part) => part.key === "storage").points,
      value: parts.find((part) => part.key === "value").points,
      preference: parts.find((part) => part.key === "preference").points,
      experience: parts.find((part) => part.key === "experience").points,
      total: Math.round(fitBreakdown.total)
    };
  }

  function hasCurrentStoreStorageChange(device) {
    return Boolean(
      device
      && device.currentBatchLabel
      && device.storageSpec
      && device.priorStorageSpec
      && device.storageSpec !== device.priorStorageSpec
    );
  }

  function getCurrentStoreStorageAdjustment(device) {
    if (!hasCurrentStoreStorageChange(device)) {
      return {
        storageScore: 0,
        valueScore: 0,
        rankScore: 0,
        note: ""
      };
    }

    return {
      storageScore: -1,
      valueScore: -1,
      rankScore: -6,
      note: `Current ${device.currentBatchLabel} listing uses ${device.storageSpec}. In real use this is mostly a transfer and install tradeoff, not a major emulation hit.`
    };
  }

  function getBasePerformanceFitPoints(device, performance, budgetWeight, futureWeight) {
    const delta = device.computeRank - performance.computeFloorRank;
    const retroLiteModel = performance.fitModel === "retro-lite";
    if (delta < 0) {
      return 0;
    }

    if (delta === 0) {
      return retroLiteModel ? 27 : 26;
    }

    if (delta === 1) {
      if (retroLiteModel) {
        return RULES.clamp(27 + futureWeight - (budgetWeight * 3), 21, 29);
      }

      return FIT_SCORE_WEIGHTS.performance;
    }

    if (retroLiteModel) {
      return RULES.clamp(
        20 + futureWeight - (budgetWeight * Math.min(8, delta * 3)),
        10,
        22
      );
    }

    return RULES.clamp(
      28 + (futureWeight * 1.5) - (budgetWeight * Math.min(5, (delta - 1) * 2.5)),
      22,
      FIT_SCORE_WEIGHTS.performance
    );
  }

  function getPerformanceFitPoints(device, performance, budgetWeight, futureWeight, breakdown) {
    const baseScore = getBasePerformanceFitPoints(device, performance, budgetWeight, futureWeight);
    const compatibility = getLibraryCompatibilitySummary(device, breakdown);

    if (baseScore <= 0 || !breakdown.length) {
      return {
        total: baseScore,
        base: baseScore,
        compatibilityScore: baseScore,
        compatibility
      };
    }

    const compatibilityScore = compatibility.ratio * FIT_SCORE_WEIGHTS.performance;
    return {
      total: RULES.clamp((baseScore * 0.62) + (compatibilityScore * 0.38), 0, FIT_SCORE_WEIGHTS.performance),
      base: baseScore,
      compatibilityScore,
      compatibility
    };
  }

  function getRamFitPoints(device, performance, budgetWeight, futureWeight) {
    const retroLiteModel = performance.fitModel === "retro-lite";
    if (device.ram < performance.minimumRam) {
      return 0;
    }

    if (device.ram < performance.recommendedRam) {
      const span = Math.max(1, performance.recommendedRam - performance.minimumRam);
      const closeness = (device.ram - performance.minimumRam) / span;
      if (retroLiteModel) {
        return RULES.clamp(10 + (closeness * 10), 10, 18);
      }

      return RULES.clamp(12 + (closeness * 8), 12, 20);
    }

    if (device.ram === performance.recommendedRam) {
      return FIT_SCORE_WEIGHTS.ram;
    }

    const overshoot = device.ram - performance.recommendedRam;
    if (retroLiteModel) {
      return RULES.clamp(
        18 - Math.min(8, overshoot * 1.2) + (futureWeight * 0.5) - (budgetWeight * Math.min(2, overshoot / 2)),
        10,
        FIT_SCORE_WEIGHTS.ram
      );
    }

    return RULES.clamp(
      19 - Math.min(3, overshoot / 6) + Math.min(1, futureWeight) - (budgetWeight * Math.min(1.5, overshoot / 16)),
      16,
      FIT_SCORE_WEIGHTS.ram
    );
  }

  function getStorageFitPoints(device, storage, performance, totalStoragePool) {
    const retroLiteModel = storage.fitModel === "retro-lite";
    const sdCardMode = storage.sdCardSizeGb > 0;
    let points = 0;

    if (sdCardMode) {
      if (totalStoragePool >= storage.comfortableUpper) {
        points = FIT_SCORE_WEIGHTS.storage;
      } else if (totalStoragePool >= storage.expectedAverage) {
        points = retroLiteModel ? 18 : 16;
      } else if (totalStoragePool >= storage.minimumLikely) {
        points = retroLiteModel ? 14 : 11;
      } else {
        const ratio = storage.minimumLikely ? (totalStoragePool / storage.minimumLikely) : 0;
        const scaledMax = retroLiteModel ? 14 : 11;
        points = scaledMax * Math.max(0, Math.min(1, ratio));
      }

      if (device.storage < storage.internalCoreNeed) {
        points -= retroLiteModel ? 2 : 5;
      }

      const overshootPenalty = getSdOvershootPenalty(device, storage, performance);
      if (overshootPenalty > 0) {
        points -= Math.min(4, overshootPenalty / 4);
      }
    } else {
      if (totalStoragePool >= storage.comfortableUpper) {
        points = FIT_SCORE_WEIGHTS.storage;
      } else if (totalStoragePool >= storage.expectedAverage) {
        points = retroLiteModel ? 17 : 15;
      } else if (totalStoragePool >= storage.minimumLikely) {
        points = retroLiteModel ? 12 : 9;
      } else {
        const ratio = storage.minimumLikely ? (totalStoragePool / storage.minimumLikely) : 0;
        const scaledMax = retroLiteModel ? 12 : 9;
        points = scaledMax * Math.max(0, Math.min(1, ratio));
      }

      if (device.storage < storage.internalCoreNeed) {
        points -= retroLiteModel ? 1.5 : 4;
      }
    }

    points += getCurrentStoreStorageAdjustment(device).storageScore;

    return RULES.clamp(points, 0, FIT_SCORE_WEIGHTS.storage);
  }

  function getValueFitPoints(device, performance, budgetWeight, futureWeight, priceContext) {
    const retroLiteModel = performance.fitModel === "retro-lite";
    const baseValue = getPriceAffordability(device, priceContext) * FIT_SCORE_WEIGHTS.value;
    if (retroLiteModel) {
      const lighterDeviceBonus = device.computeRank <= 2 ? 1.5 : 0;
      const heavyAndroidPenalty = device.computeRank >= 3 ? 2.5 + (budgetWeight * 1.5) : 0;
      return RULES.clamp(
        (baseValue * (0.9 + (budgetWeight * 0.25))) + 1.5 + lighterDeviceBonus - (futureWeight * 0.5) - heavyAndroidPenalty + getCurrentStoreStorageAdjustment(device).valueScore,
        2,
        FIT_SCORE_WEIGHTS.value
      );
    }

    return RULES.clamp(
      (baseValue * (0.55 + (budgetWeight * 0.45))) + (futureWeight * 1.5) + getCurrentStoreStorageAdjustment(device).valueScore,
      1,
      FIT_SCORE_WEIGHTS.value
    );
  }

  function getPreferenceFitPoints(device, dualScreenNeed) {
    const state = getState();
    let points = 0;

    if (state.brandPreference === "any") {
      points += 4;
    } else if (getDeviceBrandId(device) === state.brandPreference) {
      points += 6;
    } else {
      points += 1;
    }

    if (state.formFactor === "no-preference") {
      points += 3;
    } else if (device.formFactor === state.formFactor) {
      points += 3;
    } else {
      points += 0.5;
    }

    if (dualScreenNeed > 0.15) {
      if (device.dualScreen) {
        points += Math.min(1.5, dualScreenNeed * 3);
      } else {
        points -= Math.min(2.5, dualScreenNeed * 4);
      }
    }

    return RULES.clamp(points, 0, FIT_SCORE_WEIGHTS.preference);
  }

  function preservesPlayability(candidate, recommended) {
    return candidate.compatibility.entries.every(({ playability }, index) => {
      const target = recommended.compatibility.entries[index].playability;
      if (!target.grade) return !playability.limited;
      return playability.grade && playability.factor >= target.factor;
    });
  }

  function selectRecommendedCandidate(pool, fallbackPool, storage) {
    const state = getState();
    const baseline = pool[0] || null;
    if (!baseline) {
      return {
        candidate: baseline,
        preferenceApplied: false,
        reason: ""
      };
    }

    let candidate = baseline;
    let preferenceApplied = false;
    let reason = "";
    if (state.brandPreference === "any" && state.formFactor === "no-preference"
      && state.futureProofBias <= 50 && baseline.meetsRecommendedCore) {
      const equivalent = pool.filter(item => item.score >= baseline.score - 1
        && item.device.priceUsd < baseline.device.priceUsd
        && item.meetsRecommendedCore
        && item.device.storage >= storage.internalCoreNeed
        && getDeviceStoragePool(item.device, storage) >= storage.expectedAverage
        && item.compatibility.entries.every((entry, index) => {
          const target = baseline.compatibility.entries[index].playability;
          return entry.playability.grade && entry.playability.factor >= target.factor;
        }));
      if (equivalent.length) {
        candidate = equivalent.sort((a, b) => a.device.priceUsd - b.device.priceUsd)[0];
        reason = "The lower price breaks a tie within one fit point with equal or better playability estimates.";
        preferenceApplied = true;
      }
    }
    let workingPool = pool;
    const minimumFallbackPool = fallbackPool && fallbackPool.length ? fallbackPool : pool;

    if (state.brandPreference !== "any") {
      let preferredBrandCandidates = pool.filter((entry) => getDeviceBrandId(entry.device) === state.brandPreference);
      let usedMinimumBrandFallback = false;

      if (!preferredBrandCandidates.length) {
        preferredBrandCandidates = minimumFallbackPool.filter((entry) => {
          return getDeviceBrandId(entry.device) === state.brandPreference
            && entry.meetsMinimumCore;
        });
        usedMinimumBrandFallback = preferredBrandCandidates.length > 0;
      }

      const preferredBrandTop = preferredBrandCandidates[0] || null;

      if (preferredBrandTop && preferredBrandTop.device.id !== candidate.device.id) {
        const brandOverrideWindow = getBrandOverrideWindow(usedMinimumBrandFallback);
        if (preferredBrandTop.score >= candidate.score - brandOverrideWindow) {
          candidate = preferredBrandTop;
          workingPool = preferredBrandCandidates;
          preferenceApplied = true;
          reason = usedMinimumBrandFallback
            ? `${getBrandName(state.brandPreference)} preference kept the final pick on ${preferredBrandTop.device.name} because it still clears the minimum fit without forcing a jump to ${baseline.device.name}.`
            : `${getBrandName(state.brandPreference)} preference tipped the final pick toward ${preferredBrandTop.device.name} over ${baseline.device.name}.`;
        }
      } else if (preferredBrandTop) {
        workingPool = preferredBrandCandidates;
      }
    }

    if (state.formFactor !== "no-preference") {
      const preferredFormCandidates = workingPool.filter((entry) => entry.device.formFactor === state.formFactor);
      const preferredFormTop = preferredFormCandidates[0] || null;

      if (preferredFormTop && preferredFormTop.device.id !== candidate.device.id) {
        const formOverrideWindow = getFormFactorOverrideWindow();
        if (preferredFormTop.score >= candidate.score - formOverrideWindow) {
          const previousName = candidate.device.name;
          const previousReason = reason;
          candidate = preferredFormTop;
          preferenceApplied = true;
          reason = previousReason
            ? `${previousReason} ${formatFormFactorLabel(state.formFactor)} preference then pushed the final pick to ${preferredFormTop.device.name}.`
            : `${formatFormFactorLabel(state.formFactor)} preference tipped the final pick toward ${preferredFormTop.device.name} over ${previousName}.`;
        }
      }
    }

    return {
      candidate,
      preferenceApplied,
      reason
    };
  }

  function buildTopCandidates(recommended, pool) {
    const candidates = [];

    if (recommended) {
      candidates.push(recommended);
    }

    pool.forEach((candidate) => {
      const exists = candidates.some((item) => item.device.id === candidate.device.id);
      if (!exists && candidates.length < 3) {
        candidates.push(candidate);
      }
    });

    return candidates.slice(0, 3);
  }

  function getOptionalFit(recommended, pool) {
    if (!pool.length) {
      return null;
    }

    const sorted = [...pool].sort((left, right) => {
      const leftPrice = getValidPrice(left.device) ?? Number.MAX_SAFE_INTEGER;
      const rightPrice = getValidPrice(right.device) ?? Number.MAX_SAFE_INTEGER;
      if (leftPrice !== rightPrice) {
        return leftPrice - rightPrice;
      }

      return right.rankScore - left.rankScore;
    });

    return sorted.find((candidate) => !recommended || candidate.device.id !== recommended.device.id) || null;
  }

  function getFutureProofOption(recommended, pool, computeFloorRank) {
    if (!pool.length || !recommended) return null;

    const sorted = [...pool].sort((left, right) => {
      const leftValue = (left.device.computeRank * 100) + (left.device.ram * 5) + left.device.storage;
      const rightValue = (right.device.computeRank * 100) + (right.device.ram * 5) + right.device.storage;

      if (leftValue !== rightValue) {
        return rightValue - leftValue;
      }

      return right.rankScore - left.rankScore;
    });

    const current = recommended.device;
    return sorted.find(({ device }) => device.computeRank >= Math.max(computeFloorRank, current.computeRank)
      && device.ram >= current.ram && device.storage >= current.storage
      && (device.computeRank > current.computeRank || device.ram > current.ram || device.storage > current.storage)) || null;
  }

  function getBrandOverrideWindow(usedMinimumBrandFallback) {
    const state = getState();
    if (state.brandPreference !== "any") {
      return usedMinimumBrandFallback ? 34 : 24;
    }

    return 0;
  }

  function getFormFactorOverrideWindow() {
    const state = getState();
    if (state.formFactor === "clamshell") {
      return 14;
    }

    if (state.formFactor === "vertical") {
      return 12;
    }

    if (state.formFactor === "horizontal") {
      return 12;
    }

    return 0;
  }

  function findSdSavingsPaths(breakdown, storage, performance, scoring) {
    if (storage.sdCardSizeGb || !breakdown.length || !scoring.recommended) {
      return [];
    }

    if (storage.sdFriendlyShare < 0.55 || storage.sdFriendlyTotals.avg < 96) {
      return [];
    }

    const currentDevice = scoring.recommended.device;
    const sdOptions = [128, 256, 512, 1024, 2048];
    const savingsByDevice = new Map();

    for (const sdCardSizeGb of sdOptions) {
      const hypotheticalStorage = { ...storage, sdCardSizeGb };
      const hypotheticalScoring = scoreDevices(breakdown, hypotheticalStorage, performance, analyzeAccuracy(breakdown));
      const cheaperCandidates = hypotheticalScoring.scored
        .filter((candidate) => {
          return candidate.device.priceUsd < currentDevice.priceUsd
            && candidate.meetsMinimumCore
            && preservesPlayability(candidate, scoring.recommended)
            && candidate.device.storage >= hypotheticalStorage.internalCoreNeed
            && getDeviceStoragePool(candidate.device, hypotheticalStorage) >= hypotheticalStorage.expectedAverage
            && candidate.score >= 60;
        })
        .sort((left, right) => {
          if (left.device.priceUsd !== right.device.priceUsd) {
            return left.device.priceUsd - right.device.priceUsd;
          }

          return right.score - left.score;
        });

      cheaperCandidates.forEach((candidate) => {
        if (savingsByDevice.has(candidate.device.id)) {
          return;
        }

        savingsByDevice.set(candidate.device.id, {
          candidate,
          sdCardSizeGb,
          savingsUsd: Math.max(0, currentDevice.priceUsd - candidate.device.priceUsd)
        });
      });
    }

    return [...savingsByDevice.values()]
      .sort((left, right) => {
        if (left.candidate.device.priceUsd !== right.candidate.device.priceUsd) {
          return left.candidate.device.priceUsd - right.candidate.device.priceUsd;
        }

        if (left.sdCardSizeGb !== right.sdCardSizeGb) {
          return left.sdCardSizeGb - right.sdCardSizeGb;
        }

        return right.candidate.score - left.candidate.score;
      })
      .slice(0, 3);
  }

  return {
    analyzePerformance, scoreDevices, buildDisplayScoreBreakdown,
    hasCurrentStoreStorageChange, findSdSavingsPaths
  };
};
