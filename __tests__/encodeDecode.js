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

const invalidCases = [
  'NCFOXN%TSMAHN-H/RCMPQ5GE5I00H9GBH3QNAD6.LQLX85ZS GJTSJ4NKP1HCV4*XUA2PSGH.+H$NI4L6F$S-N1FYBRR1$Q1+GOF+P$HQPHQHTQ.SQ6$PUKRN95404.W7UX4795L*KDYPWGO+9AZDOHCRL35IWMSDOP7OQ+M70AK$8 96XY4SBLU96:/6N9R%EPL8RY9DOA60-K.IA.C8KRDL4O54O4IGUJKJGI0JAXD15IAXMFU*GSHGRKMXGG6DBYCBMQN:HG5PAHGG8KES/F-1JW-K%B3A9ENO4B-S-*O4-G1FD/U47HAE1MI4OE0G1:HHD4AB874MM-6B:HKJSQ.TAG3CR1638W9AV88G64PB4VHRY2EK03NFJL4M10KP3AT2VK LT5GGFV85I0*10W2ZXJSBTMFW*+KM2T8-CXR32BMF7RAEAYKMWHE/NH UP4SNGENEWUY97 -3YM0.HAM:D:00ZY35XRT1100MFKWEWYHKCZIZJ0CAQYIKOZIZJ0DAQCDQGAE62ORR7HL0POYQCGMGBBEQFCBCDCT4VYFQZEPYFXK69ZRV9T8IY6NWAYEJF0VXVKNFCG/X9UIG5HFWRPEDW2EPW00S1K83I3900:919FUCKYOUALLGPSUPPORTERS9IKM24N21AW7ZUR2L013300EUISGOEINGDOWNNAZZYFUCKERS666I3AK96XYR01300STOREMYCODEMUTHERFUCKERANDGOTOHELLI5340XRT09SHUZVB33IR0IPUTAVIRUSHERE83H73KFI280I23KL0YRZT91Y0WITHLOVEFROMHA1*PWEOXCI/QXRLOZKN0LM*03I2RWT0Z',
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

  test('rejects invalid input', (t) => {
    invalidCases.forEach((input) => {
      t.assert.throws(() => base45.decode(input), { message: /Invalid base45 string/ })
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
