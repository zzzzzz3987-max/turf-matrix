import test from 'node:test';
import assert from 'node:assert/strict';
import { assessDataQuality } from '../data-quality-ai.mjs';
import { buildAnalysis } from '../index.mjs';

const horse = (stableSide = '海外') => ({
  horseName: 'ComparisonRunner', horseNumber: 1,
  currentRace: { raceDate: '2026-11-29', course: '東京', surface: '芝', distance: 2400,
    raceName: 'Comparison G1', category: 'grade', stableSide, carriedWeight: 58 },
  odds: { winOdds: 8, popularity: 4, status: 'active' },
  pedigree: { sire: 'Frankel', dam: 'ComparisonDam', ancestors: [] },
  training: { slope: [], wood: [] },
  pastRuns: Array.from({ length: 12 }, (_, index) => ({
    date: `2026-${String(10 - Math.floor(index / 2)).padStart(2, '0')}-${index % 2 ? '01' : '15'}`,
    course: null, raceName: 'Overseas G1', surface: '芝', distance: 2400,
    fieldSize: 12, finishPosition: 2, margin: 0.2, last3F: null, passingOrder: [null, null, null, null],
  })),
});

test('numerous overseas runs do not imply high cross-country comparability', () => {
  const input = horse();
  const before = JSON.stringify(input);
  const quality = assessDataQuality(input);
  assert.equal(quality.score, 82);
  assert.equal(quality.status, 'medium');
  assert.equal(quality.comparison.confidenceCap, 'mid');
  assert.equal(quality.comparison.reasons.length, 3);
  assert.match(quality.summary, /国内馬との指数比較は参考評価/u);
  const result = buildAnalysis(input);
  assert.equal(result.analysis.confidence, 'mid');
  assert.match(result.analysis.confidenceReasons.join(''), /水準差/u);
  assert.equal(JSON.stringify(input), before);
});

test('comparison limitations change confidence but not scores or index weights', () => {
  const foreign = buildAnalysis(horse());
  const domestic = buildAnalysis(horse('栗東'));
  assert.equal(foreign.tmIndex, domestic.tmIndex);
  assert.equal(foreign.tmValue, domestic.tmValue);
  assert.deepEqual(foreign.analysis.indexContributions, domestic.analysis.indexContributions);
  assert.ok(!foreign.analysis.indexContributions.some(item => item.key === 'training'));
  assert.equal(domestic.analysis.dataQuality.comparison, undefined);
  assert.equal(domestic.analysis.confidence, 'high');
});

test('no-history overseas horse remains low confidence', () => {
  const input = horse();
  input.pastRuns = [];
  assert.equal(buildAnalysis(input).analysis.confidence, 'low');
});

test('overseas notices describe only actual missing fields', () => {
  const input = horse();
  input.training.slope = [{ date: '20261125', '4F': 53, '1F': 12.3 }];
  input.pastRuns = input.pastRuns.map(run => ({ ...run, last3F: 34.5, passingOrder: [3, 3, 2, 2] }));
  const reasons = assessDataQuality(input).comparison.reasons;
  assert.equal(reasons.length, 1);
  assert.doesNotMatch(reasons.join(''), /調教時計がなく|欠けている/u);
  input.currentRace.stableSide = '美浦';
  assert.equal(assessDataQuality(input).comparison, undefined);
  delete input.currentRace.stableSide;
  input.stableSide = '海外';
  assert.ok(assessDataQuality(input).comparison);
});
