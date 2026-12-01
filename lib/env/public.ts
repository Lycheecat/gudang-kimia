import { z } from "zod";

/**
 * Public environment schema.
 *
 * Only NEXT_PUBLIC_* variables belong here. This module is reachable from
 * Client Components, so anything referenced here is inlined into the browser
 * bundle by Next.js at build time. Never add a secret to this file - put
 * server-only values in a separate module that no "use client" component can
 * import.
 *
 * Note: both Supabase values below are intentionally public. The publishable
 * (anon) key is a public identifier and carries no privileges of its own;
 * Row Level Security is what enforces access.
 */
const publicEnvSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z
    .url({ error: "must be a valid URL, e.g. https://xxxx.supabase.co" })
    .refine((value) => !value.includes("your-project-url"), {
      error: "still contains the .env.example placeholder",
    }),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z
    .string()
    .min(20, { error: "looks too short to be a Supabase key" })
    .refine((value) => !value.includes("your-publishable-or-anon-key"), {
      error: "still contains the .env.example placeholder",
    }),
});

export type PublicEnv = z.infer<typeof publicEnvSchema>;

// Literal process.env.X references are required here. Next.js only inlines
// statically analysable lookups; dynamic access (process.env[name]) would be
// undefined in the browser.
const parsedPublicEnv = publicEnvSchema.safeParse({
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
});

/**
 * True when every required public variable is present and well-formed.
 * Lets callers branch on configuration without triggering a throw.
 */
export const isPublicEnvConfigured = parsedPublicEnv.success;

/**
 * Returns the validated public environment, or throws with an actionable
 * message naming the offending fields.
 *
 * Deliberately a function rather than a parsed constant: importing this module
 * must never throw, so unrelated tooling (lint, type-check, test collection)
 * can load it without a configured environment. The error surfaces at the
 * point of use - when a Supabase client is actually created.
 *
 * The message reports field names and reasons only. Values are never included,
 * so this cannot become a secret-disclosure channel in CI logs.
 */
export function getPublicEnv(): PublicEnv {
  if (!parsedPublicEnv.success) {
    const issues = parsedPublicEnv.error.issues
      .map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`)
      .join("\n");

    throw new Error(
      `Invalid public environment configuration:\n${issues}\n\n` +
        `Copy .env.example to .env.local and set your Supabase project values.\n` +
        `Find them at https://supabase.com/dashboard/project/_?showConnect=true`,
    );
  }

  return parsedPublicEnv.data;
}
