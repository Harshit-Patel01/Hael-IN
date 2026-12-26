import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { CustomEase } from 'gsap/CustomEase'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// The active portfolio has its own scoped owners. Do not import the legacy
// motion module: it registers global defaults for the previous design.
gsap.registerPlugin(useGSAP, CustomEase, ScrollToPlugin, ScrollTrigger)

export const PORTFOLIO_EASE = CustomEase.create('applepiee-enter', '0.23,1,0.32,1')
export { gsap, ScrollTrigger, useGSAP }
