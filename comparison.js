window.createComparison = function ({
  getValidPrice, buildSelectedSystemBreakdown, getComparisonClass, formatRamCapacity,
  formatDeviceStorage, getComparisonPriceLabel, getResolvedDeviceSelection,
  getPoolAccuracyNote, getDeviceStoragePool, formatFormFactorLabel, getDeviceTraitProfile,
  getLibraryCompatibilitySummary, getLibraryFormFactorSummary, analyzeCompareConfidence,
  formatDeviceScreenLabel, formatDeviceControlLabel, formatDeviceSoftwareLabel,
  formatFitScore, getComputeFloorLabel, formatJoinedList, dedupeStrings, getState
}) {
  function analyzeCompareMode() {
    const leftDevice = getResolvedCompareDevice("left");
    const rightDevice = getResolvedCompareDevice("right");

    if (!leftDevice || !rightDevice) {
      return {
        mode: "compated",
        ready: false,
        leftDevice,
        rightDevice
      };
    }

    const metrics = buildDirectCompareMetrics(leftDevice, rightDevice);
    let leftPoints = 0;
    let rightPoints = 0;

    metrics.forEach((metric) => {
      if (metric.winner === "left") {
        leftPoints += metric.weight;
      } else if (metric.winner === "right") {
        rightPoints += metric.weight;
      }
    });

    const winnerSide = leftPoints === rightPoints ? "tie" : leftPoints > rightPoints ? "left" : "right";
    const winningDevice = winnerSide === "left" ? leftDevice : winnerSide === "right" ? rightDevice : null;
    const differentLane = getComparisonClass(leftDevice) !== getComparisonClass(rightDevice);
    const verdict = getDirectCompareVerdict(leftPoints, rightPoints, differentLane);
    const confidence = analyzeCompareConfidence(leftDevice, rightDevice, differentLane);

    return {
      mode: "compated",
      ready: true,
      leftDevice,
      rightDevice,
      winnerSide,
      winningDevice,
      differentLane,
      verdict,
      confidence,
      metrics,
      headline: buildDirectCompareHeadline(winnerSide, winningDevice, leftDevice, rightDevice),
      summary: buildDirectCompareSummary(winnerSide, leftDevice, rightDevice, differentLane, metrics),
      notes: buildDirectCompareNotes(leftDevice, rightDevice, metrics, winnerSide, differentLane)
    };
  }

  function getResolvedCompareDevice(side) {
    const state = getState();
    if (side === "left") {
      return getResolvedDeviceSelection(state.compareLeftBrand, state.compareLeftDeviceId);
    }

    return getResolvedDeviceSelection(state.compareRightBrand, state.compareRightDeviceId);
  }

  function buildDirectCompareMetrics(leftDevice, rightDevice) {
    const leftTraits = getDeviceTraitProfile(leftDevice);
    const rightTraits = getDeviceTraitProfile(rightDevice);
    const metrics = [];
    const selectedBreakdown = buildSelectedSystemBreakdown();
    let formFactorMetric = {
      label: "Form Factor",
      leftValue: formatFormFactorLabel(leftDevice.formFactor),
      rightValue: formatFormFactorLabel(rightDevice.formFactor),
      winner: "tie",
      weight: 0,
      note: "Shape is preference driven, so this row does not pick a winner."
    };

    if (selectedBreakdown.length) {
      const leftCompatibility = getLibraryCompatibilitySummary(leftDevice, selectedBreakdown);
      const rightCompatibility = getLibraryCompatibilitySummary(rightDevice, selectedBreakdown);
      const leftFormFactorSummary = getLibraryFormFactorSummary(leftCompatibility);
      const rightFormFactorSummary = getLibraryFormFactorSummary(rightCompatibility);
      metrics.push({
        label: "Selected Library",
        leftValue: formatFitScore(leftCompatibility.ratio * 100),
        rightValue: formatFitScore(rightCompatibility.ratio * 100),
        winner: compareNumericLead(leftCompatibility.ratio, rightCompatibility.ratio),
        weight: 3,
        note: "Playability estimates alongside screen, controls and software fit. Left " + window.Playability.summary(leftCompatibility.entries)
          + ". Right " + window.Playability.summary(rightCompatibility.entries) + "."
      });

      formFactorMetric = {
        label: "Form Factor",
        leftValue: formatFormFactorLabel(leftDevice.formFactor),
        rightValue: formatFormFactorLabel(rightDevice.formFactor),
        winner: leftFormFactorSummary && rightFormFactorSummary
          ? compareNumericLead(leftFormFactorSummary.ratio, rightFormFactorSummary.ratio)
          : "tie",
        weight: leftFormFactorSummary && rightFormFactorSummary ? 2 : 0,
        note: leftFormFactorSummary && rightFormFactorSummary
          ? "Current selected systems care about clamshell or dual screen shape, so form factor can break the tie."
          : "Shape is preference driven, so this row does not pick a winner."
      };
    }

    metrics.push(
      {
        label: "Power Tier",
        leftValue: getComputeFloorLabel(leftDevice.computeRank),
        rightValue: getComputeFloorLabel(rightDevice.computeRank),
        winner: compareNumericLead(leftDevice.computeRank, rightDevice.computeRank),
        weight: 4,
        note: "Higher tier means more raw headroom."
      },
      {
        label: "RAM",
        leftValue: formatRamCapacity(leftDevice),
        rightValue: formatRamCapacity(rightDevice),
        winner: compareNumericLead(leftDevice.ram, rightDevice.ram),
        weight: 2,
        note: "More RAM helps multitasking and heavier Android loads."
      },
      {
        label: "Storage",
        leftValue: formatDeviceStorage(leftDevice),
        rightValue: formatDeviceStorage(rightDevice),
        winner: leftDevice.cardStorage || rightDevice.cardStorage ? "tie" : compareNumericLead(leftDevice.storage, rightDevice.storage),
        weight: 1,
        note: leftDevice.cardStorage || rightDevice.cardStorage
          ? "Bundled cards are removable and do not earn internal storage points."
          : "Internal storage only."
      },
      {
        label: "Screen",
        leftValue: formatDeviceScreenLabel(leftDevice),
        rightValue: formatDeviceScreenLabel(rightDevice),
        winner: compareNumericLead(
          (leftTraits.bigScreen + leftTraits.retroScreen + leftTraits.dualScreen) / 3,
          (rightTraits.bigScreen + rightTraits.retroScreen + rightTraits.dualScreen) / 3
        ),
        weight: 2,
        note: "General screen utility for mixed handheld use."
      },
      {
        label: "Controls",
        leftValue: formatDeviceControlLabel(leftDevice),
        rightValue: formatDeviceControlLabel(rightDevice),
        winner: compareNumericLead(
          (leftTraits.sticks + leftTraits.dpad) / 2,
          (rightTraits.sticks + rightTraits.dpad) / 2
        ),
        weight: 2,
        note: "General control flexibility, not one genre only."
      },
      {
        label: "Portability",
        leftValue: leftTraits.portability >= 0.75 ? "Easy carry" : leftTraits.portability >= 0.55 ? "Mid carry" : "Larger carry",
        rightValue: rightTraits.portability >= 0.75 ? "Easy carry" : rightTraits.portability >= 0.55 ? "Mid carry" : "Larger carry",
        winner: compareNumericLead(leftTraits.portability, rightTraits.portability),
        weight: 1,
        note: "Higher portability means easier day to day carry."
      },
      {
        label: "Battery Fit",
        leftValue: leftTraits.battery >= 0.78 ? "Strong" : leftTraits.battery >= 0.62 ? "Good" : "Average",
        rightValue: rightTraits.battery >= 0.78 ? "Strong" : rightTraits.battery >= 0.62 ? "Good" : "Average",
        winner: compareNumericLead(leftTraits.battery, rightTraits.battery),
        weight: 1,
        note: "Directional long session comfort only."
      },
      {
        label: "Software Fit",
        leftValue: formatDeviceSoftwareLabel(leftDevice),
        rightValue: formatDeviceSoftwareLabel(rightDevice),
        winner: compareNumericLead(leftTraits.software, rightTraits.software),
        weight: 1,
        note: "Directional maturity estimate from the profile layer."
      },
      formFactorMetric,
      {
        label: "Price (USD)",
        leftValue: getComparisonPriceLabel(leftDevice),
        rightValue: getComparisonPriceLabel(rightDevice),
        winner: comparePriceLead(leftDevice, rightDevice),
        weight: 1,
        note: "Only exact prices for two currently listed configurations count."
      }
    );

    return metrics;
  }

  function compareNumericLead(leftValue, rightValue) {
    if (leftValue === rightValue) {
      return "tie";
    }

    return leftValue > rightValue ? "left" : "right";
  }

  function comparePriceLead(leftDevice, rightDevice) {
    if (!leftDevice.available || !rightDevice.available) {
      return "tie";
    }
    const leftPrice = getValidPrice(leftDevice);
    const rightPrice = getValidPrice(rightDevice);

    if (leftPrice === null || rightPrice === null || leftPrice === rightPrice) {
      return "tie";
    }

    return leftPrice < rightPrice ? "left" : "right";
  }

  function getDirectCompareVerdict(leftPoints, rightPoints, differentLane) {
    const gap = Math.abs(leftPoints - rightPoints);

    if (gap >= 5) {
      return differentLane ? "Clear lead across different lanes" : "Clear lead";
    }

    if (gap >= 2) {
      return differentLane ? "Modest lead across different lanes" : "Modest lead";
    }

    return differentLane ? "Close but different lanes" : "Close match";
  }

  function buildDirectCompareHeadline(winnerSide, winningDevice, leftDevice, rightDevice) {
    if (winnerSide === "tie" || !winningDevice) {
      return `${leftDevice.name} and ${rightDevice.name} are very close on paper.`;
    }

    return `${winningDevice.name} leads this comparison.`;
  }

  function buildDirectCompareSummary(winnerSide, leftDevice, rightDevice, differentLane, metrics) {
    const cheaperSide = comparePriceLead(leftDevice, rightDevice);
    const cheaperDevice = cheaperSide === "left" ? leftDevice : cheaperSide === "right" ? rightDevice : null;

    if (winnerSide === "tie") {
      let tieSummary = "These two land very close on raw specs, so shape, software lane, and price matter more than the small paper gap.";
      if (differentLane) {
        tieSummary += " They also sit in different handheld lanes, so this is directional rather than one to one.";
      }
      return tieSummary;
    }

    const winningDevice = winnerSide === "left" ? leftDevice : rightDevice;
    const strengths = metrics
      .filter((metric) => metric.winner === winnerSide && metric.weight > 0 && metric.label !== "Price (USD)")
      .sort((a, b) => b.weight - a.weight)
      .slice(0, 3)
      .map((metric) => metric.label);
    let summary = strengths.length
      ? `${winningDevice.name} leads on ${formatJoinedList(strengths)}.`
      : `${winningDevice.name} wins on price.`;

    if (cheaperDevice && strengths.length) {
      if (cheaperDevice.id === winningDevice.id) {
        summary += ` It also has the lower listed price.`;
      } else {
        summary += ` ${cheaperDevice.name} is the cheaper option if price matters more than raw headroom.`;
      }
    }

    if (differentLane) {
      summary += " These two sit in different handheld lanes, so treat the result as directional.";
    }

    return summary;
  }

  function buildDirectCompareNotes(leftDevice, rightDevice, metrics, winnerSide, differentLane) {
    const notes = [];
    const libraryMetric = metrics.find((metric) => metric.label === "Selected Library");
    const powerMetric = metrics.find((metric) => metric.label === "Power Tier");
    const ramMetric = metrics.find((metric) => metric.label === "RAM");
    const formFactorMetric = metrics.find((metric) => metric.label === "Form Factor");
    const priceMetric = metrics.find((metric) => metric.label === "Price (USD)");
    const selectedBreakdown = buildSelectedSystemBreakdown();

    if (libraryMetric && libraryMetric.winner !== "tie") {
      const libraryLeader = libraryMetric.winner === "left" ? leftDevice : rightDevice;
      notes.push(`${libraryLeader.name} fits your currently selected systems more cleanly.`);
    }

    if (formFactorMetric && formFactorMetric.weight > 0 && formFactorMetric.winner !== "tie") {
      const formFactorLeader = formFactorMetric.winner === "left" ? leftDevice : rightDevice;
      if (selectedBreakdown.some((entry) => entry.id === "ds" || entry.id === "3ds")) {
        notes.push(`${formFactorLeader.name} fits DS or 3DS more naturally because the form factor is closer to a true dual screen layout.`);
      } else {
        notes.push(`${formFactorLeader.name} matches your selected library's form factor needs more naturally.`);
      }
    }

    if (powerMetric && powerMetric.winner !== "tie") {
      const powerLeader = powerMetric.winner === "left" ? leftDevice : rightDevice;
      notes.push(`${powerLeader.name} has the higher power tier.`);
    }

    if (ramMetric && ramMetric.winner !== "tie") {
      const ramLeader = ramMetric.winner === "left" ? leftDevice : rightDevice;
      notes.push(`${ramLeader.name} carries more RAM for heavier multitasking.`);
    }

    if (priceMetric && priceMetric.winner !== "tie") {
      const priceLeader = priceMetric.winner === "left" ? leftDevice : rightDevice;
      notes.push(`${priceLeader.name} has the lower listed price.`);
    }

    if (differentLane) {
      notes.push("These sit in different handheld lanes, so the result is directional rather than like for like.");
    }

    const leftAccuracyNote = getPoolAccuracyNote(leftDevice);
    const rightAccuracyNote = getPoolAccuracyNote(rightDevice);
    if (leftAccuracyNote) {
      notes.push(leftAccuracyNote);
    }
    if (rightAccuracyNote) {
      notes.push(rightAccuracyNote);
    }

    if (winnerSide === "tie") {
      notes.push("This is close enough that form factor and software preference should break the tie.");
    }

    return dedupeStrings(notes).slice(0, 6);
  }

  function compareCurrentDevice(currentDevice, recommendedCandidate, performance, storage, dualScreenNeed, breakdown) {
    const state = getState();
    if (!currentDevice || !recommendedCandidate) {
      return null;
    }

    const currentClass = getComparisonClass(currentDevice);
    const recommendedClass = getComparisonClass(recommendedCandidate.device);
    const differentLane = currentClass !== recommendedClass;

    const changes = breakdown.map(({ id, name }) => ({
      id, name, current: window.Playability.get(currentDevice.id, id),
      next: window.Playability.get(recommendedCandidate.device.id, id)
    }));
    const gains = changes.filter(({ current, next }) => current.limited && next.grade && !next.limited);
    const losses = changes.filter(({ current, next }) => current.grade && !current.limited && next.limited);
    const minimumFit = currentDevice.computeRank >= performance.computeFloorRank
      && currentDevice.ram >= performance.minimumRam;
    const recommendedFit = !changes.some(({ current }) => current.limited)
      && currentDevice.computeRank >= performance.computeFloorRank
      && currentDevice.ram >= performance.recommendedRam
      && getDeviceStoragePool(currentDevice, storage) >= storage.expectedAverage
      && currentDevice.storage >= storage.internalCoreNeed;

    let improvementScore = Math.max(0, recommendedCandidate.device.computeRank - currentDevice.computeRank) * 2;
    if ((recommendedCandidate.device.ram - currentDevice.ram) >= 4) {
      improvementScore += 1;
    }
    if ((recommendedCandidate.device.storage - currentDevice.storage) >= 128) {
      improvementScore += 1;
    }
    if (state.formFactor !== "no-preference" && currentDevice.formFactor !== state.formFactor && recommendedCandidate.device.formFactor === state.formFactor) {
      improvementScore += 2;
    }
    if (!currentDevice.dualScreen && recommendedCandidate.device.dualScreen && dualScreenNeed > 0.35) {
      improvementScore += 1;
    }
    if (differentLane) {
      improvementScore -= 1;
    }

    let classification = "sidegrade";
    if (differentLane && minimumFit && recommendedFit) {
      classification = "different lane";
    } else if (recommendedFit && improvementScore <= 1) {
      classification = "not worth upgrading";
    } else if (!minimumFit && improvementScore >= 4) {
      classification = "major upgrade";
    } else if (improvementScore >= 2) {
      classification = "moderate upgrade";
    }

    if (minimumFit && recommendedFit && state.formFactor === "no-preference" && !differentLane) {
      classification = "not worth upgrading";
    }

    let explanation = buildComparisonExplanation(currentDevice, recommendedCandidate.device, classification, minimumFit, recommendedFit);
    if (changes.some(row => row.id === "pc") && recommendedClass !== "windows-handheld") {
      classification = "sidegrade";
      explanation = "The proposed handheld needs streaming or a compatibility layer for PC games. Verify your titles before replacing your current device.";
    } else if (losses.length) {
      classification = "sidegrade";
      explanation = "Check these games before switching. Estimated playability drops for " + losses.map(row => row.name).join(", ") + ".";
    } else if (gains.length && recommendedCandidate.meetsMinimumCore && !differentLane) {
      classification = "moderate upgrade";
      explanation = "Estimated playability improves from limited to playable for " + gains.map(row => row.name).join(", ") + ". Check the tested games before buying.";
    } else if (changes.some(({ current, next }) => !current.grade || !next.grade)) {
      explanation += " Some systems lack grades. Those comparisons use hardware fit alone.";
    }

    return {
      currentDevice,
      recommendedDevice: recommendedCandidate.device,
      classification,
      differentLane,
      currentClass,
      recommendedClass,
      minimumFit,
      recommendedFit,
      shouldKeepCurrent: classification === "not worth upgrading",
      explanation
    };
  }

  function buildComparisonExplanation(currentDevice, recommendedDevice, classification, minimumFit, recommendedFit) {
    const estimatedLead = currentDevice.estimatedProfile
      ? "This uses a family-level estimate for your current device. "
      : "";

    if (classification === "different lane") {
      return `${estimatedLead}${currentDevice.name} and ${recommendedDevice.name} sit in different handheld lanes. Treat this as a direction change in use style and value, not a strict same-lane upgrade.`;
    }

    if (classification === "not worth upgrading") {
      return `${estimatedLead}${currentDevice.name} already covers your current needs well enough. Any gain from ${recommendedDevice.name} is smaller than the cost unless you want a different form factor or more headroom on purpose.`;
    }

    if (classification === "major upgrade") {
      return `${estimatedLead}${recommendedDevice.name} is a clear step up in both capability and headroom. Your current ${currentDevice.name} misses enough of the performance or RAM target that the jump is meaningful.`;
    }

    if (classification === "moderate upgrade") {
      return `${estimatedLead}${recommendedDevice.name} gives you useful headroom over ${currentDevice.name}, but the jump is more about comfort and flexibility than a complete class change.`;
    }

    if (minimumFit && !recommendedFit) {
      return `${estimatedLead}${currentDevice.name} is still workable, but ${recommendedDevice.name} better matches the recommended tier and storage comfort target.`;
    }

    return `${estimatedLead}${recommendedDevice.name} changes the experience more in shape or comfort than raw capability.`;
  }

  return {
    analyzeCompareMode, compareCurrentDevice
  };
};
