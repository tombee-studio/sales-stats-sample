import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sum, mean, median, stdDev, groupSum } from '../src/stats.mjs';

test('sum / mean', () => {
  assert.equal(sum([1, 2, 3]), 6);
  assert.equal(mean([2, 4, 9]), 5);
  assert.throws(() => mean([]), RangeError);
});

test('median (奇数個)', () => {
  assert.equal(median([3, 1, 2]), 2);
  assert.equal(median([7]), 7);
});

test('stdDev', () => {
  assert.equal(stdDev([5, 5, 5]), 0);
});

test('groupSum', () => {
  const totals = groupSum([{ k: 'a', v: 1 }, { k: 'b', v: 2 }, { k: 'a', v: 3 }], (r) => r.k, (r) => r.v);
  assert.deepEqual([...totals], [['a', 4], ['b', 2]]);
});
