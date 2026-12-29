# Which2Buy project index

[File tree](#file-tree), [Device updates](#device-updates), [Code map](#code-map), [Verification](#verification)

## File tree

All files live at the root. The spacing groups them by purpose.

```text
Which2Buy/
├── index.html              Forms and release notes
├── styles.css              Layout and themes
├── app.js                  State, catalog assembly and interface
├── changelog.html          Standalone release notes
│
├── systems.js              Game systems, sizes and workload profiles
├── devices.js              Base handheld models
├── rules.js                Profiles and defaults
├── catalog.js              Retail, resale and upcoming models
├── hardware.js             Component checks and owner reports
├── playability-data.js     Grades and session sources
│
├── profiles.js             Presets and legacy overrides
├── playability.js          Grades, predictions and score limits
├── storage.js              Storage and SD estimates
├── scoring.js              Ranking and alternatives
├── comparison.js           Comparisons and upgrade value
├── research.js             Evidence display and exports
│
├── hardware.test.js        Hardware regression tests
├── recommendation.test.js  Catalog, grades and ranking tests
│
├── handheld.svg            Home screen artwork
├── warning.svg             README warning icon
├── Which2Buy.png           Social preview
│
├── README.md               Project overview
├── CATALOG.md              Research by brand and source
├── PLAYABILITY.md          Coverage and sources by model
├── AGENTS.md               Contributor instructions
├── INDEX.md                This map
└── LICENSE                 MIT license
```

**Adding a file?** Update the tree and its link in this index in the same change. See [AGENTS.md](AGENTS.md).

### Open a file

| Area | Files |
| --- | --- |
| Interface | [index.html](index.html), [styles.css](styles.css), [changelog.html](changelog.html) |
| Application | [app.js](app.js), [profiles.js](profiles.js), [research.js](research.js) |
| Recommendations | [playability.js](playability.js), [storage.js](storage.js), [scoring.js](scoring.js), [comparison.js](comparison.js) |
| Playability | [PLAYABILITY.md](PLAYABILITY.md), [playability-data.js](playability-data.js) |
| Tests | [hardware.test.js](hardware.test.js), [recommendation.test.js](recommendation.test.js) |
| Data | [hardware.js](hardware.js), [catalog.js](catalog.js), [devices.js](devices.js), [systems.js](systems.js), [rules.js](rules.js) |
| Research | [CATALOG.md](CATALOG.md) |
| Artwork | [handheld.svg](handheld.svg), [warning.svg](warning.svg), [Which2Buy.png](Which2Buy.png) |
| Project | [README.md](README.md), [AGENTS.md](AGENTS.md), [INDEX.md](INDEX.md), [LICENSE](LICENSE) |

## Device updates

**Start with the variant ID.** Read [the latest research](CATALOG.md) and search the files below before changing a record.

| File | What to check |
| --- | --- |
| [catalog.js](catalog.js) | Current store URLs, status, USD prices, corrected fields and new models. These values override historical records. |
| [hardware.js](hardware.js) | Component sources by ID. Only `fields` override hardware. Use `cardStorage` for removable bundles. The app clears `unverifiedFlags` before scoring. |
| [devices.js](devices.js) | Original base variants and historical prices |
| [profiles.js](profiles.js) | Shared presets and legacy overrides |
| [app.js](app.js) | Catalog assembly, catalog scope filtering and matching |
| [playability-data.js](playability-data.js) | Match exact IDs, name the chart family and link each sample. Update [coverage](PLAYABILITY.md) after changes. |
| [rules.js](rules.js) | Workflow modes, catalog scopes, ownership menus and comparison profiles |

**Check where the model appears**

- **Live stock** recommendations require a snapshot with `Listed` or `In stock` status, a positive variant price and `recommendable: true`. A family floor belongs in `familyFromUsd` and never scores.
- **Used Market** uses `used` in [catalog.js](catalog.js). Match each fixed asking price to a device ID and eBay link. Count both markets separately. First-time buyers can rank the cheaper offer per device with `includeUsed`.
- **Future devices** come from `Announced` and `Crowdfunding` records plus sourced previews in `future`. Remove the preview when a complete record replaces it. Keep these out of both market counts.
- **Comparison and ownership** combine the assembled catalog with legacy `ownedDevicesByBrand` entries. Preserve IDs. A new model needs a complete record in `catalog.js`, including RAM, storage, form factor, class and estimated compute rank.

**Check individual components**

1. Confirm that the model is a gaming handheld with a built-in screen and game controls. Look up the exact ID in [hardware.js](hardware.js). Use `record` for initial observations, `cite` for additional fields and `supplement` for a source with fields or findings. Share a field only across matching variants.
2. A field uses the model listing unless it has a separate source. Preserve unknowns. Keep observations in `report` and review results in `test` outside scoring. Record manual updates in `firmwareUpdate` and third-party options in `communityFirmware`. Verify manufacturer wireless updates separately in `officialOta`.
3. In [app.js](app.js), `applyDeviceCatalogOverride` merges hardware fields last. `hardware.inspect` separates dated fields from older profiles. Check the resulting data and both display formats.
4. Run [hardware.test.js](hardware.test.js) after changing data. Check the control type, RAM, storage and secondary display against the exact edition.

| Evidence in hardware.js | Research section |
| --- | --- |
| `report` for an owner account | User Reports |
| `demo` for a user demonstration without confirmed ownership | User Reports, counted separately |
| `test` for an independent review, with `preview: true` for a first look | Hardware Reports |
| `retailTest` for retailer testing | Hardware Reports, counted separately |

**Check the date**

Keep [CATALOG.md](CATALOG.md) in sync. Only advance the batch date when the full snapshot was rechecked. Store checks and hardware checks are separate.

## Code map

### Browser startup

[Home page](index.html) loads these scripts in order. All processing happens in the browser.

```text
index.html
├──  1  systems.js           window.SystemsData
├──  2  devices.js           window.DevicesData
├──  3  rules.js             window.Rules
├──  4  catalog.js           window.CatalogSnapshot
├──  5  hardware.js          window.HardwareEvidence
├──  6  playability-data.js  window.PlayabilityData
├──  7  playability.js       window.Playability
├──  8  profiles.js          window.DeviceProfiles
├──  9  storage.js           window.createStorage
├── 10  scoring.js           window.createScoring
├── 11  comparison.js        window.createComparison
├── 12  research.js          window.createResearch
└── 13  app.js
        ├── buildDeviceCatalog()
        └── init() on DOMContentLoaded
```

### Page sections

Search [index.html](index.html) by element ID.

| Screen | ID |
| --- | --- |
| Opening choices | `modeGatePanel` |
| Catalog scope | `deviceScopeSelect`, `data-device-scope` |
| Recommendation form | `quizForm` |
| Device comparison | `compareModePanel` |
| Results | `resultsSection` |
| Device research | `researchSection` |
| Current release notes | `changelogSection` |
| Roadmap | `roadmapSection` |

The masthead and Canyon Dust styles are near the end of [styles.css](styles.css). Keep the [standalone changelog](changelog.html), home page release notes, asset versions and `APP_VERSION` aligned.

### Application logic

Search [app.js](app.js) unless a row names another file.

<details>
<summary><strong>Hardware and catalog</strong></summary>

| Task | Search for |
| --- | --- |
| Research browser | `#researchSection`, `initResearch`, `research.js` `evidenceSections` |
| Component sources | `hardware.inspect`, `hardware.isCompanySource`, `research.js` `evidenceSummary`, `renderEvidence`, `exportEvidence` |
| Used price warning | `CatalogSnapshot.resaleExample`, `renderResaleExample` |
| Specifications | `profiles.js` `HARDWARE_PRESETS` |
| Variant overrides | `profiles.js` `DEVICE_CATALOG_OVERRIDES` |
| Release years | `profiles.js` `DEVICE_YEAR_OVERRIDES` |
| Shared check date | `profiles.js` `OFFICIAL_DATA_DATE` |
| Source freshness | `getSourceFreshness` |
| Assemble catalog | `buildDeviceCatalog` |
| Add profile entries | `buildCollectedCatalogDevice` |
| Merge overrides | `applyDeviceCatalogOverride` |
| Retail and used offers | `recommendableDevices`, `usedDevices`, `combinedDevices` |
| Stock counts and availability tags | `updatePreferencePoolNote`, `renderMarketTags` |
| Future devices | `renderFutureDevices`, `futureDevicesToggle` |

</details>

<details>
<summary><strong>Controls and device menus</strong></summary>

| Task | Search for |
| --- | --- |
| Start the app | `init` |
| Find controls | `cacheElements` |
| Connect events | `bindStaticEvents` |
| Switch modes | `toggleModePanels` |
| Switch catalog scope | `applyDeviceScope`, `getRecommendationDevicePoolFor` |
| Show system inputs | `renderSystemCards` |
| Refresh the page state | `updateDerivedUi` |
| List owned models | `getOwnedDeviceOptions` |
| Find a model profile | `getOwnedDeviceCompareProfile` |
| Resolve a selection | `getResolvedDeviceSelection` |

</details>

<details>
<summary><strong>Library and storage</strong></summary>

| Task | Search for |
| --- | --- |
| Analyze inputs | `analyzeState` |
| Estimate space | `storage.js` `analyzeStorage` |
| Estimate performance | `scoring.js` `analyzePerformance` |
| Read PC game sizes | `getPcStats` |
| Check SD card savings | `scoring.js` `findSdSavingsPaths` |

</details>

<details>
<summary><strong>Recommendations and upgrades</strong></summary>

| Task | Search for |
| --- | --- |
| Filter candidates | `getRecommendationDevicePoolFor` |
| Weight score factors | `FIT_SCORE_WEIGHTS` |
| Rank devices and enforce the USD limit | `scoring.js` `scoreDevices` |
| Explain the score | `scoring.js` `buildFitScoreBreakdown` |
| Choose a model | `scoring.js` `selectRecommendedCandidate` |
| Check upgrade value | `comparison.js` `compareCurrentDevice` |

</details>

<details>
<summary><strong>Compatibility and confidence</strong></summary>

| Task | Search for |
| --- | --- |
| System requirements | `profiles.js` `SYSTEM_COMPATIBILITY_PROFILES` |
| Device characteristics | `getDeviceTraitProfile` |
| Grades and samples | `playability.js` `get`, `research.js` `gradeTable`, `addPlayability` |
| Hardware predictions | `playability.js` `indexHardware`, `estimate`. GameNative aggregates live in `playability-data.js` and stay outside scoring. |
| System fit | `getSystemCompatibilityDetails` |
| Recommendation confidence | `analyzeRecommendationConfidence` |
| Comparison confidence | `analyzeCompareConfidence` |

</details>

<details>
<summary><strong>Head-to-head comparison</strong></summary>

| Task | Search for |
| --- | --- |
| Read both devices | `comparison.js` `analyzeCompareMode` |
| Compare specifications | `comparison.js` `buildDirectCompareMetrics` |
| Decide the outcome | `comparison.js` `getDirectCompareVerdict` |

</details>

<details>
<summary><strong>Results and display formats</strong></summary>

| Task | Search for |
| --- | --- |
| Default snapshot | `renderSnapshot` |
| Default recommendation | `renderResults` |
| Short scorecard explanation | `explainScore` |
| Default comparison | `renderCompareResults` |
| Simple snapshot | `renderSimpleSnapshot` |
| Simple recommendation | `renderSimpleResults` |
| Simple comparison | `renderSimpleCompareResults` |

</details>

<details>
<summary><strong>Saved settings and sharing</strong></summary>

| Task | Search for |
| --- | --- |
| Load settings | `loadState` |
| Validate inputs | `normalizeState` |
| Save settings | `persistState` |
| Prepare saved data | `serializeState` |
| Create share link | `buildShareUrl` |
| Prepare export | `buildExportText` |

</details>

[Back to the file tree](#file-tree)

## Verification

### Documentation

- Check the tree against `git ls-files --cached --others --exclude-standard`.
- Check `git status --short` for deletions and renames.
- Verify links, filename capitalization and code references.

### Local preview

Run from the project root in PowerShell with Node.js and Python installed.

```powershell
node --check systems.js
node --check devices.js
node --check rules.js
node --check catalog.js
node --check hardware.js
node hardware.test.js
node recommendation.test.js
Get-ChildItem -Filter *.js | ForEach-Object { node --check $_.FullName }
py -m http.server 8000 --bind 127.0.0.1
```

Open [Which2Buy locally](http://127.0.0.1:8000/) and run the relevant checks.

| Area | Quick check |
| --- | --- |
| Evidence | Check both formats, source links, earlier profiles, owner reports and exports. |
| Markets | Toggle used offers and check price sources. Select ownership and verify tags. |
| Preview | Toggle Show Future Devices. Verify source links, unchanged counts and shared settings. |
| Recommendation | Enter 10 NES games. Check storage, model and explanation. |
| Upgrade | Add a demanding system, toggle SD storage and select an owned model. |
| Comparison | Choose two variants. Check menu entries, RAM, storage, price and verdict. |
| Layout | Check phone and desktop widths in Default and Simple formats. |
| Navigation | Open release notes and the roadmap. Check the browser console. |
| Saved state | Reload, reopen a share link in a fresh session and compare the export with the screen. |

[Back to the file tree](#file-tree)
