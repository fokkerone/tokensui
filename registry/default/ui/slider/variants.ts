import styles from './tokens.module.css'
import local from './slider.module.css'

const sliderRootClasses =
  'relative flex w-full touch-none select-none items-center data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col'

const sliderTrackClasses = `relative overflow-hidden rounded-full data-[orientation=vertical]:h-full ${styles.root} ${local.track}`

const sliderThumbClasses = `block shrink-0 rounded-full transition-[color,box-shadow] outline-none hover:ring-4 data-[focused]:ring-4 data-[touched]:ring-4 data-[dragging]:ring-4 disabled:pointer-events-none disabled:opacity-50 ${styles.root} ${local.thumb}`

export { sliderRootClasses, sliderTrackClasses, sliderThumbClasses }
