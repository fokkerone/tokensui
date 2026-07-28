import { cva } from 'class-variance-authority'

// The consumer sets the `--ratio` custom property inline; the token supplies a
// fallback ratio when `--ratio` is absent. Behaviour is unchanged when a ratio
// is provided.
const aspectRatioVariants = cva(
  'relative aspect-[var(--ratio,var(--aspect-ratio-default))]',
)

export { aspectRatioVariants }
