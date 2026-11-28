import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { transformSync } from 'esbuild';
import React from 'react';
import * as icons from 'lucide-react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as copy from '../../../src/lib/reader-copy.js';
import * as highlights from '../../../src/lib/daily-highlights.js';

const source = readFileSync(new URL('../../../src/components/ReaderExperience.jsx', import.meta.url), 'utf8');
const code = transformSync(source, { loader: 'jsx', format: 'cjs' }).code;
const module = { exports: {} };
const imports = { react: React, 'lucide-react': icons, '../lib/reader-copy.js': copy,
  '../lib/daily-highlights.js': highlights };
runInNewContext(code, { module, exports: module.exports, require: name => {
  assert.ok(imports[name], name);
  return imports[name];
} });
const { ReaderHome, ReaderRace, prepareReaderRace } = module.exports;
const race = (id, scores) => prepareReaderRace({ id, bundleId: id, name: id, track: '東京', number: 11,
  surface: '芝', distance: 2400, time: '15:40', fieldSize: scores.length,
  horses: scores.map((tmIndex, index) => ({ id: `${id}-${index}`, number: index + 1,
    name: `${id}Runner${index}`, tmIndex, analysis: {} })) });

test('rendered daily highlights show at most one horse from each race', () => {
  const races = [race('a', [84, 83, 83, 81]), race('b', [80]), race('c', [79]), race('d', [78]), race('e', [77])];
  const html = renderToStaticMarkup(React.createElement(ReaderHome, {
    meta: { featuredRaceId: 'a' }, races, signals: {}, onOpenRace() {},
  }));
  const section = html.match(/<section class="daily-ranking">([\s\S]*?)<\/section>/u)[1];
  assert.equal((section.match(/class="race-row"/gu) ?? []).length, 5);
  for (const id of ['a', 'b', 'c', 'd', 'e']) assert.match(section, new RegExp(`${id}Runner0`));
  assert.doesNotMatch(section, /aRunner[123]/u);
});

test('overseas comparison notice is visible without opening expert details', () => {
  const input = race('foreign', [83]);
  input.horses[0].analysis = { confidence: 'mid', dataQuality: { comparison: {
    status: 'limited', reasons: ['国内馬との指数比較は参考評価です。', '調教時計がなく、時計による仕上がり評価は保留です。'],
  } } };
  const render = () => renderToStaticMarkup(React.createElement(ReaderRace, { race: input, onBack() {} }));
  const html = render();
  assert.match(html, /aria-label="海外実績の比較条件"/u);
  assert.match(html, /分析材料の信頼度：中（参考評価）/u);
  assert.match(html, /調教時計がなく/u);
  assert.ok(html.indexOf('海外実績の比較条件') < html.indexOf('出走馬の指数一覧'));
  input.horses[0].analysis.confidence = 'low';
  assert.match(render(), /分析材料の信頼度：低（参考評価）/u);
  delete input.horses[0].analysis.dataQuality.comparison;
  assert.doesNotMatch(render(), /海外実績の比較条件/u);
});
