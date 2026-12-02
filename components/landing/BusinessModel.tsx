'use client'

import { Check, Crown, Minus, ShoppingBag, TrendingUp, type LucideIcon } from 'lucide-react'
import { BlurText, ScrollReveal } from '@/components/effects/ReactBits'
import { useLang } from '@/state/LanguageContext'
import { cn } from '@/lib/format'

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
  tagVi: string
  tagEn: string
  titleVi: string
  titleEn: string
  metricVi: string
  metricEn: string
  descVi: string
  descEn: string
  noteVi: string
  noteEn: string
  icon: LucideIcon
  borderTop: string
  metricCls: string
  iconBg: string
}

const REVENUE_STREAMS: RevenueStream[] = [
  {
    tagVi: 'Cốt lõi · B2B2C',
    tagEn: 'Core · B2B2C',
    titleVi: 'Hoa hồng đi chợ siêu thị',
    titleEn: 'Grocery Affiliate',
    metricVi: '2–5% Hoa hồng',
    metricEn: '2–5% Commission',
    descVi: 'Nhận hoa hồng trên mỗi giỏ hàng hoàn tất điều hướng tới Co.op Online, GO!, Bách Hóa Xanh & WinMart.',
    descEn: 'Earned per completed weekly grocery basket routed to Co.op Online, GO!, Bach Hoa Xanh & WinMart.',
    noteVi: 'Tần suất mua lặp lại hàng tuần · AOV ổn định 400k–1,2 triệu đ/tuần',
    noteEn: 'High weekly repeat frequency · steady AOV (400k–1.2M VND/week)',
    icon: ShoppingBag,
    borderTop: 'border-t-terra',
    metricCls: 'text-terra',
    iconBg: 'bg-terra-wash text-terra',
  },
  {
    tagVi: 'Định kỳ · Freemium',
    tagEn: 'Recurring · Freemium',
    titleVi: 'Gói Savory Plus',
    titleEn: 'Savory Plus',
    metricVi: '49.000đ / tháng',
    metricEn: '49,000 VND / mo',
    descVi: 'Mở khóa chế độ ăn chuyên sâu (tiểu đường, tập gym, thai kỳ), đồng bộ gia đình nhiều thành viên & Vision AI quét tủ lạnh.',
    descEn: 'Specialized nutrition plans (gym, diabetes, maternity), shared family profiles & unlimited fridge-scan Vision AI.',
    noteVi: 'Gói miễn phí giữ trọn: thực đơn 7 ngày, giỏ giá thật, SePay & sổ tiết kiệm',
    noteEn: 'Free tier keeps: 7-day AI plans, real-price cart, SePay & savings ledger',
    icon: Crown,
    borderTop: 'border-t-ink',
    metricCls: 'text-ink',
    iconBg: 'bg-cream-deep text-ink',
  },
  {
    tagVi: 'Mở rộng · Hệ sinh thái',
    tagEn: 'Expansion · Ecosystem',
    titleVi: 'Retail Media & Fintech',
    titleEn: 'Retail Media & Fintech',
    metricVi: 'Media + Chia sẻ lãi',
    metricEn: 'Media + Yield Share',
    descVi: 'Gợi ý nguyên liệu tài trợ khớp khẩu vị & ngân sách; chia sẻ hoa hồng khi đưa tiền dư tuần sang MoMo Túi Thần Tài / ngân hàng.',
    descEn: 'Taste- & budget-matched sponsored ingredient discovery plus referral share routing surplus savings to MoMo Túi Thần Tài & banks.',
    noteVi: 'Phân phối qua MoMo Mini App giúp tối ưu chi phí thu hút người dùng (Low-CAC)',
    noteEn: 'MoMo Mini App distribution drives a low-CAC compounding growth loop',
    icon: TrendingUp,
    borderTop: 'border-t-herb',
    metricCls: 'text-herb',
    iconBg: 'bg-herb-wash text-herb',
  },
]

export function BusinessModel() {
  const { lang, t } = useLang()

  const cellText = (v: string) => {
    if (v === 'partial') return <span className="text-[12.5px] font-medium text-muted">{t('Một phần', 'Partial')}</span>
    if (v === 'manual') return <span className="text-[12.5px] font-medium text-muted">{t('Thủ công', 'Manual')}</span>
    return <Minus size={15} className="mx-auto text-ink/25" />
  }

  return (
    <section id="mo-hinh" className="scroll-mt-24 py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        {/* Part 1: Differentiation & Real Impact */}
        <ScrollReveal>
          <div className="max-w-[740px]">
            <p className="text-[13px] font-medium tracking-wide text-terra uppercase sm:text-[14px]">
              {t('Điểm khác biệt & Tác động thực tế', 'Differentiation & Real Impact')}
            </p>
            <h2 className="mt-2.5 text-[29px] leading-[1.14] font-semibold tracking-[-0.03em] sm:mt-3 sm:text-[44px]">
              <BlurText
                key={lang}
                text={t(
                  'Một vòng khép kín duy nhất từ thực đơn AI đến giỏ siêu thị và sổ tiết kiệm.',
                  'One seamless loop unifying AI meal planning, real-price groceries, and automated savings.',
                )}
                delay={45}
              />
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <div className="mt-8 overflow-x-auto rounded-[24px] bg-white shadow-card ring-1 ring-ink/[0.05] sm:mt-10 sm:rounded-[28px]">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ink/[0.07] text-[13px]">
                  <th className="px-5 py-4 font-semibold text-ink sm:px-6">{t('Khả năng', 'Capability')}</th>
                  <th className="px-4 py-4 text-center font-medium text-muted">{t('App công thức', 'Recipe Apps')}</th>
                  <th className="px-4 py-4 text-center font-medium text-muted">{t('App đi chợ', 'Grocery Apps')}</th>
                  <th className="px-4 py-4 text-center font-medium text-muted">{t('Sổ chi tiêu', 'Expense Trackers')}</th>
                  <th className="bg-terra px-5 py-4 text-center font-bold text-white">Savory</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/[0.06] text-[14px]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.labelEn} className="transition-colors hover:bg-cream/55">
                    <td className="px-5 py-4 font-medium text-ink sm:px-6">{lang === 'en' ? row.labelEn : row.labelVi}</td>
                    <td className="px-4 py-4 text-center">{cellText(row.recipe)}</td>
                    <td className="px-4 py-4 text-center">{cellText(row.grocery)}</td>
                    <td className="px-4 py-4 text-center">{cellText(row.tracker)}</td>
                    <td className="bg-terra-wash/45 px-5 py-4 text-center">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-herb text-white">
                        <Check size={14} strokeWidth={2.6} />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>

        {/* Key Production Metrics */}
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            {
              val: '< 5 min',
              valVi: '< 5 phút / tuần',
              titleVi: 'Thời gian lên kế hoạch ăn uống',
              titleEn: 'Weekly Planning Time',
              subVi: 'Khai báo 1 lần trong 60 giây — chốt thực đơn & đi chợ trong vài phút.',
              subEn: '60-second setup once — review plan & checkout in minutes.',
              accent: 'text-terra',
            },
            {
              val: '3,621 SKUs',
              valVi: '3.621 mã hàng thật',
              titleVi: 'Dữ liệu giá siêu thị Việt Nam',
              titleEn: 'Live Vietnam Grocery Prices',
              subVi: '1.310 SKU Co.op Online & 2.311 SKU GO! đã chuẩn hóa đơn vị g/ml/quả.',
              subEn: '1,310 Co.op Online & 2,311 GO! SKUs normalized for exact pack math.',
              accent: 'text-ink',
            },
            {
              val: '~5.7M VND',
              valVi: '~5,7 triệu đ / năm',
              titleVi: 'Tích lũy tự động từ bữa cơm nhà',
              titleEn: 'Annual Compounded Savings',
              subVi: 'Tiền dư ngân sách mỗi tuần (~110kđ/tuần) được đưa thẳng vào sổ tiết kiệm.',
              subEn: 'Weekly grocery surplus (~110k VND/wk) swept straight into Savings Ledger.',
              accent: 'text-herb',
            },
          ].map((m, i) => (
            <ScrollReveal key={m.titleEn} delay={i * 70}>
              <div className="h-full rounded-[22px] bg-white p-5 shadow-card ring-1 ring-ink/[0.04] sm:rounded-[24px] sm:p-6">
                <p className={cn('tabular text-[26px] leading-none font-bold tracking-[-0.03em] sm:text-[30px]', m.accent)}>
                  {lang === 'en' ? m.val : m.valVi}
                </p>
                <p className="mt-2 text-[15px] font-semibold text-ink">{lang === 'en' ? m.titleEn : m.titleVi}</p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{lang === 'en' ? m.subEn : m.subVi}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Part 2: Business Model & Growth */}
        <div className="mt-14 sm:mt-20">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div className="max-w-[660px]">
                <p className="text-[13px] font-medium tracking-wide text-terra uppercase sm:text-[14px]">
                  {t('Mô hình kinh doanh & Tăng trưởng', 'Business Model & Growth')}
                </p>
                <h3 className="mt-2 text-[26px] leading-[1.15] font-semibold tracking-[-0.03em] sm:text-[38px]">
                  <BlurText
                    key={lang}
                    text={t(
                      'Doanh thu đa tầng gắn liền với giao dịch thật — người dùng càng tiết kiệm, hệ sinh thái càng lớn.',
                      'Multi-layered revenue tied to real transactions — the more users save, the faster Savory grows.',
                    )}
                    delay={45}
                  />
                </h3>
              </div>
              <p className="text-[12px] text-muted/80 md:max-w-[260px] md:text-right">
                {t(
                  'Tỷ lệ hoa hồng & giá gói là giả định minh họa cho mô hình tài chính, chưa phải thỏa thuận đối tác chính thức.',
                  'Commission rates & pricing are illustrative modeling assumptions, not finalized partner agreements.',
                )}
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {REVENUE_STREAMS.map((s, idx) => {
              const Icon = s.icon
              return (
                <ScrollReveal key={s.titleEn} delay={idx * 80}>
                  <article
                    className={cn(
                      'flex h-full flex-col rounded-[24px] border-t-4 bg-white p-6 shadow-card ring-1 ring-ink/[0.04] transition-all duration-300 hover:-translate-y-1 hover:shadow-float sm:rounded-[28px]',
                      s.borderTop,
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={cn('flex h-10 w-10 items-center justify-center rounded-2xl', s.iconBg)}>
                        <Icon size={19} strokeWidth={1.8} />
                      </span>
                      <span className="rounded-full bg-cream px-3 py-1 text-[11px] font-semibold tracking-[0.04em] text-muted uppercase">
                        {lang === 'en' ? s.tagEn : s.tagVi}
                      </span>
                    </div>
                    <h4 className="mt-4 text-[18px] font-semibold text-ink">{lang === 'en' ? s.titleEn : s.titleVi}</h4>
                    <p className={cn('tabular mt-1 text-[26px] font-bold tracking-[-0.025em]', s.metricCls)}>
                      {lang === 'en' ? s.metricEn : s.metricVi}
                    </p>
                    <p className="mt-3 flex-1 text-[14px] leading-[1.6] text-muted">{lang === 'en' ? s.descEn : s.descVi}</p>
                    <p className="mt-4 rounded-[14px] bg-cream px-3.5 py-2.5 text-[12.5px] leading-snug font-medium text-ink/80">
                      {lang === 'en' ? s.noteEn : s.noteVi}
                    </p>
                  </article>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
