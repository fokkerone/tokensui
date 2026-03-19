/**
 * POST /api/tokens
 *
 * Receives token overrides from the client and validates them.
 * Responds with the count of accepted overrides.
 *
 * Body shape: { overrides: Record<string, { value?: string; darkValue?: string }> }
 */
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const overrides = body?.overrides;

    if (!overrides || typeof overrides !== "object") {
      return NextResponse.json(
        { ok: false, error: "Missing or invalid `overrides` field" },
        { status: 400 }
      );
    }

    const count = Object.keys(overrides).length;

    // Here you could persist overrides to a database, file, or external service.
    // For now we validate and echo back the count.

    return NextResponse.json({ ok: true, saved: count });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body" },
      { status: 400 }
    );
  }
}
