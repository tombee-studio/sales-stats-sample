import { readFileSync } from 'node:fs';
import { readZipEntries } from './zip.mjs';

const decode = (text) =>
  text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&');

const attributes = (text) => Object.fromEntries([...text.matchAll(/([\w:]+)="([^"]*)"/g)].map((m) => [m[1], decode(m[2])]));

const columnIndex = (ref) => [...ref.replace(/\d+$/, '')].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0) - 1;

/**
 * xlsx のブックを読み込み、シートごとに「1 行目を見出しとするオブジェクトの配列」を返す。
 * 日付のセルは Excel のシリアル値 (数値) のまま返す (変換は dates.mjs)。
 * @param {string | URL} path xlsx ファイルのパス
 * @returns {Record<string, Array<Record<string, string | number>>>}
 */
export function readWorkbook(path) {
  const entries = readZipEntries(readFileSync(path));
  const text = (name) => entries.get(name)?.toString('utf8') ?? '';

  const sharedStrings = [...text('xl/sharedStrings.xml').matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) =>
    decode([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((t) => t[1]).join(''))
  );
  const targets = new Map(
    [...text('xl/_rels/workbook.xml.rels').matchAll(/<Relationship\b([^>]*)\/?>/g)].map((m) => {
      const attr = attributes(m[1]);
      return [attr.Id, attr.Target];
    })
  );

  const book = {};
  for (const m of text('xl/workbook.xml').matchAll(/<sheet\b([^>]*)\/?>/g)) {
    const attr = attributes(m[1]);
    const target = targets.get(attr['r:id']);
    book[attr.name] = toObjects(readRows(text(`xl/${target.replace(/^\/?xl\//, '')}`), sharedStrings));
  }
  return book;
}

function readRows(xml, sharedStrings) {
  return [...xml.matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)].map((row) => {
    const cells = [];
    for (const cell of row[1].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const attr = attributes(cell[1]);
      const body = cell[2] ?? '';
      const value = body.match(/<v>([\s\S]*?)<\/v>/)?.[1];
      let parsed;
      if (attr.t === 's') parsed = sharedStrings[Number(value)];
      else if (attr.t === 'inlineStr') parsed = decode(body.match(/<t[^>]*>([\s\S]*?)<\/t>/)?.[1] ?? '');
      else if (attr.t === 'str' || attr.t === 'b') parsed = value === undefined ? '' : decode(value);
      else parsed = value === undefined ? '' : Number(value);
      cells[columnIndex(attr.r)] = parsed;
    }
    return cells;
  });
}

function toObjects(rows) {
  const [header = [], ...body] = rows;
  return body.map((cells) => Object.fromEntries(header.map((name, i) => [name, cells[i] ?? ''])));
}
