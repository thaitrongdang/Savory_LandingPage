'use client'

import { ArrowRight, CheckCircle2, Compass, Layers, Sparkles, Wallet, type LucideIcon } from 'lucide-react'
import { BlurText, ScrollReveal } from '@/components/effects/ReactBits'
import { Button } from '@/components/ui'
import { useLang } from '@/state/LanguageContext'
import { cn } from '@/lib/format'

interface Phase {
  badgeVi: string
  badgeEn: string
  periodVi: string
  periodEn: string
  titleVi: string
  titleEn: string
  highlight?: boolean
  icon: LucideIcon
  accentCls: string
  badgeCls: string
  bulletsVi: string[]
  bulletsEn: string[]
}

const PHASES: Phase[] = [
  {
    badgeVi: 'Giai đoạn 1 · Hiện tại',
    badgeEn: 'Phase 1 · Now',
    periodVi: 'MVP Đang vận hành',
    periodEn: 'Live MVP',
    titleVi: 'Xây dựng cốt lõi & trải nghiệm',
    titleEn: 'Build the Core & Experience',
    icon: Layers,
    accentCls: 'text-terra',
    badgeCls: 'bg-terra-wash text-terra',
    bulletsVi: [
      'Lên thực đơn 7 ngày bằng Savory AI (RAG + pgvector + khóa ngân sách)',
      'Giỏ đi chợ so giá thật 3.621 SKU Co.op Online & GO!',
      'Thanh toán SePay VietQR tự động & sổ tiết kiệm tuần',
    ],
    bulletsEn: [
      '7-day AI meal planning (RAG + pgvector + hard budget lock)',
      'Real-time grocery cart across 3,621 Co.op Online & GO! SKUs',
      'Dynamic SePay VietQR checkout & weekly savings ledger',
    ],
  },
  {
    badgeVi: 'Giai đoạn 2 · 2027',
    badgeEn: 'Phase 2 · 2027',
    periodVi: 'Mở rộng & Cá nhân hóa',
    periodEn: 'Scale & Personalize',
    titleVi: 'Đa phương thức & Sức khỏe gia đình',
    titleEn: 'Expand & Personalize',
    icon: Compass,
    accentCls: 'text-herb',
    badgeCls: 'bg-herb-wash text-herb',
    bulletsVi: [
      'Thực đơn chung cho gia đình nhiều thế hệ & nhóm ở ghép',
      'Vision AI quét tủ lạnh & hóa đơn để tự trừ nguyên liệu có sẵn',
      'Phân tích dinh dưỡng chuyên sâu & mục tiêu tiết kiệm thông minh',
    ],
    bulletsEn: [
      'Shared meal plans for multi-member families & households',
      'Vision AI fridge & receipt scanning to auto-deduct pantry stock',
      'Personalized nutrition insights & smarter automated savings goals',
    ],
  },
  {
    badgeVi: 'Giai đoạn 3 · 2028+',
    badgeEn: 'Phase 3 · 2028+',
    periodVi: 'Tích hợp chiến lược',
    periodEn: 'Strategic Fit',
    titleVi: 'Tích hợp sâu hệ sinh thái MoMo',
    titleEn: 'Integrate Deeply with MoMo',
    highlight: true,
    icon: Sparkles,
    accentCls: 'text-[#d82d8b]',
    badgeCls: 'bg-[#fdf0f7] text-[#d82d8b]',
    bulletsVi: [
      'MoMo Mini App phục vụ hơn 30 triệu người dùng ví thanh toán 1 chạm',
      'Tự động đưa tiền dư ăn uống hàng tuần sinh lời trong Túi Thần Tài',
      'Dịch vụ tài chính & bán lẻ cao cấp kết nối chuỗi siêu thị toàn quốc',
    ],
    bulletsEn: [
      'Native MoMo Mini App reaching 30M+ wallet users with 1-tap checkout',
      'Auto-route weekly meal surplus directly into MoMo Túi Thần Tài for yield',
      'Premium retail & personal wealth services across national grocery chains',
    ],
  },
]

export function FuturePathway() {
  const { lang, t } = useLang()

  return (
    <section id="lo-trinh" className="scroll-mt-24 py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <ScrollReveal>
          <div className="max-w-[740px]">
            <p className="text-[13px] font-medium tracking-wide text-terra uppercase sm:text-[14px]">
              {t('Lộ trình & Tầm nhìn', 'Future Pathway & Vision')}
            </p>
            <h2 className="mt-2.5 text-[29px] leading-[1.14] font-semibold tracking-[-0.03em] sm:mt-3 sm:text-[44px]">
              <BlurText
                key={lang}
                text={t(
                  'Từ trợ lý lên thực đơn AI đến người bạn đồng hành tài chính thông minh trên MoMo.',
                  'From an AI meal planner to a smarter financial companion on MoMo.',
                )}
                delay={45}
              />
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid gap-5 sm:mt-12 md:grid-cols-3 lg:gap-6">
          {PHASES.map((phase, idx) => {
            const Icon = phase.icon
            const bullets = lang === 'en' ? phase.bulletsEn : phase.bulletsVi
            return (
              <ScrollReveal key={phase.titleEn} delay={idx * 90}>
                <article
                  className={cn(
                    'relative flex h-full flex-col rounded-[26px] bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-float sm:rounded-[30px] sm:p-7',
                    phase.highlight
                      ? 'ring-2 ring-[#d82d8b]/30 shadow-[0_20px_50px_-24px_rgba(216,45,139,0.28)]'
                      : 'ring-1 ring-ink/[0.04]',
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={cn('inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-semibold', phase.badgeCls)}>
                      <Icon size={13} strokeWidth={2.2} />
                      {lang === 'en' ? phase.badgeEn : phase.badgeVi}
                    </span>
                    <span className="text-[11.5px] font-semibold text-muted">
                      {lang === 'en' ? phase.periodEn : phase.periodVi}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[20px] leading-[1.25] font-semibold tracking-[-0.02em] text-ink">
                    {lang === 'en' ? phase.titleEn : phase.titleVi}
                  </h3>

                  <ul className="mt-4 flex-1 space-y-3">
                    {bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-ink/80">
                        <CheckCircle2 size={16} strokeWidth={2} className={cn('mt-0.5 shrink-0', phase.accentCls)} />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </ScrollReveal>
            )
          })}
        </div>

        {/* MoMo Ecosystem Vision Banner */}
        <ScrollReveal delay={180}>
          <div className="mt-6 flex flex-col justify-between gap-6 rounded-[26px] bg-[#191A18] p-6 text-white shadow-float sm:mt-8 sm:rounded-[32px] sm:p-8 lg:flex-row lg:items-center lg:px-10">
            <div className="flex items-start gap-4 sm:items-center">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#A50064] text-white shadow-[0_10px_24px_-8px_rgba(165,0,100,0.75)]">
                <span className="grid grid-cols-2 gap-[2px] text-[13px] leading-none font-extrabold tracking-tight">
                  <span>m</span>
                  <span>o</span>
                  <span>m</span>
                  <span>o</span>
                </span>
              </div>
              <div>
                <p className="text-[12px] font-semibold tracking-[0.06em] text-[#ff7cc3] uppercase">
                  {t('Tích hợp hệ sinh thái MoMo', 'Seamless MoMo Ecosystem Fit')}
                </p>
                <h3 className="mt-1 text-[20px] leading-[1.25] font-semibold tracking-[-0.02em] sm:text-[24px]">
                  {t(
                    'MoMo Mini App · Sinh lời tự động cùng Túi Thần Tài',
                    'MoMo Mini App · Compounding Weekly Surplus with Túi Thần Tài',
                  )}
                </h3>
                <p className="mt-1.5 max-w-[600px] text-[13.5px] leading-relaxed text-white/65 sm:text-[14.5px]">
                  {t(
                    'Mỗi tuần tiết kiệm hơn 100.000đ tiền đi chợ không nằm yên trong sổ ghi chép — mà được chuyển mượt vào sản phẩm sinh lời ngay trên MoMo.',
                    'Over 100,000 VND saved from groceries every week doesn’t sit idle — it flows smoothly into yield-bearing savings right inside MoMo.',
                  )}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-4 py-2 text-[13px] font-medium text-white/90 ring-1 ring-white/10">
                <Wallet size={15} className="text-[#4ade80]" />
                {t('30M+ người dùng MoMo', '30M+ MoMo Users')}
              </div>
              <Button to="/workspace" variant="primary" size="lg" icon={<ArrowRight size={16} strokeWidth={2.2} />}>
                {t('Trải nghiệm ngay', 'Try Savory Now')}
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
