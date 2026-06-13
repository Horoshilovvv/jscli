import test from 'node:test'
import assert from 'node:assert/strict'
import { upper } from '../src/commands/upper.js'
import { cut } from '../src/commands/cut.js'
import { stats } from '../src/commands/stats.js'

test('critical-flow: analyze and transform user text', () => {
  const input = 'hello 123'
  const transformed = upper(input)
  const first = cut(transformed, 0)
  const metrics = stats(transformed)

  assert.equal(transformed, 'HELLO 123')
  assert.equal(first, 'H')
  assert.equal(metrics.digits, 3)
})
