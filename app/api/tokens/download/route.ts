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

import brand from "@/tokens/base/brand.json";
import palette from "@/tokens/base/palette.json";
import motion from "@/tokens/base/motion.json";
import borders from "@/tokens/semantic/borders.json";
import colors from "@/tokens/semantic/colors.json";
import effects from "@/tokens/semantic/effects.json";
import radii from "@/tokens/semantic/radii.json";
import scale from "@/tokens/semantic/scale.json";
import shadows from "@/tokens/semantic/shadows.json";
import spacing from "@/tokens/semantic/spacing.json";
import typography from "@/tokens/semantic/typography.json";

export async function GET() {
  try {
    const css = generateTokensCSS([
      brand, palette, motion,
      borders, colors, effects, radii, scale, shadows, spacing, typography,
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
