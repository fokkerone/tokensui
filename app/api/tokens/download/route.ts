/**
 * GET /api/tokens/download
 *
 * Generates tokens.css in-memory (no fs writes) and returns it as a
 * downloadable file. Works in Vercel serverless environments because:
 *  - Token JSONs are statically imported (bundled at build time)
 *  - CSS generation is pure computation — no child_process, no disk access
 */

import { NextResponse } from "next/server";
import { generateTokensCSS } from "@/lib/generate-tokens-css";

import colors from "@/tokens/semantic/colors.json";
import spacing from "@/tokens/spacing.json";
import sizes from "@/tokens/sizes.json";
import breakpoints from "@/tokens/breakpoints.json";
import palette from "@/tokens/palette.json";
import typography from "@/tokens/typography.json";
import shadows from "@/tokens/shadows.json";
import motion from "@/tokens/motion.json";
import effects from "@/tokens/effects.json";

export async function GET() {
  try {
    const css = generateTokensCSS([
      colors, spacing, sizes, breakpoints,
      palette, typography, shadows, motion, effects,
    ]);

    return new NextResponse(css, {
      status: 200,
      headers: {
        "Content-Type": "text/css; charset=utf-8",
        "Content-Disposition": 'attachment; filename="tokens.css"',
        "Cache-Control": "no-store",
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
