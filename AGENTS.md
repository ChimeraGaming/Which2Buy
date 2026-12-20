# Working on Which2Buy

## Start every task with the index

1. **Always read [INDEX.md](INDEX.md) before making changes.** Follow the relevant entries to the source and check the current working tree with `git status --short`.
2. **Update [INDEX.md](INDEX.md) in the same change whenever you create a project file.** Add a short, aligned entry to the [file tree](INDEX.md#file-tree) and a relative link under [Open a file](INDEX.md#open-a-file). Include assets, documentation, tests and tools.
3. Update the index for moves, renames, deletions and changes to responsibilities, load order or important entry points. Correct any stale entries you find.
4. Before finishing, compare the index with `git ls-files --cached --others --exclude-standard` and `git status --short`. Check for missing entries, stale paths and broken links. Leave temporary output outside the project.

## Keep changes easy to maintain

- Preserve the static GitHub Pages setup. The browser loads the scripts in the order documented in the index.
- Use plain language. Skip decorative arrows and em dashes.
- Keep changes focused. Separate behavior changes from mechanical cleanup so reviewers can tell what affects a recommendation.
- Reuse the existing data fields and helpers. When extracting code from `app.js`, move one responsibility at a time, update the script tags and index, and compare results before and after.
- Keep device IDs, system IDs, mode values and saved settings compatible with existing share links. The comparison mode value is currently `compated`.
- Preserve unrelated work in the checkout.

## Updating hardware data

- Verify the device is a gaming handheld with its own screen and built-in or attachable game controls before adding it to any model list. Exclude TV boxes, tabletop cabinets and work computers without game controls. Keep unconfirmed model names in research notes.
- Check the exact model, RAM, storage, region and sale status against a primary source. Record the source URL and check date in the change notes. Distinguish estimates from verified specifications.
- Check both the base record and its overrides. A shared preset can affect several models. Only change a shared verification date when every affected record was rechecked.
- Keep [catalog.js](catalog.js) and [CATALOG.md](CATALOG.md) in sync. Keep per-variant prices separate from family starting prices and distinguish listed, unavailable and announced devices.
- Keep component sources in [hardware.js](hardware.js). Separate tested results from owner reports and leave unsupported fields unknown. Run `node hardware.test.js` to check variant and source handling.
- Keep research grouped by Company | User Reports | Hardware Reports | Other in the research browser, results and exports. Check new manufacturer domains in `isCompanySource`. Keep illustrative asking prices separate from ranked offers.
- Keep used asking prices in `CatalogSnapshot.used`. Check the exact configuration, condition and listing link. Future devices need a manufacturer source and published specifications. Exclude them from both market counts.
- Verify recommendation eligibility and comparison visibility separately. Keep comparison-only and unavailable devices out of new purchase recommendations.

## Updating playability

- Read [PLAYABILITY.md](PLAYABILITY.md) before editing [playability-data.js](playability-data.js). Match the model and processor. Keep chart estimates, review samples, owner samples and session observations separate. Keep owner reports outside scoring.
- Mark a review limit only for a documented pattern across games. Preserve unknown grades and record settings, drivers and firmware when available. Update the coverage report and run `node recommendation.test.js`.

## Verify before handing off

- Run the relevant checks in [INDEX.md](INDEX.md#verification). For cleanup, use the same inputs before and after and compare the recommended model, scores, storage estimate and comparison verdict.
- Review the diff and run `git diff --check`. Include new files in your review. Report what you tested and any gaps.
