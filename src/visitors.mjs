import { readFileSync } from 'node:fs';
import { parseCsv } from './csv.mjs';
import { mean, median, stdDev } from './stats.mjs';

export const VISITORS_CSV = new URL('../data/visitors_2026.csv', import.meta.url);

/** 来店者数 (data/visitors_2026.csv) を読み込む */
export function loadVisitors(path = VISITORS_CSV) {
  return parseCsv(readFileSync(path, 'utf8')).map((row) => ({
    date: row['日付'],
    branchCode: row['支店コード'],
    event: row['イベント'],
    visitors: Number(row['来店者数']),
    weather: row['天気'],
  }));
}

/** 支店ごとの来店者数の統計 (平均・中央値・標準偏差) */
export function visitorStats(records) {
  const byBranch = new Map();
  for (const record of records) {
    if (!byBranch.has(record.branchCode)) byBranch.set(record.branchCode, []);
    byBranch.get(record.branchCode).push(record.visitors);
  }
  return [...byBranch]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([branchCode, values]) => ({ branchCode, days: values.length, mean: mean(values), median: median(values), stdDev: stdDev(values) }));
}
