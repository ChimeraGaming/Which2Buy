// Run with node hardware.test.js. No browser or network access required.
const test = require("node:test");
const assert = require("node:assert/strict");

global.window = {};
require("./catalog.js");
require("./rules.js");
require("./hardware.js");

const { records, used } = window.CatalogSnapshot;
const { byId, inspect } = window.HardwareEvidence;
const knownIds = new Set([
  ...Object.keys(records),
  ...Object.values(window.Rules.ownedDevicesByBrand).flat().map((device) => device.id)
]);

function assemble(id) {
  return { id, ...records[id], ...byId.get(id)?.fields };
}

test("hardware checks use known IDs and never override store eligibility", () => {
  for (const [id, review] of byId) {
    assert.ok(knownIds.has(id), id);
    for (const [key, value] of Object.entries(review.fields || {})) {
      assert.ok(!["priceUsd", "available", "recommendable", "storeStatus", "computeRank"].includes(key), id);
      if (records[id]?.[key] != null) assert.equal(value, records[id][key], id + " " + key);
    }
    for (const entry of [review.test, review.retailTest, review.report, review.demo].filter(Boolean)) {
      assert.ok(entry.note.trim(), id);
      assert.equal(new URL(entry.url).protocol, "https:", id);
    }
  }
});

test("independent coverage stays separate from owner accounts and storefront tests", () => {
  const sellers = new Set(["droix.net", "ayaneo.co", "gpdstore.net"]);
  for (const [id, { test, retailTest, report }] of byId) {
    if (!test) continue;
    const host = new URL(test.url).hostname.replace(/^www\./, "");
    assert.ok(!window.HardwareEvidence.isCompanySource(test.url), id);
    assert.ok(!sellers.has(host) && !host.endsWith(".gpdstore.net"), id);
    assert.notEqual(test.url, retailTest?.url, id);
    assert.notEqual(test.url, report?.url, id);
    if (host === "youtube.com") assert.notEqual(test.name, host, id);
  }
  const thor = byId.get("thor-base");
  assert.equal(thor.test.preview, true);
  assert.equal(new URL(thor.retailTest.url).hostname, "droix.net");
  assert.match(byId.get("retroid-pocket-4").test.note, /base model/);
});

test("component corrections stay specific to the tested edition", () => {
  assert.equal(assemble("ayaneo-pocket-s2-pro").weightGrams, 439);
  assert.equal(assemble("ayaneo-flip-1s-ds").ram, 32);
  assert.equal(assemble("ayaneo-flip-ds").ram, 16);
  assert.equal(assemble("anbernic-rg300x").formFactor, "horizontal");
  assert.equal(assemble("powkiddy-rgb20s").formFactor, "vertical");
  assert.equal(assemble("gpd-win-max-2").formFactor, "clamshell");
  assert.equal(assemble("steamdeck-oled-512").storage, 512);
  assert.equal(assemble("steamdeck-oled-1tb").storage, 1024);
});

test("removable card bundles stay specific to each model", () => {
  const rgb30 = assemble("powkiddy-rgb30");
  assert.equal(rgb30.cardStorage, true);
  assert.equal(inspect(rgb30).rows.find(row => row.label === "Storage").value, "16 GB card");
  assert.equal(assemble("miyoo-mini").storage, 32);
  assert.equal(assemble("miyoo-mini-v4").storage, 64);
  assert.equal(assemble("miyoo-mini-v4").videoOut, false);
});

test("component evidence distinguishes confirmed negatives from unverified flags", () => {
  assert.equal(assemble("anbernic-rg406v").analogTriggers, false);
  assert.equal(assemble("anbernic-rg406h").analogTriggers, true);
  assert.equal(assemble("logitech-g-cloud").officialOta, true);
  assert.equal(assemble("anbernic-rg34xx").officialOta, false);
  const result = inspect({ ...assemble("miyoo-mini-plus"), officialOta: false });
  assert.ok(result.unverifiedFlags.includes("officialOta"));
  assert.equal(result.rows.find(row => row.label === "Manufacturer OTA updates").value, "Unverified");
  assert.match(inspect(assemble("powkiddy-x35h")).caveat.url, /retrocatalog.com/);
});

test("manual update instructions alone do not establish wireless support", () => {
  const mini = assemble("miyoo-mini-v4");
  assert.equal(mini.activeCooling, false);
  assert.equal(mini.officialOta, false);
  const plus = inspect(assemble("miyoo-mini-plus"));
  const manual = plus.rows.find(row => row.label === "Firmware");
  assert.match(manual.value, /microSD/);
  assert.ok(window.HardwareEvidence.isCompanySource(manual.url));
  assert.notEqual(manual.url, inspect(mini).rows.find(row => row.label === "Manufacturer OTA updates").url);
  const brick = inspect(assemble("powkiddy-brick")).rows.find(row => row.label === "Firmware");
  assert.ok(window.HardwareEvidence.isCompanySource(brick.url));
  const alternative = inspect(assemble("powkiddy-x35h")).rows.find(row => row.label === "Community firmware");
  assert.equal(window.HardwareEvidence.isCompanySource(alternative.url), false);
});

test("wireless hardware and project status have independent sources", () => {
  const brick = inspect(assemble("powkiddy-brick"));
  const radio = brick.rows.find(row => row.label === "Wireless");
  assert.ok(window.HardwareEvidence.isCompanySource(radio.url));
  assert.match(radio.value, /802.11/);
  assert.match(assemble("powkiddy-rgb20s").wireless, /External/);
  assert.match(assemble("powkiddy-rgb20sx").wireless, /5 GHz/);
  assert.match(assemble("powkiddy-v90s").wireless, /RTL8723BU/);
  assert.match(assemble("powkiddy-v10").firmwareUpdate, /dArkOS/);
  const rgb30 = inspect(assemble("powkiddy-rgb30"));
  const status = rgb30.rows.find(row => row.label === "Firmware");
  assert.match(status.url, /JustEnoughLinuxOS/);
  assert.notEqual(status.url, rgb30.rows.find(row => row.label === "Community firmware").url);
});

test("a controller demonstration stays separate from owner reports and reviews", () => {
  const air = byId.get("onexplayer-x2-air");
  assert.match(air.demo.note, /X2 Air/);
  assert.notEqual(air.demo.url, air.report?.url);
  assert.notEqual(air.demo.url, air.test?.url);
});

test("first looks and benchmark comparisons identify the correct variants", () => {
  assert.match(byId.get("ayaneo-flip-1s-kb").report.note, /keyboard model/);
  const claw = byId.get("msi-claw-8-ex-g3");
  assert.match(claw.report.note, /base G3/);
  assert.equal(claw.test.name, "Retro Handhelds");
  assert.notEqual(claw.test.url, byId.get("msi-claw-8-ex").test.url);
  assert.equal(byId.get("onexplayer-x1-pro-470").test.preview, true);
});

test("owner and reviewer evidence identifies the tested handheld", () => {
  assert.match(byId.get("moqi-i7").report.url, /sioaca/);
  assert.equal(byId.get("ayaneo-konkr-fit-470").test.name, "mishimasker");
});

test("purchase options keep hardware sources separate from owner reports", () => {
  const ids = Object.keys(records).filter((id) => records[id].recommendable || used[id]);
  assert.ok(ids.length);
  for (const id of ids) {
    const { rows, missing, review } = inspect(assemble(id));
    if (!review) continue;
    assert.ok(missing.length < 8, id);
    for (const row of rows.filter((item) => item.url)) {
      assert.equal(new URL(row.url).protocol, "https:", id);
      assert.notEqual(row.url, review.report?.url, id);
      assert.ok(Number.isFinite(Date.parse(row.date)), id);
    }
  }
});

test("named handhelds have dated sources in all eight groups and generic choices stay estimates", () => {
  for (const id of knownIds) {
    const { rows, coverage, review } = inspect(assemble(id));
    if (id.endsWith("-other")) {
      assert.equal(coverage, 0, id);
      continue;
    }
    const sourced = rows.filter((row) => row.url);
    assert.equal(new Set(sourced.map((row) => row.group)).size, 8, id);
    assert.equal(coverage, 1, id);
    assert.ok(sourced.some((row) => row.group === "Display" && ["Diagonal", "Width", "Panel"].includes(row.label)), id);
    assert.ok(sourced.some((row) => row.group === "Controls" && ["Input", "Sticks", "Hall sticks", "Analog triggers"].includes(row.label)), id);
    assert.ok(sourced.some((row) => row.group === "Build" && row.label !== "Edition"), id);
    for (const row of sourced) {
      assert.equal(new URL(row.url).protocol, "https:", id);
      assert.notEqual(row.url, review?.report?.url, id);
      assert.ok(Number.isFinite(Date.parse(row.date)), id);
    }
  }
  assert.equal(assemble("anbernic-rg35xx").ram, 0.25);
  assert.equal(assemble("anbernic-rg35xx-plus").ram, 1);
  assert.equal(assemble("retroid-pocket-4").chipset, "Dimensity 900");
  assert.equal(assemble("retroid-pocket-4-pro").chipset, "Dimensity 1100");
  assert.equal(assemble("ayaneo-pocket-s2").batteryMah, 8000);
  assert.equal(assemble("odin3-ultra").ram, 24);
});

test("excluded hardware never reappears as an ownership choice, listing or offer", () => {
  for (const id of [
    "kinhank-super-console-k", "kinhank-super-console-x2-pro", "kinhank-super-console-x5-pro",
    "powkiddy-a12", "powkiddy-rgb55", "gpd-micro-pc", "gpd-micro-pc-2"
  ]) {
    assert.ok(!knownIds.has(id) && !byId.has(id) && !used[id], id);
  }
});

test("company pages, hardware reviews and illustrative resale offers stay separate", () => {
  const { isCompanySource } = window.HardwareEvidence;
  assert.equal(isCompanySource("https://win.anbernic.com/product/334.html"), true);
  assert.equal(isCompanySource("https://droix.net/product/ayn-odin-pro/"), false);
  assert.equal(isCompanySource("https://example.org/ayaneo.com"), false);
  const example = window.CatalogSnapshot.resaleExample;
  assert.equal(example.newUsd - example.askingUsd, 70);
  assert.equal(used[example.olderId], undefined);
  const announcement = window.CatalogSnapshot.future.find((item) => item.name === "Pocket PLAY");
  assert.ok(inspect(announcement, announcement).rows.every((row) => row.url === announcement.storeUrl));
});

test("a price check does not verify inherited fields or convert unknown values to no", () => {
  const result = inspect({ id: "unlisted", ram: 1, touchscreen: false, storeCheckedOn: "2026-12-19" });
  assert.equal(result.coverage, 0);
  assert.equal(result.rows.length, 2);
  assert.ok(result.rows.every((row) => !row.url && !row.date));
  assert.equal(result.rows.find((row) => row.label === "Touch").value, "No");
});

test("memory, controllers and displays stay specific to the model", () => {
  assert.deepEqual(inspect(assemble("thor-lite")).missing, []);
  assert.ok(byId.get("thor-lite").report);
  assert.equal(assemble("odin2-pro").storage, 256);
  assert.equal(assemble("odin2-portal-pro").storage, 512);
  assert.equal(assemble("odin2-portal-max").storage, 1024);
  assert.equal(assemble("retroid-pocket-6-12gb").storage, 128);
  assert.equal(assemble("thor-lite").gpu, "Adreno 650");
  assert.equal(assemble("thor-base").gpu, "Adreno 740");
  assert.equal(assemble("anbernic-rg557").hallSticks, false);
  assert.equal(assemble("ayaneo-pocket-ds").stickType, "TMR");
  assert.equal(assemble("miyoo-mini-v4").screenWidthPx, 750);
  const mini = inspect(assemble("miyoo-mini-plus"));
  assert.equal(mini.rows.find((row) => row.label === "RAM").value, "128 MB");
});
