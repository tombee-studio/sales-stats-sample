import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readWorkbook } from '../src/xlsx.mjs';
import { SALES_WORKBOOK, loadBranches } from '../src/sales.mjs';

test('売上明細と支店マスタを読み込める', () => {
  const book = readWorkbook(SALES_WORKBOOK);
  assert.deepEqual(Object.keys(book), ['売上明細', '支店マスタ']);
  assert.ok(book['売上明細'].length > 700);
  assert.deepEqual(Object.keys(book['売上明細'][0]), ['日付', '支店コード', '商品名', '商品カテゴリ', '数量', '単価']);
  assert.equal(typeof book['売上明細'][0]['日付'], 'number');
});

test('支店マスタ', () => {
  const branches = loadBranches();
  assert.equal(branches.length, 11);
  assert.deepEqual(branches[2], { 支店コード: 'S03', 支店名: '東京本店', 地域: '関東' });
});
