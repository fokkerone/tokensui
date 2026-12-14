import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './aspect-ratio.module.css'

// The consumer sets the `--ratio` custom property inline; the token supplies a
// fallback ratio when `--ratio` is absent. Behaviour is unchanged when a ratio
// is provided.
const aspectRatioVariants = cva(
  `relative ${styles.root} ${local.aspectRatio}`,
)

export { aspectRatioVariants }
