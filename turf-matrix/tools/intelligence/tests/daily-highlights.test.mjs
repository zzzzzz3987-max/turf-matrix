import test from 'node:test';
import assert from 'node:assert/strict';
import { selectDailyHighlights } from '../../../src/lib/daily-highlights.js';

const race = (id, scores, time = '15:00') => ({
  id, bundleId: id, track: '東京', number: 11, time,
  horses: scores.map((tmIndex, index) => ({ id: `${id}-${index}`, number: index + 1, name: `${id}-${index}`, tmIndex })),
});

test('daily highlights choose one leader per race even if one race dominates scores', () => {
  const races = [race('a', [84, 83, 83, 81]), race('b', [81, 80]), race('c', [79]),
    race('d', [78]), race('e', [77]), race('f', [76])];
  const before = JSON.stringify(races);
  const selected = selectDailyHighlights(races);
  assert.deepEqual(selected.map(item => item.race.id), ['a', 'b', 'c', 'd', 'e']);
  assert.ok(selected.every(item => item.horse.number === 1));
  assert.equal(new Set(selected.map(item => item.race.id)).size, 5);
  assert.equal(JSON.stringify(races), before);
});

test('leader selection handles unsorted fields, tied scores and display-score overrides', () => {
  const a = race('a', [75, 83, 83]);
  const b = race('b', [90]);
  b.horses[0].aiScore = 74;
  assert.deepEqual(selectDailyHighlights([b, a]).map(item => [item.race.id, item.horse.number]), [['a', 2], ['b', 1]]);
});

test('ties use post time and venue consistently without duplicating a race', () => {
  const a = race('a', [78], '14:00');
  const b = race('b', [78], '13:00');
  assert.deepEqual(selectDailyHighlights([a, b, a]).map(item => item.race.id), ['b', 'a']);
  assert.deepEqual(selectDailyHighlights([b, a]).map(item => item.race.id), ['b', 'a']);
});

test('empty, unavailable and hidden fields never get fabricated highlights or backfill', () => {
  assert.deepEqual(selectDailyHighlights(), []);
  const a = race('a', [80, 79]);
  assert.equal(selectDailyHighlights([a]).length, 1);
  assert.deepEqual(selectDailyHighlights([a], 0), []);
  assert.deepEqual(selectDailyHighlights([race('empty', []), race('missing', [null]),
    { ...race('hidden', [90]), displayTarget: false }]), []);
});
