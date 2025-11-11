/**
 * Express webhook handler for AGG payment status updates
 * 
 * Verifies HMAC signatures and processes payment events
 */

import express from 'express';
import { verifyWebhookSignature } from '@555x402/agg';

const app = express();

// Use raw body for signature verification
app.post('/webhooks/agg',
  express.raw({ type: 'application/json' }),
  async (req, res) => {
    const signature = req.headers['x-555-signature'] as string;
    const timestamp = req.headers['x-555-timestamp'] as string;
    const secret = process.env.WEBHOOK_SECRET!;
    
    // Verify signature
    const body = req.body.toString();
    if (!verifyWebhookSignature(body, timestamp, signature, secret)) {
      console.error('Invalid webhook signature');
      return res.status(401).send('Unauthorized');
    }
    
    // Verify timestamp (prevent replay attacks)
    const webhookTime = parseInt(timestamp);
    const now = Math.floor(Date.now() / 1000);
    if (Math.abs(now - webhookTime) > 300) { // 5 minute window
      console.error('Webhook timestamp too old');
      return res.status(401).send('Timestamp expired');
    }
    
    // Parse and process webhook
    const payload = JSON.parse(body);
    const { event, data } = payload;
    
    console.log(`Webhook received: ${event}`, data);
    
    try {
      switch (event) {
        case 'agg.payment.pending':
          await handlePendingPayment(data);
          break;
          
        case 'agg.payment.settled':
          await handleSettledPayment(data);
          break;
          
        case 'agg.payment.failed':
          await handleFailedPayment(data);
          break;
          
        default:
          console.log(`Unknown event type: ${event}`);
      }
      
      res.sendStatus(200);
    } catch (error: any) {
      console.error('Webhook processing error:', error);
      res.status(500).send('Processing failed');
    }
  }
);

async function handlePendingPayment(data: any) {
  console.log(`Payment ${data.id} pending confirmation...`);
  
  // Update database
  await db.payments.update({
    where: { id: data.id },
    data: { status: 'pending', updatedAt: new Date() }
  });
}

async function handleSettledPayment(data: any) {
  console.log(`Payment ${data.id} settled! Tx: ${data.txSignature}`);
  
  // Update database
  await db.payments.update({
    where: { id: data.id },
    data: { 
      status: 'settled',
      txSignature: data.txSignature,
      settledAt: new Date()
    }
  });
  
  // Send confirmation email
  await sendEmail({
    to: await getUserEmail(data.to),
    subject: 'Payment Received',
    body: `You received $${data.amount / 1000000} USDC from ${data.from}`
  });
  
  // Trigger fulfillment
  await fulfillOrder(data.id);
}

async function handleFailedPayment(data: any) {
  console.error(`Payment ${data.id} failed`);
  
  await db.payments.update({
    where: { id: data.id },
    data: { status: 'failed', updatedAt: new Date() }
  });
  
  // Notify user
  await sendEmail({
    to: await getUserEmail(data.from),
    subject: 'Payment Failed',
    body: 'Your payment could not be processed. Please try again.'
  });
}

// Mock functions (replace with your implementation)
const db = {
  payments: {
    update: async (params: any) => console.log('DB update:', params)
  }
};

async function sendEmail(params: any) {
  console.log('Email sent:', params);
}

async function getUserEmail(wallet: string): Promise<string> {
  return 'user@example.com';
}

async function fulfillOrder(paymentId: string) {
  console.log(`Fulfilling order for payment ${paymentId}`);
}

app.listen(3001, () => {
  console.log('Webhook server listening on port 3001');
});

