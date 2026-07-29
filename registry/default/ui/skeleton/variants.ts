import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

// Skeleton — single part, radius token only
export const skeletonVariants = cva(`bg-muted rounded-(--skeleton-radius) animate-pulse ${styles.root}`)
