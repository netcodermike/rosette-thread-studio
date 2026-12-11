import assert from 'node:assert/strict';
import { endpoints } from './app.mjs';
assert.deepEqual(endpoints(5, 3), [0, 3, 1, 4, 2]);
assert.deepEqual(endpoints(4, 2), [0, 2, 0, 2]);
assert.equal(endpoints(180, 37)[17], 89);

assert.deepEqual(endpoints(5, -2, 1), [1, 4, 2, 0, 3]);
assert.deepEqual(endpoints(7, Number.MAX_SAFE_INTEGER), endpoints(7, Number.MAX_SAFE_INTEGER % 7));
assert.throws(() => endpoints(5.5, 3), RangeError);
