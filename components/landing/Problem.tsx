'use client'

import { images } from '@/data/mock'
import { BlurText, ScrollReveal } from '@/components/effects/ReactBits'
import { useLang } from '@/state/LanguageContext'

interface MetricRow {
  figureVi: string
  figureEn: string
  unitVi: string
  unitEn: string
  titleVi: string
  titleEn: string
  descVi: string
  descEn: string
  sourceVi: string
  sourceEn: string
  accent?: boolean
}

const METRICS: MetricRow[] = [
  {
    figureVi: '37,3',
    figureEn: '37.3',
    unitVi: 'phút / bữa',
    unitEn: 'min / meal',
    titleVi: 'Mệt mỏi vì câu hỏi “hôm nay ăn gì?”',
    titleEn: 'Daily decision fatigue',
    descVi: 'Lên thực đơn, cân dinh dưỡng và chuẩn bị từng bữa ở đô thị Việt Nam âm thầm ngốn hàng giờ mỗi tuần sau giờ làm.',
    descEn: 'Deciding what to cook, balancing nutrition, and prepping meals in urban Vietnam quietly drains hours every week.',
    sourceVi: 'Vietnam Food System Baseline Assessment',
    sourceEn: 'Vietnam Food System Baseline Assessment',
    accent: true,
  },
  {
    figureVi: '+4,03%',
    figureEn: '+4.03%',
    unitVi: 'CPI ăn uống',
    unitEn: 'food CPI rise',
    titleVi: 'Thực đơn tách rời giá siêu thị thật',
    titleEn: 'Disconnected from real prices',
    descVi: 'Công thức nấu ăn hiếm khi phản ánh biến động giá thực phẩm — đến lúc thanh toán mới thấy giỏ hàng vượt ngân sách.',
    descEn: 'Recipe apps rarely reflect shifting supermarket prices — families only discover overspending at checkout.',
    sourceVi: 'Tổng cục Thống kê Việt Nam · CPI 2024',
    sourceEn: 'National Statistics Office of Vietnam · 2024 CPI',
  },
  {
    figureVi: '9M',
    figureEn: '9M',
    unitVi: 'tấn / năm',
    unitEn: 'tonnes / yr',
    titleVi: 'Lãng phí thực phẩm, chưa gắn tiết kiệm',
    titleEn: 'No link to real savings',
    descVi: 'Nguyên liệu mua dư bị bỏ quên trong tủ lạnh biến ngân sách đi chợ thành lãng phí thay vì khoản tích lũy cuối tuần.',
    descEn: 'Unused, over-bought ingredients turn weekly grocery spending into waste instead of measurable savings.',
    sourceVi: 'Ngo et al., Agricultural & Food Economics (2025)',
    sourceEn: 'Ngo et al., Agricultural & Food Economics (2025)',
  },
]

export function Problem() {
  const { lang, t } = useLang()

  return (
    <section id="van-de" className="scroll-mt-24 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.15fr] lg:items-start lg:gap-16">
          {/* Left column: Editorial thesis + warm culinary photography */}
          <ScrollReveal>
            <div className="lg:sticky lg:top-28">
              <p className="text-[12.5px] font-semibold tracking-[0.14em] text-terra uppercase">
                {t('Vấn đề & Thực tế', 'Problem & Insight')}
              </p>
              <h2 className="mt-3 text-[32px] leading-[1.1] font-semibold tracking-[-0.035em] text-ink sm:text-[46px]">
                <BlurText
                  key={lang}
                  text={t(
                    'Bữa ăn mỗi ngày đang lấy đi thời gian, tiền bạc và thực phẩm.',
                    'Everyday food decisions cost time, money, and food.',
                  )}
                  delay={45}
                />
              </h2>
              <p className="mt-5 max-w-[460px] text-[15.5px] leading-[1.65] text-muted sm:text-[16.5px]">
                {t(
                  'Một Future Workspace lấy con người làm trung tâm không chỉ giúp ta làm nhanh hơn ở văn phòng — mà còn giải phóng tâm trí khỏi áp lực cơm nước và chi tiêu mỗi ngày.',
                  'A human-centered Future Workspace doesn’t just make us faster at the office — it frees our minds from daily meal and money stress.',
                )}
              </p>

              {/* Editorial real-life photography frame */}
              <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-[26px] bg-cream-deep shadow-[0_24px_56px_-28px_rgba(25,26,24,0.35)] ring-1 ring-ink/[0.06]">
                <img
                  src={images.groceries}
                  alt={t('Nguyên liệu đi chợ tuần cho gia đình Việt', 'Weekly fresh groceries for a Vietnamese household')}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#191A18]/75 via-[#191A18]/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white sm:p-6">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.12em] text-white/65 uppercase">
                      {t('Thực trạng đô thị Việt Nam', 'Urban Vietnam Reality')}
                    </p>
                    <p className="mt-1 text-[15px] leading-snug font-medium text-white/95 sm:text-[16px]">
                      {t('3 chi phí ẩn sau mỗi tuần tự đi chợ và nấu ăn tại nhà.', 'Three hidden costs behind every week of home cooking.')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right column: Borderless Swiss editorial ledger */}
          <div className="border-t border-ink/[0.1] divide-y divide-ink/[0.1]">
            {METRICS.map((item, idx) => (
              <ScrollReveal key={item.titleEn} delay={idx * 90}>
                <article className="grid gap-4 py-8 sm:grid-cols-[175px_1fr] sm:items-baseline sm:gap-8 sm:py-10">
                  <div>
                    <p
                      className={
                        item.accent
                          ? 'tabular text-[48px] leading-none font-semibold tracking-[-0.045em] text-terra sm:text-[58px]'
                          : 'tabular text-[48px] leading-none font-semibold tracking-[-0.045em] text-ink sm:text-[58px]'
                      }
                    >
                      {lang === 'en' ? item.figureEn : item.figureVi}
                    </p>
                    <p className="mt-2 text-[12.5px] font-medium tracking-[0.04em] text-muted uppercase">
                      {lang === 'en' ? item.unitEn : item.unitVi}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[20px] leading-[1.25] font-semibold tracking-[-0.02em] text-ink sm:text-[22px]">
                      {lang === 'en' ? item.titleEn : item.titleVi}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.65] text-muted">
                      {lang === 'en' ? item.descEn : item.descVi}
                    </p>
                    <p className="mt-3.5 text-[12px] tracking-[0.01em] text-muted/75">
                      {lang === 'en' ? item.sourceEn : item.sourceVi}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
