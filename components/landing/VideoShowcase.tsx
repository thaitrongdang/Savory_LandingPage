'use client'

import { useRef, useState } from 'react'
import { Play, Sparkles, Volume2 } from 'lucide-react'
import { BlurText, Magnet, ScrollReveal, ShinyText } from '@/components/effects/ReactBits'
import { useLang } from '@/state/LanguageContext'
import { cn } from '@/lib/format'

interface Chapter {
  time: number
  stamp: string
  labelVi: string
  labelEn: string
}

const CHAPTERS: Chapter[] = [
  { time: 0, stamp: '00:00', labelVi: 'Vấn đề mỗi ngày', labelEn: 'Daily Pain' },
  { time: 20, stamp: '00:20', labelVi: 'Lõi Savory AI', labelEn: 'AI is the Core' },
  { time: 90, stamp: '01:30', labelVi: 'Thực đơn & So giá', labelEn: 'Plan & Real Prices' },
  { time: 114, stamp: '01:54', labelVi: 'VietQR & Tiết kiệm', labelEn: 'VietQR & Savings' },
  { time: 126, stamp: '02:06', labelVi: 'Kiến trúc hệ thống', labelEn: 'Architecture' },
]

export function VideoShowcase() {
  const { lang, t } = useLang()
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [started, setStarted] = useState(false)
  const [activeIdx, setActiveIdx] = useState(0)

  const playFrom = (seconds: number, idx?: number) => {
    const el = videoRef.current
    if (!el) return
    el.currentTime = seconds
    setStarted(true)
    if (typeof idx === 'number') setActiveIdx(idx)
    void el.play().catch(() => {})
  }

  const onTimeUpdate = () => {
    const el = videoRef.current
    if (!el) return
    const cur = el.currentTime
    let idx = 0
    for (let i = 0; i < CHAPTERS.length; i++) {
      if (cur >= CHAPTERS[i].time - 0.5) idx = i
    }
    setActiveIdx(idx)
  }

  return (
    <section id="video-ra-mat" className="scroll-mt-24 py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-[680px]">
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.12em] uppercase sm:text-[13.5px]">
                <Sparkles size={14} strokeWidth={2} className="text-terra" />
                <ShinyText text={t('Phim ra mắt chính thức · 3 phút', 'Official Launch Film · 3 Min')} />
              </p>
              <h2 className="mt-2.5 text-[29px] leading-[1.14] font-semibold tracking-[-0.03em] sm:mt-3 sm:text-[44px]">
                <BlurText
                  key={lang}
                  text={t(
                    'AI ở cốt lõi. Giá thật. Tiết kiệm thật.',
                    'AI at the core. Real prices. Real savings.',
                  )}
                  delay={45}
                />
              </h2>
            </div>
            <p className="max-w-[380px] text-[14.5px] leading-[1.6] text-muted sm:text-[15.5px]">
              {t(
                'Xem trọn vẹn luồng Savory từ 5 bước khai báo, RAG + pgvector stream thời gian thực, đến giỏ hàng Co.op Online & GO! và thanh toán SePay VietQR.',
                'Watch the full live loop — from 5-step onboarding and real-time RAG + pgvector streaming to Co.op Online & GO! price matching and SePay VietQR.',
              )}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="mt-8 overflow-hidden rounded-[26px] bg-[#141413] p-2 shadow-[0_28px_72px_-24px_rgba(25,26,24,0.45)] ring-1 ring-ink/10 sm:mt-10 sm:rounded-[34px] sm:p-3">
            {/* 16:9 Cinema Frame */}
            <div className="relative aspect-video w-full overflow-hidden rounded-[20px] bg-black sm:rounded-[24px]">
              <video
                ref={videoRef}
                src="/assets/video/savory-launch-3min.mp4"
                poster="/assets/video/savory-launch-poster.jpg"
                controls={started}
                playsInline
                preload="metadata"
                onPlay={() => setStarted(true)}
                onTimeUpdate={onTimeUpdate}
                className="h-full w-full object-cover"
              />

              {/* Crisp editorial overlay before first play */}
              {!started && (
                <button
                  type="button"
                  onClick={() => playFrom(0, 0)}
                  aria-label={t('Phát video giới thiệu Savory 3 phút', 'Play 3-minute Savory launch video')}
                  className="group absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-black/70 via-black/25 to-black/20 p-6 text-center transition-colors hover:bg-black/35"
                >
                  <Magnet padding={64} magnetStrength={4}>
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-terra text-white shadow-[0_14px_34px_-6px_rgba(232,76,43,0.75)] ring-8 ring-white/15 transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                      <Play size={28} strokeWidth={2} className="ml-1 fill-current sm:h-8 sm:w-8" />
                    </span>
                  </Magnet>
                  <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-black/55 px-4 py-1.5 text-[12.5px] font-semibold text-white ring-1 ring-white/15 backdrop-blur-md sm:text-[13.5px]">
                    <Volume2 size={14} strokeWidth={2} className="text-terra" />
                    {t('Xem phim giới thiệu Savory · 03:00', 'Watch Savory Launch Film · 03:00')}
                  </span>
                </button>
              )}
            </div>

            {/* Interactive chapter jump bar */}
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1.5 pb-1 sm:mt-3 sm:px-2">
              <div className="no-scrollbar flex w-full items-center gap-1.5 overflow-x-auto sm:w-auto">
                {CHAPTERS.map((ch, i) => {
                  const active = started && activeIdx === i
                  return (
                    <button
                      key={ch.stamp}
                      type="button"
                      onClick={() => playFrom(ch.time, i)}
                      className={cn(
                        'inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-all sm:px-3.5 sm:text-[12.5px]',
                        active
                          ? 'bg-terra text-white shadow-[0_4px_14px_-4px_rgba(232,76,43,0.7)]'
                          : 'bg-white/[0.06] text-white/75 hover:bg-white/[0.12] hover:text-white',
                      )}
                    >
                      <span className="tabular font-semibold opacity-75">{ch.stamp}</span>
                      <span>{lang === 'en' ? ch.labelEn : ch.labelVi}</span>
                    </button>
                  )
                })}
              </div>
              <span className="hidden text-[12px] font-medium text-white/45 lg:inline">
                {t('Nhấn mốc thời gian để nhảy thẳng tới từng phần', 'Click any chapter to jump straight in')}
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
