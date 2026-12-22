import { describe, it, expect } from "vitest";
import { NextRequest } from "next/server";
import { verifySameOriginRequest } from "@/lib/security/csrf";

describe("CSRF Same-Origin Defense-in-Depth", () => {
  it("allows safe GET requests regardless of Origin", () => {
    const req = new NextRequest("http://localhost:3000/api/plans", {
      method: "GET",
      headers: { origin: "https://evil.example" },
    });
    expect(verifySameOriginRequest(req)).toBeNull();
  });

  it("allows same-origin POST requests", () => {
    const req = new NextRequest("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: { origin: "http://localhost:3000", host: "localhost:3000" },
    });
    expect(verifySameOriginRequest(req)).toBeNull();
  });

  it("allows server-to-server requests with no Origin header", () => {
    const req = new NextRequest("http://localhost:3000/api/auth/login", {
      method: "POST",
    });
    expect(verifySameOriginRequest(req)).toBeNull();
  });

  it("allows Stripe webhook endpoint (HMAC-verified separately)", () => {
    const req = new NextRequest("http://localhost:3000/api/billing/webhook", {
      method: "POST",
      headers: { origin: "https://stripe.com" },
    });
    expect(verifySameOriginRequest(req)).toBeNull();
  });

  it("rejects cross-origin state-changing requests with HTTP 403", () => {
    const req = new NextRequest("http://localhost:3000/api/hrms/employees", {
      method: "POST",
      headers: { origin: "https://attacker.example", host: "localhost:3000" },
    });
    const res = verifySameOriginRequest(req);
    expect(res).not.toBeNull();
    expect(res?.status).toBe(403);
  });

  it("rejects malformed Origin headers with HTTP 403", () => {
    const req = new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { origin: "not-a-valid-url", host: "localhost:3000" },
    });
    const res = verifySameOriginRequest(req);
    expect(res).not.toBeNull();
    expect(res?.status).toBe(403);
  });
});
