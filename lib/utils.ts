import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { isPublicEnvConfigured } from "@/lib/env/public";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Whether the required public Supabase variables are present and valid.
 * Now derived from the schema in lib/env/public.ts, so placeholder and
 * malformed values no longer pass. Previously a presence-only truthy check
 * that evaluated to `string | undefined`; it is a real boolean now.
 */
export const hasEnvVars = isPublicEnvConfigured;
