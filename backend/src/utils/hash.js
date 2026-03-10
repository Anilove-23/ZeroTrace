import crypto from "crypto"

// create commitment hash
export function createCommitment(amount, secret) {

  const data = JSON.stringify({
    amount,
    secret
  })

  return crypto
    .createHash("sha256")
    .update(data)
    .digest("hex")
}