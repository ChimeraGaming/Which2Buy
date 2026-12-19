# Which2Buy project index

Read this before editing. Follow [AGENTS.md](AGENTS.md) and add every new project file here in the same change. Paths are relative to the repository root.

## File map

| File | Responsibility |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Working agreements, data checks and index maintenance. |
| [INDEX.md](INDEX.md) | File inventory, code navigation and verification steps. |
| [README.md](README.md) | Public introduction, AI disclosure, live site and local setup. |
| [LICENSE](LICENSE) | MIT license and ChimeraGaming attribution. |
| [index.html](index.html) | Main page, mode buttons, form controls, result containers, embedded release notes, roadmap and script order. |
| [changelog.html](changelog.html) | Standalone historical release notes. The main page has a separate, newer changelog. |
| [styles.css](styles.css) | Shared layout, themes, animations, forms, scorecards and responsive styles. The masthead and Canyon Dust refinements are near the end. |
| [systems.js](systems.js) | `window.SystemsData` holds system IDs, game size estimates, performance weights and support flags. PC entries use custom sizes. |
| [devices.js](devices.js) | `window.DevicesData` holds base configurations, RAM, storage, prices, availability and purchase eligibility. |
| [rules.js](rules.js) | `window.Rules` holds brands, ownership lists, comparison profiles, modes, themes, defaults, use cases and scoring thresholds. |
| [app.js](app.js) | Catalog assembly, hardware presets, scoring, comparison, UI events, rendering, persistence, sharing and export. See the code map below. |
| [handheld.svg](handheld.svg) | Handheld illustration on the opening screen. |
| [warning.svg](warning.svg) | Scalable warning icon for the README disclosure. |
| [Which2Buy.png](Which2Buy.png) | Social link preview image referenced by both HTML pages. |

## How the app runs

`index.html` loads four deferred scripts in order, **systems.js → devices.js → rules.js → app.js**. The first three expose data on `window`. The last builds the catalog immediately and calls `init` on `DOMContentLoaded`. Everything runs in the browser. Prices are stored snapshots.

## Code map for app.js

Search for these names to jump to the relevant code.

| Task | Start here |
| --- | --- |
| Change hardware specifications or model years | `HARDWARE_PRESETS`, `DEVICE_CATALOG_OVERRIDES`, `DEVICE_YEAR_OVERRIDES`, `OFFICIAL_DATA_DATE` |
| Trace catalog assembly and eligibility | `buildDeviceCatalog`, `buildCollectedCatalogDevice`, `applyDeviceCatalogOverride`, `recommendableDevices` |
| Trace ownership and comparison menus | `getOwnedDeviceOptions`, `getOwnedDeviceCompareProfile`, `getResolvedDeviceSelection` |
| Change controls or workflow | `init`, `cacheElements`, `bindStaticEvents`, `toggleModePanels`, `renderSystemCards`, `updateDerivedUi` |
| Estimate library size and performance | `analyzeState`, `analyzeStorage`, `analyzePerformance`, `getPcStats`, `findSdSavingsPaths` |
| Explain a recommendation or upgrade | `getRecommendationDevicePoolFor`, `FIT_SCORE_WEIGHTS`, `scoreDevices`, `buildFitScoreBreakdown`, `selectRecommendedCandidate`, `compareCurrentDevice` |
| Check playability and confidence | `SYSTEM_COMPATIBILITY_PROFILES`, `getDeviceTraitProfile`, `getSystemCompatibilityDetails`, `analyzeRecommendationConfidence` |
| Compare two devices | `analyzeCompareMode`, `buildDirectCompareMetrics`, `getDirectCompareVerdict`, `analyzeCompareConfidence` |
| Change results in both formats | `renderSnapshot`, `renderResults`, `renderCompareResults` and their `renderSimple…` counterparts |
| Trace saved settings, links or exports | `loadState`, `normalizeState`, `persistState`, `serializeState`, `buildShareUrl`, `buildExportText` |

## Where device updates belong

1. Find the variant ID in `devices.js`. Check the same ID in `app.js` because catalog overrides take precedence over base values.
2. Check `ownedDevicesByBrand` and `ownedDeviceCompareProfiles` in `rules.js`. Models absent from the base list can enter the catalog through comparison profiles. AYN menus come directly from the assembled catalog. Other brands use the ownership lists.
3. Inspect the merged record. Both `available` and `recommendable` must be true before user preferences narrow the purchase options. A catalog entry alone does not guarantee a menu entry.
4. When changing a shared preset, check every variant using it. Review `sourceCheckedOn` and `getSourceFreshness` before changing dates.

## Verification

From the project root in PowerShell, run syntax checks with Node.js and start a local preview with Python.

```powershell
node --check systems.js
node --check devices.js
node --check rules.js
node --check app.js
py -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/). Use the checks relevant to the change.

- **Recommendations** — Select NES, enter 10 games and calculate. Check the storage estimate, recommendation and explanation. Add a demanding system, toggle SD storage and select an owned device to exercise upgrade advice.
- **Comparison** — Compare two distinct configurations. Check RAM, storage, price and the verdict. Confirm changed variants appear in the intended menus.
- **Interface** — Check phone and desktop widths, Default and Simple formats, and the browser console. Check the release notes and roadmap links when navigation changes.
- **State** — Reload, open a copied share link in a fresh session and compare the exported results with the on-screen values.
- **Documentation** — Check relative links and compare the file map with tracked and new project files. Review deletions with `git status --short`.
