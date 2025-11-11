import crypto from "crypto";

export function verifyWebhookSignature(body: any, timestamp: string, signature: string, secret: string): boolean {
  const sig = signature.replace(/^sha256=/, "");
  const bodyStr = typeof body === "string" ? body : JSON.stringify(body);
  const hash = crypto.createHash("sha256").update(bodyStr).digest();
  const mac = crypto.createHmac("sha256", secret).update(timestamp).update(".").update(hash).digest("hex");
  try {
    return crypto.timingSafeEqual(Buffer.from(mac, "hex"), Buffer.from(sig, "hex"));
  } catch {
    return false;
  }
}


