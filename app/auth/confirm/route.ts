import { createClient } from "@/lib/supabase/server";
import { type EmailOtpType } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { type NextRequest } from "next/server";

/**
 * Supabase OTP confirmation endpoint.
 *
 * Stays unprefixed at `/auth/confirm` because it is registered in the Supabase
 * dashboard redirect allow-list and because `next/root-params` throws inside
 * Route Handlers in Next.js 16.4.6, so a `[locale]` segment could not be read
 * here anyway.
 */

/** Safe fallback destination. Indonesian is the default locale. */
const DEFAULT_REDIRECT = "/id";

/** This endpoint. A `next` pointing back here would loop. */
const CONFIRM_PATH = "/auth/confirm";

const ERROR_PATH = "/auth/error";

/** Upper bound on `next` length, to bound parsing work on hostile input. */
const MAX_NEXT_LENGTH = 512;

/**
 * Controlled error identifiers. Raw Supabase messages are never placed in a
 * redirect URL: they are attacker-influencable and leak internal detail.
 */
type ConfirmErrorCode =
  | "invalid_request"
  | "verification_failed"
  | "unexpected_error";

/** Email OTP types Supabase can send to this endpoint. */
const ALLOWED_OTP_TYPES = [
  "signup",
  "invite",
  "magiclink",
  "recovery",
  "email_change",
  "email",
] as const;

type AllowedOtpType = (typeof ALLOWED_OTP_TYPES)[number];

function isAllowedOtpType(value: string): value is AllowedOtpType {
  return (ALLOWED_OTP_TYPES as readonly string[]).includes(value);
}

/**
 * True when `path` targets this confirmation endpoint, after collapsing
 * duplicate and trailing slashes and ignoring case.
 */
function isConfirmPath(path: string): boolean {
  const normalized = path
    .toLowerCase()
    .replace(/\/{2,}/g, "/")
    .replace(/\/+$/, "");

  return normalized === CONFIRM_PATH || normalized.startsWith(`${CONFIRM_PATH}/`);
}

/**
 * Validate a caller-supplied `next` destination.
 *
 * Returns a normalized same-origin relative path, or `DEFAULT_REDIRECT` when
 * the input is absent or unsafe. The decision never consults the `Host` header
 * or any request-derived origin, so a spoofed `Host` cannot widen the policy:
 * only relative paths are ever accepted.
 */
export function resolveSafeRedirect(raw: string | null): string {
  if (raw === null || raw === "") return DEFAULT_REDIRECT;
  if (raw.length > MAX_NEXT_LENGTH) return DEFAULT_REDIRECT;

  // Control characters (incl. NUL, tab, CR, LF) and raw spaces can split
  // headers or defeat the prefix checks below after browser normalization.
  // Compared by code point rather than a regex literal, which would embed
  // control characters in source.
  for (const char of raw) {
    const code = char.codePointAt(0) ?? 0;
    if (code <= 0x20 || code === 0x7f) return DEFAULT_REDIRECT;
  }

  // Backslashes are treated as slashes by browsers, so `/\example.com` and
  // `\/example.com` are off-origin despite passing a naive `startsWith("/")`.
  if (raw.includes("\\")) return DEFAULT_REDIRECT;

  // Must be a rooted relative path: rejects `https://evil.test`,
  // `javascript:...`, and bare `evil.test/path`.
  if (!raw.startsWith("/")) return DEFAULT_REDIRECT;

  // Protocol-relative `//evil.test` is an absolute URL to another origin.
  if (raw.startsWith("//")) return DEFAULT_REDIRECT;

  // Resolve against an opaque placeholder base purely to normalize dot
  // segments and percent-encoding. The base is a constant, never the request
  // origin, and is discarded below.
  let parsed: URL;
  try {
    parsed = new URL(raw, "http://redirect.invalid");
  } catch {
    return DEFAULT_REDIRECT;
  }

  // Normalization must not have escaped the placeholder origin.
  if (parsed.origin !== "http://redirect.invalid") return DEFAULT_REDIRECT;

  const pathname = parsed.pathname;

  // Percent-encoding can hide the same hostile characters checked above
  // (`%5C` for a backslash, `%00` for NUL). A malformed escape sequence makes
  // `decodeURIComponent` throw, which is itself grounds for rejection.
  let decoded: string;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return DEFAULT_REDIRECT;
  }
  if (decoded.includes("\\")) return DEFAULT_REDIRECT;
  for (const char of decoded) {
    const code = char.codePointAt(0) ?? 0;
    if (code <= 0x1f || code === 0x7f) return DEFAULT_REDIRECT;
  }

  // A `%` surviving one decode pass means nested encoding (`%252F`) or a stray
  // escape. Either way the path is ambiguous: this validator and the browser
  // could disagree on what it points at, so it is rejected rather than
  // guessed. Legitimate paths needing a literal `%` are not supported here.
  if (decoded.includes("%")) return DEFAULT_REDIRECT;

  // Redirecting back to this endpoint would re-enter OTP verification with a
  // spent token, so it either loops or dead-ends on the error page.
  //
  // Checked against the decoded path, so `/auth%2Fconfirm` and `/%61uth/...`
  // collapse to the same comparison as the plain form. Both representations
  // are tested because the encoded form can carry segments that decoding
  // alters.
  if (isConfirmPath(decoded) || isConfirmPath(pathname)) {
    return DEFAULT_REDIRECT;
  }

  // Note: any same-origin path is accepted, not only known locales. The
  // locale allow-list belongs with the locale routing system (Stage 2+); until
  // `/id` and `/en` trees exist, rejecting unknown prefixes here would break
  // the currently valid unprefixed paths.
  return `${pathname}${parsed.search}${parsed.hash}`;
}

function errorRedirect(code: ConfirmErrorCode): never {
  redirect(`${ERROR_PATH}?error=${code}`);
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type");
  const next = resolveSafeRedirect(searchParams.get("next"));

  if (!tokenHash || !type || !isAllowedOtpType(type)) {
    errorRedirect("invalid_request");
  }

  // Client construction and verification share one try: a missing or invalid
  // environment makes `createClient()` throw, which is an unexpected failure
  // rather than a rejected OTP. Nothing is logged here — the callback URL and
  // `token_hash` are credentials.
  let outcome: "verified" | "rejected" | "threw";
  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({
      type: type satisfies EmailOtpType,
      token_hash: tokenHash,
    });
    outcome = error ? "rejected" : "verified";
  } catch {
    outcome = "threw";
  }

  // `redirect()` throws to unwind, so every call stays outside the try above.
  if (outcome === "threw") {
    errorRedirect("unexpected_error");
  }

  if (outcome === "rejected") {
    errorRedirect("verification_failed");
  }

  // Session cookies were written by the server client during verifyOtp; only
  // now is the validated destination used.
  redirect(next);
}
