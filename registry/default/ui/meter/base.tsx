import * as React from 'react';
import { cn } from '@/registry/default/lib/utils';
import { Meter as BaseMeter } from '@base-ui/react';
import styles from './tokens.module.css';
import local from './meter.module.css';

function Meter({ className, children, ...props }: React.ComponentProps<typeof BaseMeter.Root>) {
  return (
    <BaseMeter.Root data-slot="meter" className={cn('w-full space-y-1.5', styles.root, className)} {...props}>
      {children}
      <BaseMeter.Track
        data-slot="meter-track"
        className={cn(`w-full overflow-hidden ${styles.root} ${local.track}`, className)}
        {...props}
      >
        <BaseMeter.Indicator data-slot="meter-indicator" className={`${styles.root} ${local.indicator}`} />
      </BaseMeter.Track>
    </BaseMeter.Root>
  );
}

function MeterLabel({ className, ...props }: React.ComponentProps<typeof BaseMeter.Label>) {
  return <BaseMeter.Label data-slot="meter-label" className={cn('text-sm font-medium', className)} {...props} />;
}

function MeterValue({ className, ...props }: React.ComponentProps<typeof BaseMeter.Value>) {
  return <BaseMeter.Value data-slot="meter-value" className={cn('text-sm', className)} {...props} />;
}

export { Meter, MeterLabel, MeterValue };
