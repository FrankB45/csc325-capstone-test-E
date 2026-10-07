# Test repo E — Trail Journal

A valid, self-contained website with exactly one commit, testing the smallest supported history.

**Expected result: Accept · one version only.**

Exactly **1 commits** on main. Commit numbers are oldest first.
Synthetic history for Git Gallery testing; all content is fictional.

## Scenarios

### One version is enough

Page: `index.html`. Versions: 1.

Compatibility passes. Select the only commit once. Capture produces Complete status and one viewable timeline entry with matching metadata.

### No invented comparison

Page: `index.html`. Versions: 1.

Do not duplicate the single version, invent another commit, or enable a two-version comparison. Explain that two distinct successful captures are required.

## Fixture rules

- Keep exactly one commit, including this README.
- This fixture does not test visual evolution; it tests the one-version workflow.
- Every historical page fits the current passive HTML/CSS/PNG profile. Large visual redesigns are intentional synthetic test data; only the documented identical pairs should stay unchanged.

## Preview

Run `python3 -m http.server 8000` and open http://127.0.0.1:8000/index.html.
Only native HTML, flat CSS, system fonts, and local PNG artwork are used. No install, build step, script, external service, or backend is required.

Do not append commits: counts are part of the fixtures. The 2026-11-10 refresh intentionally replaced historical SHAs; refresh previously cached Git Gallery selections.
Queue completion, partial completion, and timeline behavior are acceptance expectations; local fixture verification alone is not a live database/worker test.
README text supplies expected answers; use screenshots and source diffs when judging AI claims.
