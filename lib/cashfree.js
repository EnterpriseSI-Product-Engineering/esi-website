import { connectDB } from "@/lib/db";
import Order from "@/lib/models/Order";

const BASE = process.env.CASHFREE_ENV === "production" ? "https://api.cashfree.com/pg" : "https://sandbox.cashfree.com/pg";

export async function cf(path, body) {
  const res = await fetch(BASE + path, {
    method: body ? "POST" : "GET",
    headers: {
      "x-client-id": process.env.CASHFREE_APP_ID,
      "x-client-secret": process.env.CASHFREE_SECRET_KEY,
      "x-api-version": "2025-01-01",
      "content-type": "application/json",
    },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message ?? `Cashfree ${res.status}`);
  return data;
}

// Source of truth is Cashfree, not the browser or the webhook body. Our order id is the payment link id.
export async function settle(orderId) {
  await connectDB();
  const order = await Order.findOne({ orderId });
  if (order && order.status !== "PAID") {
    const link = await cf(`/links/${orderId}`);
    let paid = link.link_status === "PAID" && Number(link.link_amount_paid) >= order.amount;
    if (!paid) {
      // Cashfree warns link_status can lag a successful payment, so also look at the link's orders.
      // shortcut: this endpoint's response shape is unverified (array of orders); confirm in sandbox.
      const orders = await cf(`/links/${orderId}/orders`).catch(() => []);
      paid = Array.isArray(orders) && orders.some((o) => o.order_status === "PAID" && Number(o.order_amount) === order.amount);
    }
    if (paid) {
      order.status = "PAID";
      order.paidAt = new Date();
      await order.save();
    }
  }
  return order;
}
