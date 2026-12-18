import { randomBytes } from "node:crypto";
import { connectDB } from "@/lib/db";
import User from "@/lib/models/User";
import Order from "@/lib/models/Order";
import { getUser } from "@/lib/auth";
import { cf } from "@/lib/cashfree";
import { getProgram } from "@/data/programs";

export async function POST(req) {
  const user = await getUser();
  if (!user) return Response.json({ error: "Please log in." }, { status: 401 });

  const { course, phone } = await req.json().catch(() => ({}));
  const program = getProgram(course);
  // Price comes from our data only, never from the request.
  if (!program || program.comingSoon || !(program.price > 0))
    return Response.json({ error: "This course is not available for enrollment." }, { status: 400 });
  if (await Order.exists({ user: user._id, course, status: "PAID" }))
    return Response.json({ error: "You are already enrolled in this course." }, { status: 409 });

  const digits = String(phone || user.phone || "").replace(/\D/g, "").slice(-10);
  if (digits.length !== 10) return Response.json({ error: "A valid 10-digit phone number is required." }, { status: 400 });
  if (digits !== user.phone) await User.updateOne({ _id: user._id }, { phone: digits });

  const orderId = `ord_${randomBytes(10).toString("hex")}`;
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(req.url).origin;
  try {
    const remote = await cf("/links", {
      link_id: orderId,
      link_amount: program.price,
      link_currency: "INR",
      link_purpose: program.title,
      customer_details: { customer_name: user.name, customer_email: user.email, customer_phone: digits },
      link_notify: { send_sms: false, send_email: false }, // we redirect the user ourselves
      link_meta: {
        return_url: `${site}/checkout/status?order_id=${orderId}`,
        // Cashfree only accepts an https notify_url, so local dev relies on the return page.
        ...(site.startsWith("https") && { notify_url: `${site}/api/payments/webhook` }),
      },
    });
    await connectDB();
    await Order.create({ user: user._id, course, amount: program.price, orderId });
    return Response.json({ orderId, url: remote.link_url });
  } catch (e) {
    console.error("create-order failed:", e.message);
    return Response.json({ error: "Could not start payment. Please try again." }, { status: 502 });
  }
}
