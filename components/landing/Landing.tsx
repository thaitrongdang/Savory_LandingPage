'use client'

import { useEffect } from 'react'
import { ScrollProgressBar } from '@/components/effects/ReactBits'
import { Nav } from './Nav'
import { Hero } from './Hero'
import { MarqueeRibbon } from './MarqueeRibbon'
import { Problem } from './Problem'
import { VideoShowcase } from './VideoShowcase'
import { SampleMenu } from './SampleMenu'
import { Journey } from './Journey'
import { Intelligence } from './Intelligence'
import { BusinessModel } from './BusinessModel'
import { FuturePathway } from './FuturePathway'
import { Team } from './Team'
import { Footer } from './Footer'

export function Landing() {
  // Enable silky smooth wheel glide + gentle desktop proximity snap on Landing Page only
  useEffect(() => {
    const html = document.documentElement
    html.classList.add('landing-smooth-snap')

    // Subtle damped wheel smoothing for stepped desktop mouse wheels (leaves trackpads & mobile 100% native)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (reduced || !finePointer) {
      return () => {
        html.classList.remove('landing-smooth-snap')
      }
    }

    let targetY = window.scrollY
    let currentY = window.scrollY
    let raf = 0
    let active = false

    const tick = () => {
      const diff = targetY - currentY
      if (Math.abs(diff) < 0.6) {
        window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior })
        active = false
        raf = 0
        return
      }
      currentY += diff * 0.14
      window.scrollTo({ top: currentY, behavior: 'instant' as ScrollBehavior })
      raf = requestAnimationFrame(tick)
    }

    const onWheel = (e: WheelEvent) => {
      // Only smooth discrete desktop mouse wheel steps; leave horizontal / pinch-zoom / fine trackpads untouched
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
      const isSteppedMouseWheel = e.deltaMode === 1 || (e.deltaMode === 0 && Math.abs(e.deltaY) >= 48 && Number.isInteger(e.deltaY))
      if (!isSteppedMouseWheel) return

      const el = e.target as HTMLElement | null
      if (el?.closest('input, textarea, select, [data-native-scroll]')) return

      e.preventDefault()
      const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY
      if (!active) {
        currentY = window.scrollY
        targetY = currentY
      }
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      targetY = Math.max(0, Math.min(maxScroll, targetY + delta * 0.92))
      if (!active) {
        active = true
        raf = requestAnimationFrame(tick)
      }
    }

    const onManualScroll = () => {
      if (!active) {
        currentY = window.scrollY
        targetY = currentY
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('scroll', onManualScroll, { passive: true })
    return () => {
      html.classList.remove('landing-smooth-snap')
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('scroll', onManualScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="relative min-h-screen overflow-x-clip bg-cream">
      {/* Subtle Velo-style warm terracotta & soft peach ambient gradient wash across the light canvas */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(62% 48% at 12% 18%, rgba(253, 214, 188, 0.42) 0%, rgba(253, 214, 188, 0) 68%), radial-gradient(54% 46% at 88% 28%, rgba(232, 76, 43, 0.085) 0%, rgba(232, 76, 43, 0) 70%), radial-gradient(58% 48% at 22% 72%, rgba(245, 181, 150, 0.24) 0%, rgba(245, 181, 150, 0) 72%), radial-gradient(52% 44% at 82% 86%, rgba(251, 207, 178, 0.34) 0%, rgba(251, 207, 178, 0) 70%)',
        }}
      />
      <div className="relative z-10">
        <ScrollProgressBar />
        <Nav />
        <main>
          <Hero />
          <MarqueeRibbon />
          <Problem />
          <VideoShowcase />
          <SampleMenu />
          <Journey />
          <Intelligence />
          <BusinessModel />
          <FuturePathway />
          <Team />
        </main>
        <Footer />
      </div>
    </div>
  )
}
