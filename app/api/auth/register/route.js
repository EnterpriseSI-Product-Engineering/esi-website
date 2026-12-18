import { connectDB } from "@/lib/db";
import User from "@/lib/models/User";
import { hashPassword, startSession, publicUser } from "@/lib/auth";

export async function POST(req) {
  const { name, email, phone, password } = await req.json().catch(() => ({}));
  if (!name?.trim() || !/^\S+@\S+\.\S+$/.test(email ?? "") || (password ?? "").length < 8)
    return Response.json({ error: "Name, a valid email and a password of 8+ characters are required." }, { status: 400 });
  if (phone && !/^\+?[\d\s-]{7,15}$/.test(phone))
    return Response.json({ error: "Invalid phone number." }, { status: 400 });

  await connectDB();
  try {
    const user = await User.create({ name, email, phone, password: await hashPassword(password) });
    await startSession(user);
    return Response.json({ user: publicUser(user) }, { status: 201 });
  } catch (e) {
    if (e.code === 11000) return Response.json({ error: "Email already registered." }, { status: 409 });
    throw e;
  }
}
