import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadSales } from '../src/sales.mjs';
import { summarize, formatTable } from '../src/report.mjs';
import { sum } from '../src/stats.mjs';

const sales = loadSales();

test('地域別の合計は全体の合計と一致する', () => {
  const summary = summarize(sales, 'region');
  assert.equal(summary.label, '地域');
  assert.equal(sum(summary.rows.map((row) => row.amount)), sum(sales.map((sale) => sale.amount)));
  assert.ok(summary.rows.some((row) => row.key === '関東'));
});

test('未対応の集計単位はエラー', () => {
  assert.throws(() => summarize(sales, 'weekday'), /未対応の集計単位/);
});

test('formatTable', () => {
  assert.equal(formatTable({ label: '地域', rows: [{ key: '関東', amount: 100 }] }), '地域\t売上金額\n関東\t100');
});
