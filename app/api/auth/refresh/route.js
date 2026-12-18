import { rotate, publicUser } from "@/lib/auth";

export async function POST() {
  const user = await rotate();
  return user ? Response.json({ user: publicUser(user) }) : Response.json({ error: "Session expired." }, { status: 401 });
}
