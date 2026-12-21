import { SignJWT, jwtVerify } from "jose";

export const COOKIE = "praktikum_session";
export const MAX_AGE = 60 * 60 * 24;

function secret() {
  const value = process.env.SESSION_SECRET;
  if (!value || value.length < 32) throw new Error("SESSION_SECRET minimal 32 karakter");
  return new TextEncoder().encode(value);
}

export const signToken = (userId: number) =>
  new SignJWT({ userId }).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime(`${MAX_AGE}s`).sign(secret());

// null jika cookie kosong, rusak, dipalsukan, atau kedaluwarsa
export async function verifyToken(token?: string) {
  if (!token) return null;
  const key = secret();
  try {
    const { payload } = await jwtVerify(token, key, { algorithms: ["HS256"] });
    return typeof payload.userId === "number" ? { userId: payload.userId, issuedAt: payload.iat ?? 0 } : null;
  } catch {
    return null;
  }
}
