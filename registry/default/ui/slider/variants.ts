import { sliderClasses } from './tokens'
import styles from './tokens.module.css'

const sliderRootClasses  = sliderClasses.root
const sliderTrackClasses = `${sliderClasses.track} ${styles.root}`
const sliderThumbClasses = `${sliderClasses.thumb} ${styles.root}`

export { sliderRootClasses, sliderTrackClasses, sliderThumbClasses }
