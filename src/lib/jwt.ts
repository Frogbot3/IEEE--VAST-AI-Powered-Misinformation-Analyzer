import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret_key_123_ieee_hackathon";

export interface AdminPayload {
  email: string;
  role: "admin";
}

/**
 * Signs a JWT token containing admin identity information.
 * Token expires in 1 day.
 */
export function signToken(payload: AdminPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "1d" });
}

/**
 * Verifies a JWT token. Returns payload or null if invalid/expired.
 */
export function verifyToken(token: string): AdminPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as AdminPayload;
  } catch (error) {
    return null;
  }
}
