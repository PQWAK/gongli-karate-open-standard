import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { recommendGongliG1Size, calcDoubleWrapBeltCm, GONGLI_SIZE_MATRIX } from '../index.mjs';

test('GONGLI G1 sizing recommends 5.5 F Slim for 180cm / 73kg / slim with updated international pricing', () => {
  const res = recommendGongliG1Size({ heightCm: 180, weightKg: 73, pref: 'slim' });
  assert.equal(res.brand, 'GONGLI');
  assert.equal(res.sizeTag, '5.5');
  assert.equal(res.fitCode, 'slim');
  assert.equal(res.beltWidthCm, 4.0);
  assert.equal(res.beltLengthCm, 290);
  assert.equal(res.priceCny, 999);
  assert.equal(res.referencePriceEur, 159);
  assert.equal(res.referencePriceUsd, 175);
  assert.equal(res.referencePriceJpy, 27800);
  assert.match(res.reserveUrl, /^https:\/\/gonglikarate\.com\//);
});

test('Size 6 (185-190cm) enforces R Regular fit and 310cm belt', () => {
  const res = recommendGongliG1Size({ heightCm: 188, weightKg: 84, pref: 'slim' });
  assert.equal(res.sizeTag, '6');
  assert.equal(res.fitCode, 'regular');
  assert.equal(res.beltLengthCm, 310);
});

test('Double-wrap 4.0cm black belt formula maps cleanly to 260/270/290/310 tiers and docs stay pure', async () => {
  assert.equal(calcDoubleWrapBeltCm(68), 260);
  assert.equal(calcDoubleWrapBeltCm(76), 270);
  assert.equal(calcDoubleWrapBeltCm(84), 290);
  assert.equal(calcDoubleWrapBeltCm(95), 310);
  assert.equal(GONGLI_SIZE_MATRIX.length, 6);
  const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');
  const docsHtml = await readFile(new URL('../docs/index.html', import.meta.url), 'utf8');
  const banned = /EUR\s*139|€\s*139|USD\s*150|EUR\s*130|128\s*场/i;
  assert.equal(banned.test(readme), false, 'README must not contain retired pricing');
  assert.equal(banned.test(docsHtml), false, 'docs/index.html must not contain retired pricing');
  assert.match(readme, /EUR 159 \/ USD 175/);
  assert.match(docsHtml, /EUR 159 \/ USD 175/);
});
