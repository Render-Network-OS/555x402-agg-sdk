import axios from "axios";
import { PublicKey } from "@solana/web3.js";

export type Expected = { amount: number; mint: PublicKey; recipient: PublicKey };

export class AggClient {
  constructor(
    readonly apiKey: string,
    readonly apiBase = "https://agg.rendernet.work/pub/v1"
  ) {}

  async verifyAndSettle(paymentHeaderB64: string, expected: Expected) {
    const body = {
      paymentHeader: paymentHeaderB64,
      expected: {
        amount: expected.amount,
        mint: (expected.mint as any).toBase58 ? (expected.mint as any).toBase58() : expected.mint,
        recipient: (expected.recipient as any).toBase58 ? (expected.recipient as any).toBase58() : expected.recipient,
      },
    };
    const { data } = await axios.post(
      `${this.apiBase}/payments/verify`,
      body,
      { headers: { "X-API-Key": this.apiKey } }
    );
    return data;
  }

  async getStatus(id: string) {
    const { data } = await axios.get(`${this.apiBase}/payments/${id}`, {
      headers: { "X-API-Key": this.apiKey },
    });
    return data;
  }
}

// No client-side transaction build required: router handles settlement on-chain.

export const DEVNET_API_BASE = "https://agg.rendernet.work/pub/v1";
export function createAggDevnetClient(apiKey: string) {
  return new AggClient(apiKey, DEVNET_API_BASE);
}

export { verifyWebhookSignature } from "./webhook";
export { buildPaymentHeader, buildPaymentHeaderFromWallet } from "./client";
export type { BuildPaymentHeaderParams } from "./client";
