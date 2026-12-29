// Exercise the browser code in page order without running DOM initialization.
const fs = require("node:fs");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const html = fs.readFileSync("index.html", "utf8");
const context = vm.createContext({ window: {}, assert, console, URL });
const startup = 'document.addEventListener("DOMContentLoaded", init);';
for (const [, filename] of html.matchAll(/<script src="([\w.-]+\.js)\?/g)) {
  const source = fs.readFileSync(filename, "utf8");
  vm.runInContext(source.replace(startup, "(" + run.toString() + ")();"), context, { filename });
}
assert(context.checked, "Application bootstrap was not exercised");

function run() {
  const data = window.PlayabilityData;
  const { get } = window.Playability;
  const named = DEVICES.filter(device => !device.id.endsWith("-other"));
  const ids = new Set(named.map(device => device.id));
  const systems = new Set(SYSTEMS.map(system => system.id));
  const grouped = ["light", "mid", "high"].flatMap(systemsForTag);
  assert.equal(grouped.length, systems.size);
  assert.deepEqual(new Set(grouped), systems);
  assert.deepEqual(new Set(systemsForTag("all")), systems);
  const budgetBias = budgetUsd => normalizeState({
    ...RULES.cloneDefaults(), futureProofBias: 35, useBudget: true, budgetUsd
  }).futureProofBias;
  assert.equal(budgetBias(1), 0);
  assert.equal(budgetBias(10000), 100);
  assert.equal(budgetBias(null), 35);
  assert.equal(ids.size, 227);
  assert.equal(DEVICES.length, deviceMap.size);
  assert.equal(systems.size, 26);
  assert(RULES.deviceScopes.some(scope => scope.id === "handheld-pc"));
  const originalState = state;
  state = normalizeState({ ...RULES.cloneDefaults(), deviceScope: "handheld-pc" });
  const pcPool = getRecommendationDevicePool();
  assert(pcPool.length > 0);
  assert(pcPool.every(device => isHandheldPc(device)));
  assert(getOwnedDeviceOptions("gpd", "handheld-pc").some(device => device.name === "WIN 2"));
  assert(!getOwnedDeviceOptions("gpd", "handheld-pc").some(device => device.id.endsWith("-other")));
  state = originalState;
  assert(systemsForTag("light").includes("arcade"));
  assert(systemsForTag("mid").includes("arcade-3d"));
  assert.equal(new Set(data.systems).size, 19);
  for (const system of data.systems) assert(systems.has(system));
  const matches = new Set();
  for (const row of data.community) {
    assert.match(row.grades, /^[ABCDF?]{17}$/);
    assert.equal(new URL(row.url || data.sheet).protocol, "https:");
    for (const id of row.ids) {
      assert(ids.has(id) && !matches.has(id), id);
      matches.add(id);
    }
  }
  for (const rows of [data.reviews, data.owners, data.sessions]) {
    const seen = new Set();
    for (const row of rows) {
      assert(ids.has(row.id), row.id);
      assert.equal(new URL(row.url).protocol, "https:");
      if (rows === data.sessions) {
        assert(row.power || row.software);
        continue;
      }
      assert(row.note && Object.keys(row.grades).length);
      for (const [key, grade] of Object.entries(row.grades)) {
        assert(systems.has(key) && /^[ABCDF]$/.test(grade));
        const ref = [row.id, key, row.url].join("|");
        assert(!seen.has(ref), ref);
        seen.add(ref);
        const cell = get(row.id, key);
        assert.equal(rows === data.owners ? cell.owner : cell.review, grade, ref);
      }
      for (const key of row.limits || []) {
        assert(rows === data.reviews && /^[CDF]$/.test(row.grades[key]));
      }
    }
  }

  const logged = new Set();
  for (const sample of data.gameNative) {
    assert(sample.good >= 0 && sample.good <= sample.total && sample.total > 0);
    assert(sample.rate >= 0 && sample.rate <= 100 && sample.percent >= 0 && sample.percent <= 100);
    assert(sample.example && Number.isFinite(Date.parse(sample.through)));
    assert.equal(new URL(sample.url).origin, "https://gamenative.app");
    for (const id of sample.ids) {
      assert(ids.has(id) && !logged.has(id), id);
      logged.add(id);
      assert.match(get(id, "pc").logs, /^[BCD]$/);
      assert.equal(get(id, "pc").grade, null);
    }
  }
  const cells = named.flatMap(device => SYSTEMS.map(system => get(device.id, system.id)));
  assert.equal(cells.length, 5902);
  assert.equal(get("anbernic-rg-sp", "arcade-3d").review, "A");
  assert.equal(get("retroid-pocket-5", "arcade").owner, "C");
  assert.equal(get("retroid-pocket-5", "arcade-3d").owner, "A");
  assert.equal(get("anbernic-rg-vita", "arcade-3d").estimate, "C");
  assert.equal(get("anbernic-rg-vita", "arcade").estimate, "B");
  for (const cell of cells) {
    assert(cell.factor > 0 && cell.factor <= 1);
    if (!cell.grade) assert.equal(cell.factor, 1);
    if (cell.estimate) {
      assert.match(cell.estimate, /^([ABCDF]|N\/A)$/);
      assert(cell.reason && !cell.community && !cell.review && !cell.owner && !cell.logs);
      assert.equal(cell.grade, null);
    }
    if (cell.grade !== cell.community) assert.equal(cell.grade, cell.review);
  }
  assert.equal(get("thor-lite", "ps2").community, "B");
  assert.equal(get("rog-ally-z1", "ps3").community, null);
  assert.equal(get("thor-pro", "xbox").owner, "D");
  assert.equal(get("thor-pro", "xbox").grade, null);
  assert(cells.some(cell => cell.grade !== cell.community && cell.limited));
  assert.equal(get("rog-ally-z1", "android").estimate, "N/A");
  assert.equal(get("odin3-max", "pc").logs, "B");
  assert.equal(get("anbernic-rg-vita-pro", "pc").logs, "D");
  assert.equal(get("anbernic-rg35xx-h", "sega-cd").owner, "C");
  assert.equal(get("odin-base", "rpgxp").estimate, "D");
  assert.equal(get("odin-base", "switch-2").estimate, "F");
  assert.equal(get("gpd-win-3", "rpgxp").estimate, "B");
  assert.equal(get("gpd-win-3", "switch-2").estimate, "F");
  assert.equal(get("thor-pro", "rpgxp").estimate, "A");
  assert.equal(get("thor-max", "rpgxp").estimate, "A");
  assert.equal(get("thor-max", "switch-2").estimate, "B");
  assert.equal(get("thor-base", "switch-2").estimate, "D");
  assert.equal(get("ayn-other", "pc").estimate, null);
  const blank = cells.filter(c => !c.owner && !c.review && !c.community && !c.logs && !c.estimate);
  assert.equal(blank.length, 0, "Check for coverage gaps and update PLAYABILITY.md");
  console.log("Pairs", cells.length, "chart", cells.filter(c => c.community).length,
    "review", cells.filter(c => c.review).length, "owner", cells.filter(c => c.owner).length,
    "direct", cells.filter(c => c.owner || c.review).length,
    "logs", logged.size, "predicted", cells.filter(c => c.estimate && c.estimate !== "N/A").length,
    "outside platform", cells.filter(c => c.estimate === "N/A").length, "blank", blank.length);

  assert.equal(usedDevices.length, Object.keys(snapshot.used).length);
  assert(!normalizeState({ ...RULES.cloneDefaults(), ownsDevice: "yes", includeUsed: true }).includeUsed);
  for (const device of DEVICES) {
    assert(brandMap.has(device.brand));
    assert(getOwnedDeviceOptions(device.brand).some(option => option.id === device.id));
    assert(getResolvedDeviceSelection(device.brand, device.id));
    if (device.storeStatus) assert.equal(device.priceUsd, snapshot.records[device.id].priceUsd);
    state = normalizeState({
      ...RULES.cloneDefaults(), mode: "compated",
      compareLeftBrand: device.brand, compareLeftDeviceId: device.id,
      compareRightBrand: "msi", compareRightDeviceId: "msi-claw-a8"
    });
    const result = analyzeCompareMode();
    assert(result.ready, device.id);
    const price = result.metrics.find(metric => metric.label === "Price (USD)");
    if (!device.available || !device.priceUsd) assert.equal(price.winner, "tie", device.id);
    const output = buildExportText(result);
    assert.doesNotMatch(output, /undefined|NaN/, device.id);
    assert(output.includes("System | Chart | Review | Owner"));
  }

  const withBudget = (budgetUsd, includeUsed = false) => {
    state = normalizeState({
      ...RULES.cloneDefaults(), mode: "recommendation", selectedSystems: ["nes"],
      systems: { nes: { count: 10 } }, useBudget: true, budgetUsd, includeUsed
    });
    return analyzeState();
  };
  for (const includeUsed of [false, true]) {
    const cheapest = Math.min(...withBudget(10000, includeUsed).scoring.scored.map(item => item.device.priceUsd));
    const exact = withBudget(cheapest, includeUsed);
    assert.equal(exact.scoring.recommended.device.priceUsd, cheapest);
    assert(exact.scoring.topCandidates.every(item => item.device.priceUsd <= cheapest));
    assert(exact.scoring.futureProofOption.device.priceUsd > cheapest);
    assert.match(buildExportText(exact), /over budget/);
    assert.equal(explainScore(exact).split("\n").length, 2);
    const below = withBudget(cheapest - 0.01, includeUsed);
    assert.equal(below.scoring.recommended, null);
    assert.equal(below.scoring.topCandidates.length, 0);
    assert.match(buildExportText(below), /No matching handheld/);
  }

  state = normalizeState({
    ...RULES.cloneDefaults(), mode: "recommendation", useBudget: true, budgetUsd: 200,
    selectedSystems: ["psp", "dreamcast", "arcade"],
    systems: { psp: { count: 12 }, dreamcast: { count: 8 }, arcade: { count: 35 } }
  });
  const example = analyzeState();
  const explanation = explainScore(example);
  assert.match(explanation, /\$99\.99 of your \$200/);
  assert.match(explanation, /RG405M/);
  assert.match(explanation, /\$20 less/);
  assert.match(explanation, /PSP, Dreamcast, and 2D Arcade/);
  assert.doesNotMatch(explanation, /3D Arcade|NAOMI/i);
  assert.equal(state.systems.arcade.count, 35);
  assert(!state.selectedSystems.includes("arcade-3d"));
  assert.doesNotMatch(playabilityWarning(example.scoring.recommended), /No broad compatibility grade/);
  const arcade = example.scoring.recommended.compatibility.entries.find(entry => entry.id === "arcade");
  arcade.playability = { grade: "F", limited: true, factor: 0.05 };
  assert.match(explainScore(example), /Arcade games may not run/);

  function arcadeLibrary(selectedSystems) {
    state = normalizeState({
      ...RULES.cloneDefaults(), mode: "recommendation", useBudget: true, budgetUsd: 200,
      selectedSystems, systems: { arcade: { count: 35 }, "arcade-3d": { count: 10 } }
    });
    return analyzeState();
  }
  const classic = arcadeLibrary(["arcade"]);
  const polygon = arcadeLibrary(["arcade-3d"]);
  const mixed = arcadeLibrary(["arcade", "arcade-3d"]);
  assert(classic.performance.computeFloorRank < polygon.performance.computeFloorRank);
  assert.equal(mixed.performance.computeFloorRank, polygon.performance.computeFloorRank);
  assert.deepEqual(mixed.breakdown.map(item => item.count), [35, 10]);
  assert(mixed.storage.expectedAverage > classic.storage.expectedAverage);
  assert.match(explainScore(mixed), /NAOMI 2/);
  assert.match(buildExportText(mixed), /3D Arcade/);
  assert(mixed.scoring.recommended.device.priceUsd <= 200);

  let cases = 0;
  let used = 0;
  for (const system of SYSTEMS) {
    for (const lane of RULES.useCaseLanes) {
      for (const includeUsed of [true, false]) {
        for (const useSdCard of ["no", "yes"]) {
          state = normalizeState({
            ...RULES.cloneDefaults(), mode: "recommendation", selectedSystems: [system.id],
            systems: { [system.id]: { count: 10, entries: [{ name: "Example", sizeGb: "32" }] } },
            useSdCard, includeUsed, useCaseLane: lane.id
          });
          const analysis = analyzeState();
          const pick = analysis.scoring.recommended;
          const explanation = explainScore(analysis);
          assert.equal(explanation.split("\n").length, 2);
          assert.doesNotMatch(explanation, /undefined|NaN|% match/);
          cases++;
          if (!pick) {
            assert(!analysis.hasActiveLibrary || analysis.laneSupport.blocked.length || !getRecommendationDevicePool().length);
            continue;
          }
          const pool = getRecommendationDevicePool();
          assert.equal(pool.length, new Set(pool.map(item => item.id)).size);
          assert(!pool.some(item => !includeUsed && item.usedOffer));
          assert(Number.isFinite(pick.score) && pick.device.priceUsd > 0);
          assert(Number.isFinite(analysis.storage.expectedAverage));
          if (pick.device.usedOffer) {
            assert(includeUsed && buildExportText(analysis).includes("ebay.com"));
            used++;
          } else {
            assert(pick.device.available && pick.device.recommendable);
          }
          const budget = analysis.scoring.budgetAlternative;
          if (budget) assert(budget.device.priceUsd < pick.device.priceUsd);
          for (const option of [budget, ...analysis.sdSavingsPaths.map(path => path.candidate)].filter(Boolean)) {
            const original = pick.compatibility.entries[0].playability;
            const alternative = option.compatibility.entries[0].playability;
            if (original.grade) assert(alternative.grade && alternative.factor >= original.factor);
          }
          if (playabilityWarning(pick)) assert(analysis.confidence.score <= 65);
          else if (!pick.compatibility.entries[0].playability.review) assert(analysis.confidence.score <= 80);
          if (system.id === "nes" && lane.id === "any" && !includeUsed && useSdCard === "no") {
            assert.equal(pick.device.id, "anbernic-rg35");
            assert.equal(analysis.storage.expectedAverage, 4.416288);
          }
        }
      }
    }
  }
  assert(used > 0);
  function ownedLibrary(id) {
    state = normalizeState({
      ...RULES.cloneDefaults(), mode: "recommendation", selectedSystems: [id],
      systems: { [id]: { count: 200, entries: [{ name: "Example", sizeGb: "32" }] } },
      ownsDevice: "yes", currentBrand: "anbernic", currentDeviceId: "anbernic-rg35xx-h", useSdCard: "no"
    });
    return analyzeState();
  }
  const light = ownedLibrary("nes");
  assert.equal(light.currentComparison.currentClass, "linux-retro");
  assert(light.keepCurrent);
  const heavy = ownedLibrary("psp");
  assert(!heavy.keepCurrent && heavy.sdSavingsPaths.length > 0);
  for (const path of heavy.sdSavingsPaths) {
    assert(path.savingsUsd > 0);
    assert(path.candidate.compatibility.entries[0].playability.factor >= heavy.scoring.recommended.compatibility.entries[0].playability.factor);
  }
  const pc = ownedLibrary("pc");
  assert.equal(pc.currentComparison.classification, "sidegrade");
  assert.match(pc.confidence.summary, /compatibility layer/);
  console.log("Comparisons", DEVICES.length, "recommendation scenarios", cases, "used selections", used);
  globalThis.checked = true;
}
