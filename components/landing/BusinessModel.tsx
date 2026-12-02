'use client'

import { Check, Minus } from 'lucide-react'
import { BlurText, ScrollReveal } from '@/components/effects/ReactBits'
import { useLang } from '@/state/LanguageContext'

interface ComparisonRow {
  labelVi: string
  labelEn: string
  recipe: string
  grocery: string
  tracker: string
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    labelVi: 'Lên thực đơn AI theo khẩu vị & thiết bị bếp',
    labelEn: 'AI meal plans by taste & kitchen gear',
    recipe: 'partial',
    grocery: 'none',
    tracker: 'none',
  },
  {
    labelVi: 'Khóa cứng ngân sách tuần theo giá siêu thị thật',
    labelEn: 'Hard weekly budget locked to real store prices',
    recipe: 'none',
    grocery: 'none',
    tracker: 'none',
  },
  {
    labelVi: 'Tự gộp giỏ đi chợ tuần & thanh toán VietQR 1 chạm',
    labelEn: 'Weekly auto-cart & 1-tap VietQR checkout',
    recipe: 'none',
    grocery: 'partial',
    tracker: 'none',
  },
  {
    labelVi: 'Tự động đưa tiền dư ăn uống vào sổ tiết kiệm',
    labelEn: 'Auto-sweep food surplus into Savings Ledger',
    recipe: 'none',
    grocery: 'none',
    tracker: 'manual',
  },
]

interface RevenueStream {
  index: string
  tagVi: string
  tagEn: string
  titleVi: string
  titleEn: string
  metricVi: string
  metricEn: string
  unitVi: string
  unitEn: string
  descVi: string
  descEn: string
  highlight?: boolean
}

const REVENUE_STREAMS: RevenueStream[] = [
  {
    index: '01',
    tagVi: 'Cốt lõi · B2B2C',
    tagEn: 'Core · B2B2C',
    titleVi: 'Hoa hồng đi chợ siêu thị',
    titleEn: 'Grocery Affiliate',
    metricVi: '2–5%',
    metricEn: '2–5%',
    unitVi: 'Hoa hồng / đơn',
    unitEn: 'Commission',
    descVi: 'Nhận hoa hồng trên mỗi giỏ hàng hoàn tất điều hướng tới Co.op Online, GO!, Bách Hóa Xanh & WinMart — tần suất lặp lại hàng tuần, AOV 400k–1,2 triệu đ.',
    descEn: 'Earned per completed grocery basket routed to Co.op Online, GO!, Bach Hoa Xanh & WinMart — high weekly repeat frequency with 400k–1.2M VND AOV.',
    highlight: true,
  },
  {
    index: '02',
    tagVi: 'Định kỳ · Freemium',
    tagEn: 'Recurring · Freemium',
    titleVi: 'Savory Plus',
    titleEn: 'Savory Plus',
    metricVi: '49.000đ',
    metricEn: '49k VND',
    unitVi: 'mỗi tháng',
    unitEn: 'per month',
    descVi: 'Chế độ ăn chuyên sâu (gym, tiểu đường, thai kỳ), hồ sơ gia đình nhiều thành viên & Vision AI quét tủ lạnh. Gói miễn phí vẫn giữ trọn thực đơn 7 ngày, giỏ giá thật & sổ tiết kiệm.',
    descEn: 'Specialized nutrition plans (gym, diabetes, maternity), shared family profiles & unlimited fridge-scan Vision AI. Free tier keeps 7-day AI plans, real-price cart & savings ledger.',
  },
  {
    index: '03',
    tagVi: 'Mở rộng · Hệ sinh thái',
    tagEn: 'Expansion · Ecosystem',
    titleVi: 'Retail Media & Fintech',
    titleEn: 'Retail Media & Fintech',
    metricVi: 'Media',
    metricEn: 'Media',
    unitVi: '+ Chia sẻ sinh lời',
    unitEn: '+ Yield Share',
    descVi: 'Gợi ý nguyên liệu tài trợ khớp đúng khẩu vị & ngân sách; chia sẻ hoa hồng giới thiệu khi đưa tiền dư tuần sang MoMo Túi Thần Tài và ngân hàng đối tác.',
    descEn: 'Taste- & budget-matched sponsored ingredient placements plus referral share routing weekly surplus into MoMo Túi Thần Tài and partner banks.',
  },
]

export function BusinessModel() {
  const { lang, t } = useLang()

  const cellText = (v: string) => {
    if (v === 'partial') return <span className="text-[12.5px] font-medium text-muted">{t('Một phần', 'Partial')}</span>
    if (v === 'manual') return <span className="text-[12.5px] font-medium text-muted">{t('Thủ công', 'Manual')}</span>
    return <Minus size={14} className="mx-auto text-ink/20" />
  }

  return (
    <section id="mo-hinh" className="scroll-mt-24 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        {/* Part 1: Differentiation */}
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-[680px]">
              <p className="text-[12.5px] font-semibold tracking-[0.14em] text-terra uppercase">
                {t('Khác biệt & Tác động', 'Differentiation & Impact')}
              </p>
              <h2 className="mt-3 text-[30px] leading-[1.12] font-semibold tracking-[-0.035em] text-ink sm:text-[44px]">
                <BlurText
                  key={lang}
                  text={t(
                    'Một vòng khép kín duy nhất thay cho 3 ứng dụng rời rạc.',
                    'One closed loop replacing three disconnected apps.',
                  )}
                  delay={45}
                />
              </h2>
            </div>
            <p className="max-w-[340px] text-[14.5px] leading-[1.6] text-muted">
              {t(
                'Thực đơn AI chỉ thật sự có giá trị khi khóa được vào giá siêu thị thật và biến tiền dư thành tiết kiệm.',
                'AI meal plans only matter when locked to real store prices and wired directly to savings.',
              )}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <div className="mt-10 overflow-x-auto rounded-[26px] bg-white/90 shadow-card ring-1 ring-ink/[0.06] backdrop-blur-sm">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ink/[0.08] text-[12.5px] tracking-[0.02em]">
                  <th className="px-6 py-4.5 font-semibold text-muted uppercase">{t('Khả năng', 'Capability')}</th>
                  <th className="px-4 py-4.5 text-center font-medium text-muted">{t('App công thức', 'Recipe Apps')}</th>
                  <th className="px-4 py-4.5 text-center font-medium text-muted">{t('App đi chợ', 'Grocery Apps')}</th>
                  <th className="px-4 py-4.5 text-center font-medium text-muted">{t('Sổ chi tiêu', 'Expense Trackers')}</th>
                  <th className="bg-[#191A18] px-6 py-4.5 text-center text-[13px] font-semibold tracking-normal text-white">
                    Savory
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/[0.06] text-[14.5px]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.labelEn} className="transition-colors hover:bg-cream/40">
                    <td className="px-6 py-4.5 font-medium text-ink">{lang === 'en' ? row.labelEn : row.labelVi}</td>
                    <td className="px-4 py-4.5 text-center">{cellText(row.recipe)}</td>
                    <td className="px-4 py-4.5 text-center">{cellText(row.grocery)}</td>
                    <td className="px-4 py-4.5 text-center">{cellText(row.tracker)}</td>
                    <td className="bg-[#191A18]/[0.03] px-6 py-4.5 text-center">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-ink text-white">
                        <Check size={13} strokeWidth={2.6} />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>

        {/* Quiet hairline KPI strip (no card boxes) */}
        <ScrollReveal delay={120}>
          <div className="mt-10 grid gap-8 border-y border-ink/[0.09] py-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-ink/[0.09]">
            {[
              {
                val: '< 5 min',
                valVi: '< 5 phút',
                labelVi: 'Lên kế hoạch & đi chợ mỗi tuần',
                labelEn: 'Weekly planning & checkout time',
                accent: false,
              },
              {
                val: '3,621',
                valVi: '3.621',
                labelVi: 'SKU giá thật từ Co.op Online & GO!',
                labelEn: 'Live Co.op Online & GO! SKUs',
                accent: false,
              },
              {
                val: '~5.7M đ',
                valVi: '~5,7 triệu đ',
                labelVi: 'Tiền dư cơm nhà tích lũy mỗi năm',
                labelEn: 'Annual home-cooking savings potential',
                accent: true,
              },
            ].map((k, idx) => (
              <div key={k.labelEn} className={idx > 0 ? 'sm:pl-8' : ''}>
                <p
                  className={
                    k.accent
                      ? 'tabular text-[34px] leading-none font-semibold tracking-[-0.035em] text-terra sm:text-[40px]'
                      : 'tabular text-[34px] leading-none font-semibold tracking-[-0.035em] text-ink sm:text-[40px]'
                  }
                >
                  {lang === 'en' ? k.val : k.valVi}
                </p>
                <p className="mt-2 text-[14px] text-muted">{lang === 'en' ? k.labelEn : k.labelVi}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Part 2: Business Model — Swiss Editorial Horizontal Ledger */}
        <div className="mt-16 grid gap-10 sm:mt-24 lg:grid-cols-[0.82fr_1.38fr] lg:items-start lg:gap-16">
          <ScrollReveal>
            <div className="lg:sticky lg:top-28">
              <p className="text-[12.5px] font-semibold tracking-[0.14em] text-terra uppercase">
                {t('Mô hình kinh doanh', 'Business Model')}
              </p>
              <h3 className="mt-3 text-[28px] leading-[1.12] font-semibold tracking-[-0.035em] text-ink sm:text-[40px]">
                <BlurText
                  key={lang}
                  text={t(
                    'Doanh thu tăng trưởng cùng mỗi giỏ hàng tiết kiệm.',
                    'Revenue grows with every smarter weekly shop.',
                  )}
                  delay={45}
                />
              </h3>
              <p className="mt-4 text-[15px] leading-[1.65] text-muted">
                {t(
                  'Ba lớp doanh thu gắn trực tiếp với giao dịch thực phẩm lặp lại hàng tuần — phân phối chi phí thấp qua hệ sinh thái MoMo Mini App.',
                  'Three revenue layers tied directly to high-frequency weekly grocery spend — powered by low-CAC MoMo Mini App distribution.',
                )}
              </p>
              <p className="mt-6 border-t border-ink/[0.08] pt-4 text-[12px] leading-relaxed text-muted/75">
                {t(
                  'Lưu ý: Tỷ lệ hoa hồng và giá gói là giả định minh họa cho mô hình tài chính, chưa phải thỏa thuận đối tác chính thức.',
                  'Note: Commission rates and subscription pricing are illustrative modeling assumptions, not finalized partner agreements.',
                )}
              </p>
            </div>
          </ScrollReveal>

          <div className="border-t border-ink/[0.1] divide-y divide-ink/[0.1]">
            {REVENUE_STREAMS.map((s, idx) => (
              <ScrollReveal key={s.titleEn} delay={idx * 85}>
                <article className="grid gap-4 py-7 sm:grid-cols-[1fr_160px] sm:items-baseline sm:gap-8 sm:py-8">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="tabular text-[12px] font-semibold text-muted/70">{s.index}</span>
                      <span className="text-[11.5px] font-semibold tracking-[0.08em] text-muted uppercase">
                        {lang === 'en' ? s.tagEn : s.tagVi}
                      </span>
                    </div>
                    <h4 className="mt-2 text-[20px] font-semibold tracking-[-0.02em] text-ink">
                      {lang === 'en' ? s.titleEn : s.titleVi}
                    </h4>
                    <p className="mt-2 text-[14.5px] leading-[1.65] text-muted">
                      {lang === 'en' ? s.descEn : s.descVi}
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <p
                      className={
                        s.highlight
                          ? 'tabular text-[32px] leading-none font-semibold tracking-[-0.035em] text-terra sm:text-[36px]'
                          : 'tabular text-[32px] leading-none font-semibold tracking-[-0.035em] text-ink sm:text-[36px]'
                      }
                    >
                      {lang === 'en' ? s.metricEn : s.metricVi}
                    </p>
                    <p className="mt-1.5 text-[12.5px] font-medium text-muted">
                      {lang === 'en' ? s.unitEn : s.unitVi}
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
