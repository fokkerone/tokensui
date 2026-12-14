'use client';

import { useId, useRef, useState, type ComponentProps, type CSSProperties } from 'react';
import { Button } from '@/registry/default/ui/button/base';
import { cn } from '@/lib/utils';
import { Trash2 } from 'lucide-react';

type LongPressButtonProps = Omit<ComponentProps<typeof Button>, 'style'> & {
  style?: CSSProperties;
  /** Called once when the hold lasts the full `duration`. A plain press never calls it. */
  onConfirm?: () => void;
  /** How long the button has to be held, in milliseconds. */
  duration?: number;
  /** Colour of the fill, any CSS colour. Defaults to the label colour at 20 %. */
  fillColor?: string;
  /** Screen reader description. Pass an empty string to leave it out. */
  hint?: string;
};

function LongPressButton({
  onConfirm,
  duration = 1000,
  fillColor,
  hint = 'Press and hold to confirm',
  className,
  style,
  children,
  disabled,
  onPointerDown,
  onPointerUp,
  onPointerCancel,
  onKeyDown,
  onKeyUp,
  onBlur,
  ...props
}: LongPressButtonProps) {
  const [held, setHeld] = useState(false);
  const confirmed = useRef(false);
  const hintId = useId();

  const press = () => {
    if (disabled) return;
    confirmed.current = false;
    setHeld(true);
  };
  const release = () => setHeld(false);
  const isHoldKey = (key: string) => key === 'Enter' || key === ' ';

  return (
    <Button
      {...props}
      disabled={disabled}
      data-held={held || undefined}
      aria-describedby={hint ? hintId : undefined}
      className={cn('relative isolate overflow-hidden select-none', className)}
      style={
        {
          '--long-press-button-duration': `${duration}ms`,
          ...(fillColor && { '--long-press-button-fill': fillColor }),
          ...style,
        } as CSSProperties
      }
      onPointerDown={(e) => {
        onPointerDown?.(e);
        if (e.button !== 0) return;
        // Keep the hold while the pointer slides off the button
        e.currentTarget.setPointerCapture(e.pointerId);
        press();
      }}
      onPointerUp={(e) => {
        onPointerUp?.(e);
        release();
      }}
      onPointerCancel={(e) => {
        onPointerCancel?.(e);
        release();
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (isHoldKey(e.key) && !e.repeat) press();
      }}
      onKeyUp={(e) => {
        onKeyUp?.(e);
        if (isHoldKey(e.key)) release();
      }}
      onBlur={(e) => {
        onBlur?.(e);
        release();
      }}
      onContextMenu={(e) => e.preventDefault()}
    >
      <span
        aria-hidden
        data-slot="long-press-button-fill"
        onTransitionEnd={(e) => {
          if (e.target !== e.currentTarget || !held || confirmed.current) return;
          confirmed.current = true;
          onConfirm?.();
        }}
        className={cn(
          'pointer-events-none absolute inset-0 -z-10 origin-left bg-[var(--long-press-button-fill,color-mix(in_oklch,currentColor_20%,transparent))]',
          // Sweep while held, ease back quickly on release
          'scale-x-0 transition-transform duration-200 ease-out',
          held && 'scale-x-100 duration-(--long-press-button-duration) ease-linear',
          // Reduced motion: cover the button and fade in over the same time
          'motion-reduce:scale-x-100 motion-reduce:opacity-0 motion-reduce:transition-opacity',
          held && 'motion-reduce:opacity-100',
        )}
      />
      {children}
      {hint && (
        <span id={hintId} className="sr-only">
          {hint}
        </span>
      )}
    </Button>
  );
}

export default function Component() {
  const [confirmed, setConfirmed] = useState<string | null>(null);

  return (
    <div className="flex flex-col items-center gap-6">
      <LongPressButton variant="destructive" onConfirm={() => setConfirmed('Project deleted')}>
        <Trash2 /> Hold to delete project
      </LongPressButton>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <LongPressButton variant="outline" duration={600} onConfirm={() => setConfirmed('Archived')}>
          Archive (0.6 s)
        </LongPressButton>
        <LongPressButton
          variant="outline"
          duration={2000}
          fillColor="color-mix(in oklch, var(--primary) 25%, transparent)"
          onConfirm={() => setConfirmed('Device erased')}
        >
          Erase device (2 s)
        </LongPressButton>
        <LongPressButton
          variant="ghost"
          fillColor="color-mix(in oklch, var(--destructive) 20%, transparent)"
          onConfirm={() => setConfirmed('Signed out everywhere')}
        >
          Sign out everywhere
        </LongPressButton>
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        {confirmed ?? 'Press and hold a button until the fill reaches the end'}
      </p>
    </div>
  );
}
