import { readWorkbook } from './xlsx.mjs';
import { excelSerialToDate, toIsoDate } from './dates.mjs';

export const SALES_WORKBOOK = new URL('../data/sales_2026.xlsx', import.meta.url);

/**
 * 売上明細 (data/sales_2026.xlsx) を読み込み、支店マスタの支店名・地域を付けて返す
 * @param {string | URL} path
 */
export function loadSales(path = SALES_WORKBOOK) {
  const book = readWorkbook(path);
  const branches = new Map(book['支店マスタ'].map((branch) => [branch['支店コード'], branch]));
  return book['売上明細'].map((row) => {
    const branch = branches.get(row['支店コード']);
    const quantity = Number(row['数量']);
    const unitPrice = Number(row['単価']);
    return {
      date: toIsoDate(excelSerialToDate(Number(row['日付']))),
      branchCode: row['支店コード'],
      branch: branch?.['支店名'] ?? '不明',
      region: branch?.['地域'] ?? '不明',
      product: row['商品名'],
      category: row['商品カテゴリ'],
      quantity,
      unitPrice,
      amount: quantity * unitPrice,
    };
  });
}

/** 支店マスタ */
export function loadBranches(path = SALES_WORKBOOK) {
  return readWorkbook(path)['支店マスタ'];
}
