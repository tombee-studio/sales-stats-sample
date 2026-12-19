import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCsv } from '../src/csv.mjs';

test('見出し行と値', () => {
  assert.deepEqual(parseCsv('a,b\n1,2\n3,\n'), [
    { a: '1', b: '2' },
    { a: '3', b: '' },
  ]);
});

test('CRLF の改行', () => {
  assert.deepEqual(parseCsv('a,b\r\n1,2\r\n'), [{ a: '1', b: '2' }]);
});
