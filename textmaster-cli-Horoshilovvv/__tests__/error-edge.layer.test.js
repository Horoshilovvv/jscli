import test from 'node:test'
import assert from 'node:assert/strict'
import { math } from '../src/commands/math.js'
import { cut } from '../src/commands/cut.js'
import { check } from '../src/commands/check.js'

test('error-edge: division by zero returns error string', () => {
  const value = math(10, '/', 0)
  assert.equal(typeof value, 'string')
  assert.ok(value.toLowerCase().includes('error'))
})

test('error-edge: cut out of bounds returns error string', () => {
  const value = cut('abc', 99)
  assert.equal(typeof value, 'string')
  assert.ok(value.toLowerCase().includes('error'))
})

test('error-edge: invalid check candidate returns BAD', () => {
  assert.equal(check('ab c'), 'BAD')
})
