import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

function Empty({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty"
      className={cn(
        'ds-:gap-4 ds-:rounded-lg ds-:border-dashed ds-:p-12 ds-:flex ds-:w-full ds-:min-w-0 ds-:flex-1 ds-:flex-col ds-:items-center ds-:justify-center ds-:text-center ds-:text-balance',
        className,
      )}
      {...props}
    />
  );
}

function EmptyHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty-header"
      className={cn('ds-:gap-2 ds-:flex ds-:max-w-sm ds-:flex-col ds-:items-center', className)}
      {...props}
    />
  );
}

const emptyMediaVariants = cva(
  'ds-:mb-2 ds-:flex ds-:shrink-0 ds-:items-center ds-:justify-center ds-:[&_svg]:pointer-events-none ds-:[&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'ds-:bg-transparent',
        icon: 'ds-:bg-muted ds-:text-foreground ds-:flex ds-:size-10 ds-:shrink-0 ds-:items-center ds-:justify-center ds-:rounded-lg ds-:[&_svg:not([class*=size-])]:size-6',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

function EmptyMedia({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof emptyMediaVariants>) {
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      className={cn(emptyMediaVariants({ variant, className }))}
      {...props}
    />
  );
}

function EmptyTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty-title"
      className={cn('ds-:text-lg ds-:font-medium ds-:tracking-tight', className)}
      {...props}
    />
  );
}

function EmptyDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <div
      data-slot="empty-description"
      className={cn(
        'ds-:text-sm/relaxed ds-:text-muted-foreground ds-:[&>a:hover]:text-primary ds-:[&>a]:underline ds-:[&>a]:underline-offset-4',
        className,
      )}
      {...props}
    />
  );
}

function EmptyContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty-content"
      className={cn(
        'ds-:gap-4 ds-:text-sm ds-:flex ds-:w-full ds-:max-w-sm ds-:min-w-0 ds-:flex-col ds-:items-center ds-:text-balance',
        className,
      )}
      {...props}
    />
  );
}

export { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent, EmptyMedia };
