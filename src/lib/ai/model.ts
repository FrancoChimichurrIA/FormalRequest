/**
 * ChimichurrIA — modelo por defecto vía Vercel AI Gateway.
 * En local: seteá AI_GATEWAY_API_KEY en `.env.local`.
 * En Vercel: OIDC / gateway se resuelve sin key de proveedor directa.
 */
export const DEFAULT_MODEL =
  process.env.AI_MODEL ?? "anthropic/claude-sonnet-4.5";
