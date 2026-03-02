import { encode, decode } from './index.js'
const text = 'foo © bar 𝌆 baz'

console.log(decode(encode(text)).toString())
