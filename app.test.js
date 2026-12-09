
const test = require('node:test');
const assert = require('node:assert/strict');
const { sumar } = require('./app');

test('Sumar 2 + 3 debe dar 5', () => {
  assert.equal(sumar(2, 3), 5);
});

test('Sumar 4 + 6 debe dar 10', () => {
  assert.equal(sumar(4, 6), 15);
});
