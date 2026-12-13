import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './skeleton.module.css'

// Skeleton — single part, radius token only
export const skeletonVariants = cva(`animate-pulse ${styles.root} ${local.skeleton}`)
