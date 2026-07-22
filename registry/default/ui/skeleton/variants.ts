import { cva } from 'class-variance-authority'

// Skeleton — single part, radius token only
export const skeletonVariants = cva('bg-muted rounded-(--skeleton-radius) animate-pulse')
