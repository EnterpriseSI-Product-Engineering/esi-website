import { getUser, publicUser } from "@/lib/auth";

export async function GET() {
  const user = await getUser();
  return user ? Response.json({ user: publicUser(user) }) : Response.json({ user: null }, { status: 401 });
}
