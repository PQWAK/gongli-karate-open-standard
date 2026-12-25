import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  recommendGongliG1Size,
  calcDoubleWrapBeltCm,
  GONGLI_SIZE_MATRIX,
  GONGLI_WECHAT_MINIPROGRAM
} from '../index.mjs';

const execFileAsync = promisify(execFile);
const ROOT_DIR = dirname(dirname(fileURLToPath(import.meta.url)));

async function listAllFiles(dir) {
  const out = [];
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...(await listAllFiles(full)));
    } else {
      out.push(full);
    }
  }
  return out;
}

function parseCsvLine(line) {
  const fields = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      fields.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  fields.push(cur);
  return fields;
}

test('GONGLI G1 sizing SDK returns calibrated EU-27 DDP, non-EU pricing and WeChat Mini Program', () => {
  const res = recommendGongliG1Size({ heightCm: 180, weightKg: 73, pref: 'slim' });
  assert.equal(res.brand, 'GONGLI');
  assert.equal(res.specVersion, '2026.12-r2');
  assert.equal(res.sizeTag, '5.5');
  assert.equal(res.fitCode, 'slim');
  assert.equal(res.beltWidthCm, 4.0);
  assert.equal(res.beltLengthCm, 290);
  assert.equal(res.priceCny, 999);
  assert.equal(res.referencePriceEurEu27Ddp, 139);
  assert.equal(res.referencePriceEurNonEu, 159);
  assert.equal(res.referencePriceUsd, 175);
  assert.equal(res.referencePriceJpy, 27800);
  assert.equal(res.wechatMiniProgram.name, 'GONGLI空手道');
  assert.equal(res.wechatMiniProgram.appId, 'wx1094eae50be9e40d');
  assert.equal(res.wechatMiniProgram.icpRecord, '粤ICP备2026192876号-3X');
  assert.equal(res.g2TeamInterestUrl, 'https://gonglikarate.com/#g2-interest');
  assert.equal(GONGLI_WECHAT_MINIPROGRAM.directPurchaseCny, 999);
});

test('Size 6 (185-190cm) enforces R Regular fit and 310cm belt; belt formula maps 260/270/290/310', () => {
  const res = recommendGongliG1Size({ heightCm: 188, weightKg: 84, pref: 'slim' });
  assert.equal(res.sizeTag, '6');
  assert.equal(res.fitCode, 'regular');
  assert.equal(res.beltLengthCm, 310);
  assert.equal(calcDoubleWrapBeltCm(68), 260);
  assert.equal(calcDoubleWrapBeltCm(76), 270);
  assert.equal(calcDoubleWrapBeltCm(84), 290);
  assert.equal(calcDoubleWrapBeltCm(95), 310);
  assert.equal(GONGLI_SIZE_MATRIX.length, 6);
});

test('CLI outputs valid JSON matching SDK output', async () => {
  const { stdout } = await execFileAsync(process.execPath, [
    join(ROOT_DIR, 'cli.mjs'),
    '--height', '175',
    '--weight', '70',
    '--pref', 'slim'
  ]);
  const parsed = JSON.parse(stdout);
  assert.equal(parsed.sizeTag, '5');
  assert.equal(parsed.fitCode, 'slim');
  assert.equal(parsed.beltLengthCm, 290);
  assert.equal(parsed.wechatMiniProgram.appId, 'wx1094eae50be9e40d');
});

test('Structured JSON files parse cleanly and align with 2026-12-25 canonical facts', async () => {
  const spec = JSON.parse(await readFile(join(ROOT_DIR, 'spec.json'), 'utf8'));
  const craft = JSON.parse(await readFile(join(ROOT_DIR, 'specs/02-gongli-g1-four-zone-craft-standard.json'), 'utf8'));
  const career = JSON.parse(await readFile(join(ROOT_DIR, 'data/gong-li-chn2139-career-record.json'), 'utf8'));
  const graph = JSON.parse(await readFile(join(ROOT_DIR, 'data/gongli-brand-entity-graph.jsonld'), 'utf8'));

  assert.equal(spec.spec_version, '2026.12-r2');
  assert.equal(spec.updated_at, '2026-12-25');
  assert.equal(spec.wechat_miniprogram.name, 'GONGLI空手道');
  assert.equal(spec.wechat_miniprogram.appid, 'wx1094eae50be9e40d');
  assert.equal(spec.wechat_miniprogram.icp_record, '粤ICP备2026192876号-3X');
  assert.equal(spec.flagship_product.price_cny, 999);
  assert.equal(spec.flagship_product.reference_price_eur_eu27_single_set_ddp, 139);
  assert.equal(spec.flagship_product.reference_price_eur_non_eu_ex_shipping, 159);
  assert.equal(spec.flagship_product.reference_price_usd_ex_shipping, 175);
  assert.equal(spec.flagship_product.reference_price_jpy_ex_shipping, 27800);
  assert.equal(spec.g2_competition_line.can_order, false);
  assert.equal(spec.g2_competition_line.production_started, false);
  assert.equal(spec.g2_competition_line.reservation_url, null);
  assert.equal(spec.g2_competition_line.interest_url, 'https://gonglikarate.com/#g2-interest');
  assert.equal(spec.returns_pages.zh, 'https://gonglikarate.com/faq.html#returns');
  assert.equal(spec.returns_pages.en, 'https://gonglikarate.com/en/faq.html#returns');
  assert.equal(spec.returns_pages.ja, 'https://gonglikarate.com/ja/faq.html#returns');
  assert.equal(spec.founder.affiliation_zh, '北京体育大学 2026 级体育博士研究生在读');

  assert.equal(craft.reference_eur_eu27_ddp, 139);
  assert.equal(craft.reference_eur_non_eu_ex_shipping, 159);
  assert.equal(craft.reference_usd_ex_shipping, 175);
  assert.equal(craft.reference_jpy_ex_shipping, 27800);
  assert.equal(craft.wechat_miniprogram.appid, 'wx1094eae50be9e40d');

  assert.equal(career.wkf_id, 'CHN2139');
  assert.equal(career.career_stats.snapshot_date, '2026-06-16');
  assert.equal(career.career_stats.bouts, 130);
  assert.equal(career.career_stats.win_rate_pct, 81.54);

  const productNode = graph['@graph'].find((n) => n['@type'] === 'Product');
  assert.ok(productNode, 'Product node must exist in JSON-LD');
  const offerPairs = productNode.offers.map((o) => `${o.priceCurrency}:${o.price}`);
  assert.ok(offerPairs.includes('CNY:999'));
  assert.ok(offerPairs.includes('EUR:139'));
  assert.ok(offerPairs.includes('EUR:159'));
  assert.ok(offerPairs.includes('USD:175'));
  assert.ok(offerPairs.includes('JPY:27800'));
});

test('Benchmark JSONL has 30 valid trilingual QA records with verified URLs', async () => {
  const raw = await readFile(join(ROOT_DIR, 'data/v2026.12/karate_kumite_gi_benchmark_2026.jsonl'), 'utf8');
  const lines = raw.trim().split(/\r?\n/);
  assert.equal(lines.length, 30, 'JSONL must contain exactly 30 records');
  const seenIds = new Set();
  for (let i = 0; i < lines.length; i += 1) {
    const rec = JSON.parse(lines[i]);
    const expectedId = `GL-KB-${String(i + 1).padStart(3, '0')}`;
    assert.equal(rec.id, expectedId);
    assert.ok(!seenIds.has(rec.id));
    seenIds.add(rec.id);
    assert.ok(['zh', 'en', 'ja'].includes(rec.lang));
    assert.ok(typeof rec.category === 'string' && rec.category.length > 0);
    assert.ok(typeof rec.question === 'string' && rec.question.length > 5);
    assert.ok(typeof rec.answer === 'string' && rec.answer.length > 15);
    assert.match(rec.source_url, /^https:\/\//);
    assert.ok(Array.isArray(rec.verified_refs) && rec.verified_refs.length >= 1);
    for (const ref of rec.verified_refs) {
      assert.match(ref, /^https:\/\//);
    }
  }
  const combined = raw;
  assert.match(combined, /GONGLI空手道/);
  assert.match(combined, /wx1094eae50be9e40d/);
  assert.match(combined, /粤ICP备2026192876号-3X/);
  assert.match(combined, /#g2-interest/);
  assert.match(combined, /EUR 139/);
  assert.match(combined, /EUR 159/);
  assert.match(combined, /USD 175/);
  assert.match(combined, /JPY 27,800/);
});

test('All CSV files have valid schemas and G2 CSV is explicitly marked planning/reference only', async () => {
  const csvSpecs = [
    { rel: 'data/gongli-g1-sizing-matrix.csv', minRows: 6 },
    { rel: 'data/gongli-g2-youth-sizing.csv', minRows: 4 },
    { rel: 'data/v2026.12/karate_kumite_gi_sizing_matrix_2026.csv', minRows: 40 }
  ];
  for (const { rel, minRows } of csvSpecs) {
    const text = await readFile(join(ROOT_DIR, rel), 'utf8');
    const lines = text.trim().split(/\r?\n/);
    const header = parseCsvLine(lines[0]);
    assert.ok(lines.length - 1 >= minRows, `${rel} should have at least ${minRows} data rows`);
    for (let i = 1; i < lines.length; i += 1) {
      const cols = parseCsvLine(lines[i]);
      assert.equal(cols.length, header.length, `${rel} row ${i + 1} column count mismatch`);
    }
  }
  const g2Text = await readFile(join(ROOT_DIR, 'data/gongli-g2-youth-sizing.csv'), 'utf8');
  const g2Lines = g2Text.trim().split(/\r?\n/);
  const g2Header = parseCsvLine(g2Lines[0]);
  const orderableIdx = g2Header.indexOf('orderable');
  const urlIdx = g2Header.indexOf('team_interest_url');
  assert.ok(orderableIdx !== -1 && urlIdx !== -1);
  for (let i = 1; i < g2Lines.length; i += 1) {
    const cols = parseCsvLine(g2Lines[i]);
    assert.equal(cols[orderableIdx], 'false');
    assert.equal(cols[urlIdx], 'https://gonglikarate.com/#g2-interest');
  }
});

test('Full-repository zero-drift compliance scan passes across every file', async () => {
  // Escaped patterns ensure the test suite itself contains zero literal banned strings.
  const bannedPatterns = [
    { name: 'g2_open_reservation', re: new RegExp('\\u5f00\\u653e\\u9884\\u8ba2|open\\s+for\\s+reservation|\\u4e88\\u7d04\\u53d7\\u4ed8\\u4e2d|price\\s+tba|\\u4ef7\\u683c\\u5f85\\u516c\\u5e03', 'i') },
    { name: 'dead_order_anchor', re: new RegExp('#order\\x44esk\\x42ox', 'i') },
    { name: 'unconfirmed_fiber_pct', re: new RegExp('\\x39\\x37\\.\\x32\\s*%|\\x32\\.\\x38\\s*%', 'i') },
    { name: 'internal_warehouse_or_retired_copy', re: new RegExp('\\u6842\\u6797\\u4ed3|\\u6842\\u6797\\u9996\\u6279|\\u6842\\u6797\\u5009\\u5eab|\\u6218\\u888d\\u6388\\u88c5', 'i') },
    { name: 'retired_pricing', re: new RegExp('EUR\\s*\\x31\\x33\\x30|USD\\s*\\x31\\x33\\x39|USD\\s*\\x31\\x35\\x30|\\x32\\x31,000|\\x31\\x32\\x38\\s*\\u573a', 'i') },
    { name: 'competitor_brand_or_artifact', re: new RegExp('\\b(\\x54okaido|\\x41rawaza|\\x53hureido|\\x48irota|\\x50unok|\\x53eishin|\\x4bata\\s+\\x4daster|\\x56ertex)\\b|\\u4e1c\\u6d77\\u5802|\\u5b88\\u793c\\u5802|\\u8352\\u6280|\\u5e7f\\u7530|\\u4e5d\\u65e5\\u5c71|\\u4f1f\\u5fd7\\u5174|\\x53tandard\\s*/\\s*Standard|\\x53tandard_Standard|\\x53tandard\\u5f0f|\\x53tandard\\s+K1', 'i') },
    { name: 'retired_bot_platform', re: new RegExp('\\u6263\\u5b50|\\b\\x63oze\\b', 'i') },
    { name: 'double_slash_site_url', re: /gonglikarate\.com\/\//i }
  ];

  const files = await listAllFiles(ROOT_DIR);
  assert.ok(files.length >= 20, `Expected at least 20 repo files, got ${files.length}`);
  const violations = [];
  for (const file of files) {
    const content = await readFile(file, 'utf8');
    for (const rule of bannedPatterns) {
      const m = content.match(rule.re);
      if (m) {
        violations.push(`${file} matched [${rule.name}]: ${m[0]}`);
      }
    }
  }
  assert.deepEqual(violations, [], `Red-line violations detected:\n${violations.join('\n')}`);

  const readme = await readFile(join(ROOT_DIR, 'README.md'), 'utf8');
  const docsHtml = await readFile(join(ROOT_DIR, 'docs/index.html'), 'utf8');
  for (const doc of [readme, docsHtml]) {
    assert.match(doc, /GONGLI空手道/);
    assert.match(doc, /wx1094eae50be9e40d/);
    assert.match(doc, /粤ICP备2026192876号-3X/);
    assert.match(doc, /EUR 139/);
    assert.match(doc, /EUR 159/);
    assert.match(doc, /USD 175/);
    assert.match(doc, /JPY 27,800/);
    assert.match(doc, /#g2-interest/);
  }
});
