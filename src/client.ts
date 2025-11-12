import { Connection, PublicKey, Transaction } from '@solana/web3.js';
import { createTransferCheckedInstruction, getAssociatedTokenAddressSync, getMint } from '@solana/spl-token';

export interface BuildPaymentHeaderParams {
  amount: number;           // USD amount (e.g., 1.50)
  mint: PublicKey;          // Token mint address
  recipient: PublicKey;     // Recipient wallet
  sender: PublicKey;        // Sender wallet (connected wallet)
  connection: Connection;   // Solana connection
  signTransaction: (tx: Transaction) => Promise<Transaction>; // Wallet sign function
}

/**
 * Build X-Payment header for x402 protocol
 * 
 * Creates a signed SPL token transfer transaction and encodes it as base64
 * for the X-Payment header. The transaction is NOT submitted to the blockchain -
 * the AGG router will extract it and handle settlement via optimal facilitator.
 * 
 * @param params - Payment parameters including amount, mint, wallets, connection
 * @returns Base64-encoded signed transaction for X-Payment header
 */
export async function buildPaymentHeader(
  params: BuildPaymentHeaderParams
): Promise<string> {
  const { amount, mint, recipient, sender, connection, signTransaction } = params;

  // Get mint info for decimals
  const mintInfo = await getMint(connection, mint);
  
  // Convert USD amount to token micro-units
  const amountLamports = BigInt(Math.floor(amount * Math.pow(10, mintInfo.decimals)));

  // Get associated token accounts
  const senderAta = getAssociatedTokenAddressSync(mint, sender);
  const recipientAta = getAssociatedTokenAddressSync(mint, recipient);

  // Create transfer instruction
  const transferIx = createTransferCheckedInstruction(
    senderAta,
    mint,
    recipientAta,
    sender,
    amountLamports,
    mintInfo.decimals
  );

  // Build transaction
  const { blockhash } = await connection.getLatestBlockhash();
  const tx = new Transaction().add(transferIx);
  tx.feePayer = sender;
  tx.recentBlockhash = blockhash;

  // Sign transaction (wallet will prompt user)
  const signedTx = await signTransaction(tx);

  // Serialize and encode to base64
  const serialized = signedTx.serialize({
    requireAllSignatures: false, // May not have all sigs yet
    verifySignatures: false,
  });

  return Buffer.from(serialized).toString('base64');
}

/**
 * Simplified version for browser wallet adapters
 */
export async function buildPaymentHeaderFromWallet(
  amount: number,
  mint: PublicKey,
  recipient: PublicKey,
  wallet: {
    publicKey: PublicKey;
    signTransaction: (tx: Transaction) => Promise<Transaction>;
  },
  connection: Connection
): Promise<string> {
  return buildPaymentHeader({
    amount,
    mint,
    recipient,
    sender: wallet.publicKey,
    connection,
    signTransaction: wallet.signTransaction,
  });
}

