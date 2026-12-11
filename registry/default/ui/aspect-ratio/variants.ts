import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

// The consumer sets the `--ratio` custom property inline; the token supplies a
// fallback ratio when `--ratio` is absent. Behaviour is unchanged when a ratio
// is provided.
const aspectRatioVariants = cva(
  `relative aspect-[var(--ratio,var(--c-aspect-ratio-default))] ${styles.root}`,
)

export { aspectRatioVariants }
