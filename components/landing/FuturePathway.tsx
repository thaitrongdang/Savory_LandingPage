'use client'

import { ArrowRight } from 'lucide-react'
import { BlurText, ScrollReveal } from '@/components/effects/ReactBits'
import { Button } from '@/components/ui'
import { useLang } from '@/state/LanguageContext'
import { cn } from '@/lib/format'

interface Phase {
  step: string
  timeVi: string
  timeEn: string
  titleVi: string
  titleEn: string
  dotCls: string
  bulletsVi: string[]
  bulletsEn: string[]
}

const PHASES: Phase[] = [
  {
    step: '01',
    timeVi: 'Hiện tại · Live MVP',
    timeEn: 'Now · Live MVP',
    titleVi: 'Cốt lõi AI & Giỏ hàng giá thật',
    titleEn: 'Build the Core & Experience',
    dotCls: 'bg-terra ring-4 ring-terra/20',
    bulletsVi: [
      'Lên thực đơn 7 ngày bằng Savory AI (RAG + pgvector + khóa ngân sách)',
      'Giỏ đi chợ so giá thật 3.621 SKU Co.op Online & GO!',
      'Thanh toán SePay VietQR tự động & sổ tiết kiệm tuần',
    ],
    bulletsEn: [
      '7-day AI meal planning with RAG + pgvector & hard budget lock',
      'Real-time grocery cart across 3,621 Co.op Online & GO! SKUs',
      'Dynamic SePay VietQR checkout & weekly savings ledger',
    ],
  },
  {
    step: '02',
    timeVi: '2027 · Mở rộng',
    timeEn: '2027 · Scale',
    titleVi: 'Gia đình & Cá nhân hóa sâu',
    titleEn: 'Expand & Personalize',
    dotCls: 'bg-ink ring-4 ring-ink/10',
    bulletsVi: [
      'Thực đơn dùng chung cho gia đình nhiều thế hệ & nhóm ở ghép',
      'Vision AI quét tủ lạnh & hóa đơn để tự trừ đồ có sẵn',
      'Phân tích dinh dưỡng chuyên sâu & mục tiêu tiết kiệm thông minh',
    ],
    bulletsEn: [
      'Shared meal plans for multi-member families & households',
      'Vision AI fridge & receipt scanning to auto-deduct pantry stock',
      'Nutrition insights & smarter automated savings goals',
    ],
  },
  {
    step: '03',
    timeVi: '2028+ · Hệ sinh thái',
    timeEn: '2028+ · Ecosystem',
    titleVi: 'Tích hợp sâu cùng MoMo',
    titleEn: 'Integrate Deeply with MoMo',
    dotCls: 'bg-[#A50064] ring-4 ring-[#A50064]/20',
    bulletsVi: [
      'MoMo Mini App tiếp cận 30M+ người dùng với thanh toán 1 chạm',
      'Tự động đưa tiền dư ăn uống hàng tuần sinh lời trong Túi Thần Tài',
      'Hệ sinh thái dịch vụ tài chính & bán lẻ kết nối chuỗi siêu thị toàn quốc',
    ],
    bulletsEn: [
      'Native MoMo Mini App reaching 30M+ users with 1-tap payments',
      'Auto-route weekly food surplus into MoMo Túi Thần Tài for yield',
      'Premium retail & personal wealth services across national grocers',
    ],
  },
]

export function FuturePathway() {
  const { lang, t } = useLang()

  return (
    <section id="lo-trinh" className="scroll-mt-24 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <ScrollReveal>
          <div className="max-w-[700px]">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-terra uppercase">
              {t('Lộ trình tương lai', 'Future Pathway')}
            </p>
            <h2 className="mt-3 text-[30px] leading-[1.12] font-semibold tracking-[-0.035em] text-ink sm:text-[46px]">
              <BlurText
                key={lang}
                text={t(
                  'Từ trợ lý lên thực đơn đến người bạn đồng hành tài chính trên MoMo.',
                  'From an AI meal planner to a smarter financial companion on MoMo.',
                )}
                delay={45}
              />
            </h2>
          </div>
        </ScrollReveal>

        {/* Architectural Horizontal Timeline (no card clutter) */}
        <div className="relative mt-12 sm:mt-16">
          {/* Continuous architectural hairline on desktop */}
          <div aria-hidden className="pointer-events-none absolute top-[7px] right-0 left-0 hidden h-px bg-ink/[0.12] md:block" />

          <div className="grid gap-10 md:grid-cols-3 md:gap-10 lg:gap-12">
            {PHASES.map((phase, idx) => {
              const bullets = lang === 'en' ? phase.bulletsEn : phase.bulletsVi
              return (
                <ScrollReveal key={phase.step} delay={idx * 90}>
                  <article className="relative flex h-full flex-col">
                    {/* Node dot + timeframe */}
                    <div className="flex items-center gap-3">
                      <span className={cn('relative z-10 h-3.5 w-3.5 shrink-0 rounded-full', phase.dotCls)} />
                      <span className="tabular text-[12px] font-semibold tracking-[0.08em] text-muted uppercase">
                        {lang === 'en' ? phase.timeEn : phase.timeVi}
                      </span>
                    </div>

                    <h3 className="mt-6 text-[22px] leading-[1.22] font-semibold tracking-[-0.025em] text-ink">
                      {lang === 'en' ? phase.titleEn : phase.titleVi}
                    </h3>

                    <ul className="mt-4 space-y-3 border-t border-ink/[0.08] pt-4">
                      {bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-[14.5px] leading-[1.6] text-muted">
                          <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-ink/35" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </ScrollReveal>
              )
            })}
          </div>
        </div>

        {/* Sleek Obsidian MoMo Ecosystem Showcase */}
        <ScrollReveal delay={160}>
          <div className="relative mt-14 overflow-hidden rounded-[28px] bg-[#191A18] p-7 text-white shadow-[0_28px_72px_-28px_rgba(25,26,24,0.5)] sm:mt-20 sm:rounded-[34px] sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-12 lg:py-11">
            {/* Subtle ambient glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
              style={{ background: 'radial-gradient(circle, #A50064 0%, rgba(232,76,43,0.4) 55%, transparent 100%)' }}
            />

            <div className="relative flex items-start gap-5 sm:items-center">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#A50064] text-white shadow-[0_12px_28px_-8px_rgba(165,0,100,0.85)]">
                <span className="grid grid-cols-2 gap-[2px] text-[13px] leading-none font-extrabold tracking-tight">
                  <span>m</span>
                  <span>o</span>
                  <span>m</span>
                  <span>o</span>
                </span>
              </div>
              <div>
                <p className="text-[11.5px] font-semibold tracking-[0.12em] text-white/55 uppercase">
                  {t('Tầm nhìn hệ sinh thái · 30M+ người dùng', 'Ecosystem Vision · 30M+ Users')}
                </p>
                <h3 className="mt-1.5 text-[22px] leading-[1.2] font-semibold tracking-[-0.025em] sm:text-[26px]">
                  {t(
                    'MoMo Mini App · Sinh lời tự động cùng Túi Thần Tài',
                    'MoMo Mini App · Compounding Surplus with Túi Thần Tài',
                  )}
                </h3>
                <p className="mt-2 max-w-[560px] text-[14.5px] leading-[1.6] text-white/65">
                  {t(
                    'Tiền dư đi chợ hàng tuần không nằm yên trong sổ ghi chép — mà tự động chảy vào sản phẩm sinh lời ngay trong hệ sinh thái MoMo.',
                    'Weekly grocery surplus doesn’t sit idle in a note — it flows effortlessly into yield-bearing savings inside MoMo.',
                  )}
                </p>
              </div>
            </div>

            <div className="relative mt-6 shrink-0 lg:mt-0">
              <Button to="/workspace" variant="primary" size="lg" trailing={<ArrowRight size={16} strokeWidth={2} />}>
                {t('Trải nghiệm Savory', 'Launch Savory')}
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
