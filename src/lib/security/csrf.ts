import { NextRequest, NextResponse } from "next/server";

const STATE_CHANGING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

/**
 * Defense-in-depth CSRF Origin verification for state-changing browser API requests.
 * - Skips safe methods (GET, HEAD, OPTIONS).
 * - Skips explicit server-to-server webhook endpoints verified via HMAC signature.
 * - Allows requests without an Origin header (curl, server-side fetch, automated tests).
 * - Rejects cross-origin requests whose Origin host does not match the request host or
 *   configured NEXT_PUBLIC_APP_URL origin with HTTP 403.
 */
export function verifySameOriginRequest(request: NextRequest): NextResponse | null {
  if (!STATE_CHANGING_METHODS.has(request.method.toUpperCase())) {
    return null;
  }

  const { pathname } = request.nextUrl;
  if (pathname === "/api/billing/webhook") {
    return null;
  }

  const originHeader = request.headers.get("origin");
  if (!originHeader) {
    return null;
  }

  let requestOriginHost: string | null = null;
  try {
    requestOriginHost = new URL(originHeader).host.toLowerCase();
  } catch {
    return NextResponse.json(
      { error: "Forbidden. Malformed request origin." },
      { status: 403 }
    );
  }

  const allowedHosts = new Set<string>();
  const hostHeader = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (hostHeader) {
    allowedHosts.add(hostHeader.split(",")[0].trim().toLowerCase());
  }
  allowedHosts.add(request.nextUrl.host.toLowerCase());

  if (process.env.NEXT_PUBLIC_APP_URL) {
    try {
      allowedHosts.add(new URL(process.env.NEXT_PUBLIC_APP_URL).host.toLowerCase());
    } catch {
      // Ignore invalid env URL
    }
  }

  if (!allowedHosts.has(requestOriginHost)) {
    return NextResponse.json(
      { error: "Forbidden. Cross-origin state-changing request rejected." },
      { status: 403 }
    );
  }

  return null;
}
