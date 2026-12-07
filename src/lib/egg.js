import { computeAddress, sha256 } from 'ethers'

export function deriveEgg(text) {
  const key = sha256(new TextEncoder().encode(text))
  return { key: key.slice(2), address: computeAddress(key) }
}
