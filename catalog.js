// Official store observations. See CATALOG.md for coverage, source notes and limitations.
// Missing variant prices stay null. Family starting prices never enter scoring.
(function () {
  const checkedOn = "2026-12-19";
  const records = {};

  // ANBERNIC
  records["anbernic-rg353vs"] = {
    brand: "anbernic", name: "RG353VS",
    priceUsd: 77.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg353v-rg353vs",
    ram: 1, storage: 16, computeRank: 1, chipset: "RK3566",
    formFactor: "vertical", dualScreen: false, compareClass: "linux-retro",
    osFamily: "Linux", screenSizeInches: 3.5, panelType: "IPS",
    screenWidthPx: 640, screenHeightPx: 480,
    batteryMah: 3200, cardStorage: true
  };
  records["anbernic-rg353v"] = {
    brand: "anbernic", name: "RG353V",
    priceUsd: null, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://anbernic.com/products/rg353v-rg353vs",
    ram: 2, storage: 32, computeRank: 2, chipset: "RK3566",
    formFactor: "vertical", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", screenSizeInches: 3.5, panelType: "IPS",
    screenWidthPx: 640, screenHeightPx: 480,
    batteryMah: 3200, touchscreen: true
  };
  records["anbernic-rg351v"] = {
    brand: "anbernic", name: "RG351V",
    priceUsd: 79.99, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://anbernic.com/products/anbernic-new-rg351v",
    ram: 1, storage: 16, computeRank: 1, chipset: "RK3326",
    formFactor: "vertical", dualScreen: false, compareClass: "linux-retro",
    osFamily: "Linux", screenSizeInches: 3.5, panelType: "IPS",
    screenWidthPx: 640, screenHeightPx: 480,
    batteryMah: 3900, cardStorage: true
  };
  records["anbernic-rg552"] = {
    brand: "anbernic", name: "RG552",
    priceUsd: 111.99, storeStatus: "Listed", recommendable: false,
    storeUrl: "https://anbernic.com/products/anbernic-rg552",
    ram: 4, storage: 64, computeRank: 2, chipset: "RK3399",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", screenSizeInches: 5.36, panelType: "IPS",
    screenWidthPx: 1920, screenHeightPx: 1152,
    touchscreen: true
  };
  records["anbernic-win600"] = {
    brand: "anbernic", name: "WIN600 3050e 8GB/256GB",
    priceUsd: 299.99, storeStatus: "Listed", recommendable: false,
    storeUrl: "https://anbernic.com/products/new-anbernic-win600",
    ram: 8, storage: 256, computeRank: 2, chipset: "AMD Athlon 3050e",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows", screenSizeInches: 5.94, panelType: "IPS",
    screenWidthPx: 1280, screenHeightPx: 720,
    touchscreen: true
  };
  records["anbernic-win600-128"] = {
    brand: "anbernic", name: "WIN600 3020e 8GB/128GB",
    priceUsd: null, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://anbernic.com/products/new-anbernic-win600",
    ram: 8, storage: 128, computeRank: 2, chipset: "AMD Athlon 3020e",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows", screenSizeInches: 5.94, panelType: "IPS",
    screenWidthPx: 1280, screenHeightPx: 720,
    touchscreen: true
  };
  records["anbernic-win600-1tb"] = {
    brand: "anbernic", name: "WIN600 3050e 16GB/1024GB",
    priceUsd: null, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://anbernic.com/products/new-anbernic-win600",
    ram: 16, storage: 1024, computeRank: 2, chipset: "AMD Athlon 3050e",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows", screenSizeInches: 5.94, panelType: "IPS",
    screenWidthPx: 1280, screenHeightPx: 720,
    touchscreen: true
  };
  records["anbernic-cube"] = {
    brand: "anbernic", name: "RG Cube",
    priceUsd: 122.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg-cube"
  };
  records["anbernic-cube-xx"] = {
    brand: "anbernic", name: "CubeXX",
    priceUsd: 61.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg-cubexx",
    storage: 16, cardStorage: true
  };
  records["anbernic-rg-dds"] = {
    brand: "anbernic", name: "RG DDS 8GB/128GB",
    priceUsd: 299.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg-dds",
    ram: 8, storage: 128, computeRank: 3, chipset: "Snapdragon G2 Gen 2",
    formFactor: "clamshell", dualScreen: true, compareClass: "android-retro",
    osFamily: "Android", osVersion: 16,
    screenSizeInches: 4.7, panelType: "IPS", screenWidthPx: 1200, screenHeightPx: 720,
    batteryMah: 6000,
    secondaryScreenSizeInches: 4, secondaryScreenWidthPx: 960, secondaryScreenHeightPx: 720, touchscreen: true
  };
  records["anbernic-rg-dds-12"] = {
    brand: "anbernic", name: "RG DDS 12GB/256GB",
    priceUsd: null, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://anbernic.com/products/rg-dds",
    ram: 12, storage: 256, computeRank: 3, chipset: "Snapdragon G2 Gen 2",
    formFactor: "clamshell", dualScreen: true, compareClass: "android-retro",
    osFamily: "Android", osVersion: 16,
    screenSizeInches: 4.7, panelType: "IPS", screenWidthPx: 1200, screenHeightPx: 720,
    batteryMah: 6000,
    secondaryScreenSizeInches: 4, secondaryScreenWidthPx: 960, secondaryScreenHeightPx: 720, touchscreen: true
  };
  records["anbernic-rg-ds"] = {
    brand: "anbernic", name: "RG DS",
    priceUsd: 94.99, storeStatus: "Listed", recommendable: false,
    storeUrl: "https://anbernic.com/products/rgds",
    ram: 3, storage: 32, computeRank: 2, chipset: "RK3568",
    formFactor: "clamshell", dualScreen: true, compareClass: "android-retro",
    osFamily: "Android / Linux", osVersion: 14,
    screenSizeInches: 4, panelType: "IPS", screenWidthPx: 640, screenHeightPx: 480,
    batteryMah: 4000,
    secondaryScreenSizeInches: 4, secondaryScreenWidthPx: 640, secondaryScreenHeightPx: 480, touchscreen: true
  };
  records["anbernic-rg-ds-plus"] = {
    brand: "anbernic", name: "RG DS Plus",
    priceUsd: 94.99, storeStatus: "Listed", recommendable: false,
    storeUrl: "https://anbernic.com/products/rg-ds-plus",
    ram: 1, storage: 16, computeRank: 1, chipset: "RK3568",
    formFactor: "clamshell", dualScreen: true, compareClass: "linux-retro",
    osFamily: "Linux",
    screenSizeInches: 4.3, panelType: "IPS", screenWidthPx: 1024, screenHeightPx: 768,
    batteryMah: 4000,
    secondaryScreenSizeInches: 4.3, secondaryScreenWidthPx: 1024, secondaryScreenHeightPx: 768, touchscreen: true,
    cardStorage: true
  };
  records["anbernic-rg-rotate"] = {
    brand: "anbernic", name: "RG Rotate",
    priceUsd: 79.99, storeStatus: "Listed", recommendable: false,
    storeUrl: "https://anbernic.com/products/rg-rotate",
    ram: 3, storage: 32, computeRank: 2, chipset: "Unisoc T618",
    formFactor: "vertical", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", osVersion: 12,
    screenSizeInches: 3.5, panelType: "IPS", screenWidthPx: 720, screenHeightPx: 720,
    batteryMah: 2000, touchscreen: true
  };
  records["anbernic-rg-slide"] = {
    brand: "anbernic", name: "RG Slide",
    priceUsd: 139.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rgslide"
  };
  records["anbernic-rg-sp"] = {
    brand: "anbernic", name: "RG SP",
    priceUsd: 64.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg-sp",
    ram: 1, storage: 16, computeRank: 1, chipset: "H700",
    formFactor: "clamshell", dualScreen: false, compareClass: "linux-retro",
    osFamily: "Linux",
    screenSizeInches: 3.4, panelType: "IPS", screenWidthPx: 720, screenHeightPx: 480,
    batteryMah: 3300, cardStorage: true
  };
  records["anbernic-rg-vita"] = {
    brand: "anbernic", name: "RG VITA",
    priceUsd: 99.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rgvita-rgvita-pro",
    ram: 3, storage: 64, computeRank: 2, chipset: "Unisoc T618",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", osVersion: 12,
    screenSizeInches: 5.46, panelType: "IPS", screenWidthPx: 1280, screenHeightPx: 720,
    batteryMah: 5000, touchscreen: true
  };
  records["anbernic-rg-vita-pro"] = {
    brand: "anbernic", name: "RG VITA Pro",
    priceUsd: null, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://anbernic.com/products/rgvita-rgvita-pro",
    ram: 4, storage: 64, computeRank: 2, chipset: "RK3576",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android / Linux", osVersion: 14,
    screenSizeInches: 5.5, panelType: "IPS", screenWidthPx: 1920, screenHeightPx: 1080,
    batteryMah: 5000, touchscreen: true
  };
  records["anbernic-rg28xx"] = {
    brand: "anbernic", name: "RG28XX",
    priceUsd: 36.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg28xx",
    ram: 1, storage: 16, computeRank: 1, chipset: "H700",
    formFactor: "horizontal", dualScreen: false, compareClass: "linux-retro",
    osFamily: "Linux",
    screenSizeInches: 2.83, panelType: "IPS", screenWidthPx: 640, screenHeightPx: 480,
    batteryMah: 3100, cardStorage: true
  };
  records["anbernic-rg34xx"] = {
    brand: "anbernic", name: "RG34XX",
    priceUsd: 56.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg34xx",
    storage: 16, cardStorage: true
  };
  records["anbernic-rg34xxsp"] = {
    brand: "anbernic", name: "RG34XXSP",
    priceUsd: 64.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg34xxsp",
    storage: 16, cardStorage: true,
    batteryMah: 3300
  };
  records["anbernic-rg35"] = {
    brand: "anbernic", name: "RG 35",
    priceUsd: 37.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg-35",
    ram: 1, storage: 16, computeRank: 1, chipset: "RK3326",
    formFactor: "vertical", dualScreen: false, compareClass: "linux-retro",
    osFamily: "Linux",
    screenSizeInches: 3.5, panelType: "IPS", screenWidthPx: 640, screenHeightPx: 480,
    batteryMah: 3200, cardStorage: true
  };
  records["anbernic-rg353ps"] = {
    brand: "anbernic", name: "RG353PS",
    priceUsd: 69.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg353ps",
    ram: 1, storage: 16, computeRank: 1, chipset: "RK3566",
    formFactor: "horizontal", dualScreen: false, compareClass: "linux-retro",
    osFamily: "Linux",
    screenSizeInches: 3.5, panelType: "IPS", screenWidthPx: 640, screenHeightPx: 480,
    batteryMah: 3500, cardStorage: true
  };
  records["anbernic-rg35xx-2024"] = {
    brand: "anbernic", name: "RG35XX (2024)",
    priceUsd: 44.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg35xx-2024-new",
    ram: 1, storage: 16, computeRank: 1, chipset: "H700",
    formFactor: "vertical", dualScreen: false, compareClass: "linux-retro",
    osFamily: "Linux",
    screenSizeInches: 3.5, panelType: "IPS", screenWidthPx: 640, screenHeightPx: 480,
    batteryMah: 2600, cardStorage: true
  };
  records["anbernic-rg35xx-h"] = {
    brand: "anbernic", name: "RG35XX H",
    priceUsd: 54.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg35xx-h",
    storage: 16, cardStorage: true
  };
  records["anbernic-rg35xx-plus"] = {
    brand: "anbernic", name: "RG35XX Plus",
    priceUsd: 49.99, storeStatus: "Sold out on sampled listing", recommendable: false,
    storeUrl: "https://anbernic.com/en-gb/products/rg35xx-plus?variant=44262704840961"
  };
  records["anbernic-rg35xx-pro"] = {
    brand: "anbernic", name: "RG35XX Pro",
    priceUsd: 51.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg35xxpro",
    ram: 1, storage: 16, computeRank: 1, chipset: "H700",
    formFactor: "vertical", dualScreen: false, compareClass: "linux-retro",
    osFamily: "Linux",
    screenSizeInches: 3.5, panelType: "IPS", screenWidthPx: 640, screenHeightPx: 480,
    batteryMah: 3200, cardStorage: true
  };
  records["anbernic-rg35xx-sp"] = {
    brand: "anbernic", name: "RG35XX SP",
    priceUsd: 54.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg35xxsp",
    storage: 16, cardStorage: true
  };
  records["anbernic-rg405m"] = {
    brand: "anbernic", name: "RG405M",
    priceUsd: 119.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg405m",
    ram: 4, storage: 128, computeRank: 2, chipset: "Unisoc T618",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", osVersion: 12,
    screenSizeInches: 4, panelType: "IPS", screenWidthPx: 640, screenHeightPx: 480,
    batteryMah: 4500, touchscreen: true
  };
  records["anbernic-rg405v"] = {
    brand: "anbernic", name: "RG405V",
    priceUsd: 109.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg405v",
    ram: 4, storage: 128, computeRank: 2, chipset: "Unisoc T618",
    formFactor: "vertical", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", osVersion: 12,
    screenSizeInches: 4, panelType: "IPS", screenWidthPx: 640, screenHeightPx: 480,
    batteryMah: 5500, touchscreen: true
  };
  records["anbernic-rg406h"] = {
    brand: "anbernic", name: "RG406H",
    priceUsd: 149.99, storeStatus: "Sold out on sampled listing", recommendable: false,
    storeUrl: "https://anbernic.com/en-gb/products/rg-406h?variant=45763589439745"
  };
  records["anbernic-rg406v"] = {
    brand: "anbernic", name: "RG406V",
    priceUsd: 164.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg-406v",
    batteryMah: 5500
  };
  records["anbernic-rg40xx-h"] = {
    brand: "anbernic", name: "RG40XX H",
    priceUsd: 64.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg40xx-h",
    storage: 16, cardStorage: true
  };
  records["anbernic-rg40xx-v"] = {
    brand: "anbernic", name: "RG40XX V",
    priceUsd: 64.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg-40xxv",
    storage: 16, cardStorage: true
  };
  records["anbernic-rg476h"] = {
    brand: "anbernic", name: "RG 476H",
    priceUsd: 159.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg476h",
    ram: 8, storage: 128, computeRank: 2, chipset: "Unisoc T820",
    useCaseLane: "balanced-android",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", osVersion: 13,
    screenSizeInches: 4.7, panelType: "LTPS", screenWidthPx: 1280, screenHeightPx: 960,
    refreshRateHz: 120,
    batteryMah: 5000, touchscreen: true
  };
  records["anbernic-rg477m"] = {
    brand: "anbernic", name: "RG 477M 12GB/256GB",
    ramType: "LPDDR5",
    priceUsd: 314.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg477m",
    ram: 12, storage: 256, computeRank: 3, chipset: "Dimensity 8300",
    useCaseLane: "high-end-android",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", osVersion: 14,
    screenSizeInches: 4.7, panelType: "LTPS", screenWidthPx: 1280, screenHeightPx: 960,
    refreshRateHz: 120,
    batteryMah: 5300, touchscreen: true
  };
  records["anbernic-rg477m-8"] = {
    brand: "anbernic", name: "RG 477M 8GB/128GB",
    priceUsd: null, familyFromUsd: 264.99, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://anbernic.com/products/rg477m",
    ram: 8, storage: 128, computeRank: 3, chipset: "Dimensity 8300",
    useCaseLane: "high-end-android",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", osVersion: 14,
    screenSizeInches: 4.7, panelType: "LTPS", screenWidthPx: 1280, screenHeightPx: 960,
    refreshRateHz: 120,
    batteryMah: 5300, touchscreen: true
  };
  records["anbernic-rg477v"] = {
    brand: "anbernic", name: "RG 477V 8GB/128GB",
    priceUsd: 259.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg477v",
    ram: 8, storage: 128, computeRank: 3, chipset: "Dimensity 8300",
    useCaseLane: "high-end-android",
    formFactor: "vertical", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", osVersion: 14,
    screenSizeInches: 4.7, panelType: "LTPS", screenWidthPx: 1280, screenHeightPx: 960,
    refreshRateHz: 120,
    batteryMah: 5500, touchscreen: true
  };
  records["anbernic-rg477v-12"] = {
    brand: "anbernic", name: "RG 477V 12GB/256GB",
    priceUsd: null, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://anbernic.com/products/rg477v",
    ram: 12, storage: 256, computeRank: 3, chipset: "Dimensity 8300",
    useCaseLane: "high-end-android",
    formFactor: "vertical", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", osVersion: 14,
    screenSizeInches: 4.7, panelType: "LTPS", screenWidthPx: 1280, screenHeightPx: 960,
    refreshRateHz: 120,
    batteryMah: 5500, touchscreen: true
  };
  records["anbernic-rg47g1"] = {
    brand: "anbernic", name: "RG 47G1 4GB/64GB",
    priceUsd: 139.99, storeStatus: "Launch listing", recommendable: false,
    storeUrl: "https://anbernic.com/products/rg-47g1",
    ram: 4, storage: 64, computeRank: 2, chipset: "Snapdragon G1 Gen 2",
    formFactor: "vertical", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", osVersion: 14,
    screenSizeInches: 4.7, panelType: "LTPS", screenWidthPx: 1280, screenHeightPx: 960,
    refreshRateHz: 120,
    batteryMah: 5500, touchscreen: true
  };
  records["anbernic-rg47g1-8"] = {
    brand: "anbernic", name: "RG 47G1 8GB/128GB",
    priceUsd: null, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://anbernic.com/products/rg-47g1",
    ram: 8, storage: 128, computeRank: 2, chipset: "Snapdragon G1 Gen 2",
    formFactor: "vertical", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", osVersion: 14,
    screenSizeInches: 4.7, panelType: "LTPS", screenWidthPx: 1280, screenHeightPx: 960,
    refreshRateHz: 120,
    batteryMah: 5500, touchscreen: true
  };
  records["anbernic-rg505"] = {
    brand: "anbernic", name: "RG505",
    priceUsd: 109.99, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://anbernic.com/products/rg505",
    ram: 4, storage: 128, computeRank: 2, chipset: "Unisoc T618",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", osVersion: 12,
    screenSizeInches: 4.95, panelType: "OLED", screenWidthPx: 960, screenHeightPx: 544,
    batteryMah: 5000, touchscreen: true
  };
  records["anbernic-rg556"] = {
    brand: "anbernic", name: "RG556",
    priceUsd: 179.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg556"
  };
  records["anbernic-rg557"] = {
    brand: "anbernic", name: "RG 557 12GB/256GB",
    computeRank: 3, useCaseLane: "high-end-android",
    ram: 12, storage: 256, chipset: "Dimensity 8300", batteryMah: 5500,
    priceUsd: 324.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg557"
  };
  records["anbernic-rg557-8"] = {
    brand: "anbernic", name: "RG 557 8GB/128GB",
    priceUsd: null, familyFromUsd: 274.99, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://anbernic.com/products/rg557",
    ram: 8, storage: 128, computeRank: 3, chipset: "Dimensity 8300",
    useCaseLane: "high-end-android",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", osVersion: 14,
    screenSizeInches: 5.48, panelType: "AMOLED", screenWidthPx: 1920, screenHeightPx: 1080,
    batteryMah: 5500, touchscreen: true
  };
  records["anbernic-rg55g1"] = {
    brand: "anbernic", name: "RG 55G1 4GB/64GB",
    priceUsd: 149.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://anbernic.com/products/rg-55g1",
    ram: 4, storage: 64, computeRank: 2, chipset: "Snapdragon G1 Gen 2",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", osVersion: 14,
    screenSizeInches: 5.5, panelType: "IPS", screenWidthPx: 1920, screenHeightPx: 1080,
    batteryMah: 6000, touchscreen: true
  };
  records["anbernic-rg55g1-8"] = {
    brand: "anbernic", name: "RG 55G1 8GB/128GB",
    priceUsd: null, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://anbernic.com/products/rg-55g1",
    ram: 8, storage: 128, computeRank: 2, chipset: "Snapdragon G1 Gen 2",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", osVersion: 14,
    screenSizeInches: 5.5, panelType: "IPS", screenWidthPx: 1920, screenHeightPx: 1080,
    batteryMah: 6000, touchscreen: true
  };

  // ASUS ROG
  records["asus-xbox-ally"] = {
    brand: "asus", name: "ROG Xbox Ally RC73YA",
    priceUsd: 599.99, storeStatus: "Listed", recommendable: false,
    storeUrl: "https://rog.asus.com/us/gaming-handhelds/rog-ally/rog-xbox-ally-2025/spec/",
    ram: 16, storage: 512, computeRank: 4, chipset: "Ryzen Z2 A",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 7, panelType: "IPS", screenWidthPx: 1920, screenHeightPx: 1080,
    refreshRateHz: 120,
    batteryWh: 60, touchscreen: true
  };
  records["asus-xbox-ally-x"] = {
    brand: "asus", name: "ROG Xbox Ally X RC73XA",
    priceUsd: 999.99, storeStatus: "Listed", recommendable: false,
    storeUrl: "https://rog.asus.com/us/gaming-handhelds/rog-ally/rog-xbox-ally-x-2025/",
    ram: 24, storage: 1024, computeRank: 4, chipset: "Ryzen AI Z2 Extreme",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 7, panelType: "IPS", screenWidthPx: 1920, screenHeightPx: 1080,
    refreshRateHz: 120,
    batteryWh: 80, touchscreen: true
  };
  records["asus-xbox-ally-x20"] = {
    brand: "asus", name: "ROG Xbox Ally X20 RC74XA",
    priceUsd: 1299.99, storeStatus: "Listed", recommendable: false,
    storeUrl: "https://rog.asus.com/us/gaming-handhelds/rog-ally/rog-xbox-ally-x20-2026/spec/",
    ram: 24, storage: 1024, computeRank: 4, chipset: "Ryzen AI Z2 Extreme",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 7.4, panelType: "OLED", screenWidthPx: 1920, screenHeightPx: 1080,
    refreshRateHz: 120,
    batteryWh: 80, touchscreen: true
  };
  records["rog-ally-x"] = {
    brand: "asus", name: "ROG Ally X 1TB",
    priceUsd: 799.99, storeStatus: "Listed", recommendable: false,
    storeUrl: "https://rog.asus.com/us/gaming-handhelds/rog-ally/rog-ally-x-2024/"
  };
  records["rog-ally-z1"] = {
    brand: "asus", name: "ROG Ally Z1 512GB",
    priceUsd: null, storeStatus: "Specs only", recommendable: false,
    storeUrl: "https://rog.asus.com/gaming-handhelds/rog-ally/rog-ally-2023/"
  };
  records["rog-ally-z1-extreme"] = {
    brand: "asus", name: "ROG Ally Z1 Extreme 512GB",
    priceUsd: null, storeStatus: "Specs only", recommendable: false,
    storeUrl: "https://rog.asus.com/gaming-handhelds/rog-ally/rog-ally-2023/"
  };

  // AYANEO & KONKR
  records["ayaneo-2s"] = {
    brand: "ayaneo", name: "2S",
    priceUsd: null, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/collections/windows-gaming-handhelds"
  };
  records["ayaneo-3"] = {
    brand: "ayaneo", name: "3",
    priceUsd: null, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/collections/windows-gaming-handhelds"
  };
  records["ayaneo-flip-1s-ds"] = {
    brand: "ayaneo", name: "Flip 1S DS",
    priceUsd: null, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/collections/windows-gaming-handhelds"
  };
  records["ayaneo-flip-1s-kb"] = {
    brand: "ayaneo", name: "Flip 1S KB",
    priceUsd: null, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/collections/windows-gaming-handhelds"
  };
  records["ayaneo-flip-kb"] = {
    brand: "ayaneo", name: "Flip KB",
    priceUsd: null, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/collections/windows-gaming-handhelds"
  };
  records["ayaneo-konkr-advance"] = {
    brand: "ayaneo", name: "KONKR Pocket Advance 3GB/32GB",
    priceUsd: null, familyFromUsd: 109, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/konkr-pocket-advance",
    ram: 3, storage: 32, computeRank: 2, chipset: "Helio G90T",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android",
    screenSizeInches: 3.5, panelType: "LCD", screenWidthPx: 960, screenHeightPx: 640,
    batteryMah: 4000, touchscreen: true
  };
  records["ayaneo-konkr-advance-4"] = {
    brand: "ayaneo", name: "KONKR Pocket Advance 4GB/64GB",
    priceUsd: null, familyFromUsd: 109, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/konkr-pocket-advance",
    ram: 4, storage: 64, computeRank: 2, chipset: "Helio G90T",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android",
    screenSizeInches: 3.5, panelType: "LCD", screenWidthPx: 960, screenHeightPx: 640,
    batteryMah: 4000, touchscreen: true
  };
  records["ayaneo-konkr-fit-370"] = {
    brand: "ayaneo", name: "KONKR FIT HX 370",
    priceUsd: null, familyFromUsd: 999, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/konkr-fit",
    ram: 16, storage: 512, computeRank: 4, chipset: "Ryzen AI 9 HX 370",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 7, panelType: "OLED", refreshRateHz: 144, screenSpec: "7in OLED 144Hz",
    batteryWh: 80.85, touchscreen: true
  };
  records["ayaneo-konkr-fit-470"] = {
    brand: "ayaneo", name: "KONKR FIT HX 470",
    priceUsd: null, familyFromUsd: 999, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/konkr-fit",
    ram: 32, storage: 1024, computeRank: 4, chipset: "Ryzen AI 9 HX 470",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 7, panelType: "OLED", refreshRateHz: 144, screenSpec: "7in OLED 144Hz",
    batteryWh: 80.85, touchscreen: true
  };
  records["ayaneo-konkr-fit-elite"] = {
    brand: "ayaneo", name: "KONKR Pocket FIT Elite 8GB/128GB",
    priceUsd: null, familyFromUsd: 399, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/konkr-pocket-fit-8-elite",
    ram: 8, storage: 128, computeRank: 4, chipset: "Snapdragon 8 Elite",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android",
    screenSizeInches: 6, panelType: "LCD", screenWidthPx: 1920, screenHeightPx: 1080,
    refreshRateHz: 144,
    batteryMah: 8000, touchscreen: true
  };
  records["ayaneo-konkr-fit-g3"] = {
    brand: "ayaneo", name: "KONKR Pocket FIT G3 8GB/128GB",
    priceUsd: null, familyFromUsd: 369, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/konkr-pocket-fit-g3-gen3",
    ram: 8, storage: 128, computeRank: 4, chipset: "Snapdragon G3 Gen 3",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android",
    screenSizeInches: 6, panelType: "LCD", screenWidthPx: 1920, screenHeightPx: 1080,
    refreshRateHz: 144,
    batteryMah: 8000, touchscreen: true
  };
  records["ayaneo-next-2"] = {
    brand: "ayaneo", name: "NEXT 2 AI 385 32GB",
    priceUsd: null, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/ayaneo-next-2",
    ram: 32, storage: 1024, computeRank: 4, chipset: "Ryzen AI Max 385",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 9.06, panelType: "OLED", screenWidthPx: 2400, screenHeightPx: 1504,
    refreshRateHz: 165,
    batteryWh: 116, touchscreen: true
  };
  records["ayaneo-next-2-128"] = {
    brand: "ayaneo", name: "NEXT 2 AI 395 128GB",
    priceUsd: null, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/ayaneo-next-2",
    ram: 128, storage: 2048, computeRank: 4, chipset: "Ryzen AI Max+ 395",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 9.06, panelType: "OLED", screenWidthPx: 2400, screenHeightPx: 1504,
    refreshRateHz: 165,
    batteryWh: 116, touchscreen: true
  };
  records["ayaneo-next-2-64"] = {
    brand: "ayaneo", name: "NEXT 2 AI 395 64GB",
    priceUsd: null, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/ayaneo-next-2",
    ram: 64, storage: 1024, computeRank: 4, chipset: "Ryzen AI Max+ 395",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 9.06, panelType: "OLED", screenWidthPx: 2400, screenHeightPx: 1504,
    refreshRateHz: 165,
    batteryWh: 116, touchscreen: true
  };
  records["ayaneo-pocket-ace"] = {
    brand: "ayaneo", name: "Pocket ACE",
    priceUsd: 459, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/ayaneo-pocket-ace-g3x-gen2"
  };
  records["ayaneo-pocket-air"] = {
    brand: "ayaneo", name: "Pocket Air",
    priceUsd: null, storeStatus: "Not located", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/collections/android-gaming-handhelds"
  };
  records["ayaneo-pocket-air-mini"] = {
    brand: "ayaneo", name: "Pocket AIR Mini 3GB/32GB",
    priceUsd: null, familyFromUsd: 99.99, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/ayaneo-pocket-air-mini",
    ram: 3, storage: 32, computeRank: 2, chipset: "Helio G90T",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android",
    screenSizeInches: 4.2, panelType: "LCD", screenSpec: "4.2in LCD", touchscreen: true
  };
  records["ayaneo-pocket-air-mini-4"] = {
    brand: "ayaneo", name: "Pocket AIR Mini 4GB/64GB",
    priceUsd: null, familyFromUsd: 99.99, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/ayaneo-pocket-air-mini",
    ram: 4, storage: 64, computeRank: 2, chipset: "Helio G90T",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android",
    screenSizeInches: 4.2, panelType: "LCD", screenSpec: "4.2in LCD", touchscreen: true
  };
  records["ayaneo-pocket-dmg"] = {
    brand: "ayaneo", name: "Pocket DMG 8GB/128GB",
    priceUsd: null, familyFromUsd: 449, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/ayaneo-pocket-dmg"
  };
  records["ayaneo-pocket-ds"] = {
    brand: "ayaneo", name: "Pocket DS 8GB/128GB",
    ram: 8, storage: 128,
    priceUsd: 579, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://shop.ayaneo.com/products/ayaneo-pocket-ds-g3x-gen2"
  };
  records["ayaneo-pocket-evo"] = {
    brand: "ayaneo", name: "Pocket EVO",
    priceUsd: 499, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/ayaneo-pocket-evo"
  };
  records["ayaneo-pocket-micro"] = {
    brand: "ayaneo", name: "Pocket Micro",
    priceUsd: 219, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/ayaneo-pocket-micro"
  };
  records["ayaneo-pocket-micro-2"] = {
    brand: "ayaneo", name: "Pocket MICRO 2 6GB/128GB",
    priceUsd: null, familyFromUsd: 239, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/ayaneo-pocket-micro-2",
    ram: 6, storage: 128, computeRank: 3, chipset: "Custom (865 class)",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android",
    screenSizeInches: 3.5, panelType: "LCD", screenWidthPx: 960, screenHeightPx: 640,
    batteryMah: 3950, touchscreen: true
  };
  records["ayaneo-pocket-micro-2-12"] = {
    brand: "ayaneo", name: "Pocket MICRO 2 12GB/128GB",
    priceUsd: null, familyFromUsd: 239, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/ayaneo-pocket-micro-2",
    ram: 12, storage: 128, computeRank: 3, chipset: "Custom (865 class)",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android",
    screenSizeInches: 3.5, panelType: "LCD", screenWidthPx: 960, screenHeightPx: 640,
    batteryMah: 3950, touchscreen: true
  };
  records["ayaneo-pocket-micro-2-8"] = {
    brand: "ayaneo", name: "Pocket MICRO 2 8GB/256GB",
    priceUsd: null, familyFromUsd: 239, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/ayaneo-pocket-micro-2",
    ram: 8, storage: 256, computeRank: 3, chipset: "Custom (865 class)",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android",
    screenSizeInches: 3.5, panelType: "LCD", screenWidthPx: 960, screenHeightPx: 640,
    batteryMah: 3950, touchscreen: true
  };
  records["ayaneo-pocket-s"] = {
    brand: "ayaneo", name: "Pocket S",
    priceUsd: 559, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/ayaneo-pocket-s"
  };
  records["ayaneo-pocket-s-mini"] = {
    brand: "ayaneo", name: "Pocket S Mini",
    priceUsd: 319, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/ayaneo-pocket-s-mini"
  };
  records["ayaneo-pocket-s2"] = {
    brand: "ayaneo", name: "Pocket S2",
    priceUsd: 439, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/ayaneo-pocket-s2-g3-gen3"
  };
  records["ayaneo-pocket-s2-pro"] = {
    brand: "ayaneo", name: "Pocket S2 Pro",
    priceUsd: null, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/ayaneo-pocket-s2-pro-g3-gen3",
    ram: 16, storage: 512, chipset: "Snapdragon G3 Gen 3", computeRank: 4,
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android",
    screenSizeInches: 6.3, panelType: "IPS", screenWidthPx: 2560, screenHeightPx: 1440,
    batteryMah: 10000
  };
  records["ayaneo-pocket-vert"] = {
    brand: "ayaneo", name: "Pocket VERT 8GB/128GB",
    priceUsd: null, familyFromUsd: 339, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://shop.ayaneo.com/products/ayaneo-pocket-vert"
  };

  // AYN
  records["ayn-odin3-portal-1024"] = {
    brand: "ayn", name: "Odin3 Portal Max 1TB",
    priceUsd: 669, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://www.ayntec.com/products/odin3-portal?variant=50562665087168",
    ram: 16, storage: 1024, computeRank: 4, chipset: "Dragonwing Q8",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", osVersion: 15,
    screenSizeInches: 7, panelType: "AMOLED", refreshRateHz: 120, screenSpec: "7in AMOLED 120Hz",
    batteryMah: 9000, storageSpec: "UFS 3.1", weightGrams: 450, hallSticks: true,
    touchscreen: true
  };
  records["ayn-odin3-portal-128"] = {
    brand: "ayn", name: "Odin3 Portal Base",
    priceUsd: 399, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://www.ayntec.com/products/odin3-portal",
    ram: 12, storage: 128, computeRank: 4, chipset: "Dragonwing Q8",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", osVersion: 15,
    screenSizeInches: 7, panelType: "AMOLED", refreshRateHz: 120, screenSpec: "7in AMOLED 120Hz",
    batteryMah: 9000, storageSpec: "UFS 3.1", weightGrams: 450, hallSticks: true,
    touchscreen: true
  };
  records["ayn-odin3-portal-256"] = {
    brand: "ayn", name: "Odin3 Portal Pro",
    priceUsd: 479, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://www.ayntec.com/products/odin3-portal?variant=50552313315520",
    ram: 12, storage: 256, computeRank: 4, chipset: "Dragonwing Q8",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", osVersion: 15,
    screenSizeInches: 7, panelType: "AMOLED", refreshRateHz: 120, screenSpec: "7in AMOLED 120Hz",
    batteryMah: 9000, storageSpec: "UFS 3.1", weightGrams: 450, hallSticks: true,
    touchscreen: true
  };
  records["ayn-odin3-portal-512"] = {
    brand: "ayn", name: "Odin3 Portal Max 512GB",
    priceUsd: 549, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://www.ayntec.com/products/odin3-portal?variant=50552313348288",
    ram: 16, storage: 512, computeRank: 4, chipset: "Dragonwing Q8",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", osVersion: 15,
    screenSizeInches: 7, panelType: "AMOLED", refreshRateHz: 120, screenSpec: "7in AMOLED 120Hz",
    batteryMah: 9000, storageSpec: "UFS 3.1", weightGrams: 450, hallSticks: true,
    touchscreen: true
  };
  records["loki"] = {
    brand: "ayn", name: "Loki",
    priceUsd: null, storeStatus: "Not located", recommendable: false,
    storeUrl: "https://www.ayntec.com/collections/odin"
  };
  records["odin-base"] = {
    brand: "ayn", name: "Odin Base",
    priceUsd: null, storeStatus: "Not located", recommendable: false,
    storeUrl: "https://www.ayntec.com/collections/odin"
  };
  records["odin-lite"] = {
    brand: "ayn", name: "Odin Lite",
    priceUsd: null, storeStatus: "Not located", recommendable: false,
    storeUrl: "https://www.ayntec.com/collections/odin"
  };
  records["odin-pro"] = {
    brand: "ayn", name: "Odin Pro",
    priceUsd: null, storeStatus: "Not located", recommendable: false,
    storeUrl: "https://www.ayntec.com/collections/odin"
  };
  records["odin2-base"] = {
    brand: "ayn", name: "Odin 2 Base",
    ram: 8, storage: 128, hardwareSource: "Retro Game Corps", hardwareUrl: "https://retrogamecorps.com/2022/05/28/ayn-odin-starter-guide/",
    priceUsd: null, storeStatus: "Not located", recommendable: false,
    storeUrl: "https://www.ayntec.com/collections/odin"
  };
  records["odin2-max"] = {
    brand: "ayn", name: "Odin 2 Max",
    ram: 16, storage: 512, hardwareSource: "Retro Game Corps", hardwareUrl: "https://retrogamecorps.com/2022/05/28/ayn-odin-starter-guide/",
    priceUsd: null, storeStatus: "Not located", recommendable: false,
    storeUrl: "https://www.ayntec.com/collections/odin"
  };
  records["odin2-portal-base"] = {
    brand: "ayn", name: "Odin2 Portal Base",
    ram: 8, storage: 128, hardwareSource: "Odin2 Portal manual", hardwareUrl: "https://m.media-amazon.com/images/I/B17SFVP84IL.pdf#page=1",
    priceUsd: 259, storeStatus: "Backorder shown", recommendable: false,
    storeUrl: "https://www.ayntec.com/products/odin2-portal"
  };
  records["odin2-portal-max"] = {
    brand: "ayn", name: "Odin2 Portal Max",
    ram: 16, storage: 1024, hardwareSource: "Odin2 Portal manual", hardwareUrl: "https://m.media-amazon.com/images/I/B17SFVP84IL.pdf#page=1",
    priceUsd: 449, storeStatus: "Backorder shown", recommendable: false,
    storeUrl: "https://www.ayntec.com/products/odin2-portal"
  };
  records["odin2-portal-pro"] = {
    brand: "ayn", name: "Odin2 Portal Pro",
    ram: 12, storage: 512, hardwareSource: "Odin2 Portal manual", hardwareUrl: "https://m.media-amazon.com/images/I/B17SFVP84IL.pdf#page=1",
    priceUsd: 369, storeStatus: "Backorder shown", recommendable: false,
    storeUrl: "https://www.ayntec.com/products/odin2-portal"
  };
  records["odin2-pro"] = {
    brand: "ayn", name: "Odin 2 Pro",
    ram: 12, storage: 256, hardwareSource: "Retro Game Corps", hardwareUrl: "https://retrogamecorps.com/2022/05/28/ayn-odin-starter-guide/",
    priceUsd: null, storeStatus: "Not located", recommendable: false,
    storeUrl: "https://www.ayntec.com/collections/odin"
  };
  records["odin3-base"] = {
    brand: "ayn", name: "Odin 3 Base",
    ram: 8, storage: 128,
    priceUsd: 369, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://www.ayntec.com/products/ayn-odin-3"
  };
  records["odin3-max"] = {
    brand: "ayn", name: "Odin 3 Max",
    ram: 16, storage: 512,
    priceUsd: 529, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://www.ayntec.com/products/ayn-odin-3?variant=46971670233280"
  };
  records["odin3-pro"] = {
    brand: "ayn", name: "Odin 3 Pro",
    ram: 12, storage: 256,
    priceUsd: 469, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://www.ayntec.com/products/ayn-odin-3?variant=46971670167744"
  };
  records["odin3-ultra"] = {
    brand: "ayn", name: "Odin 3 Ultra",
    priceUsd: null, storeStatus: "No longer listed", recommendable: false,
    storeUrl: "https://www.ayntec.com/products/ayn-odin-3"
  };
  records["thor-base"] = {
    brand: "ayn", name: "Thor Base",
    ram: 8, storage: 128, chipset: "Snapdragon 8 Gen 2",
    priceUsd: 329, storeStatus: "Backorder shown", recommendable: false,
    storeUrl: "https://www.ayntec.com/products/ayn-thor?variant=46692546445504"
  };
  records["thor-lite"] = {
    brand: "ayn", name: "Thor Lite",
    ram: 8, storage: 128, chipset: "Snapdragon 865",
    priceUsd: 259, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://www.ayntec.com/products/ayn-thor"
  };
  records["thor-max"] = {
    brand: "ayn", name: "Thor Max 1TB",
    ram: 16, storage: 1024, chipset: "Snapdragon 8 Gen 2",
    priceUsd: 579, storeStatus: "Backorder shown", recommendable: false,
    storeUrl: "https://www.ayntec.com/products/ayn-thor?variant=46692546838720"
  };
  records["thor-max-512"] = {
    brand: "ayn", name: "Thor Max 512GB",
    ram: 16, storage: 512, chipset: "Snapdragon 8 Gen 2",
    priceUsd: 479, storeStatus: "Backorder shown", recommendable: false,
    storeUrl: "https://www.ayntec.com/products/ayn-thor?variant=48160690602176"
  };
  records["thor-pro"] = {
    brand: "ayn", name: "Thor Pro",
    ram: 12, storage: 256, chipset: "Snapdragon 8 Gen 2",
    priceUsd: 409, storeStatus: "Backorder shown", recommendable: false,
    storeUrl: "https://www.ayntec.com/products/ayn-thor?variant=46692546609344"
  };

  // GPD
  records["gpd-win-4-2025"] = {
    brand: "gpd", name: "WIN 4 (2025) HX 370",
    priceUsd: null, storeStatus: "Specs only", recommendable: false,
    storeUrl: "https://www.gpd.hk/newsinfo/986178.html",
    ram: 32, storage: 2048, computeRank: 4, chipset: "Ryzen AI 9 HX 370",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 6, screenWidthPx: 1920, screenHeightPx: 1080, refreshRateHz: 60,
    batteryWh: 45.62, touchscreen: true
  };
  records["gpd-win-5"] = {
    brand: "gpd", name: "WIN 5 32GB/1TB",
    priceUsd: null, storeStatus: "Specs only", recommendable: false,
    storeUrl: "https://www.gpd.hk/gpdwin56773453f",
    ram: 32, storage: 1024, computeRank: 4, chipset: "Ryzen AI Max+ 395",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 7, panelType: "IPS", screenWidthPx: 1920, screenHeightPx: 1080,
    refreshRateHz: 120,
    batteryWh: 80, touchscreen: true
  };
  records["gpd-win-max-2-2025"] = {
    brand: "gpd", name: "WIN Max 2 (2025) HX 370",
    priceUsd: null, storeStatus: "Specs only", recommendable: false,
    storeUrl: "https://www.gpd.hk/gpdwinmax22025techspecs",
    ram: 32, storage: 2048, computeRank: 4, chipset: "Ryzen AI 9 HX 370",
    formFactor: "clamshell", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 10.1, panelType: "IPS", screenWidthPx: 2560, screenHeightPx: 1600,
    refreshRateHz: 60,
    batteryWh: 67, touchscreen: true
  };
  records["gpd-win-max-3"] = {
    brand: "gpd", name: "WIN Max 3 128GB",
    priceUsd: null, storeStatus: "Crowdfunding", recommendable: false,
    storeUrl: "https://www.gpd.hk/newsinfo/3222619.html?templateId=21804",
    ram: 128, storage: 2048, computeRank: 4, chipset: "Ryzen AI Max+ 395",
    formFactor: "clamshell", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 9.06, panelType: "OLED", screenWidthPx: 2400, screenHeightPx: 1504,
    refreshRateHz: 165,
    batteryWh: 97, touchscreen: true
  };
  records["gpd-win-mini-2025"] = {
    brand: "gpd", name: "WIN Mini (2025) HX 370",
    priceUsd: null, storeStatus: "Specs only", recommendable: false,
    storeUrl: "https://www.gpd.hk/gpdwinmini2025techspecs",
    ram: 32, storage: 2048, computeRank: 4, chipset: "Ryzen AI 9 HX 370",
    formFactor: "clamshell", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 7, screenWidthPx: 1920, screenHeightPx: 1080, refreshRateHz: 120,
    batteryWh: 44.24, touchscreen: true
  };
  records["gpd-win-mini-ultra"] = {
    brand: "gpd", name: "WIN Mini Ultra 32GB",
    priceUsd: null, storeStatus: "Announced", recommendable: false,
    storeUrl: "https://www.gpd.hk/newsinfo/3229186.html?templateId=21804",
    ram: 32, storage: 1024, computeRank: 4, chipset: "Intel Arc G3 Extreme",
    formFactor: "clamshell", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 8, panelType: "LTPS IPS", screenWidthPx: 1920, screenHeightPx: 1200,
    refreshRateHz: 120,
    batteryWh: 56.01, touchscreen: true
  };

  // Logitech G
  records["logitech-g-cloud"] = {
    brand: "logitech-g", name: "G Cloud",
    priceUsd: 199.99, storeStatus: "Not available", recommendable: false,
    storeUrl: "https://www.logitechg.com/en-us/shop/p/cloud-handheld-gaming"
  };

  // Miyoo
  records["miyoo-a30"] = {
    brand: "miyoo", name: "A30",
    priceUsd: 52.99, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://lomiyoo.com/collections/all"
  };
  records["miyoo-flip"] = {
    brand: "miyoo", name: "Flip",
    priceUsd: null, storeStatus: "Not located", recommendable: false,
    storeUrl: "https://lomiyoo.com/collections/all"
  };
  records["miyoo-flip-v2"] = {
    brand: "miyoo", name: "Flip V2 (64GB card)",
    priceUsd: 69.99, storeStatus: "Stock unclear", recommendable: false,
    storeUrl: "https://lomiyoo.com/products/miyoo-flip-v2",
    ram: 1, storage: 64, computeRank: 2, chipset: "RK3566",
    formFactor: "clamshell", dualScreen: false, compareClass: "linux-retro",
    osFamily: "Linux",
    screenSizeInches: 3.5, panelType: "IPS", screenWidthPx: 640, screenHeightPx: 480,
    batteryMah: 3000, cardStorage: true
  };
  records["miyoo-mini-flip"] = {
    brand: "miyoo", name: "Mini Flip (64GB card)",
    priceUsd: 55.99, storeStatus: "Listed", recommendable: false,
    storeUrl: "https://lomiyoo.com/products/miyoo-mini-flip",
    ram: 0.125, storage: 64, computeRank: 1, chipset: "SigmaStar SSD202D",
    formFactor: "clamshell", dualScreen: false, compareClass: "linux-retro",
    osFamily: "Linux",
    screenSizeInches: 2.8, panelType: "IPS", screenWidthPx: 750, screenHeightPx: 560,
    batteryMah: 2500, cardStorage: true
  };
  records["miyoo-mini-plus"] = {
    brand: "miyoo", name: "Mini Plus",
    osFamily: "Linux", storage: 64,
    priceUsd: 59.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://lomiyoo.com/products/miyoo-mini-plus",
    chipset: "SigmaStar SSD202D", cardStorage: true
  };
  records["miyoo-mini-v4"] = {
    brand: "miyoo", name: "Mini V4",
    priceUsd: 54.99, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://lomiyoo.com/collections/all"
  };

  // MSI
  records["msi-claw-7-ai-plus"] = {
    brand: "msi", name: "Claw 7 AI+ 512GB",
    priceUsd: null, storeStatus: "Specs only", recommendable: false,
    storeUrl: "https://us-store.msi.com/Claw7-AI-A2VM",
    batteryWh: 54.5
  };
  records["msi-claw-8-ai-plus"] = {
    brand: "msi", name: "Claw 8 AI+ A2VM-001US",
    priceUsd: 1299.99, storeStatus: "In stock", recommendable: false,
    storeUrl: "https://us-store.msi.com/handheld-gaming/Claw-8-A2VM-001US"
  };
  records["msi-claw-8-ex"] = {
    brand: "msi", name: "Claw 8 EX AI+ CG3EM-024US",
    priceUsd: 1749, storeStatus: "In stock", recommendable: false,
    storeUrl: "https://us-store.msi.com/Claw-8-EX-AI-CG3EM-024US",
    ram: 32, storage: 1024, computeRank: 4, chipset: "Intel Arc G3 Extreme",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 8, panelType: "IPS-level", screenWidthPx: 1920, screenHeightPx: 1200,
    refreshRateHz: 120,
    batteryWh: 80, touchscreen: true
  };
  records["msi-claw-8-ex-g3"] = {
    brand: "msi", name: "Claw 8 EX AI+ CG3M-072USY",
    priceUsd: null, storeStatus: "Specs only", recommendable: false,
    storeUrl: "https://storage-asset.msi.com/specSheet/us/hh/Claw%208%20EX%20AI%2B%20CG3M-072USY.pdf#page=1",
    ram: 32, storage: 512, computeRank: 4, chipset: "Intel Arc G3",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 8, panelType: "IPS-level", screenWidthPx: 1920, screenHeightPx: 1200,
    refreshRateHz: 120,
    batteryWh: 80, touchscreen: true
  };
  records["msi-claw-a8"] = {
    brand: "msi", name: "Claw A8 BZ2EM-070US",
    priceUsd: 999, storeStatus: "In stock", recommendable: false,
    storeUrl: "https://us-store.msi.com/Claw-A8-BZ2EM-070US",
    ram: 24, storage: 1024, computeRank: 4, chipset: "Ryzen Z2 Extreme",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 8, panelType: "IPS-level", screenWidthPx: 1920, screenHeightPx: 1200,
    refreshRateHz: 120,
    batteryWh: 80, touchscreen: true
  };

  // ONEXPLAYER
  records["onexplayer-x2-air"] = {
    brand: "onexplayer", name: "X2 Air 258V",
    priceUsd: 1499, storeStatus: "Listed", recommendable: false,
    storeUrl: "https://onexplayerstore.com/products/onexplayer-x2-air-portable-3-in-1-gaming-creator-pc-with-expandable-mini-ssd",
    ram: 32, storage: 1024, computeRank: 4, chipset: "Core Ultra 7 258V",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows", screenSizeInches: 10.95,
    batteryWh: 72.77, touchscreen: true
  };
  records["onexplayer-sugar-1"] = {
    brand: "onexplayer", name: "ONEXSUGAR Sugar 1",
    priceUsd: 699, storeStatus: "Stock unclear", recommendable: false,
    storeUrl: "https://onexplayerstore.com/collections/new-arrival/products/onexsugar-sugar-1-the-world-s-first-transformable-dual-screen-handheld-console",
    ram: 16, storage: 512, computeRank: 4, chipset: "Snapdragon G3 Gen 3",
    formFactor: "clamshell", dualScreen: true, compareClass: "android-retro",
    osFamily: "Android", screenSizeInches: 6.01, panelType: "OLED",
    refreshRateHz: 60, secondaryScreenSizeInches: 3.92, batteryMah: 5600, touchscreen: true
  };
  records["onexfly-f1-pro"] = {
    brand: "onexplayer", name: "OneXFly F1 Pro HX 370",
    priceUsd: 1299, storeStatus: "Listed", recommendable: false,
    storeUrl: "https://onexplayerstore.com/products/onexfly-f1-pro-wolrd-s-first-amd-ai-370-oled-144hz-gaming-handheld-console",
    ram: 32, storage: 1024, computeRank: 4, chipset: "Ryzen AI 9 HX 370",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 7, panelType: "OLED", screenWidthPx: 1920, screenHeightPx: 1080,
    refreshRateHz: 144,
    batteryWh: 48.5, touchscreen: true
  };
  records["onexplayer-3"] = {
    brand: "onexplayer", name: "OneXPlayer 3 G3 Extreme",
    priceUsd: 1899, storeStatus: "Listed", recommendable: false,
    storeUrl: "https://onexplayerstore.com/products/onexplayer-3-next-gen-3-in-1-ai-gaming-and-productivity-handheld?variant=53532253225254",
    ram: 32, storage: 1024, computeRank: 4, chipset: "Intel Arc G3 Extreme",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 8.8, panelType: "AMOLED", refreshRateHz: 144, screenSpec: "8.8in AMOLED 144Hz",
    touchscreen: true
  };
  records["onexplayer-apex"] = {
    brand: "onexplayer", name: "APEX 48GB",
    priceUsd: 2399, storeStatus: "Listed", recommendable: false,
    storeUrl: "https://onexplayerstore.com/products/onexfly-apex-worlds-most-powerful-8-gaming-handheld",
    ram: 48, storage: 1024, computeRank: 4, chipset: "Ryzen AI Max+ 388",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 8, screenSpec: "8in", touchscreen: true
  };
  records["onexplayer-apex-air"] = {
    brand: "onexplayer", name: "APEX Air",
    priceUsd: 1839, storeStatus: "Listed", recommendable: false,
    storeUrl: "https://onexplayerstore.com/products/onexfly-apex-air-8-gaming-handheld-with-intel-arc-g3-extreme",
    ram: 32, storage: 1024, computeRank: 4, chipset: "Intel Arc G3 Extreme",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 8, screenSpec: "8in",
    batteryWh: 85, touchscreen: true
  };
  records["onexplayer-x1-pro-470"] = {
    brand: "onexplayer", name: "X1 Pro HX 470",
    priceUsd: 1799, storeStatus: "Listed", recommendable: false,
    storeUrl: "https://onexplayerstore.com/products/onexplayer-x1-pro-amd-ryzen%E2%84%A2-ai-9-hx-370-8840u-10-95-3-in-1-gaming-handheld-pc-bundle-onexgpu2",
    ram: 32, storage: 1024, computeRank: 4, chipset: "Ryzen AI 9 HX 470",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 10.95, refreshRateHz: 120, screenSpec: "10.95in 120Hz", touchscreen: true
  };
  records["onexplayer-x2-mini"] = {
    brand: "onexplayer", name: "X2 Mini G3 Extreme",
    priceUsd: 1999, storeStatus: "Listed", recommendable: false,
    storeUrl: "https://onexplayerstore.com/products/onexplayer-x2-mini-with-intel%C2%AE-arc%E2%84%A2-g3-extreme-8-8-oled-3-in-1-gaming-handheld",
    ram: 32, storage: 1024, computeRank: 4, chipset: "Intel Arc G3 Extreme",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 8.8, panelType: "OLED", screenSpec: "8.8in OLED", touchscreen: true
  };
  records["onexplayer-x2-mini-pro"] = {
    brand: "onexplayer", name: "X2 Mini Pro 48GB",
    priceUsd: 2499, storeStatus: "Listed", recommendable: false,
    storeUrl: "https://onexplayerstore.com/collections/gaming-consoles",
    ram: 48, storage: 1024, computeRank: 4, chipset: "Ryzen AI Max+ 388",
    formFactor: "horizontal", dualScreen: false, compareClass: "windows-handheld",
    osFamily: "Windows",
    screenSizeInches: 8.8, panelType: "OLED", screenSpec: "8.8in OLED", touchscreen: true
  };

  // Powkiddy
  records["powkiddy-brick"] = {
    brand: "powkiddy", name: "Trimui Brick (Powkiddy listing)",
    priceUsd: 64.99, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://powkiddy.com/collections/handheld-game-players"
  };
  records["powkiddy-rgb10max3-pro"] = {
    brand: "powkiddy", name: "RGB10MAX3 Pro",
    priceUsd: 114.99, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://powkiddy.com/collections/handheld-game-players"
  };
  records["powkiddy-rgb10x"] = {
    brand: "powkiddy", name: "RGB10X",
    priceUsd: 44.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://powkiddy.com/products/pre-sale-powkiddy-rgb10x-handheld-game-console",
    storage: 16, cardStorage: true
  };
  records["powkiddy-rgb20-pro"] = {
    brand: "powkiddy", name: "RGB20 Pro",
    priceUsd: 69.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://powkiddy.com/products/pre-sale-of-powkiddy-rgb20-pro-handheld-game-console",
    storage: 16, cardStorage: true
  };
  records["powkiddy-rgb20s"] = {
    brand: "powkiddy", name: "RGB20S",
    priceUsd: 49.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://powkiddy.com/products/powkiddy-rgb10s-3-5-inch-4-3-ips-oga-screen-open-source-handheld-game-console-special-back-button-childrens-gifts",
    storage: 16, cardStorage: true
  };
  records["powkiddy-rgb20sx"] = {
    brand: "powkiddy", name: "RGB20SX",
    priceUsd: 69.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://powkiddy.com/products/pre-sale-powkiddy-rgb20sx-handheld-game-console",
    storage: 16, cardStorage: true
  };
  records["powkiddy-rgb30"] = {
    brand: "powkiddy", name: "RGB30",
    priceUsd: 69.99, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://powkiddy.com/collections/handheld-game-players"
  };
  records["powkiddy-v10"] = {
    brand: "powkiddy", name: "V10",
    priceUsd: 39.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://powkiddy.com/products/powkiddy-v10-handheld-game-console",
    storage: 16, cardStorage: true
  };
  records["powkiddy-v20"] = {
    brand: "powkiddy", name: "V20",
    priceUsd: 49.99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://powkiddy.com/products/pre-sale-powkiddy-v20-handheld-game-console",
    storage: 16, cardStorage: true
  };
  records["powkiddy-v90s"] = {
    brand: "powkiddy", name: "V90S",
    priceUsd: 49.99, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://powkiddy.com/collections/handheld-game-players"
  };
  records["powkiddy-x28"] = {
    brand: "powkiddy", name: "X28",
    priceUsd: 129.99, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://powkiddy.com/collections/handheld-game-players"
  };
  records["powkiddy-x35h"] = {
    brand: "powkiddy", name: "X35H",
    priceUsd: null, storeStatus: "Not located", recommendable: false,
    storeUrl: "https://powkiddy.com/collections/handheld-game-players"
  };
  records["powkiddy-x55"] = {
    brand: "powkiddy", name: "X55",
    priceUsd: 79.99, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://powkiddy.com/collections/handheld-game-players"
  };

  // Razer
  records["razer-edge"] = {
    brand: "razer", name: "Edge Wi-Fi",
    priceUsd: 399.99, storeStatus: "MSRP only", recommendable: false,
    storeUrl: "https://www.razer.com/mobile-handhelds/razer-edge/choose-your-loadout",
    ram: 6, storage: 128, computeRank: 3, chipset: "Snapdragon G3x Gen 1",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android",
    screenSizeInches: 6.8, panelType: "AMOLED", screenWidthPx: 2400, screenHeightPx: 1080,
    refreshRateHz: 144,
    batteryMah: 5000, touchscreen: true
  };
  records["razer-edge-5g"] = {
    brand: "razer", name: "Edge 5G",
    priceUsd: null, storeStatus: "Carrier pricing", recommendable: false,
    storeUrl: "https://www.razer.com/mobile-handhelds/razer-edge/choose-your-loadout",
    ram: 8, storage: 128, computeRank: 3, chipset: "Snapdragon G3x Gen 1",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android",
    screenSizeInches: 6.8, panelType: "AMOLED", screenWidthPx: 2400, screenHeightPx: 1080,
    refreshRateHz: 144,
    batteryMah: 5000, touchscreen: true
  };

  // Retroid
  records["retroid-pocket-4"] = {
    brand: "retroid", name: "Pocket 4",
    priceUsd: null, familyFromUsd: 139, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://www.goretroid.com/collections/retro-game-system"
  };
  records["retroid-pocket-4-pro"] = {
    brand: "retroid", name: "Pocket 4 Pro",
    priceUsd: null, familyFromUsd: 139, storeStatus: "Variant listed", recommendable: false,
    storeUrl: "https://www.goretroid.com/collections/retro-game-system"
  };
  records["retroid-pocket-5"] = {
    brand: "retroid", name: "Pocket 5",
    priceUsd: null, familyFromUsd: 179, storeStatus: "Stock unclear", recommendable: false,
    storeUrl: "https://www.goretroid.com/products/retroid-pocket-5-handheld/"
  };
  records["retroid-pocket-5-12"] = {
    brand: "retroid", name: "Pocket 5 12GB/128GB",
    priceUsd: null, familyFromUsd: 179, storeStatus: "Stock unclear", recommendable: false,
    storeUrl: "https://www.goretroid.com/products/retroid-pocket-5-handheld/",
    ram: 12, storage: 128, computeRank: 3, chipset: "Snapdragon 865",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android",
    screenSizeInches: 5.5, panelType: "AMOLED", screenWidthPx: 1920, screenHeightPx: 1080,
    refreshRateHz: 60,
    batteryMah: 5000, touchscreen: true, osVersion: 13, hallSticks: true,
    activeCooling: true, analogTriggers: true
  };
  records["retroid-pocket-6"] = {
    brand: "retroid", name: "Pocket 6 8GB/128GB",
    ram: 8, storage: 128,
    priceUsd: 244, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://www.goretroid.com/collections/frontpage/products/retroid-pocket-6-handheld"
  };
  records["retroid-pocket-6-12gb"] = {
    brand: "retroid", name: "Pocket 6 12GB/128GB",
    ram: 12,
    priceUsd: 279, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://www.goretroid.com/products/retroid-pocket-6-handheld?variant=48076837454048",
    storage: 128
  };
  records["retroid-pocket-classic"] = {
    brand: "retroid", name: "Pocket Classic",
    priceUsd: 99, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://www.goretroid.com/collections/retro-game-system/products/retroid-pocket-classic"
  };
  records["retroid-pocket-duo"] = {
    brand: "retroid", name: "Pocket Duo 8GB/128GB",
    priceUsd: 269, storeStatus: "Listed", recommendable: true,
    storeUrl: "https://www.goretroid.com/products/retroid-pocket-duo-handheld",
    ram: 8, storage: 128, computeRank: 3, chipset: "Dragonwing Q-7790",
    formFactor: "clamshell", dualScreen: true, compareClass: "android-retro",
    osFamily: "Android", osVersion: 16,
    screenSizeInches: 5.5, panelType: "AMOLED", screenWidthPx: 1920, screenHeightPx: 1080,
    refreshRateHz: 120,
    batteryMah: 6000,
    secondaryScreenSizeInches: 4.5, secondaryScreenHeightPx: 960, activeCooling: true, hallSticks: true,
    analogTriggers: true, touchscreen: true
  };
  records["retroid-pocket-duo-lite"] = {
    brand: "retroid", name: "Pocket Duo Lite 4GB/64GB",
    priceUsd: null, familyFromUsd: 149, storeStatus: "Stock unclear", recommendable: false,
    storeUrl: "https://www.goretroid.com/products/retroid-pocket-duo-lite-handheld",
    ram: 4, storage: 64, computeRank: 2, chipset: "Dragonwing QCS6125",
    formFactor: "clamshell", dualScreen: true, compareClass: "android-retro",
    osFamily: "Android", osVersion: 15,
    screenSizeInches: 5.5, panelType: "TFT", screenWidthPx: 1920, screenHeightPx: 1080,
    refreshRateHz: 60,
    batteryMah: 6000,
    secondaryScreenSizeInches: 4.2, secondaryScreenHeightPx: 960, activeCooling: true, hallSticks: true,
    analogTriggers: false, touchscreen: true
  };
  records["retroid-pocket-duo-lite-6"] = {
    brand: "retroid", name: "Pocket Duo Lite 6GB/128GB",
    priceUsd: null, familyFromUsd: 149, storeStatus: "Stock unclear", recommendable: false,
    storeUrl: "https://www.goretroid.com/products/retroid-pocket-duo-lite-handheld",
    ram: 6, storage: 128, computeRank: 2, chipset: "Dragonwing QCS6125",
    formFactor: "clamshell", dualScreen: true, compareClass: "android-retro",
    osFamily: "Android", osVersion: 15,
    screenSizeInches: 5.5, panelType: "TFT", screenWidthPx: 1920, screenHeightPx: 1080,
    refreshRateHz: 60,
    batteryMah: 6000,
    secondaryScreenSizeInches: 4.2, secondaryScreenHeightPx: 960, activeCooling: true, hallSticks: true,
    analogTriggers: false, touchscreen: true
  };
  records["retroid-pocket-duo-lite-plus"] = {
    brand: "retroid", name: "Pocket Duo Lite Plus 8GB/128GB",
    priceUsd: null, familyFromUsd: 149, storeStatus: "Stock unclear", recommendable: false,
    storeUrl: "https://www.goretroid.com/products/retroid-pocket-duo-lite-handheld",
    ram: 8, storage: 128, computeRank: 3, chipset: "Dragonwing Q-7790",
    formFactor: "clamshell", dualScreen: true, compareClass: "android-retro",
    osFamily: "Android", osVersion: 16,
    screenSizeInches: 5.5, panelType: "TFT", screenWidthPx: 1920, screenHeightPx: 1080,
    refreshRateHz: 60,
    batteryMah: 6000,
    secondaryScreenSizeInches: 4.2, secondaryScreenHeightPx: 960, activeCooling: true, hallSticks: true,
    analogTriggers: false, touchscreen: true
  };
  records["retroid-pocket-flip-2"] = {
    brand: "retroid", name: "Pocket Flip 2",
    priceUsd: null, familyFromUsd: 149, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://www.goretroid.com/collections/retro-game-system/products/retroid-pocket-flip-2"
  };
  records["retroid-pocket-flip-2-12"] = {
    brand: "retroid", name: "Pocket Flip 2 12GB/128GB",
    priceUsd: 189, storeStatus: "Sold out", recommendable: false,
    storeUrl: "https://www.goretroid.com/collections/retro-game-system/products/retroid-pocket-flip-2",
    ram: 12, storage: 128, computeRank: 3, chipset: "Snapdragon 865",
    formFactor: "clamshell", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android",
    screenSizeInches: 5.5, panelType: "AMOLED", screenWidthPx: 1920, screenHeightPx: 1080,
    refreshRateHz: 60,
    batteryMah: 5000, touchscreen: true, osVersion: 13, hallSticks: true,
    activeCooling: true, analogTriggers: true
  };
  records["retroid-pocket-g2"] = {
    brand: "retroid", name: "Pocket G2",
    priceUsd: null, storeStatus: "Not located", recommendable: false,
    storeUrl: "https://www.goretroid.com/collections/retro-game-system"
  };
  records["retroid-pocket-mini"] = {
    brand: "retroid", name: "Pocket Mini",
    priceUsd: null, storeStatus: "Not located", recommendable: false,
    storeUrl: "https://www.goretroid.com/collections/retro-game-system"
  };
  records["retroid-pocket-mini-v2"] = {
    brand: "retroid", name: "Pocket Mini V2",
    priceUsd: null, storeStatus: "Not located", recommendable: false,
    storeUrl: "https://www.goretroid.com/collections/retro-game-system"
  };
  records["retroid-pocket-nova"] = {
    brand: "retroid", name: "Pocket Nova 8GB/128GB",
    priceUsd: null, familyFromUsd: 239, storeStatus: "Stock unclear", recommendable: false,
    storeUrl: "https://www.goretroid.com/products/retroid-pocket-nova-handheld",
    ram: 8, storage: 128, computeRank: 4, chipset: "QCS8550",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", osVersion: 13,
    screenSizeInches: 4.5, panelType: "AMOLED", screenHeightPx: 960, refreshRateHz: 120,
    screenSpec: "4.5in AMOLED 960p 120Hz",
    batteryMah: 5000, activeCooling: true, hallSticks: true, analogTriggers: true,
    touchscreen: true
  };
  records["retroid-pocket-nova-12"] = {
    brand: "retroid", name: "Pocket Nova 12GB/128GB",
    priceUsd: null, familyFromUsd: 239, storeStatus: "Stock unclear", recommendable: false,
    storeUrl: "https://www.goretroid.com/products/retroid-pocket-nova-handheld",
    ram: 12, storage: 128, computeRank: 4, chipset: "QCS8550",
    formFactor: "horizontal", dualScreen: false, compareClass: "android-retro",
    osFamily: "Android", osVersion: 13,
    screenSizeInches: 4.5, panelType: "AMOLED", screenHeightPx: 960, refreshRateHz: 120,
    screenSpec: "4.5in AMOLED 960p 120Hz",
    batteryMah: 5000, activeCooling: true, hallSticks: true, analogTriggers: true,
    touchscreen: true
  };

  // Valve
  records["steamdeck-lcd-256"] = {
    brand: "valve", name: "Steam Deck LCD 256GB",
    priceUsd: null, storeStatus: "No current price", recommendable: false,
    storeUrl: "https://www.steamdeck.com/en/deck"
  };
  records["steamdeck-oled-1tb"] = {
    brand: "valve", name: "Steam Deck OLED 1TB",
    priceUsd: 949, storeStatus: "Listed", recommendable: false,
    storeUrl: "https://store.steampowered.com/hardware/steamdeck"
  };
  records["steamdeck-oled-512"] = {
    brand: "valve", name: "Steam Deck OLED 512GB",
    priceUsd: 789, storeStatus: "Listed", recommendable: false,
    storeUrl: "https://store.steampowered.com/hardware/steamdeck"
  };

  // Fixed-price used offers. Keep retail eligibility and asking prices separate.
  const used = {
    "odin2-base": { priceUsd: 234.99, url: "https://www.ebay.com/sch/i.html?_nkw=ayn+odin+2+base+128&LH_ItemCondition=3000&LH_BIN=1" },
    "odin2-portal-base": { priceUsd: 310, url: "https://www.ebay.com/sch/i.html?_nkw=ayn+odin+2+portal+base&LH_ItemCondition=3000&LH_BIN=1" },
    "thor-base": { priceUsd: 505, url: "https://www.ebay.com/sch/i.html?_nkw=ayn+thor+base+128&LH_ItemCondition=3000&LH_BIN=1" },
    "retroid-pocket-5": { priceUsd: 219.99, url: "https://www.ebay.com/itm/407355390039" },
    "retroid-pocket-6": { priceUsd: 299.99, url: "https://www.ebay.com/sch/i.html?_nkw=retroid+pocket+6+8gb+128gb&LH_ItemCondition=3000&LH_BIN=1" },
    "retroid-pocket-flip-2": { priceUsd: 247.41, url: "https://www.ebay.com/sch/i.html?_nkw=retroid+pocket+flip+2+865+128gb&LH_ItemCondition=3000&LH_BIN=1" },
    "anbernic-rg406v": { priceUsd: 129.99, url: "https://www.ebay.com/sch/i.html?_nkw=anbernic+rg406v&LH_ItemCondition=3000&LH_BIN=1" },
    "miyoo-mini-plus": { priceUsd: 79.99, url: "https://www.ebay.com/sch/i.html?_nkw=miyoo+mini+plus+64gb&LH_ItemCondition=3000&LH_BIN=1" },
    "powkiddy-x55": { priceUsd: 89.99, url: "https://www.ebay.com/sch/i.html?_nkw=powkiddy+x55&LH_ItemCondition=3000&LH_BIN=1" },
    "ayaneo-pocket-s": { priceUsd: 972.09, url: "https://www.ebay.com/sch/i.html?_nkw=ayaneo+pocket+s+12gb+128gb&LH_ItemCondition=3000&LH_BIN=1" },
    "ayaneo-pocket-vert": { priceUsd: 540, url: "https://www.ebay.com/sch/i.html?_nkw=ayaneo+pocket+vert+8gb+128gb&LH_ItemCondition=3000&LH_BIN=1" }
  };

  // Announcements with partial specs stay outside the scored hardware catalog.
  const future = [
    {
      brand: "acer", name: "Predator Atlas 7 PA07-I51", storeStatus: "Announced",
      chipset: "Intel Arc G3 Extreme or G3", screenSizeInches: 7, panelType: "IPS-level",
      screenWidthPx: 1920, screenHeightPx: 1080, refreshRateHz: 120, ram: 24, storage: 1024,
      osFamily: "Windows", batteryWh: 80, formFactor: "horizontal", compareClass: "windows-handheld",
      storeUrl: "https://news.acer.com/acer-expands-gaming-handheld-portfolio-with-predator-atlas-7"
    },
    {
      brand: "ayaneo", name: "Pocket PLAY", storeStatus: "Announced",
      chipset: "Dimensity 9300", screenSizeInches: 6.8, panelType: "OLED", refreshRateHz: 165,
      storeUrl: "https://store.ayaneo.com/article/919"
    },
    ...Object.values(records).filter((record) => ["Announced", "Crowdfunding"].includes(record.storeStatus))
  ];

  // Price comparison only. Open-box stock is excluded from the used pool.
  const resaleExample = {
    checkedOn: "2026-12-19",
    olderId: "odin-pro", olderLabel: "original Odin Pro", askingUsd: 299,
    url: "https://www.ebay.com/shop/odin-base?_nkw=odin+base",
    newerId: "odin3-base", newUsd: 369, newUrl: "https://www.ayntec.com/products/ayn-odin-3"
  };

  window.CatalogSnapshot = { checkedOn, records, used, future, resaleExample };
})();
