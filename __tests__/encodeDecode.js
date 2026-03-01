const {describe, test} = require('node:test')
const {encode, decode} = require('../lib/base45')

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

describe('decoding', () => {
  test('all test cases', (t) => {
    cases.forEach(([expected, encoded]) => {
      const result = decode(encoded).toString('utf-8')
      t.assert.equal(result, expected)
    })
  })

  test('first encode and then decode the test cases', (t) => {
    cases.forEach(([text]) => {
      const encoded = encode(text)
      const result = decode(encoded).toString('utf-8')
      t.assert.equal(result, text)
    })
  })
})

describe('encoding', () => {
  test('all test cases', (t) => {
    cases.forEach(([text, encoded]) => {
      const result = encode(text)
      t.assert.equal(result, encoded)
    })
  })
})
