# ZETA: status

Date: 2026-12-24. This file is for whoever continues the work.

## Done

- Page, data, checks, README, AGENTS, packed file `ZETA.html`, hub entry and hub pictures.
- An independent review of sources and running page. Its 15 findings are fixed. The largest: the pulse and bias windings are wound round the iron rings, as in the 1958 cutaway.
- The viewer has the fixes of the RFX-mod bug review.
- The features that all machines of the hub share: sheets beside the part, magnifier, zoom to a sub-part, the Lawson tab and the Install view. They are on the branch `feature-parity`, not merged.

## Last check counts

- Data check in release mode: 12 sections passed, 0 warnings, 0 failures.
- Parity: 68 PASS, 0 FAIL. Smoke: 222 PASS, 0 FAIL. Offline: 51 PASS, 0 FAIL.
- Full gate, four themes: 2622 PASS, 0 FAIL in 49 scenarios. The two checks on the size of the picture are skipped while Install is open, because Install covers the picture.

## Left

- Not tested: Firefox, Safari, a real phone, voice and hand input, printed Install sheets.
- Not opened: the Nature papers of 1958 and the 1959 design paper behind the Lawson point.
- Merging `feature-parity` into `main`, which is live, and publishing it. In `hub/hub-entry.json`, `url`, `href` and `repo` follow the published address.
