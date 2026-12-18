import { createHmac, timingSafeEqual } from "node:crypto";
import { settle } from "@/lib/cashfree";

export async function POST(req) {
  const raw = await req.text();
  const expected = createHmac("sha256", process.env.CASHFREE_SECRET_KEY)
    .update(req.headers.get("x-webhook-timestamp") + raw)
    .digest("base64");
  const got = req.headers.get("x-webhook-signature") ?? "";
  if (got.length !== expected.length || !timingSafeEqual(Buffer.from(got), Buffer.from(expected)))
    return new Response("bad signature", { status: 401 });

  // Cashfree may send JSON or form-encoded; either way we only read the link id and re-check with Cashfree.
  let body;
  try { body = JSON.parse(raw); } catch { body = Object.fromEntries(new URLSearchParams(raw)); }
  const linkId = body.data?.link_id ?? body.link_id;
  if (linkId) await settle(linkId); // body is never trusted for payment status
  return new Response("ok");
}
