"use client";

import React, { useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface MeshNode {
  x: number;
  y: number;
  z: number;
}

function fibonacciSphere(count: number): MeshNode[] {
  const nodes: MeshNode[] = [];
  for (let i = 0; i < count; i++) {
    const phi = Math.acos(-1 + (2 * i) / count);
    const theta = Math.sqrt(count * Math.PI) * phi;
    nodes.push({
      x: Math.cos(theta) * Math.sin(phi),
      y: Math.sin(theta) * Math.sin(phi),
      z: Math.cos(phi),
    });
  }
  return nodes;
}

export interface MeshballProps {
  className?: string;
  size?: number;
  nodeCount?: number;
  radius?: number;
  rotationSpeed?: number;
  connectionThreshold?: number;
  children?: React.ReactNode;
}

export function Meshball({
  className,
  size = 480,
  nodeCount = 120,
  radius = 175,
  rotationSpeed = 0.0004,
  connectionThreshold = 0.38,
  children,
}: MeshballProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodesRef = useRef<MeshNode[]>(fibonacciSphere(nodeCount));
  const rafRef = useRef<number>(undefined);

  useEffect(() => {
    nodesRef.current = fibonacciSphere(nodeCount);
  }, [nodeCount]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const render = (ts: number) => {
      const W = canvas.width;
      const H = canvas.height;
      const cx = W / 2;
      const cy = H / 2;

      ctx.clearRect(0, 0, W, H);

      // Ambient aura
      const aura = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 1.15);
      aura.addColorStop(0, "rgba(255,255,255,0.045)");
      aura.addColorStop(0.6, "rgba(255,255,255,0.01)");
      aura.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, W, H);

      const angleY = ts * rotationSpeed;
      const nodes = nodesRef.current;

      const proj = nodes.map((n, i) => {
        const xr = n.x * Math.cos(angleY) + n.z * Math.sin(angleY);
        const zr = -n.x * Math.sin(angleY) + n.z * Math.cos(angleY);
        const pulse = 0.5 + 0.5 * Math.sin(ts * 0.002 + i * 0.7);
        return {
          sx: cx + xr * radius,
          sy: cy + n.y * radius,
          zr,
          zNorm: (zr + 1) / 2,
          pulse,
        };
      });

      // Connections
      ctx.lineWidth = 0.5;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const ni = nodes[i],
            nj = nodes[j];
          const dx = ni.x - nj.x,
            dy = ni.y - nj.y,
            dz = ni.z - nj.z;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dist > connectionThreshold) continue;

          const avgDepth = (proj[i].zNorm + proj[j].zNorm) / 2;
          const alpha = avgDepth * (1 - dist / connectionThreshold) * 0.45;
          ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
          ctx.beginPath();
          ctx.moveTo(proj[i].sx, proj[i].sy);
          ctx.lineTo(proj[j].sx, proj[j].sy);
          ctx.stroke();
        }
      }

      // Nodes
      proj.forEach(({ sx, sy, zr, zNorm, pulse }) => {
        if (zr < -0.35) return;
        const alpha = Math.min(1, (zr + 0.35) * 1.8);
        const r = 0.8 + zNorm * 1.8 + pulse * 0.4;
        ctx.fillStyle = `rgba(255,255,255,${alpha * (0.3 + pulse * 0.45)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      });

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [radius, rotationSpeed, connectionThreshold]);

  return (
    <div
      className={cn("relative shrink-0", className)}
      style={{ width: size, height: size }}
    >
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        className="pointer-events-none absolute inset-0"
      />
      {children && (
        <div className="pointer-events-none absolute inset-0">{children}</div>
      )}
    </div>
  );
}

// ─── Glassmorphic overlay primitives ─────────────────────────────────────────

export interface MeshballChipProps {
  className?: string;
  label: string;
  value: string;
  active?: boolean;
}

export function MeshballChip({
  className,
  label,
  value,
  active = false,
}: MeshballChipProps) {
  return (
    <div
      className={cn(
        "pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/10",
        "bg-black/40 px-3 py-1.5 backdrop-blur-md",
        className,
      )}
    >
      {active && (
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/50" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
        </span>
      )}
      <span className="text-[11px] font-light tracking-tight text-white/50">
        {label}
      </span>
      <span className="text-[11px] font-medium tracking-tight text-white">
        {value}
      </span>
    </div>
  );
}

export interface MeshballCalloutProps {
  className?: string;
  metric: string;
  title: string;
  subtitle?: string;
}

export function MeshballCallout({
  className,
  metric,
  title,
  subtitle,
}: MeshballCalloutProps) {
  return (
    <div
      className={cn(
        "pointer-events-auto min-w-36 rounded-2xl border border-white/10",
        "bg-black/40 px-4 py-3 backdrop-blur-md",
        className,
      )}
      style={{ boxShadow: "0 0 20px rgba(255,255,255,0.04)" }}
    >
      <p className="text-lg font-light leading-none tracking-tight text-white">
        {metric}
      </p>
      <p className="mt-1 text-[11px] font-light tracking-tight text-white/60">
        {title}
      </p>
      {subtitle && (
        <p className="mt-0.5 text-[10px] font-light tracking-tight text-white/35">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export interface MeshballStatusProps {
  className?: string;
  label: string;
  online?: boolean;
}

export function MeshballStatus({
  className,
  label,
  online = true,
}: MeshballStatusProps) {
  return (
    <div
      className={cn(
        "pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/10",
        "bg-black/40 px-3 py-1.5 backdrop-blur-md",
        className,
      )}
    >
      <span className="relative flex h-1.5 w-1.5 shrink-0">
        {online && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40" />
        )}
        <span
          className={cn(
            "relative inline-flex h-1.5 w-1.5 rounded-full",
            online ? "bg-white" : "bg-white/30",
          )}
        />
      </span>
      <span className="text-[11px] font-light tracking-tight text-white/60">
        {label}
      </span>
    </div>
  );
}
