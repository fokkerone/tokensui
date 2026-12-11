import styles from './tokens.module.css'

const sliderRootClasses =
  'relative flex w-full touch-none select-none items-center data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col'

const sliderTrackClasses = `relative overflow-hidden rounded-full bg-accent data-[orientation=horizontal]:h-(--c-slider-track-height) data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-(--c-slider-track-width) ${styles.root}`

const sliderThumbClasses = `border-primary bg-background ring-ring/20 block size-(--c-slider-thumb-size) shrink-0 rounded-full border-(length:--c-slider-thumb-border) shadow-sm transition-[color,box-shadow] outline-none hover:ring-4 data-[focused]:ring-4 data-[touched]:ring-4 data-[dragging]:ring-4 disabled:pointer-events-none disabled:opacity-50 ${styles.root}`

export { sliderRootClasses, sliderTrackClasses, sliderThumbClasses }
