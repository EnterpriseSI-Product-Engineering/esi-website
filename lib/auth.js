import { SignJWT, jwtVerify } from "jose";
import { scrypt, randomBytes, timingSafeEqual, createHash } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import User from "@/lib/models/User";

const scryptAsync = promisify(scrypt);
const secret = () => new TextEncoder().encode(process.env.JWT_SECRET);
const sha = (s) => createHash("sha256").update(s).digest("hex");

export async function hashPassword(pw) {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${(await scryptAsync(pw, salt, 64)).toString("hex")}`;
}

export async function verifyPassword(pw, stored) {
  const [salt, hash] = stored.split(":");
  const a = Buffer.from(hash, "hex");
  return timingSafeEqual(a, await scryptAsync(pw, salt, 64));
}

const sign = (sub, aud, ttl) =>
  new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(sub)
    .setAudience(aud)
    .setJti(randomBytes(8).toString("hex"))
    .setExpirationTime(ttl)
    .sign(secret());

async function verify(token, aud) {
  try {
    return (await jwtVerify(token, secret(), { audience: aud })).payload;
  } catch {
    return null;
  }
}

const base = { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" };

// Sets a fresh access (15m) + refresh (7d) pair and remembers the refresh token's hash.
export async function startSession(user) {
  const id = String(user._id);
  const [access, refresh] = await Promise.all([sign(id, "access", "15m"), sign(id, "refresh", "7d")]);
  await User.updateOne({ _id: user._id }, { refreshHash: sha(refresh) });
  const jar = await cookies();
  jar.set("access", access, { ...base, path: "/", maxAge: 15 * 60 });
  // Refresh cookie is only sent to the auth endpoints.
  jar.set("refresh", refresh, { ...base, path: "/api/auth", maxAge: 7 * 24 * 3600 });
}

export async function endSession() {
  const jar = await cookies();
  const p = await verify(jar.get("refresh")?.value ?? "", "refresh");
  if (p) await connectDB().then(() => User.updateOne({ _id: p.sub }, { $unset: { refreshHash: 1 } }));
  jar.delete("access");
  jar.delete({ name: "refresh", path: "/api/auth" });
}

// Rotates the refresh token. Returns the user, or null if the refresh token is bad/reused.
export async function rotate() {
  const token = (await cookies()).get("refresh")?.value;
  const p = token && (await verify(token, "refresh"));
  if (!p) return null;
  await connectDB();
  const user = await User.findById(p.sub);
  if (!user || user.refreshHash !== sha(token)) return null;
  await startSession(user);
  return user;
}

// For route handlers: access token first, silently refreshes if it has expired.
export async function getUser() {
  const token = (await cookies()).get("access")?.value;
  const p = token && (await verify(token, "access"));
  if (!p) return rotate();
  await connectDB();
  return User.findById(p.sub);
}

export const publicUser = (u) => ({ id: String(u._id), name: u.name, email: u.email, phone: u.phone });
