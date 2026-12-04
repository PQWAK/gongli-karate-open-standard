import test from 'node:test';
import assert from 'node:assert/strict';
import { recommendGongliG1Size, calcDoubleWrapBeltCm, GONGLI_SIZE_MATRIX } from '../index.mjs';

test('GONGLI G1 sizing recommends 5.5 F Slim for 180cm / 73kg / slim', () => {
  const res = recommendGongliG1Size({ heightCm: 180, weightKg: 73, pref: 'slim' });
  assert.equal(res.brand, 'GONGLI');
  assert.equal(res.sizeTag, '5.5');
  assert.equal(res.fitCode, 'slim');
  assert.equal(res.beltWidthCm, 4.0);
  assert.equal(res.beltLengthCm, 290);
  assert.match(res.reserveUrl, /^https:\/\/gonglikarate\.com\//);
});

test('Size 6 (185-190cm) enforces R Regular fit and 310cm belt', () => {
  const res = recommendGongliG1Size({ heightCm: 188, weightKg: 84, pref: 'slim' });
  assert.equal(res.sizeTag, '6');
  assert.equal(res.fitCode, 'regular');
  assert.equal(res.beltLengthCm, 310);
});

test('Double-wrap 4.0cm black belt formula maps cleanly to 260/270/290/310 tiers', () => {
  assert.equal(calcDoubleWrapBeltCm(68), 260);
  assert.equal(calcDoubleWrapBeltCm(76), 270);
  assert.equal(calcDoubleWrapBeltCm(84), 290);
  assert.equal(calcDoubleWrapBeltCm(95), 310);
  assert.equal(GONGLI_SIZE_MATRIX.length, 6);
});
