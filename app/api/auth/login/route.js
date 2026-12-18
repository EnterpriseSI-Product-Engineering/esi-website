import { connectDB } from "@/lib/db";
import User from "@/lib/models/User";
import { verifyPassword, startSession, publicUser } from "@/lib/auth";

export async function POST(req) {
  const { email, password } = await req.json().catch(() => ({}));
  await connectDB();
  const user = typeof email === "string" && typeof password === "string"
    ? await User.findOne({ email: email.toLowerCase().trim() })
    : null;
  // Same message for unknown email and wrong password so emails can't be probed.
  if (!user || !(await verifyPassword(password, user.password)))
    return Response.json({ error: "Invalid email or password." }, { status: 401 });
  await startSession(user);
  return Response.json({ user: publicUser(user) });
}
