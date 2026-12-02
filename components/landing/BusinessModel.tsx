'use client'

import { useState } from 'react'
import { ArrowRight, Check, PiggyBank, ShoppingBasket, Sparkles, UtensilsCrossed } from 'lucide-react'
import { BlurText, Magnet, ScrollReveal, ShinyText, VeloCard } from '@/components/effects/ReactBits'
import { Button, MoneyText } from '@/components/ui'
import { useLang } from '@/state/LanguageContext'
import { cn } from '@/lib/format'

const PRESETS = [600000, 900000, 1200000, 1600000]

export function BusinessModel() {
  const { lang, t } = useLang()
  const [budget, setBudget] = useState(600000)

  // Modeled from live Savory demo ratio (~81% basket spend, ~19% weekly surplus)
  const estSpend = Math.round((budget * 0.81) / 1000) * 1000
  const weeklySaved = Math.max(0, budget - estSpend)
  const yearlySaved = weeklySaved * 52

  const milestoneText =
    yearlySaved >= 12000000
      ? t('Đủ quỹ du lịch nước ngoài cuối năm', 'Enough for a year-end international trip')
      : yearlySaved >= 8000000
        ? t('Đủ quỹ nâng cấp trọn bộ đồ gia dụng bếp', 'Enough to upgrade your entire smart kitchen')
        : t('Đủ quỹ chuyến nghỉ dưỡng Đà Lạt cho 2 người', 'Enough for a 2-person Da Lat getaway')

  const DIFFERENCES = [
    {
      icon: UtensilsCrossed,
      titleVi: 'Không chỉ gợi ý công thức — mà khóa vào ngân sách tuần',
      titleEn: 'Not just recipes — hard-locked to your weekly budget',
      descVi: 'App công thức dừng ở danh sách món; Savory kiểm tra từng nguyên liệu theo 3.621 mã hàng thật để tổng tuần luôn nằm trong hạn mức.',
      descEn: 'Recipe apps stop at ideas; Savory checks every ingredient against 3,621 live store SKUs so your week always fits.',
    },
    {
      icon: ShoppingBasket,
      titleVi: 'Tự gộp giỏ, trừ đồ có sẵn & so giá Co.op Online vs GO!',
      titleEn: 'Auto-merged cart, pantry deducted & store prices compared',
      descVi: 'Bỏ hẳn bước cộng tay nguyên liệu và mở từng app đi chợ — Savory gom đúng quy cách bán lẻ và chọn nơi rẻ hơn mỗi tuần.',
      descEn: 'Skip manual grocery lists and tab-hopping — Savory groups exact retail packs and spots the cheaper chain automatically.',
    },
    {
      icon: PiggyBank,
      titleVi: 'Biến tiền dư đi chợ thành thói quen tiết kiệm thật',
      titleEn: 'Turns leftover grocery cash into real weekly savings',
      descVi: 'Thanh toán VietQR qua SePay xác nhận tự động, phần dư ngân sách chuyển ngay vào Sổ tiết kiệm cá nhân — không cần ghi chép tay.',
      descEn: 'Dynamic SePay VietQR confirms checkout automatically and sweeps your unspent food budget straight into your Savings Ledger.',
    },
  ]

  return (
    <section id="mo-hinh" className="scroll-mt-24 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <ScrollReveal>
          <div className="max-w-[740px]">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] uppercase">
              <ShinyText text={t('Tiết kiệm nhìn thấy được', 'Savings You Can Actually Feel')} />
            </p>
            <h2 className="mt-3 text-[30px] leading-[1.12] font-semibold tracking-[-0.035em] text-ink sm:text-[46px]">
              <BlurText
                key={lang}
                text={t(
                  'Thử kéo ngân sách tuần của nhà bạn — xem Savory giữ lại bao nhiêu mỗi năm.',
                  'Slide your weekly food budget — see how much Savory saves in a year.',
                )}
                delay={45}
              />
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid gap-6 sm:mt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch lg:gap-8">
          {/* Left: Interactive Weekly Budget & Annual Savings Calculator (Dark Obsidian VeloCard) */}
          <ScrollReveal>
            <VeloCard
              dark
              maxTilt={1.6}
              glowColor="rgba(232, 76, 43, 0.58)"
              className="flex h-full flex-col justify-between rounded-[28px] bg-[#191A18] p-6 text-white shadow-[0_28px_72px_-28px_rgba(25,26,24,0.5)] ring-1 ring-white/10 sm:rounded-[34px] sm:p-8 lg:p-9"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] px-3 py-1 text-[11.5px] font-semibold tracking-[0.06em] text-white/80 uppercase">
                    <Sparkles size={12.5} className="text-terra" />
                    {t('Ước tính tiết kiệm thật', 'Interactive Savings Estimator')}
                  </span>
                  <span className="text-[12px] text-white/50">{t('Dựa trên giỏ giá thật', 'Based on live basket ratio')}</span>
                </div>

                {/* Budget input header */}
                <div className="mt-7 flex items-baseline justify-between gap-4">
                  <span className="text-[13.5px] font-medium text-white/65">
                    {t('Ngân sách đi chợ mỗi tuần', 'Your weekly grocery budget')}
                  </span>
                  <MoneyText value={budget} className="tabular text-[28px] font-semibold tracking-[-0.03em] text-white sm:text-[32px]" />
                </div>

                {/* Tactile range slider */}
                <div className="mt-4">
                  <input
                    type="range"
                    min={400000}
                    max={2000000}
                    step={50000}
                    value={budget}
                    aria-label={t('Ngân sách tuần', 'Weekly food budget')}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[#E84C2B]"
                  />
                  <div className="mt-3 flex flex-wrap gap-2">
                    {PRESETS.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setBudget(p)}
                        className={cn(
                          'tabular rounded-full px-3 py-1 text-[12px] font-semibold transition-all',
                          budget === p
                            ? 'bg-terra text-white shadow-[0_6px_16px_-6px_rgba(232,76,43,0.85)]'
                            : 'bg-white/[0.07] text-white/65 hover:bg-white/[0.14] hover:text-white',
                        )}
                      >
                        {p >= 1000000 ? `${(p / 1000000).toFixed(p % 1000000 === 0 ? 0 : 1)}M` : `${p / 1000}k`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live output cards */}
                <div className="mt-7 grid grid-cols-2 gap-3">
                  <div className="rounded-[20px] bg-white/[0.05] p-4 ring-1 ring-white/[0.08]">
                    <p className="text-[12px] text-white/55">{t('Giỏ siêu thị dự kiến', 'Est. Savory basket')}</p>
                    <MoneyText value={estSpend} className="tabular mt-1.5 block text-[21px] font-semibold text-white sm:text-[24px]" />
                    <p className="mt-1 text-[11.5px] text-white/45">{t('~81% ngân sách tuần', '~81% of weekly cap')}</p>
                  </div>
                  <div className="rounded-[20px] bg-[#1F7A4C]/20 p-4 ring-1 ring-[#4ade80]/25">
                    <p className="text-[12px] text-[#86efac]">{t('Tiền dư mỗi tuần', 'Weekly surplus')}</p>
                    <MoneyText value={weeklySaved} sign className="tabular mt-1.5 block text-[21px] font-semibold text-[#4ade80] sm:text-[24px]" />
                    <p className="mt-1 text-[11.5px] text-[#86efac]/75">{t('Chuyển vào sổ tiết kiệm', 'Swept to Savings Ledger')}</p>
                  </div>
                </div>

                {/* Big 1-year highlight */}
                <div className="mt-4 rounded-[22px] bg-gradient-to-br from-white/[0.09] to-white/[0.03] p-5 ring-1 ring-white/10">
                  <p className="text-[12px] font-medium tracking-[0.06em] text-white/55 uppercase">
                    {t('Tích lũy dự kiến sau 1 năm (52 tuần)', 'Projected 1-Year Savings (52 Weeks)')}
                  </p>
                  <MoneyText
                    value={yearlySaved}
                    sign
                    className="tabular mt-1.5 block text-[36px] leading-none font-bold tracking-[-0.035em] text-white sm:text-[42px]"
                  />
                  <p className="mt-2 inline-flex items-center gap-1.5 text-[13px] text-[#4ade80]">
                    <Check size={14} strokeWidth={2.5} />
                    {milestoneText}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <p className="text-[12px] text-white/45">
                  {t('Chỉ mất < 5 phút mỗi tuần để giữ vững thói quen.', 'Under 5 minutes a week to keep the habit effortless.')}
                </p>
                <Magnet padding={40} magnetStrength={5}>
                  <Button to="/workspace" variant="primary" trailing={<ArrowRight size={15} strokeWidth={2} />}>
                    {t('Thử với ngân sách của bạn', 'Try Your Budget')}
                  </Button>
                </Magnet>
              </div>
            </VeloCard>
          </ScrollReveal>

          {/* Right: Why One Loop Beats Three Separate Apps + Clean Ecosystem Sustainability */}
          <div className="flex flex-col justify-between gap-5">
            <div className="space-y-3.5">
              {DIFFERENCES.map((d, idx) => {
                const Icon = d.icon
                return (
                  <ScrollReveal key={d.titleEn} delay={idx * 80}>
                    <VeloCard
                      maxTilt={2.4}
                      glowColor="rgba(232, 76, 43, 0.38)"
                      className="rounded-[24px] bg-white p-5 shadow-card ring-1 ring-ink/[0.05] sm:p-6"
                    >
                      <div className="flex items-start gap-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-cream text-ink transition-colors group-hover:bg-terra-wash group-hover:text-terra">
                          <Icon size={18} strokeWidth={1.8} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-[16.5px] leading-[1.3] font-semibold tracking-[-0.015em] text-ink sm:text-[17.5px]">
                              {lang === 'en' ? d.titleEn : d.titleVi}
                            </h3>
                            <ArrowRight
                              size={15}
                              className="mt-1 shrink-0 text-ink/25 transition-all duration-300 group-hover:translate-x-1 group-hover:text-terra"
                            />
                          </div>
                          <p className="mt-1.5 text-[14px] leading-[1.6] text-muted">
                            {lang === 'en' ? d.descEn : d.descVi}
                          </p>
                        </div>
                      </div>
                    </VeloCard>
                  </ScrollReveal>
                )
              })}
            </div>

            {/* Quiet, product-native sustainability & ecosystem strip (replaces dry investor slide table) */}
            <ScrollReveal delay={220}>
              <div className="rounded-[24px] bg-white/75 p-5 ring-1 ring-ink/[0.06] backdrop-blur-sm sm:px-6">
                <p className="text-[11.5px] font-semibold tracking-[0.12em] text-terra uppercase">
                  {t('Miễn phí tính năng cốt lõi · Bền vững cùng hệ sinh thái', 'Free Core Experience · Built to Scale')}
                </p>
                <p className="mt-2 text-[14px] leading-[1.6] text-muted">
                  {t(
                    'Người dùng dùng miễn phí thực đơn AI 7 ngày, giỏ so giá và sổ tiết kiệm. Savory vận hành bền vững từ hoa hồng đối tác siêu thị (2–5%), gói gia đình Savory Plus (49kđ/tháng) và liên kết sản phẩm tiết kiệm trên MoMo.',
                    '7-day AI plans, real-price carts, and the savings ledger stay free. Savory grows sustainably through supermarket affiliate partners (2–5%), optional Savory Plus family plans (49k VND/mo), and MoMo fintech yield referrals.',
                  )}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
