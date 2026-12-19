/** 合計 */
export function sum(values) {
  return values.reduce((total, value) => total + value, 0);
}

function requireValues(values) {
  if (!values.length) throw new RangeError('値がありません');
}

/** 平均 */
export function mean(values) {
  requireValues(values);
  return sum(values) / values.length;
}

/** 中央値 */
export function median(values) {
  requireValues(values);
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

/** 標準偏差 */
export function stdDev(values) {
  const m = mean(values);
  return Math.sqrt(sum(values.map((value) => (value - m) ** 2)) / values.length);
}

/**
 * キーごとの合計
 * @template T
 * @param {T[]} rows
 * @param {(row: T) => string} keyOf
 * @param {(row: T) => number} valueOf
 * @returns {Map<string, number>}
 */
export function groupSum(rows, keyOf, valueOf) {
  const totals = new Map();
  for (const row of rows) {
    const key = keyOf(row);
    totals.set(key, (totals.get(key) ?? 0) + valueOf(row));
  }
  return totals;
}
