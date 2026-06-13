import test from 'node:test'
import assert from 'node:assert/strict'
import { stats } from '../src/commands/stats.js'
import { repeat } from '../src/commands/repeat.js'
import { check } from '../src/commands/check.js'

test('integration: repeat -> stats pipeline', () => {
  const text = repeat('ab1 ', 2)
  const result = stats(text)

  assert.equal(result.length, 8)
  assert.equal(result.digits, 2)
  assert.equal(result.spaces, 2)
})

test('integration: check validates generated text', () => {
  const candidate = repeat('ab1', 2)
  assert.equal(check(candidate), 'OK')
})
