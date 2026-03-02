const charset = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:'
const divmod = (x, y) => [Math.floor(x / y), x % y]

/**
 * Encode data into a base45-encoded string.
 * @param {Uint8Array} data
 */
export function encode(data) {
  let res = ''
  for (let i = 0; i < data.length; i = i + 2) {
    if (data.length - i > 1) {
      const x = (data[i] << 8) + data[i + 1]
      const [e, rest] = divmod(x, 45 * 45)
      const [d, c] = divmod(rest, 45)
      res += charset[c] + charset[d] + charset[e]
    } else {
      const [d, c] = divmod(data[i], 45)
      res += charset[c] + charset[d]
    }
  }
  return res
}

/**
 * Decode base45-encoded input.
 * @param {string} input
 */
export function decode(input) {
  const data = Array.from(input, (c) => charset.indexOf(c))
  const res = []
  for (let i = 0; i < data.length; i = i + 3) {
    if (data.length - i >= 3) {
      const x = data[i] + data[i + 1] * 45 + data[i + 2] * 45 * 45
      if (x > 0xFFFF) {
        throw new Error('Invalid base45 string')
      }
      res.push(...divmod(x, 256))
    } else {
      const x = data[i] + data[i + 1] * 45
      if (x > 0xFF) {
        throw new Error('Invalid base45 string')
      }
      res.push(x)
    }
  }
  return new Uint8Array(res)
}
