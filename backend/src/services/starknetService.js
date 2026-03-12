import { RpcProvider, Account, Contract } from "starknet"

const provider = new RpcProvider({
  nodeUrl: "https://starknet-sepolia.public.blastapi.io"
})

const ACCOUNT_ADDRESS = process.env.ACCOUNT_ADDRESS
const PRIVATE_KEY = process.env.PRIVATE_KEY
const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS

const account = new Account(
  provider,
  ACCOUNT_ADDRESS,
  PRIVATE_KEY
)

// mint function
export async function mintToken(user, amount, proof) {

  try {

    const tx = await account.execute({
      contractAddress: CONTRACT_ADDRESS,
      entrypoint: "verify_and_mint",
      calldata: [user, amount]
    })

    return tx.transaction_hash

  } catch (error) {

    console.error("Mint error:", error)

    throw error
  }
}

// burn function
export async function burnToken(user, amount) {

  try {

    const tx = await account.execute({
      contractAddress: CONTRACT_ADDRESS,
      entrypoint: "burn",
      calldata: [user, amount]
    })

    return tx.transaction_hash

  } catch (error) {

    console.error("Burn error:", error)

    throw error
  }
}

// check transaction status
export async function getTxStatus(hash) {

  return await provider.getTransactionReceipt(hash)

}