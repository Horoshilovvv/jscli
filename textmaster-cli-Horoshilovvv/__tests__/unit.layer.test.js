import test from 'node:test'
import assert from 'node:assert/strict'
import { hello } from '../src/commands/hello.js'
import { upper } from '../src/commands/upper.js'
import { math } from '../src/commands/math.js'

test('unit: hello returns greeting', () => {
  assert.equal(hello(), 'Hello, World!')
})

test('unit: upper converts string', () => {
  assert.equal(upper('Abc123'), 'ABC123')
})

test('unit: math basic operations', () => {
  assert.equal(math(2, '+', 3), 5)
  assert.equal(math(6, '*', 7), 42)
})
