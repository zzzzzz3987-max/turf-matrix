# Overseas Comparison And Daily Highlights

Applied to the 2026-11-29 pre-race release following explicit user approval.

## Changes

- Overseas-stable entries receive an explicit cross-country comparison limitation.
  Their analysis confidence is capped at mid, or low when no history exists.
  The numeric data-coverage score remains separate from comparative confidence.
- Missing training clocks and incomplete closing/corner observations are disclosed
  when applicable. The notice is visible before the main horse analysis without
  opening the expert-details disclosure.
- No country-specific race-strength adjustment is claimed. The production index,
  factor weights, training eligibility, odds and role-selection rules are unchanged.
- Daily highlights select each detailed race's index leader, at most one horse per
  race and five overall. Equal indices use post time, venue and race identity for
  deterministic ordering; a short field is not backfilled with duplicate races.

## Verification

- All 126 detailed and 326 full-day horses retain identical indices, contributions,
  odds, histories and training inputs. Domestic confidence and public roles are
  unchanged. All six overseas horses now have mid comparative confidence.
- The existing Nov28 19:50 JST odds capture is retained; no new acquisition occurs.
- Initial snapshots, fourteen frozen shadows and previous protected evidence remain
  immutable (1,073 protected file hashes checked).
- 755 tests and the Vite build pass. Focused UI checks cover all six overseas horses
  and widths 320, 390 and 1440. Daily highlights contain five different races.
- Production provider, Windows task definitions and monitoring history are unchanged.
  Publishing and runner synchronization are explicitly approved; post-deployment
  evidence is retained privately.
