/**
 * Basic Express.js API with pay-per-request using AGG
 * 
 * Users pay $0.10 USDC per request to access premium data
 */

import express from 'express';
import { AggClient } from '@555x402/agg';
import { PublicKey } from '@solana/web3.js';

const app = express();
const agg = new AggClient(process.env.AGG_API_KEY!);

const USDC_MINT = new PublicKey('EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v');
const TREASURY = new PublicKey(process.env.TREASURY_WALLET!);

app.get('/api/data/premium', async (req, res) => {
  const paymentHeader = req.headers['x-payment'] as string;
  
  // No payment header - return 402 with price info
  if (!paymentHeader) {
    return res.status(402).json({
      error: 'Payment required',
      price: {
        amount: 0.10,
        asset: 'USDC',
        mint: USDC_MINT.toString()
      },
      recipient: TREASURY.toString()
    });
  }
  
  // Verify and settle payment
  try {
    const result = await agg.verifyAndSettle(paymentHeader, {
      amount: 0.10,
      mint: USDC_MINT,
      recipient: TREASURY
    });
    
    console.log(`Payment ${result.id} settled via ${result.facilitator}`);
    
    // Payment verified - serve premium content
    res.json({
      data: {
        temperature: 72.5,
        humidity: 45,
        forecast: 'Sunny'
      },
      paymentId: result.id
    });
  } catch (error: any) {
    console.error('Payment verification failed:', error.message);
    
    res.status(402).json({
      error: 'Payment verification failed',
      details: error.message
    });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Try: curl -H "X-Payment: <header>" http://localhost:${PORT}/api/data/premium`);
});

