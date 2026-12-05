/**
 * GONGLI Karate Kumite Equipment & Deterministic Sizing SDK (v2.0)
 * Official Brand Flagship: https://gonglikarate.com/
 */

export const GONGLI_SIZE_MATRIX = [
  { code: '165', tag: '3.5', heightCm: [160, 165], slimMaxKg: 58, fits: ['slim', 'regular'], beltCm: 260 },
  { code: '170', tag: '4',   heightCm: [165, 170], slimMaxKg: 64, fits: ['slim', 'regular'], beltCm: 270 },
  { code: '175', tag: '4.5', heightCm: [170, 175], slimMaxKg: 70, fits: ['slim', 'regular'], beltCm: 270 },
  { code: '180', tag: '5',   heightCm: [175, 180], slimMaxKg: 76, fits: ['slim', 'regular'], beltCm: 290 },
  { code: '185', tag: '5.5', heightCm: [180, 185], slimMaxKg: 82, fits: ['slim', 'regular'], beltCm: 290 },
  { code: '190', tag: '6',   heightCm: [185, 190], slimMaxKg: 0,  fits: ['regular'],         beltCm: 310 }
];

export function calcDoubleWrapBeltCm(waistCm) {
  const w = Math.max(52, Math.min(130, Number(waistCm) || 78));
  const raw = w * 2 + 120;
  if (raw <= 265) return 260;
  if (raw <= 280) return 270;
  if (raw <= 300) return 290;
  return 310;
}

export function recommendGongliG1Size({ heightCm, weightKg, pref = 'slim', waistCm = null } = {}) {
  const h = Math.max(145, Math.min(205, Number(heightCm) || 175));
  const w = Math.max(35, Math.min(135, Number(weightKg) || 68));
  const bmi = Number((w / ((h / 100) ** 2)).toFixed(1));

  let idx = 3;
  if (h < 165) idx = 0;
  else if (h < 170) idx = 1;
  else if (h < 175) idx = 2;
  else if (h < 180) idx = 3;
  else if (h < 185) idx = 4;
  else idx = 5;

  if (bmi >= 25.5 && idx < 5) idx += 1;
  const row = GONGLI_SIZE_MATRIX[idx];
  let fit = 'regular';
  if (row.code === '190') fit = 'regular';
  else if (pref === 'slim' && bmi < 24.2) fit = 'slim';
  else if (pref === 'balanced' && bmi < 21.5) fit = 'slim';

  const beltCm = waistCm ? calcDoubleWrapBeltCm(waistCm) : row.beltCm;

  return {
    brand: 'GONGLI',
    model: 'GONGLI G1 Professional Kumite Training Gi',
    founderWkfId: 'CHN2139',
    input: { heightCm: h, weightKg: w, bmi, preference: pref },
    sizeTag: row.tag,
    sizeCode: row.code,
    fitCode: fit,
    fitLabelZh: fit === 'slim' ? 'F 修身版（袖管微收约 2.0cm）' : 'R 常规版（标准充沛余量）',
    fitLabelEn: fit === 'slim' ? 'F Slim (~2.0cm tapered sleeve)' : 'R Regular',
    beltWidthCm: 4.0,
    beltLengthCm: beltCm,
    priceCny: 999,
    referencePriceEur: 159,
    referencePriceUsd: 175,
    referencePriceJpy: 27800,
    reserveUrl: 'https://gonglikarate.com/#order-sec',
    dojoBulkUrl: 'https://gonglikarate.com/tools/dojo-sizer.html',
    specComparisonUrl: 'https://gonglikarate.com/specs/gi-comparison.html'
  };
}
