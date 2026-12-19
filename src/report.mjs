import { groupSum } from './stats.mjs';

const KEYS = {
  region: { label: '地域', keyOf: (sale) => sale.region },
  month: { label: '月', keyOf: (sale) => sale.date.slice(0, 7) },
};

/** 集計できる単位 */
export const SUMMARY_UNITS = Object.keys(KEYS);

/**
 * 売上金額の集計
 * @param {ReturnType<typeof import('./sales.mjs').loadSales>} sales
 * @param {'region' | 'month'} by 集計の単位
 * @returns {{ label: string; rows: Array<{ key: string; amount: number }> }}
 */
export function summarize(sales, by) {
  const unit = KEYS[by];
  if (!unit) throw new Error(`未対応の集計単位です: ${by} (${SUMMARY_UNITS.join(' / ')})`);
  const rows = [...groupSum(sales, unit.keyOf, (sale) => sale.amount)]
    .map(([key, amount]) => ({ key, amount }))
    .sort((a, b) => a.key.localeCompare(b.key, 'ja'));
  return { label: unit.label, rows };
}

/** タブ区切りの表にする (1 行目は見出し) */
export function formatTable(summary) {
  return [`${summary.label}\t売上金額`, ...summary.rows.map((row) => `${row.key}\t${row.amount}`)].join('\n');
}
