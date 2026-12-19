#!/usr/bin/env node
import { loadSales } from './sales.mjs';
import { summarize, formatTable, SUMMARY_UNITS } from './report.mjs';
import { loadVisitors, visitorStats } from './visitors.mjs';

const USAGE = `使い方:
  node src/cli.mjs summary --by <${SUMMARY_UNITS.join('|')}>   売上金額の集計
  node src/cli.mjs visitors                     支店ごとの来店者数の統計`;

function option(args, name, fallback) {
  const index = args.indexOf(`--${name}`);
  return index >= 0 ? args[index + 1] : fallback;
}

const [command, ...args] = process.argv.slice(2);
try {
  if (command === 'summary') {
    console.log(formatTable(summarize(loadSales(), option(args, 'by', 'region'))));
  } else if (command === 'visitors') {
    console.log('支店コード\t日数\t平均\t中央値\t標準偏差');
    for (const row of visitorStats(loadVisitors())) {
      console.log([row.branchCode, row.days, row.mean.toFixed(1), row.median.toFixed(1), row.stdDev.toFixed(1)].join('\t'));
    }
  } else {
    console.log(USAGE);
    process.exitCode = command ? 1 : 0;
  }
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
}
