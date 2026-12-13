'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { assignBerth } = require('../src/berths');

const berths = [
  { id: 'B1', lengthM: 180, depthM: 9.5, free: false },
  { id: 'B2', lengthM: 220, depthM: 12.2, free: true },
  { id: 'B3', lengthM: 300, depthM: 13.7, free: true },
];

test('assigns the first free berth that fits', () => {
  assert.equal(assignBerth({ lengthM: 200, draftM: 11 }, berths), 'B2');
});

test('skips berths that are too shallow', () => {
  assert.equal(assignBerth({ lengthM: 200, draftM: 13 }, berths), 'B3');
});

test('returns null when nothing fits', () => {
  assert.equal(assignBerth({ lengthM: 350, draftM: 10 }, berths), null);
});
