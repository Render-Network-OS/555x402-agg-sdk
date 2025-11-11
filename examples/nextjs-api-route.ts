/**
 * Next.js App Router API Route with AGG payments
 * 
 * File: app/api/premium/route.ts
 */

import { AggClient } from '@555x402/agg';
import { PublicKey } from '@solana/web3.js';
import { NextRequest, NextResponse } from 'next/server';

const agg = new AggClient(process.env.AGG_API_KEY!);
const USDC_MINT = new PublicKey('EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v');
const TREASURY = new PublicKey(process.env.TREASURY_WALLET!);

export async function GET(request: NextRequest) {
  const paymentHeader = request.headers.get('x-payment');
  
  if (!paymentHeader) {
    return NextResponse.json(
      {
        error: 'Payment required',
        price: { amount: 0.50, asset: 'USDC' },
        recipient: TREASURY.toString()
      },
      { status: 402 }
    );
  }
  
  try {
    const payment = await agg.verifyAndSettle(paymentHeader, {
      amount: 0.50,
      mint: USDC_MINT,
      recipient: TREASURY
    });
    
    // Payment verified - return premium data
    return NextResponse.json({
      data: {
        insights: ['Market trend up 15%', 'Volume increasing'],
        timestamp: new Date().toISOString()
      },
      payment: {
        id: payment.id,
        status: payment.status,
        facilitator: payment.facilitator
      }
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Payment failed', details: error.message },
      { status: 402 }
    );
  }
}

export async function POST(request: NextRequest) {
  const paymentHeader = request.headers.get('x-payment');
  const body = await request.json();
  
  if (!paymentHeader) {
    return NextResponse.json(
      { error: 'Payment required', price: { amount: 1.00, asset: 'USDC' }},
      { status: 402 }
    );
  }
  
  try {
    await agg.verifyAndSettle(paymentHeader, {
      amount: 1.00,
      mint: USDC_MINT,
      recipient: TREASURY
    });
    
    // Process the paid request
    const result = await processExpensiveOperation(body);
    
    return NextResponse.json({ result });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 402 }
    );
  }
}

async function processExpensiveOperation(input: any) {
  // Your expensive operation (AI, compute, etc.)
  return { output: `Processed: ${JSON.stringify(input)}` };
}

