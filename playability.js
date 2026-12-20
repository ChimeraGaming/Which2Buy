window.Playability = (() => {
  const data = window.PlayabilityData;
  const models = new Map();
  const factors = { A: 1, B: 0.95, C: 0.65, D: 0.25, F: 0.05 };
  const legend = "A runs well, B playable, C mixed, D struggles, F poor or unsupported. A blank means no grade. PC and Android samples cover games on those platforms.";

  function model(id) {
    if (!models.has(id)) {
      models.set(id, { community: {}, reviews: [], owners: [], sessions: [] });
    }
    return models.get(id);
  }

  for (const row of data.community) {
    for (const id of row.ids) {
      const entry = model(id);
      entry.chart = row;
      data.systems.forEach((system, index) => {
        const grade = row.grades[index];
        if (grade in factors) entry.community[system] = grade;
      });
    }
  }
  // GameNative counts 15 fps for over a minute as playable. Never infer smooth play.
  for (const sample of data.gameNative) {
    const share = sample.good / sample.total;
    const grade = share >= 0.8 ? "B" : share >= 0.5 ? "C" : "D";
    for (const id of sample.ids) model(id).gameNative = { ...sample, grade };
  }

  for (const key of ["reviews", "owners", "sessions"]) {
    for (const row of data[key]) model(row.id)[key].push(row);
  }

  // Only compare chart rows for the same processor. A close relative is never a test.
  function indexHardware(devices) {
    const peers = new Map();
    for (const device of devices) {
      if (device.id.endsWith("-other")) continue;
      const entry = model(device.id);
      entry.device = device;
      const chip = device.chipset?.replace(/^Intel Core Ultra/, "Core Ultra");
      if (!chip) continue;
      if (!peers.has(chip)) peers.set(chip, []);
      entry.peers = peers.get(chip);
      entry.peers.push(entry);
    }
  }

  function estimate(entry, system) {
    const device = entry?.device;
    if (!device) return null;
    const { chipset = "", ram, osFamily = "", osVersion } = device;
    const android = osFamily.includes("Android");
    const pc = /Windows|SteamOS/.test(osFamily);
    const early = /Atom x7|m3-7Y30|Athlon/.test(chipset);
    const originalWin = chipset.includes("Atom x7");
    const strongAndroid = /Snapdragon (8|G[23]|865)|Dragonwing Q8|QCS8550|Dimensity 8300/.test(chipset);
    const oldAndroid = ram < 3 || (osVersion && osVersion < 9);
    const result = (value, reason) => ({ value, reason });

    if (system === "android") {
      if (!android) return result("N/A", "No native Android environment in the recorded OS.");
      return result(oldAndroid ? "D" : strongAndroid && ram >= 6 ? "B" : "C",
        "Native mobile games. OS version, memory, touch input and controller support can limit play.");
    }
    if (system === "pc") {
      if (pc) return result(originalWin ? "D" : early || ram < 12 ? "C" : "B",
        "Local PC games at reduced resolution. Power limits, game age and compatibility matter.");
      if (!android) return result("N/A", "No general Windows game runtime assumed on retro firmware. Individual ports excluded.");
      return result(oldAndroid ? "F" : strongAndroid && ram >= 6 ? "C" : "D",
        "Local Windows translation on Android. Drivers and available memory vary. Streaming excluded.");
    }
    if (system === "arcade") {
      return result(ram < 0.25 ? "C" : "B", "Classic 2D arcade games with a matching core and ROM set. Later 3D boards excluded.");
    }
    if (system === "arcade-3d") {
      // NAOMI is related to Dreamcast, but a console grade cannot establish arcade support.
      const dc = entry.community.dreamcast;
      const weak = device.computeRank < 2 || ram < 1 || ["D", "F"].includes(dc);
      const strong = device.computeRank >= 3 && ram >= 4 && (!dc || dc === "A");
      const scope = "Flycast at native resolution with compatible firmware. NAOMI 2 can be slower. Excludes modern PC arcade games.";
      if (weak) return result("D", "Limited processing power, memory or Dreamcast performance makes 3D boards difficult. " + scope);
      if (strong) return result("B", "Higher performance hardware and at least 4GB RAM should suit many NAOMI games. " + scope);
      return result("C", "Expect mixed results across NAOMI games on this hardware. " + scope);
    }
    if (system === "sega-cd") {
      return result(ram < 0.25 ? "C" : "B", "Assumes a compatible Sega CD core, correct firmware and disc audio.");
    }
    if (system === "vita" || system === "xbox") {
      const reason = system === "vita"
        ? "Vita3K depends on graphics drivers, shader compilation and game support."
        : "Original Xbox with xemu on PC or an Android port. Results vary by game and renderer.";
      if (pc) return result(originalWin ? "F" : early ? "D" : "C", reason);
      if (!android) return result("F", "No practical local emulator expected on this retro firmware.");
      if (oldAndroid) return result("F", "Limited memory or an older Android build makes local emulation unlikely.");
      return result(strongAndroid && ram >= 6 ? "C" : "D", reason);
    }

    if (!data.systems.includes(system)) return null;
    const matches = (entry.peers || []).filter(peer => peer !== entry && peer.community[system]);
    const advanced = ["switch", "wii-u", "ps3"].includes(system);
    if (matches.length) {
      const grades = matches.map(peer => peer.community[system]);
      // Use the least optimistic peer and cap predictions where drivers matter most.
      const ceiling = advanced ? (pc ? "B" : "C") : "B";
      const weakest = grades.reduce((a, b) => factors[b] < factors[a] ? b : a, ceiling);
      return result(weakest, "Same processor as " + matches.map(peer => peer.device.name).join(", ")
        + ". Cooling, memory and drivers may differ.");
    }
    if (advanced) {
      if (pc) return result(originalWin ? "F" : early ? "D" : "B", "Windows CPU and GPU class. Check each game's emulator compatibility.");
      if (android) return result(strongAndroid && ram >= 8 ? "C" : "D", "Experimental Android emulation with driver and memory constraints.");
      return result("F", "Beyond the expected limits of this low-memory retro handheld.");
    }
    if (pc) {
      const heavy = ["gamecube", "3ds", "wii", "ps2"].includes(system);
      return result(heavy && early ? (originalWin ? "D" : "C") : "B", "Estimated from the PC processor class and the target console.");
    }
    if (ram < 0.25 && device.id === "miyoo-mini-plus-v3") {
      return result(system === "ds" ? "C" : "F", "Low memory and single-screen Mini Plus family. Processor unconfirmed for this edition.");
    }
    return null;
  }

  function get(id, system) {
    const entry = models.get(id);
    const community = entry?.community[system] || null;
    const review = entry?.reviews.find(row => row.grades[system]);
    const owner = entry?.owners.find(row => row.grades[system]);
    const logs = system === "pc" ? entry?.gameNative?.grade || null : null;
    const prediction = community || review || owner || logs ? null : estimate(entry, system);
    // Only broad tests can cap a chart estimate. A single title cannot rate a library.
    const limit = review?.limits?.includes(system) ? review.grades[system] : null;
    const grade = limit && factors[limit] < (factors[community] ?? Infinity) ? limit : community;
    return {
      community, review: review?.grades[system] || null, owner: owner?.grades[system] || null,
      logs, estimate: prediction?.value || null, reason: prediction?.reason || null,
      grade, factor: factors[grade] ?? 1, limited: Boolean(grade && "CDF".includes(grade))
    };
  }

  function summary(entries) {
    return entries.map(({ name, playability }) => {
      if (playability.grade) return name + " " + playability.grade;
      if (playability.review || playability.owner) return name + " (sample only)";
      if (playability.logs) return name + " (session data)";
      return name + " " + (playability.estimate || "ungraded");
    }).join(", ");
  }

  return { get, indexHardware, summary, legend, details: id => models.get(id) };
})();
