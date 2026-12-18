import { getUser } from "@/lib/auth";
import { settle } from "@/lib/cashfree";

export async function GET(req) {
  const user = await getUser();
  if (!user) return Response.json({ error: "Please log in." }, { status: 401 });
  const order = await settle(new URL(req.url).searchParams.get("order_id") ?? "");
  if (!order || String(order.user) !== String(user._id)) return Response.json({ error: "Order not found." }, { status: 404 });
  return Response.json({ status: order.status, course: order.course });
}
