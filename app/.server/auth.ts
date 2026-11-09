import { createCookie } from "react-router";
import { env } from "cloudflare:workers";

/* -------------------------------------------------------------------------- */
/*  Configuration                                                             */
/* -------------------------------------------------------------------------- */

const SESSION_DAYS = 30;
const SESSION_MAX_AGE = SESSION_DAYS * 24 * 60 * 60;
// Workers' WebCrypto caps PBKDF2 at 100k iterations.
const PBKDF2_ITERATIONS = 100_000;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 256;

export const sessionCookie = createCookie("bu_session", {
  httpOnly: true,
  sameSite: "lax",
  secure: import.meta.env.PROD,
  path: "/",
  maxAge: SESSION_MAX_AGE,
});

/** Only allow same-site relative paths, to prevent open redirects. */
export function safeRedirect(value: string | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) {
    return "/";
  }
  return value;
}

export type CurrentUser = { id: string; email: string; name: string | null };

/* -------------------------------------------------------------------------- */
/*  Encoding helpers                                                          */
/* -------------------------------------------------------------------------- */

function toBase64(bytes: Uint8Array): string {
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}

function fromBase64(value: string): Uint8Array<ArrayBuffer> {
  const binary = atob(value);
  const out = new Uint8Array(new ArrayBuffer(binary.length));
  for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
  return out;
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value),
  );
  return toHex(new Uint8Array(digest));
}

/* -------------------------------------------------------------------------- */
/*  Password hashing (PBKDF2-SHA256)                                          */
/* -------------------------------------------------------------------------- */

async function derivePasswordBits(
  password: string,
  salt: Uint8Array<ArrayBuffer>,
  iterations: number,
): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations, hash: "SHA-256" },
    key,
    256,
  );
  return new Uint8Array(bits);
}

async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(new ArrayBuffer(16)));
  const hash = await derivePasswordBits(password, salt, PBKDF2_ITERATIONS);
  return `pbkdf2_sha256$${PBKDF2_ITERATIONS}$${toBase64(salt)}$${toBase64(hash)}`;
}

// Used when no account matches, so login time does not reveal whether an
// email is registered.
const DUMMY_PASSWORD_HASH = `pbkdf2_sha256$${PBKDF2_ITERATIONS}$${toBase64(
  new Uint8Array(16),
)}$${toBase64(new Uint8Array(32))}`;

async function verifyPassword(
  password: string,
  stored: string,
): Promise<boolean> {
  const [scheme, iterStr, saltB64, hashB64] = stored.split("$");
  if (scheme !== "pbkdf2_sha256" || !iterStr || !saltB64 || !hashB64) {
    return false;
  }
  const expected = fromBase64(hashB64);
  const actual = await derivePasswordBits(
    password,
    fromBase64(saltB64),
    Number(iterStr),
  );
  if (actual.length !== expected.length) return false;
  // Constant-time comparison.
  let diff = 0;
  for (let i = 0; i < actual.length; i++) diff |= actual[i] ^ expected[i];
  return diff === 0;
}

/* -------------------------------------------------------------------------- */
/*  Validation                                                                */
/* -------------------------------------------------------------------------- */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type RegisterValues = { email: string; name: string; password: string };
export type FormErrors = Partial<Record<"email" | "name" | "password" | "form", string>>;

export function validateRegistration(values: RegisterValues): FormErrors | null {
  const errors: FormErrors = {};
  if (!EMAIL_PATTERN.test(values.email) || values.email.length > 254) {
    errors.email = "Enter a valid email address.";
  }
  if (values.name.length > 100) {
    errors.name = "Name must be 100 characters or fewer.";
  }
  if (values.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  } else if (values.password.length > MAX_PASSWORD_LENGTH) {
    errors.password = `Password must be ${MAX_PASSWORD_LENGTH} characters or fewer.`;
  }
  return Object.keys(errors).length > 0 ? errors : null;
}

/* -------------------------------------------------------------------------- */
/*  Accounts                                                                  */
/* -------------------------------------------------------------------------- */

/** Returns the new user id, or null if the email is already registered. */
export async function createAccount(
  email: string,
  name: string,
  password: string,
): Promise<string | null> {
  const existing = await env.DB.prepare(
    "SELECT id FROM users WHERE email = ?",
  )
    .bind(email)
    .first();
  if (existing) return null;

  const id = crypto.randomUUID();
  const passwordHash = await hashPassword(password);
  try {
    await env.DB.prepare(
      "INSERT INTO users (id, email, name, password_hash, created_at) VALUES (?, ?, ?, ?, ?)",
    )
      .bind(id, email, name || null, passwordHash, Date.now())
      .run();
  } catch {
    // A concurrent registration with the same email hits the UNIQUE constraint.
    return null;
  }
  return id;
}

/** Returns the user id if the credentials are valid, otherwise null. */
export async function checkCredentials(
  email: string,
  password: string,
): Promise<string | null> {
  const row = await env.DB.prepare(
    "SELECT id, password_hash FROM users WHERE email = ?",
  )
    .bind(email)
    .first<{ id: string; password_hash: string }>();

  const ok = await verifyPassword(
    password,
    row ? row.password_hash : DUMMY_PASSWORD_HASH,
  );
  return row && ok ? row.id : null;
}

/* -------------------------------------------------------------------------- */
/*  Sessions                                                                  */
/* -------------------------------------------------------------------------- */

/** Creates a session and returns the raw token to store in the cookie. */
export async function createSession(userId: string): Promise<string> {
  const token = toHex(crypto.getRandomValues(new Uint8Array(32)));
  const now = Date.now();
  await env.DB.prepare(
    "INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)",
  )
    .bind(
      await sha256Hex(token),
      userId,
      now + SESSION_MAX_AGE * 1000,
      now,
    )
    .run();
  return token;
}

async function readToken(request: Request): Promise<string | null> {
  const token = await sessionCookie.parse(request.headers.get("Cookie"));
  return typeof token === "string" && token.length > 0 ? token : null;
}

/** Returns the signed-in user for this request, or null. */
export async function getCurrentUser(
  request: Request,
): Promise<CurrentUser | null> {
  const token = await readToken(request);
  if (!token) return null;

  const row = await env.DB.prepare(
    `SELECT users.id AS id, users.email AS email, users.name AS name
       FROM sessions
       JOIN users ON users.id = sessions.user_id
      WHERE sessions.token_hash = ? AND sessions.expires_at > ?`,
  )
    .bind(await sha256Hex(token), Date.now())
    .first<CurrentUser>();

  return row ?? null;
}

/** Deletes the session referenced by this request's cookie, if any. */
export async function destroySession(request: Request): Promise<void> {
  const token = await readToken(request);
  if (!token) return;
  await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?")
    .bind(await sha256Hex(token))
    .run();
}
