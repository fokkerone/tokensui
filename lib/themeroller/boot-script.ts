import { CSS_KEY, STYLE_ID } from './constants'

/** Inline <head> script: re-applies the persisted CSS before first paint (no flash). */
export const THEMEROLLER_BOOT_SCRIPT = `try{var c=sessionStorage.getItem('${CSS_KEY}')||localStorage.getItem('${CSS_KEY}');if(c){var s=document.createElement('style');s.id='${STYLE_ID}';s.textContent=c;document.head.appendChild(s)}}catch(_){}`
