# Sunday Release: 2026-11-29

Tokyo and Kyoto: 24 races / 326 active runners. Detailed special field:
9 races / 126 active runners.
Official calendar: https://www.jra.go.jp/keiba/calendar2026/2026/11/1129.html

## Verification

- Existing JV-Link production provider, slope/wood training and index weights retained.
- All 326 active runners have numeric win odds from the same full-day capture.
  Source timestamp: Nov28 19:50 JST. All 126 shared horses' indices, odds and
  public roles match between the detailed and full-day views.
- Kyoto12 horse 16 is confirmed withdrawn and excluded automatically. The original
  18-row card and all 327 target entries remain intact; Kyoto12 has 17 active runners.
- Tokyo12 Japan Cup starts at 15:40 and Kyoto12 Keihan Hai at 16:15. All nine
  special races, including Tokyo8 and both 12R races, are present.
- Target-day conditions cover all 24 races. Training sessions exist for 320 horses;
  the six foreign entries retain their available histories without invented clocks.
  Target-day/future histories and training are excluded.
- Engine fingerprint: tmx-2a2411633233840c. Local payload version: aa8e237ec0623f29.
- Integrity, 745 intelligence tests and Vite build pass. UI widths 320, 390 and
  1440 pass, including all nine detailed-race horse pickers and verdict links.
- Fourteen established shadow artifacts and the initial pre-odds snapshot frozen.
  Existing 1,057 protected archives, shadows, reviews and unrelated edits retain
  their hashes. No qualifying battle-race snapshot is manufactured.
- Odds validation passes with existing warnings for the new day's missing comparison
  baseline and extreme EV. No thresholds or production algorithms were changed.

## Private Free-Source Comparison

Prepared baseline: 24 races / 326 active horses. New free-source acquisition:
0 races and 0 slope/wood clocks. Status remains prepared-not-acquired, not
migration-ready. Independent training-clock supply, full-field pre-start coverage,
identity mapping and source-use/publication permission remain unresolved.
The training ablation uses JV-derived inputs and is only a diagnostic fallback.
No private trial data is included in the release; no provider, contract or task changed.

## Publication

Commit and push explicitly requested after local verification. Only this normal
release is staged; unrelated development, historical reviews and private trials
remain outside the commit. Deployment and isolated-runner verification are recorded
privately. X is one draft post highlighting one horse, without changeable forecast odds.
