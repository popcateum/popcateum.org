import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { test } from 'node:test'
import { deriveEgg } from './egg.js'

// These checksummed addresses were produced by the original browser implementation.
const legacyAddresses = [
  ['', '0x41aD2bc63A2059f9b623533d87fe99887D794847'],
  ['Popcateum UI test', '0x78aF454b2b427700a68E3803A8bCb788B8ce5625'],
  ['팝캣 🐈', '0x24202f1CaA043FfcCde8eC1D745f5A8142AEE41c'],
  ['a\nb', '0x67426994C2d12a1d6722868415AbBB3244f01685']
]

test('phrases keep their original private keys and Popcateum addresses', () => {
  for (const [phrase, address] of legacyAddresses) {
    const key = createHash('sha256').update(phrase, 'utf8').digest('hex')
    assert.deepEqual(deriveEgg(phrase), { key, address })
  }
})
