const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Excel のシリアル値 (1900 年日付システム) を日付 (UTC の 0 時) に変換する
 * @param {number} serial シリアル値 (1 = 1900-01-01)
 * @returns {Date}
 */
export function excelSerialToDate(serial) {
  return new Date(Date.UTC(1900, 0, 1) + (serial - 1) * DAY_MS);
}

/** 日付を YYYY-MM-DD の文字列にする */
export const toIsoDate = (date) => date.toISOString().slice(0, 10);
