# Saturday Release: 2026-12-05

Nakayama, Hanshin and Chukyo: 36 races / 469 numbered runners.
Detailed special and graded field: 10 races / 124 runners.
Official dated cards were discovered from JRA's actual navigation and all 469
horse numbers, names and horse IDs matched the JV-Link target manifest.
https://sp.jra.jp/JRADB/accessD.html?CNAME=sw01dde0106202605011120261205/0D

## Verification

- Production remains JV-Link with slope/wood training and unchanged index weights.
- All 469 runners have numeric win odds from the December 4 evening acquisition.
  The special field is timestamped 22:13 JST; source times are retained per race.
  All 124 shared horses match across detailed and full-day views for identity,
  index, odds, popularity, Value and public roles.
- Training sessions exist for 464 horses. The other five retain missing training;
  no sessions are invented. Thirty-nine horses retain empty past histories.
  Target-day/future histories and training are excluded.
- The current official withdrawal snapshot records no excluded horse numbers.
  Target-day condition mapping covers all 36 races. Original fields are retained.
- Engine fingerprint: tmx-a84f801c5d6ae756. Initial version: b1a86136f4a3de3b.
  Historical training inputs were refreshed by the established pipeline; no
  scoring source, provider or index-weight change is part of this release.
- Integrity, 755 intelligence tests and Vite build pass. UI widths 320, 390 and
  1440 pass, with all ten detailed race pickers and all 124 horses navigable.
  All-race mode contains 36 races; each venue filter contains 12 races.
  Five daily highlights come from five distinct races.
- Fourteen established shadow artifacts and the initial pre-odds snapshot are
  frozen. All 1,199 protected prior files retain their recorded hashes.
- Odds validation has no failures. Its warnings include the new day's absent
  comparison baseline and extreme EV; no thresholds were changed to suppress them.
- Local Vite preview lacks Vercel's analytics script, recorded separately as an
  expected local-only 404. Application errors and horizontal overflow are absent.

## Private Free-Source Comparison

The separate official-card identity check covers all 36 races / 469 horses.
It does not validate complete histories, deep pedigree, clocks or a replacement
provider. The independent full-provider workset remains prepared-not-acquired:
0/36 complete races, 0/469 complete horse comparisons, and 0 slope/wood clocks.
Two further provider documentation reviews did not establish an independent,
full-field clock supply with suitable source-use/publication permission.
No trial raw data is included in this release. The JV-derived training ablation
is diagnostic only; it is not a free-provider accuracy backtest.
No production provider, subscription, scheduled task or monitoring setting changed.

## Publication

The user explicitly requested push after local verification. Only this normal
Saturday release is staged. Unrelated source edits, result-parser work, historical
reviews and private free-source trials remain excluded. Public payload/UI checks
and the existing isolated-runner dry-run sync are recorded privately after push.
The runner keeps the existing seven-minute special-race update and full-day
snapshot schedules. X output is one draft featuring the two graded-race leaders,
without changeable forecast odds; submission remains manual.
