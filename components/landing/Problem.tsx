'use client'

import { Clock, PiggyBank, TrendingUp, type LucideIcon } from 'lucide-react'
import { BlurText, ScrollReveal } from '@/components/effects/ReactBits'
import { useLang } from '@/state/LanguageContext'
import { cn } from '@/lib/format'

interface PainPoint {
  icon: LucideIcon
  statVi: string
  statEn: string
  unitVi: string
  unitEn: string
  titleVi: string
  titleEn: string
  descVi: string
  descEn: string
  sourceVi: string
  sourceEn: string
  accentCls: string
  pillBg: string
}

const PAIN_POINTS: PainPoint[] = [
  {
    icon: Clock,
    statVi: '37,3',
    statEn: '37.3',
    unitVi: 'phút / bữa',
    unitEn: 'min / meal',
    titleVi: 'Mệt mỏi vì nghĩ “hôm nay ăn gì?”',
    titleEn: 'Daily Decision Fatigue',
    descVi: 'Lên thực đơn, cân dinh dưỡng và chuẩn bị từng bữa ở đô thị Việt Nam ngốn hàng giờ mỗi tuần sau giờ làm.',
    descEn: 'Deciding what to cook, balancing nutrition, and prepping meals in urban Vietnam drains hours every single week.',
    sourceVi: 'Vietnam Food System Baseline Assessment',
    sourceEn: 'Vietnam Food System Baseline Assessment',
    accentCls: 'text-terra',
    pillBg: 'bg-terra-wash',
  },
  {
    icon: TrendingUp,
    statVi: '+4,03%',
    statEn: '+4.03%',
    unitVi: 'CPI ăn uống',
    unitEn: 'food CPI rise',
    titleVi: 'Thực đơn tách rời giá siêu thị thật',
    titleEn: 'Disconnected from Real Prices',
    descVi: 'Các app công thức hiếm khi cập nhật biến động giá thực phẩm — đến lúc đi chợ mới phát hiện hóa đơn vượt ngân sách.',
    descEn: 'Recipe apps rarely reflect live supermarket prices — families only notice overspending after reaching checkout.',
    sourceVi: 'Tổng cục Thống kê Việt Nam (CPI 2024)',
    sourceEn: 'National Statistics Office of Vietnam (2024 CPI)',
    accentCls: 'text-amber',
    pillBg: 'bg-amber-wash',
  },
  {
    icon: PiggyBank,
    statVi: '9 triệu',
    statEn: '9M',
    unitVi: 'tấn thực phẩm / năm',
    unitEn: 'tonnes wasted / yr',
    titleVi: 'Mua dư nguyên liệu, chưa gắn tiết kiệm',
    titleEn: 'No Link to Real Savings',
    descVi: 'Nguyên liệu mua lẻ bị bỏ quên trong tủ lạnh biến chi tiêu đi chợ thành lãng phí thay vì khoản tích lũy cuối tuần.',
    descEn: 'Unused, over-bought ingredients turn grocery budgets into waste instead of compounding weekly savings.',
    sourceVi: 'Ngo et al., Agricultural & Food Economics (2025)',
    sourceEn: 'Ngo et al., Agricultural & Food Economics (2025)',
    accentCls: 'text-herb',
    pillBg: 'bg-herb-wash',
  },
]

export function Problem() {
  const { lang, t } = useLang()

  return (
    <section id="van-de" className="scroll-mt-24 py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <ScrollReveal>
          <div className="max-w-[740px]">
            <p className="text-[13px] font-medium tracking-wide text-terra uppercase sm:text-[14px]">
              {t('Vấn đề & Thực tế', 'Problem & Human Insight')}
            </p>
            <h2 className="mt-2.5 text-[29px] leading-[1.14] font-semibold tracking-[-0.03em] sm:mt-3 sm:text-[44px]">
              <BlurText
                key={lang}
                text={t(
                  'Quyết định ăn gì mỗi ngày đang tốn thời gian, tiền bạc và thực phẩm của gia đình Việt.',
                  'Everyday food decisions cost Vietnamese households time, money, and food.',
                )}
                delay={45}
              />
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid gap-4 sm:mt-12 md:grid-cols-3 lg:gap-6">
          {PAIN_POINTS.map((p, idx) => {
            const Icon = p.icon
            return (
              <ScrollReveal key={p.titleEn} delay={idx * 80}>
                <article className="flex h-full flex-col rounded-[24px] bg-white p-6 shadow-card ring-1 ring-ink/[0.04] transition-all duration-300 hover:-translate-y-1 hover:shadow-float sm:rounded-[28px] sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span className={cn('flex h-11 w-11 items-center justify-center rounded-2xl', p.pillBg, p.accentCls)}>
                      <Icon size={20} strokeWidth={1.8} />
                    </span>
                    <span className="tabular text-[11px] font-semibold tracking-[0.06em] text-muted/70 uppercase">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className={cn('mt-5 rounded-[18px] px-4 py-3.5', p.pillBg)}>
                    <p className={cn('tabular text-[32px] leading-none font-bold tracking-[-0.03em] sm:text-[36px]', p.accentCls)}>
                      {lang === 'en' ? p.statEn : p.statVi}
                    </p>
                    <p className="mt-1.5 text-[12.5px] font-semibold text-ink/75">
                      {lang === 'en' ? p.unitEn : p.unitVi}
                    </p>
                  </div>

                  <h3 className="mt-5 text-[18px] leading-[1.28] font-semibold tracking-[-0.015em] text-ink sm:text-[19px]">
                    {lang === 'en' ? p.titleEn : p.titleVi}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[14px] leading-[1.6] text-muted">
                    {lang === 'en' ? p.descEn : p.descVi}
                  </p>
                  <p className="mt-4 border-t border-ink/[0.06] pt-3 text-[11px] text-muted/80">
                    {t('Nguồn:', 'Source:')} {lang === 'en' ? p.sourceEn : p.sourceVi}
                  </p>
                </article>
              </ScrollReveal>
            )
          })}
        </div>

        <ScrollReveal delay={180}>
          <div className="mt-6 flex items-start gap-4 rounded-[22px] bg-white/85 p-5 shadow-card ring-1 ring-ink/[0.05] backdrop-blur-sm sm:mt-8 sm:items-center sm:rounded-[26px] sm:px-7 sm:py-6">
            <span aria-hidden className="mt-1 h-10 w-1.5 shrink-0 rounded-full bg-terra sm:mt-0" />
            <p className="text-[15px] leading-[1.55] font-medium text-ink sm:text-[18px]">
              {t(
                'Một Future Workspace lấy con người làm trung tâm không chỉ giúp ta làm nhanh hơn ở văn phòng — mà còn giải phóng tâm trí khỏi áp lực ',
                'A human-centered Future Workspace doesn’t just make us faster at the office — it frees our minds from ',
              )}
              <span className="font-semibold text-terra">
                {t('bữa ăn và chi tiêu mỗi ngày.', 'daily meal and money stress.')}
              </span>
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
