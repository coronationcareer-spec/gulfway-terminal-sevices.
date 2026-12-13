'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { cranesNeeded } = require('../src/cranes');

test('rounds up to whole cranes', () => {
  assert.equal(cranesNeeded(1250, 30, 12), 4);
});

test('zero containers needs zero cranes', () => {
  assert.equal(cranesNeeded(0, 30, 12), 0);
});

test('rejects invalid input', () => {
  assert.throws(() => cranesNeeded(100, 0, 12), RangeError);
});
