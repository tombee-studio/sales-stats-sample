/**
 * CSV を「1 行目を見出しとするオブジェクトの配列」にする
 * @param {string} text CSV の内容
 * @returns {Array<Record<string, string>>}
 */
export function parseCsv(text) {
  const lines = text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .filter((line) => line.length > 0);
  const [header = [], ...rows] = lines.map((line) => line.split(','));
  return rows.map((cells) => Object.fromEntries(header.map((name, i) => [name, cells[i] ?? ''])));
}
