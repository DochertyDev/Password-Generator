const test = require('node:test');
const assert = require('node:assert/strict');
const { phrase, characters, classes, randomBelow, words } = require('../generator.js');

test('the original dictionary is distinct and alphabetic', () => {
  assert.equal(words.length, 605);
  assert.equal(new Set(words).size, words.length);
  assert.ok(words.every(word => /^[a-z]+$/.test(word)));
});

test('incomplete high bucket is rejected', () => {
  const values = [0xffffffff, 89];
  const source = { getRandomValues(array) { array[0] = values.shift(); } };
  assert.equal(randomBelow(90, source), 89);
  assert.equal(values.length, 0);
});

test('all original phrase options and endpoints', () => {
  for (const count of [1, 5, 10]) {
    for (let flags = 0; flags < 8; flags++) {
      const result = phrase({ count, separator: '~', digits: flags & 1,
        symbols: flags & 2, capitalize: flags & 4 });
      const parts = result.split('~');
      assert.equal(parts.length, count);
      for (let part of parts) {
        if (flags & 2) {
          assert.ok(classes.symbols.includes(part.slice(-1)));
          part = part.slice(0, -1);
        }
        if (flags & 1) {
          assert.match(part, /[1-9][0-9]$/);
          part = part.slice(0, -2);
        }
        assert.match(part, flags & 4 ? /^[A-Z][a-z]+$/ : /^[a-z]+$/);
        assert.ok(words.includes(part.toLowerCase()));
      }
    }
  }
});

test('every nonempty policy includes all and only required classes', () => {
  const names = Object.keys(classes);
  assert.equal(names.length, 4);
  for (let mask = 1; mask < 16; mask++) {
    const selected = names.filter((_, i) => mask & (1 << i));
    for (const length of [8, 16, 20, 32, 128]) {
      const result = characters(length, selected);
      assert.equal(result.length, length);
      for (const name of names) {
        assert.equal([...result].some(c => classes[name].includes(c)), selected.includes(name));
      }
    }
  }
});

test('reject invalid bounds, separators and policies', () => {
  for (const count of [0, 1.2, 11, NaN, Infinity]) assert.throws(() => phrase({ count, separator: '_' }));
  for (const separator of ['', 'ab', '\n']) assert.throws(() => phrase({count: 5, separator}));
  for (const n of [7, 129, 8.5, NaN, Infinity]) assert.throws(() => characters(n, ['digits']));
  for (const names of [[], ['bad'], ['digits', 'digits']]) assert.throws(() => characters(20, names));
});
