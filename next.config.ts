import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ponytail: Cache Components (PPR + `use cache` + dynamicIO) is off for the
  // MVP. With it enabled, every Supabase cookie-bound query must be explicitly
  // partitioned into cached vs uncached scopes or the build fails. At 50-200
  // products and 1-2 admins the perf win does not pay for that. Re-enable in
  // Phase 7 alongside `partialPrefetching` once real page-load numbers justify
  // it; adding `use cache` later is additive.
  cacheComponents: false,
};

export default nextConfig;
