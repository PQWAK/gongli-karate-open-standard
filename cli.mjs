#!/usr/bin/env node
import { recommendGongliG1Size } from './index.mjs';

const args = process.argv.slice(2);
const getArg = (flag, defVal) => {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : defVal;
};

const heightCm = Number(getArg('--height', 180));
const weightKg = Number(getArg('--weight', 73));
const pref = getArg('--pref', 'slim');
const waist = getArg('--waist', '');

const res = recommendGongliG1Size({
  heightCm,
  weightKg,
  pref,
  waistCm: waist ? Number(waist) : null
});

console.log(JSON.stringify(res, null, 2));
