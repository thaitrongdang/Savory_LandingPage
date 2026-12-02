'use client'

import { useState } from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'
import { images } from '@/data/mock'
import { CountUp, RotatingText, ScrollReveal, ShinyText, TiltedCard, VeloCard } from '@/components/effects/ReactBits'
import { useLang } from '@/state/LanguageContext'
import { cn } from '@/lib/format'

interface Story {
  id: string
  numTo: number
  decimals: number
  numPrefix?: string
  numSuffix?: string
  unitVi: string
  unitEn: string
  titleVi: string
  titleEn: string
  descVi: string
  descEn: string
  sourceVi: string
  sourceEn: string
  img: string
  beforeVi: string
  beforeEn: string
  afterVi: string
  afterEn: string
}

const STORIES: Story[] = [
  {
    id: 'time',
    numTo: 37.3,
    decimals: 1,
    unitVi: 'phút / bữa',
    unitEn: 'min / meal',
    titleVi: 'Áp lực “hôm nay ăn gì?” mỗi chiều',
    titleEn: 'The daily “what’s for dinner?” drain',
    descVi: 'Nghĩ món, cân dinh dưỡng rồi sơ chế ở đô thị Việt Nam âm thầm lấy mất hàng giờ mỗi tuần sau giờ làm.',
    descEn: 'Deciding what to cook, balancing nutrition, and prepping in urban Vietnam quietly drains hours every week.',
    sourceVi: 'Vietnam Food System Baseline Assessment',
    sourceEn: 'Vietnam Food System Baseline Assessment',
    img: images.comnha,
    beforeVi: '37,3 phút xoay xở mỗi bữa',
    beforeEn: '37.3 min deciding & prepping',
    afterVi: '< 5 phút chốt trọn 14 bữa tuần với Savory AI',
    afterEn: '< 5 min/week for a full 14-meal AI plan',
  },
  {
    id: 'price',
    numTo: 4.03,
    decimals: 2,
    numPrefix: '+',
    numSuffix: '%',
    unitVi: 'giá ăn uống tăng',
    unitEn: 'food CPI rise',
    titleVi: 'Thực đơn rời rạc khỏi giá siêu thị thật',
    titleEn: 'Meal plans blind to live grocery prices',
    descVi: 'Lên món theo cảm hứng mà không thấy giá thật — đến quầy tính tiền mới giật mình vì hóa đơn vượt ngân sách.',
    descEn: 'Picking recipes without real shelf prices means families only notice overspending at checkout.',
    sourceVi: 'Tổng cục Thống kê Việt Nam · CPI 2024',
    sourceEn: 'National Statistics Office of Vietnam · 2024 CPI',
    img: images.groceries,
    beforeVi: 'Đi chợ cảm tính, dễ vọt ngân sách',
    beforeEn: 'Guessing shelf prices at checkout',
    afterVi: 'Khóa cứng ngân sách theo 3.621 SKU Co.op & GO!',
    afterEn: 'Locked to 3,621 live Co.op Online & GO! SKUs',
  },
  {
    id: 'waste',
    numTo: 9,
    decimals: 0,
    numSuffix: 'M',
    unitVi: 'tấn lãng phí / năm',
    unitEn: 'tonnes wasted / yr',
    titleVi: 'Đồ mua dư nằm quên trong tủ lạnh',
    titleEn: 'Over-bought ingredients turning to waste',
    descVi: 'Nguyên liệu mua lẻ không dùng hết biến tiền đi chợ thành lãng phí thay vì khoản tích lũy nhìn thấy được.',
    descEn: 'Forgotten half-used groceries quietly drain your food budget instead of building weekly savings.',
    sourceVi: 'Ngo et al., Agricultural & Food Economics (2025)',
    sourceEn: 'Ngo et al., Agricultural & Food Economics (2025)',
    img: images.trung,
    beforeVi: 'Mua dư nguyên liệu, khó thấy tiền tiết kiệm',
    beforeEn: 'Unused pantry items & invisible savings',
    afterVi: 'Tự trừ đồ có sẵn · gom ~110kđ/tuần vào sổ tiết kiệm',
    afterEn: 'Auto-deducts pantry · sweeps ~110kđ/wk to savings',
  },
]

export function Problem() {
  const { lang, t } = useLang()
  const [active, setActive] = useState(0)
  const current = STORIES[active]

  const rotatingWords =
    lang === 'en' ? ['time.', 'money.', 'good food.'] : ['thời gian.', 'tiền bạc.', 'thực phẩm.']

  return (
    <section id="van-de" className="scroll-mt-24 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <ScrollReveal>
          <div className="max-w-[780px]">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] uppercase">
              <ShinyText text={t('Vì sao Savory ra đời', 'Why Savory Exists')} />
            </p>
            <h2 className="mt-3 text-[32px] leading-[1.12] font-semibold tracking-[-0.035em] text-ink sm:text-[48px]">
              {t('Bữa cơm nhà không nên lấy đi ', 'Home cooking shouldn’t cost you ')}
              <RotatingText key={lang} texts={rotatingWords} className="text-terra" />
            </h2>
            <p className="mt-4 max-w-[580px] text-[15.5px] leading-[1.65] text-muted sm:text-[17px]">
              {t(
                'Một Future Workspace lấy con người làm trung tâm không chỉ giúp ta làm nhanh hơn ở văn phòng — mà còn giải phóng tâm trí khỏi áp lực cơm nước và chi tiêu mỗi ngày.',
                'A human-centered Future Workspace doesn’t just make us faster at the office — it frees our minds from daily meal and money stress.',
              )}
            </p>
          </div>
        </ScrollReveal>

        {/* Interactive 2-column Product Story Stage */}
        <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
          {/* Left: Interactive Story Selector with live CountUp */}
          <div className="space-y-3">
            {STORIES.map((s, idx) => {
              const isOn = idx === active
              return (
                <ScrollReveal key={s.id} delay={idx * 75}>
                  <VeloCard
                    maxTilt={2.2}
                    glowColor="rgba(232, 76, 43, 0.42)"
                    className={cn(
                      'rounded-[24px] transition-colors duration-300',
                      isOn
                        ? 'bg-white shadow-[0_20px_50px_-24px_rgba(25,26,24,0.22)] ring-1 ring-ink/[0.08]'
                        : 'bg-white/55 ring-1 ring-ink/[0.06] hover:bg-white',
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setActive(idx)}
                      onMouseEnter={() => setActive(idx)}
                      className="w-full p-5 text-left sm:p-6"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-6">
                        <div className="shrink-0 sm:w-[206px]">
                          <p
                            className={cn(
                              'tabular text-[46px] leading-[0.98] font-bold tracking-[-0.045em] whitespace-nowrap transition-colors sm:text-[54px]',
                              isOn ? 'text-terra' : 'text-ink/85 group-hover:text-ink',
                            )}
                          >
                            <CountUp
                              to={s.numTo}
                              decimals={s.decimals}
                              decimalChar={lang === 'en' ? '.' : ','}
                              prefix={s.numPrefix ?? ''}
                              suffix={s.numSuffix ?? ''}
                              duration={1800}
                              separator=""
                              trimZeroDecimal={s.decimals === 0}
                              repeat
                            />
                          </p>
                          <p className="mt-2 text-[11.5px] font-semibold tracking-[0.08em] text-muted uppercase">
                            {lang === 'en' ? s.unitEn : s.unitVi}
                          </p>
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-[17px] leading-[1.3] font-semibold tracking-[-0.015em] text-ink sm:text-[19px]">
                              {lang === 'en' ? s.titleEn : s.titleVi}
                            </h3>
                            <ArrowRight
                              size={15}
                              className={cn(
                                'mt-1 shrink-0 transition-transform duration-300 group-hover:translate-x-1',
                                isOn ? 'text-terra' : 'text-ink/25 group-hover:text-terra',
                              )}
                            />
                          </div>
                          <p className="mt-1.5 text-[14px] leading-[1.6] text-muted">
                            {lang === 'en' ? s.descEn : s.descVi}
                          </p>
                          <p className="mt-2.5 text-[11.5px] text-muted/75">
                            {lang === 'en' ? s.sourceEn : s.sourceVi}
                          </p>
                        </div>
                      </div>
                    </button>
                  </VeloCard>
                </ScrollReveal>
              )
            })}
          </div>

          {/* Right: 3D TiltedCard Photography Stage with Before -> Savory live glass card */}
          <ScrollReveal delay={120}>
            <TiltedCard maxTilt={5} className="w-full">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[28px] bg-[#191A18] shadow-[0_28px_70px_-24px_rgba(25,26,24,0.38)] ring-1 ring-ink/[0.08] sm:aspect-[4/4.2] sm:rounded-[32px]">
                {STORIES.map((s, idx) => (
                  <img
                    key={s.id}
                    src={s.img}
                    alt={lang === 'en' ? s.titleEn : s.titleVi}
                    className={cn(
                      'absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out',
                      idx === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0',
                    )}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/90 via-[#141413]/25 to-transparent" />

                {/* Floating frosted Before -> With Savory contrast card */}
                <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
                  <div className="rounded-[22px] bg-white/92 p-4 shadow-float ring-1 ring-white/60 backdrop-blur-xl sm:p-5">
                    <div className="flex items-center gap-2 text-[11.5px] font-semibold tracking-[0.06em] text-muted uppercase">
                      <span className="h-2 w-2 rounded-full bg-ink/25" />
                      {t('Trước đây', 'Before')}
                    </div>
                    <p className="mt-1 text-[14px] text-ink/65 line-through decoration-ink/30 sm:text-[15px]">
                      {lang === 'en' ? current.beforeEn : current.beforeVi}
                    </p>

                    <div className="my-3 h-px bg-ink/[0.08]" />

                    <div className="flex items-center gap-1.5 text-[11.5px] font-semibold tracking-[0.06em] text-terra uppercase">
                      <Sparkles size={12.5} strokeWidth={2.2} />
                      {t('Cùng Savory', 'With Savory')}
                    </div>
                    <p className="mt-1 flex items-center justify-between gap-2 text-[15px] leading-snug font-semibold text-ink sm:text-[16.5px]">
                      <span>{lang === 'en' ? current.afterEn : current.afterVi}</span>
                      <ArrowRight size={16} className="shrink-0 text-terra" />
                    </p>
                  </div>
                </div>
              </div>
            </TiltedCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
