import { describe, test } from 'node:test'
import * as base45 from '../lib/base45.js'

const cases = [
  ['Hello!!', '%69 VD92EX0'],
  ['AB', 'BB8'],
  ['foo © bar 𝌆 baz', 'X.C82EIROA44GECH74C-J1/GUJCW2'],
  ['base-45', 'UJCLQE7W581'],
  ['ietf!', 'QED8WEX0'],
  [
    'The quick brown fox jumps over the lazy dog',
    '8UADZCKFEOEDJOD2KC54EM-DX.CH8FSKDQ$D.OE44E5$CS44+8DK44OEC3EFGVCD2'
  ]
]

const textEncoder = new TextEncoder()
const textDecoder = new TextDecoder()

describe('decoding', () => {
  test('all test cases', (t) => {
    cases.forEach(([expected, encoded]) => {
      const result = base45.decode(encoded)
      t.assert.strictEqual(textDecoder.decode(result), expected)
    })
  })

  test('first encode and then decode the test cases', (t) => {
    cases.forEach(([text]) => {
      const encoded = base45.encode(textEncoder.encode(text))
      const result = base45.decode(encoded)
      t.assert.strictEqual(textDecoder.decode(result), text)
    })
  })
})

describe('encoding', () => {
  test('all test cases', (t) => {
    cases.forEach(([text, encoded]) => {
      const result = base45.encode(textEncoder.encode(text))
      t.assert.strictEqual(result, encoded)
    })
  })
})
