import { MerkleTree } from "merkletreejs"
import keccak256 from "keccak256"

let leaves = []
let tree = null

// add commitment to merkle tree
export function addCommitment(commitment) {

  const leaf = keccak256(commitment)

  leaves.push(leaf)

  tree = new MerkleTree(leaves, keccak256, {
    sortPairs: true
  })

  return {
    root: tree.getRoot().toString("hex"),
    leafIndex: leaves.length - 1
  }
}

// get current merkle root
export function getMerkleRoot() {

  if (!tree) return null

  return tree.getRoot().toString("hex")
}

// get proof for a commitment
export function getMerkleProof(commitment) {

  const leaf = keccak256(commitment)

  const proof = tree.getProof(leaf)

  return proof.map(p => p.data.toString("hex"))
}