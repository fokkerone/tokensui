"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import tokenStyles from "./tokens.module.css";
import local from "./progress.module.css";

interface ProgressCircleProps extends React.ComponentProps<"div"> {
  /**
   * Progress value from 0 to 100
   */
  value?: number;
  /**
   * Size of the circle in pixels
   */
  size?: number;
  /**
   * Width of the progress stroke
   */
  strokeWidth?: number;
  /**
   * How the track is rendered relative to the indicator:
   * - `"full"` (default): track is a complete circle underneath the indicator
   * - `"complement"`: track covers only the remaining arc; track and indicator
   *   together form one ring, separated by a small gap at each junction
   */
  trackMode?: "full" | "complement";
  /**
   * Arc-length gap (in SVG user units) between indicator and track at each
   * junction when `trackMode="complement"`. Defaults to `strokeWidth`.
   */
  trackGap?: number;
  /**
   * Additional className for the indicator stroke
   */
  indicatorClassName?: string;
  /**
   * Additional className for the track stroke
   */
  trackClassName?: string;
  /**
   * Content to display in the center of the circle
   */
  children?: React.ReactNode;
}

function ProgressCircle({
  className,
  indicatorClassName,
  trackClassName,
  value = 0,
  size = 48,
  strokeWidth = 4,
  trackMode = "full",
  trackGap,
  children,
  ...props
}: ProgressCircleProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  // progressLen / trackLen split
  const progressLen = (value / 100) * circumference;
  const trackLen = circumference - progressLen;

  // gap (arc-length pixels) at each of the two junction points
  const g = trackMode === "complement" ? (trackGap ?? strokeWidth) : 0;

  // ── Indicator ────────────────────────────────────────────────────────────
  // Full mode:       use classic single-dash trick (dasharray = C) so offset
  //                  always stays within the dash – no wrap-around split.
  // Complement mode: shrink both ends by g; shift offset so arc starts at +g.
  const indicatorDashArray =
    trackMode === "complement"
      ? `${Math.max(0, progressLen - 2 * g)} ${circumference - Math.max(0, progressLen - 2 * g)}`
      : `${circumference}`;
  // Full:        dashoffset = trackLen  → visible [0, progressLen]
  // Complement:  dashoffset = C - g    → visible [g, progressLen - g]
  const indicatorDashOffset =
    trackMode === "complement" ? circumference - g : trackLen;

  // ── Track ────────────────────────────────────────────────────────────────
  // Full mode:       undefined → plain full circle
  // Complement mode: shrink both ends; shift offset so arc starts at progressLen + g
  //                  Use modulo to guard against negative offset (high values).
  const trackArcLen = Math.max(0, trackLen - 2 * g);
  const trackDashArray =
    trackMode === "complement"
      ? `${trackArcLen} ${circumference - trackArcLen}`
      : undefined;
  const trackDashOffset =
    trackMode === "complement"
      ? (((trackLen - g) % circumference) + circumference) % circumference
      : undefined;

  return (
    <div
      data-slot="progress-circle"
      className={cn(
        "relative inline-flex items-center justify-center",
        className,
      )}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg
        className="absolute inset-0 -rotate-90"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        <circle
          data-slot="progress-circle-track"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap={trackMode === "complement" ? "round" : undefined}
          strokeDasharray={trackDashArray}
          strokeDashoffset={trackDashOffset}
          className={cn(`${tokenStyles.root} ${local.circleTrack}`, trackClassName)}
        />
        <circle
          data-slot="progress-circle-indicator"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={indicatorDashArray}
          strokeDashoffset={indicatorDashOffset}
          strokeLinecap="round"
          className={cn(
            `transition-all duration-300 ease-in-out ${tokenStyles.root} ${local.circleIndicator}`,
            indicatorClassName,
          )}
        />
      </svg>
      {children && (
        <div
          data-slot="progress-circle-content"
          className="relative z-10 flex items-center justify-center"
        >
          {children}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Legacy component – kept for backward compatibility
// ---------------------------------------------------------------------------

interface CircularProgressProps {
  value: number;
  renderLabel?: (progress: number) => number | string;
  size?: number;
  strokeWidth?: number;
  circleStrokeWidth?: number;
  progressStrokeWidth?: number;
  shape?: "square" | "round";
  className?: string;
  progressClassName?: string;
  labelClassName?: string;
  showLabel?: boolean;
  /**
   * How the track is rendered relative to the indicator:
   * - `"full"` (default): full-circle track underneath the indicator
   * - `"complement"`: track and indicator form one ring with a gap at each junction
   */
  trackMode?: "full" | "complement";
  /**
   * Arc-length gap (SVG user units) at each junction when `trackMode="complement"`.
   * Defaults to `strokeWidth`.
   */
  trackGap?: number;
  children?: React.ReactNode;
}

const CircularProgress = ({
  value,
  renderLabel,
  className,
  progressClassName,
  labelClassName,
  showLabel = true,
  shape = "round",
  size = 48,
  strokeWidth = 4,
  trackMode = "full",
  trackGap,
  children,
}: CircularProgressProps) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const progressLen = (value / 100) * circumference;
  const trackLen = circumference - progressLen;
  const g = trackMode === "complement" ? (trackGap ?? strokeWidth) : 0;

  const indicatorDashArray =
    trackMode === "complement"
      ? `${Math.max(0, progressLen - 2 * g)} ${circumference - Math.max(0, progressLen - 2 * g)}`
      : `${circumference}`;
  const indicatorDashOffset =
    trackMode === "complement" ? circumference - g : trackLen;

  const trackArcLen = Math.max(0, trackLen - 2 * g);
  const trackDashArray =
    trackMode === "complement"
      ? `${trackArcLen} ${circumference - trackArcLen}`
      : undefined;
  const trackDashOffset =
    trackMode === "complement"
      ? (((trackLen - g) % circumference) + circumference) % circumference
      : undefined;

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        className="absolute inset-0 -rotate-90"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        {/* Track */}
        <circle
          className={cn(`${tokenStyles.root} ${local.circleCircle}`, className)}
          cx={size / 2}
          cy={size / 2}
          fill="transparent"
          r={radius}
          strokeLinecap={trackMode === "complement" ? shape : undefined}
          strokeDasharray={trackDashArray}
          strokeDashoffset={trackDashOffset}
          strokeWidth={strokeWidth}
        />
        {/* Indicator */}
        <circle
          className={cn(`${tokenStyles.root} ${local.circleCircle2}`, progressClassName)}
          cx={size / 2}
          cy={size / 2}
          fill="transparent"
          r={radius}
          strokeDasharray={indicatorDashArray}
          strokeDashoffset={indicatorDashOffset}
          strokeLinecap={shape}
          strokeWidth={strokeWidth}
        />
      </svg>
      {(showLabel || children) && (
        <div
          className={cn(
            "relative z-10 flex items-center justify-center",
            labelClassName,
          )}
        >
          {children ?? (renderLabel ? renderLabel(value) : value)}
        </div>
      )}
    </div>
  );
};

export { ProgressCircle };
