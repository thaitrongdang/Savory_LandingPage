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
import { Comparison } from './Comparison'
import { BusinessModel } from './BusinessModel'
import { FuturePathway } from './FuturePathway'
import { WhySavory } from './WhySavory'
import { Team } from './Team'
import { Footer } from './Footer'

export function Landing() {
  // Velo-grade frame-rate-independent inertial smooth scroll + gentle proximity section settle
  useEffect(() => {
    const doc = document.documentElement
    doc.classList.add('landing-smooth-snap')

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const touchOnly = window.matchMedia('(pointer: coarse)').matches
    if (reduced || touchOnly) {
      return () => {
        doc.classList.remove('landing-smooth-snap')
      }
    }

    let currentY = window.scrollY || 0
    let targetY = currentY
    let lastAppliedY = currentY
    let rafId = 0
    let snapTimer = 0
    let lastTime = 0
    let programmatic = false
    let wheelActive = false
    let activeRate = 11.5
    let lastSnappedY = -1
    let lastWheelStamp = 0

    const maxScrollY = () => Math.max(0, doc.scrollHeight - window.innerHeight)

    const hasScrollableAncestor = (node: EventTarget | null, dy: number) => {
      for (let el = node as HTMLElement | null; el && el !== document.body && el !== doc; el = el.parentElement) {
        if (el.hasAttribute('data-no-smooth-scroll')) return true
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') return true
        const style = getComputedStyle(el)
        const oy = style.overflowY
        if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight + 2) {
          if (dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true
          if (dy < 0 && el.scrollTop > 1) return true
        }
      }
      return false
    }

    const applyScrollY = (y: number) => {
      programmatic = true
      lastAppliedY = y
      const prev = doc.style.scrollBehavior
      doc.style.scrollBehavior = 'auto'
      window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior })
      doc.style.scrollBehavior = prev
      programmatic = false
    }

    const getSnapOffset = () => {
      const pad = parseFloat(getComputedStyle(doc).scrollPaddingTop)
      return Number.isFinite(pad) && pad > 0 ? pad : 84
    }

    const getSnapTargets = () => {
      const maxY = maxScrollY()
      const offset = getSnapOffset()
      const nodes = document.querySelectorAll('main > section, footer')
      const targets: number[] = [0]
      nodes.forEach((el, i) => {
        const rect = el.getBoundingClientRect()
        const y = i === 0 ? 0 : Math.max(0, Math.min(maxY, Math.round(rect.top + (window.scrollY || 0) - offset)))
        if (!targets.includes(y)) targets.push(y)
      })
      if (!targets.includes(maxY)) targets.push(maxY)
      return targets
    }

    const tick = (now: number) => {
      rafId = 0
      const dt = lastTime ? Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000)) : 1 / 60
      lastTime = now
      const diff = targetY - currentY
      if (Math.abs(diff) < 0.4) {
        currentY = targetY
        applyScrollY(currentY)
        lastTime = 0
        wheelActive = false
        return
      }
      currentY += diff * (1 - Math.exp(-dt * activeRate))
      applyScrollY(currentY)
      rafId = requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (!rafId) {
        lastTime = 0
        rafId = requestAnimationFrame(tick)
      }
    }

    const scheduleSnap = () => {
      window.clearTimeout(snapTimer)
      snapTimer = window.setTimeout(() => {
        if (maxScrollY() <= 4) return
        if (Date.now() - lastWheelStamp < 140) {
          scheduleSnap()
          return
        }
        const maxY = maxScrollY()
        const threshold = Math.min(130, window.innerHeight * 0.16)
        const targets = getSnapTargets()
        let bestY = -1
        let bestDist = Infinity
        for (const t of targets) {
          const dist = Math.abs(targetY - t)
          if (dist < bestDist) {
            bestDist = dist
            bestY = t
          }
        }
        if (bestY >= 0 && bestDist > 2 && bestDist <= threshold && Math.abs(bestY - lastSnappedY) > 4) {
          lastSnappedY = bestY
          targetY = Math.max(0, Math.min(maxY, bestY))
          activeRate = 9
          startLoop()
        }
      }, 170)
    }

    const scrollToY = (y: number, rate = 9.5) => {
      window.clearTimeout(snapTimer)
      if (!rafId) currentY = window.scrollY || 0
      targetY = Math.max(0, Math.min(maxScrollY(), y))
      activeRate = rate
      lastSnappedY = targetY
      startLoop()
    }

    const onWheel = (e: WheelEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey) return
      if (maxScrollY() <= 4) return
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
      let dy = e.deltaY
      if (!dy) return
      if (e.deltaMode === 1) dy *= 18
      else if (e.deltaMode === 2) dy *= window.innerHeight * 0.85
      if (hasScrollableAncestor(e.target, dy)) return

      e.preventDefault()
      if (!wheelActive) {
        currentY = window.scrollY || 0
        targetY = currentY
        wheelActive = true
      }
      targetY = Math.max(0, Math.min(maxScrollY(), targetY + dy))
      if (lastSnappedY >= 0 && Math.abs(targetY - lastSnappedY) > 64) lastSnappedY = -1
      activeRate = 11.5
      lastWheelStamp = Date.now()
      startLoop()
      scheduleSnap()
    }

    const onScroll = () => {
      if (programmatic) return
      const y = window.scrollY || 0
      if (rafId && Math.abs(y - lastAppliedY) <= 3) return
      if (rafId) {
        cancelAnimationFrame(rafId)
        rafId = 0
      }
      window.clearTimeout(snapTimer)
      wheelActive = false
      currentY = y
      targetY = y
      lastAppliedY = y
    }

    const onResize = () => {
      const maxY = maxScrollY()
      currentY = Math.min(currentY, maxY)
      targetY = Math.min(targetY, maxY)
    }

    const onAnchorClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!a) return
      const hash = a.getAttribute('href') || ''
      if (hash.length <= 1) return
      const target = document.querySelector(hash)
      if (!target) return
      e.preventDefault()
      const rect = target.getBoundingClientRect()
      const y = Math.max(0, Math.min(maxScrollY(), Math.round(rect.top + (window.scrollY || 0) - getSnapOffset())))
      window.history.replaceState(null, '', hash)
      scrollToY(y, 9.5)
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    document.addEventListener('click', onAnchorClick)

    return () => {
      doc.classList.remove('landing-smooth-snap')
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('click', onAnchorClick)
      window.clearTimeout(snapTimer)
      if (rafId) cancelAnimationFrame(rafId)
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
          <Comparison />
          <BusinessModel />
          <FuturePathway />
          <WhySavory />
          <Team />
        </main>
        <Footer />
      </div>
    </div>
  )
}
