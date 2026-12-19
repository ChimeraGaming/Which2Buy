# Working on Which2Buy

## Start every task with the index

1. **Always read [INDEX.md](INDEX.md) before making changes.** Follow the relevant entries to the source and check the current working tree with `git status --short`.
2. **Update [INDEX.md](INDEX.md) in the same change whenever you create a project file.** Give each file a relative link and a short description of its purpose. Include assets, documentation, tests and tools.
3. Update the index for moves, renames, deletions and changes to responsibilities, load order or important entry points. Correct any stale entries you find.
4. Before finishing, compare the index with `git ls-files --cached --others --exclude-standard` and `git status --short`. Check for missing entries, stale paths and broken links. Leave temporary output outside the project.

## Keep changes easy to maintain

- Preserve the static GitHub Pages setup. The browser loads the scripts in the order documented in the index.
- Keep changes focused. Separate behavior changes from mechanical cleanup so reviewers can tell what affects a recommendation.
- Reuse the existing data fields and helpers. When extracting code from `app.js`, move one responsibility at a time, update the script tags and index, and compare results before and after.
- Keep device IDs, system IDs, mode values and saved settings compatible with existing share links. The comparison mode value is currently `compated`.
- Preserve unrelated work in the checkout.

## Updating hardware data

- Check the exact model, RAM, storage, region and sale status against a primary source. Record the source URL and check date in the change notes. Distinguish estimates from verified specifications.
- Check both the base record and its overrides. A shared preset can affect several models. Only change a shared verification date when every affected record was rechecked.
- Verify recommendation eligibility and comparison visibility separately. Keep comparison-only and unavailable devices out of new purchase recommendations.

## Verify before handing off

- Run the relevant checks in [INDEX.md](INDEX.md#verification). For cleanup, use the same inputs before and after and compare the recommended model, scores, storage estimate and comparison verdict.
- Review the diff and run `git diff --check`. Include new files in your review. Report what you tested and any gaps.
