// Downloads the waitlist from Cloudflare D1 into waitlist.csv (opens in Excel).
// Uses your own `wrangler login`, so there is no public export URL.
//   npm run waitlist:csv          -> writes web/waitlist.csv
//   node scripts/waitlist-csv.mjs --test   -> runs the CSV escaping self-check
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import assert from 'node:assert';

// Quote every cell; neutralise spreadsheet formulas (=, +, -, @) so a crafted email can't run in Excel.
export const cell = (v) => {
  let s = String(v ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
};

if (process.argv.includes('--test')) {
  assert.equal(cell('a@b.com'), '"a@b.com"');
  assert.equal(cell('=HYPERLINK("x")@b.com'), '"\'=HYPERLINK(""x"")@b.com"');
  assert.equal(cell('@x.com'), '"\'@x.com"');
  console.log('csv escaping ok');
  process.exit(0);
}

const out = execFileSync('npx', ['--yes', 'wrangler@4', 'd1', 'execute', 'clientokay-waitlist', '--remote', '--json',
  '--command', 'SELECT email, created_at FROM waitlist ORDER BY created_at'], { encoding: 'utf8' });
const rows = JSON.parse(out)[0].results;
const csv = ['"email","signed_up_utc"', ...rows.map((r) => cell(r.email) + ',' + cell(r.created_at))].join('\r\n');
writeFileSync('waitlist.csv', '﻿' + csv + '\r\n'); // BOM so Excel reads UTF-8
console.log(`${rows.length} signups -> web/waitlist.csv`);
