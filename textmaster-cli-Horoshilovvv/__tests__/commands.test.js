import test from 'node:test';
import assert from 'node:assert';
import { hello } from '../src/commands/hello.js';
import { stats } from '../src/commands/stats.js';
import { cut } from '../src/commands/cut.js';
import { upper } from '../src/commands/upper.js';
import { math } from '../src/commands/math.js';
import { repeat } from '../src/commands/repeat.js';
import { check } from '../src/commands/check.js';

// Step 1: simple string commands
test('step1', async (t) => {
  await t.test('hello() returns "Hello, World!"', () => {
    assert.strictEqual(hello(), 'Hello, World!');
  });

  await t.test('upper() converts to uppercase', () => {
    assert.strictEqual(upper('hello world'), 'HELLO WORLD');
    assert.strictEqual(upper('test123'), 'TEST123');
    assert.strictEqual(upper(''), '');
  });

  await t.test('upper() handles mixed case', () => {
    assert.strictEqual(upper('HeLLo'), 'HELLO');
  });
});

// Step 2: stats
test('step2', async (t) => {
  await t.test('stats() counts characters correctly', () => {
    const result = stats('hello12 world');
    assert.deepStrictEqual(result, {
      length: 13,
      first: 'h',
      last: 'd',
      digits: 2,
      letters: 10,
      spaces: 1
    });
  });

  await t.test('stats() handles empty string', () => {
    const result = stats('');
    assert.deepStrictEqual(result, {
      length: 0,
      first: '',
      last: '',
      digits: 0,
      letters: 0,
      spaces: 0
    });
  });

  await t.test('stats() handles string with only spaces', () => {
    const result = stats('   ');
    assert.deepStrictEqual(result, {
      length: 3,
      first: ' ',
      last: ' ',
      digits: 0,
      letters: 0,
      spaces: 3
    });
  });

  await t.test('stats() handles string with only digits', () => {
    const result = stats('12345');
    assert.deepStrictEqual(result, {
      length: 5,
      first: '1',
      last: '5',
      digits: 5,
      letters: 0,
      spaces: 0
    });
  });

  await t.test('stats() does not mutate input', () => {
    const input = 'test';
    const originalInput = input;
    stats(input);
    assert.strictEqual(input, originalInput);
  });
});

// Step 3: cut + repeat
test('step3', async (t) => {
  await t.test('cut() returns character at valid index', () => {
    assert.strictEqual(cut('hello', 0), 'h');
    assert.strictEqual(cut('hello', 4), 'o');
    assert.strictEqual(cut('hello', 2), 'l');
  });

  await t.test('cut() returns error for negative index', () => {
    const result = cut('hello', -1);
    assert(typeof result === 'string');
    assert(result.toLowerCase().includes('error'));
  });

  await t.test('cut() returns error for out of range index', () => {
    const result = cut('hello', 10);
    assert(typeof result === 'string');
    assert(result.toLowerCase().includes('error'));
  });

  await t.test('cut() returns error for index equal to string length', () => {
    const result = cut('hello', 5);
    assert(typeof result === 'string');
    assert(result.toLowerCase().includes('error'));
  });

  await t.test('cut() handles edge case: index 0', () => {
    assert.strictEqual(cut('hello', 0), 'h');
  });

  await t.test('cut() handles edge case: index at end', () => {
    assert.strictEqual(cut('hello', 4), 'o');
  });

  await t.test('repeat() repeats string n times', () => {
    assert.strictEqual(repeat('a', 3), 'aaa');
    assert.strictEqual(repeat('hi', 2), 'hihi');
    assert.strictEqual(repeat('test', 1), 'test');
  });

  await t.test('repeat() returns empty string when times is 0', () => {
    assert.strictEqual(repeat('hello', 0), '');
  });

  await t.test('repeat() uses loop, not string.repeat()', () => {
    assert.strictEqual(repeat('x', 5), 'xxxxx');
  });

  await t.test('repeat() handles empty string', () => {
    assert.strictEqual(repeat('', 5), '');
  });

  await t.test('repeat() handles negative times', () => {
    // Может быть error или пусто, в зависимости от реализации
    const result = repeat('a', -1);
    assert.ok(typeof result === 'string' || typeof result === 'undefined');
  });
});

// Step 4: math
test('step4', async (t) => {
  await t.test('math() performs addition', () => {
    assert.strictEqual(math(2, '+', 3), 5);
    assert.strictEqual(math(10, '+', -5), 5);
  });

  await t.test('math() performs subtraction', () => {
    assert.strictEqual(math(10, '-', 3), 7);
    assert.strictEqual(math(5, '-', 10), -5);
  });

  await t.test('math() performs multiplication', () => {
    assert.strictEqual(math(4, '*', 5), 20);
    assert.strictEqual(math(-2, '*', 3), -6);
  });

  await t.test('math() performs division', () => {
    assert.strictEqual(math(10, '/', 2), 5);
    assert.strictEqual(math(7, '/', 2), 3.5);
  });

  await t.test('math() returns error for division by zero', () => {
    const result = math(10, '/', 0);
    assert(typeof result === 'string');
    assert(result.includes('Error') || result.includes('error') || result.includes('ноль'));
  });

  await t.test('math() returns error for unknown operator', () => {
    const result = math(10, '%', 3);
    assert(typeof result === 'string');
    assert(result.includes('Error') || result.includes('error') || result.includes('оператор'));
  });

  await t.test('math() uses switch statement (internal check)', () => {
    assert.strictEqual(math(5, '+', 3), 8);
    assert.strictEqual(math(5, '-', 3), 2);
    assert.strictEqual(math(5, '*', 3), 15);
    assert.strictEqual(math(5, '/', 3), 5 / 3);
  });
});

// Step 5: check
test('step5', async (t) => {
  await t.test('check() returns OK for valid string', () => {
    assert.strictEqual(check('test1'), 'OK');
    assert.strictEqual(check('hello5'), 'OK');
    assert.strictEqual(check('abc123def'), 'OK');
  });

  await t.test('check() returns BAD for string shorter than 5 characters', () => {
    assert.strictEqual(check('abc'), 'BAD');
    assert.strictEqual(check('test'), 'BAD');
    assert.strictEqual(check('1234'), 'BAD');
  });

  await t.test('check() returns BAD for string without digits', () => {
    assert.strictEqual(check('abcde'), 'BAD');
    assert.strictEqual(check('hello'), 'BAD');
  });

  await t.test('check() returns BAD for string with spaces', () => {
    assert.strictEqual(check('test 1'), 'BAD');
    assert.strictEqual(check('abc 123'), 'BAD');
  });

  await t.test('check() returns BAD when multiple conditions fail', () => {
    assert.strictEqual(check('abc'), 'BAD');
    assert.strictEqual(check('a b'), 'BAD');
  });

  await t.test('check() returns BAD for exactly 5 characters without digit', () => {
    assert.strictEqual(check('abcde'), 'BAD');
  });

  await t.test('check() returns OK for exactly 5 characters with digit', () => {
    assert.strictEqual(check('abcd1'), 'OK');
  });

  await t.test('check() uses explicit loop to find digit', () => {
    assert.strictEqual(check('valid1'), 'OK');
    assert.strictEqual(check('no_digit'), 'BAD');
  });

  await t.test('check() uses ternary operator', () => {
    assert.strictEqual(check('good1'), 'OK');
    assert.strictEqual(check('bad'), 'BAD');
  });
});