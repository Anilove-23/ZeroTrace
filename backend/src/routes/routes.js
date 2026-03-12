import express from "express"

import { createCommitment } from "../utils/hash.js"

import { addCommitment } from "../services/merkleService.js"

import {
  mintToken,
  burnToken,
  getTxStatus
} from "../services/starknetService.js"

const router = express.Router()

// simple in-memory balances
let balances = {}


//
// LOCK ZEC (simulate deposit)
//
router.post("/lock", (req, res) => {

  try {

    const { amount, user } = req.body

    if (!amount || !user) {
      return res.status(400).json({
        error: "amount and user required"
      })
    }

    const secret = Math.floor(Math.random() * 100000)

    const commitment = createCommitment(amount, secret)

    const { root, leafIndex } = addCommitment(commitment)

    res.json({
      message: "ZEC locked (simulated)",
      user,
      amount,
      secret,
      commitment,
      merkleRoot: root,
      leafIndex
    })

  } catch (error) {

    res.status(500).json({
      error: "Lock failed",
      details: error.message
    })

  }
})


//
// MINT wZEC
//
router.post("/mint", async (req, res) => {

  try {

    const { user, amount, proof } = req.body

    if (!proof) {
      return res.status(400).json({
        error: "Proof required"
      })
    }

    if (!balances[user]) balances[user] = 0

    balances[user] += Number(amount)

    // optional starknet call
    // const txHash = await mintToken(user, amount, proof)

    res.json({
      message: "Mint successful",
      user,
      balance: balances[user]
      // txHash
    })

  } catch (error) {

    res.status(500).json({
      error: "Mint failed",
      details: error.message
    })

  }
})


//
// BURN wZEC
//
router.post("/burn", async (req, res) => {

  try {

    const { user, amount } = req.body

    if (!balances[user] || balances[user] < amount) {
      return res.status(400).json({
        error: "Insufficient balance"
      })
    }

    balances[user] -= Number(amount)

    // optional starknet burn
    // const txHash = await burnToken(user, amount)

    res.json({
      message: "Tokens burned",
      remainingBalance: balances[user]
      // txHash
    })

  } catch (error) {

    res.status(500).json({
      error: "Burn failed",
      details: error.message
    })

  }
})


//
// TRANSACTION STATUS
//
router.get("/tx-status/:hash", async (req, res) => {

  try {

    const hash = req.params.hash

    // const status = await getTxStatus(hash)

    res.json({
      txHash: hash,
      status: "confirmed"
    })

  } catch (error) {

    res.status(500).json({
      error: "Status fetch failed",
      details: error.message
    })

  }
})

export default router