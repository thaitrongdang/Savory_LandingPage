'use client'

import { useState } from 'react'
import { Check, Minus, Sparkles, TriangleAlert } from 'lucide-react'
import { BlurText, ScrollReveal, ShinyText } from '@/components/effects/ReactBits'
import { Logo } from '@/components/Logo'
import { useLang } from '@/state/LanguageContext'
import { cn } from '@/lib/format'

type CompetitorId = 'cookpad' | 'grabmart' | 'moneylover' | 'chatgpt'
type CellKind = 'no' | 'partial'

interface CellVal {
  kind: CellKind
  noteVi?: string
  noteEn?: string
}

interface Row {
  id: string
  labelVi: string
  labelEn: string
  subVi: string
  subEn: string
  savoryVi: string
  savoryEn: string
  competitors: Record<CompetitorId, CellVal>
}

const COMPETITORS: Array<{ id: CompetitorId; name: string; roleVi: string; roleEn: string }> = [
  { id: 'cookpad', name: 'Cookpad', roleVi: 'Công thức', roleEn: 'Recipes' },
  { id: 'grabmart', name: 'GrabMart', roleVi: 'Đi chợ', roleEn: 'Groceries' },
  { id: 'moneylover', name: 'MoneyLover', roleVi: 'Sổ chi tiêu', roleEn: 'Expenses' },
  { id: 'chatgpt', name: 'ChatGPT', roleVi: 'AI tổng quát', roleEn: 'General AI' },
]

const ROWS: Row[] = [
  {
    id: 'menu',
    labelVi: 'Thực đơn theo khẩu vị, dị ứng & đồ bếp',
    labelEn: 'Menu by taste, allergies & kitchen gear',
    subVi: 'Cá nhân hóa từng thành viên, chặn cứng dị ứng',
    subEn: 'Tailored to every member with hard allergen blocking',
    savoryVi: 'Tự động 100% · Chặn cứng dị ứng',
    savoryEn: '100% Auto · Hard allergen block',
    competitors: {
      cookpad: { kind: 'partial', noteVi: 'Tự tìm thủ công', noteEn: 'Manual search' },
      grabmart: { kind: 'no' },
      moneylover: { kind: 'no' },
      chatgpt: { kind: 'partial', noteVi: 'Dễ ảo giác', noteEn: 'Hallucinates' },
    },
  },
  {
    id: 'price',
    labelVi: 'Khóa ngân sách theo giá siêu thị thật',
    labelEn: 'Locked to real supermarket prices',
    subVi: 'Tự kiểm tra từng nguyên liệu trước khi chốt tuần',
    subEn: 'Checks live ingredient shelf prices before locking plan',
    savoryVi: 'Khớp 3.621 SKU thật',
    savoryEn: '3,621 live SKUs',
    competitors: {
      cookpad: { kind: 'no' },
      grabmart: { kind: 'no' },
      moneylover: { kind: 'no' },
      chatgpt: { kind: 'no', noteVi: 'Giá ước lượng', noteEn: 'Estimated only' },
    },
  },
  {
    id: 'cart',
    labelVi: 'Gộp giỏ tuần, trừ đồ sẵn có & so giá chuỗi',
    labelEn: 'Auto-cart, pantry deduct & store compare',
    subVi: 'Quy đổi đúng gói bán lẻ, chọn chuỗi rẻ nhất',
    subEn: 'Exact retail packs with cheapest chain selected',
    savoryVi: '1 chạm · Co.op Online vs GO!',
    savoryEn: '1-tap · Co.op Online vs GO!',
    competitors: {
      cookpad: { kind: 'no' },
      grabmart: { kind: 'partial', noteVi: 'Tự chọn từng món', noteEn: 'Manual add' },
      moneylover: { kind: 'no' },
      chatgpt: { kind: 'no' },
    },
  },
  {
    id: 'pay',
    labelVi: 'Thanh toán VietQR & gom tiền dư tiết kiệm',
    labelEn: 'VietQR checkout & weekly surplus savings',
    subVi: 'Xác nhận tự động, chuyển ngay tiền dư vào sổ',
    subEn: 'Auto-confirmed payment with 1-tap savings sweep',
    savoryVi: 'VietQR tự động · 1 chạm tiết kiệm',
    savoryEn: 'Auto VietQR · 1-tap savings',
    competitors: {
      cookpad: { kind: 'no' },
      grabmart: { kind: 'partial', noteVi: 'Chỉ thanh toán', noteEn: 'Pay only' },
      moneylover: { kind: 'partial', noteVi: 'Nhập tay', noteEn: 'Manual log' },
      chatgpt: { kind: 'no' },
    },
  },
  {
    id: 'taste',
    labelVi: 'Càng dùng càng hiểu khẩu vị gia đình',
    labelEn: 'Learns household taste every week',
    subVi: 'Cập nhật hồ sơ khẩu vị sau mỗi bữa ăn',
    subEn: 'Refines next week’s picks after every meal',
    savoryVi: 'Tự học từ chấm sao 1–5★',
    savoryEn: 'Learns from 1–5★ ratings',
    competitors: {
      cookpad: { kind: 'no' },
      grabmart: { kind: 'no' },
      moneylover: { kind: 'no' },
      chatgpt: { kind: 'partial', noteVi: 'Phải nhắc lại', noteEn: 'Must re-prompt' },
    },
  },
]

function CompetitorCell({ cell, lang }: { cell: CellVal; lang: 'vi' | 'en' }) {
  const note = lang === 'en' ? cell.noteEn : cell.noteVi
  if (cell.kind === 'partial') {
    return (
      <div className="flex flex-col items-center justify-center gap-1 text-center">
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-wash text-amber">
          <TriangleAlert size={12} strokeWidth={2.2} />
        </span>
        {note && <span className="text-[11px] leading-tight font-medium text-muted">{note}</span>}
      </div>
    )
  }
  return (
    <div className="flex flex-col items-center justify-center gap-1 text-center">
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-ink/[0.04] text-ink/25">
        <Minus size={13} strokeWidth={2.2} />
      </span>
      {note && <span className="text-[11px] leading-tight text-muted/75">{note}</span>}
    </div>
  )
}

export function Comparison() {
  const { lang, t } = useLang()
  const [hoverRow, setHoverRow] = useState<string | null>(null)
  const [hoverCol, setHoverCol] = useState<CompetitorId | null>(null)
  const [mobileComp, setMobileComp] = useState<CompetitorId>('chatgpt')

  const activeMobileComp = COMPETITORS.find((c) => c.id === mobileComp) ?? COMPETITORS[0]

  return (
    <section id="so-sanh" className="scroll-mt-24 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[700px]">
              <p className="text-[12.5px] font-semibold tracking-[0.14em] uppercase">
                <ShinyText text={t('So sánh thực tế', 'How Savory Compares')} />
              </p>
              <h2 className="mt-3 text-[30px] leading-[1.12] font-semibold tracking-[-0.035em] text-ink sm:text-[46px]">
                <BlurText
                  key={lang}
                  text={t(
                    'Mở 3 app cộng thêm ChatGPT — vẫn chưa xong một tuần cơm nhà.',
                    'Three apps plus ChatGPT — and everyday dinner still isn’t solved.',
                  )}
                  delay={45}
                />
              </h2>
            </div>
            <p className="max-w-[400px] text-[14.5px] leading-[1.65] text-muted sm:text-[15.5px]">
              {t(
                'Người dùng Việt thường mở Cookpad nghĩ món, hỏi ChatGPT chung chung, sang GrabMart dò giá rồi cuối tháng mới mở MoneyLover để tiếc tiền. Savory gom trọn thành một vòng lặp khép kín.',
                'Households jump from Cookpad for recipes, to ChatGPT for rough prompts, to GrabMart for prices, and only open MoneyLover after overspending. Savory unites all four into one closed loop.',
              )}
            </p>
          </div>
        </ScrollReveal>

        {/* DESKTOP: Linear / Stripe-inspired Architectural Matrix with Floating Obsidian Savory Pillar */}
        <ScrollReveal delay={90}>
          <div className="relative mt-12 hidden lg:block">
            <div className="relative rounded-[32px] bg-white/85 px-6 py-4 shadow-[0_24px_64px_-32px_rgba(25,26,24,0.16)] ring-1 ring-ink/[0.06] backdrop-blur-md">
              {/* Elevated Floating Savory Pillar Backdrop (rightmost column) */}
              <div
                aria-hidden
                className="pointer-events-none absolute -top-3 right-3 -bottom-3 w-[258px] overflow-hidden rounded-[26px] bg-[#191A18] shadow-[0_32px_70px_-24px_rgba(25,26,24,0.55)] ring-1 ring-white/10"
              >
                <div
                  className="absolute -top-20 -right-20 h-52 w-52 rounded-full opacity-30 blur-3xl"
                  style={{ background: 'radial-gradient(circle, #E84C2B 0%, transparent 70%)' }}
                />
              </div>

              {/* Header Row */}
              <div className="relative z-10 grid grid-cols-[minmax(0,1.7fr)_repeat(4,minmax(0,0.82fr))_246px] items-center border-b border-ink/[0.08] py-4">
                <div className="pr-4 text-[11.5px] font-semibold tracking-[0.12em] text-muted uppercase">
                  {t('Tiêu chí trải nghiệm', 'Capability')}
                </div>
                {COMPETITORS.map((c) => (
                  <div
                    key={c.id}
                    onMouseEnter={() => setHoverCol(c.id)}
                    onMouseLeave={() => setHoverCol(null)}
                    className={cn(
                      'cursor-default rounded-2xl px-2 py-2 text-center transition-colors duration-200',
                      hoverCol === c.id ? 'bg-cream/90' : '',
                    )}
                  >
                    <p className="text-[14px] font-semibold tracking-[-0.01em] text-ink">{c.name}</p>
                    <p className="mt-0.5 text-[11px] font-medium text-muted">{lang === 'en' ? c.roleEn : c.roleVi}</p>
                  </div>
                ))}
                <div className="flex flex-col items-center justify-center px-4 py-1 text-center text-white">
                  <span className="inline-flex items-center gap-1 rounded-full bg-terra/20 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.08em] text-[#ff9375] uppercase ring-1 ring-terra/35">
                    <Sparkles size={10} />
                    {t('Tất cả trong 1', 'All-in-One')}
                  </span>
                  <div className="mt-2">
                    <Logo dark className="h-5" />
                  </div>
                </div>
              </div>

              {/* Matrix Rows */}
              <div className="relative z-10 divide-y divide-ink/[0.06]">
                {ROWS.map((row) => {
                  const isRowHot = hoverRow === row.id
                  return (
                    <div
                      key={row.id}
                      onMouseEnter={() => setHoverRow(row.id)}
                      onMouseLeave={() => setHoverRow(null)}
                      className={cn(
                        'grid grid-cols-[minmax(0,1.7fr)_repeat(4,minmax(0,0.82fr))_246px] items-center transition-colors duration-200',
                        isRowHot ? 'bg-cream/55' : '',
                      )}
                    >
                      {/* Capability label */}
                      <div className="py-5 pr-5">
                        <p className="text-[15px] leading-snug font-semibold tracking-[-0.01em] text-ink">
                          {lang === 'en' ? row.labelEn : row.labelVi}
                        </p>
                        <p className="mt-0.5 text-[12.5px] text-muted">{lang === 'en' ? row.subEn : row.subVi}</p>
                      </div>

                      {/* 4 Competitor cells */}
                      {COMPETITORS.map((c) => (
                        <div
                          key={c.id}
                          onMouseEnter={() => setHoverCol(c.id)}
                          onMouseLeave={() => setHoverCol(null)}
                          className={cn(
                            'flex h-full items-center justify-center px-2 py-5 transition-colors duration-200',
                            hoverCol === c.id ? 'bg-ink/[0.025]' : '',
                          )}
                        >
                          <CompetitorCell cell={row.competitors[c.id]} lang={lang} />
                        </div>
                      ))}

                      {/* Elevated Savory Pillar cell */}
                      <div className="flex h-full items-center gap-2.5 px-5 py-5 text-white">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1F7A4C] text-white shadow-[0_0_16px_-2px_rgba(74,222,128,0.55)]">
                          <Check size={13} strokeWidth={2.8} />
                        </span>
                        <span className="text-[13px] leading-snug font-semibold text-white/95">
                          {lang === 'en' ? row.savoryEn : row.savoryVi}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Quiet legend beneath matrix */}
            <div className="mt-5 flex items-center justify-between px-2 text-[12px] text-muted">
              <div className="flex items-center gap-5">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#1F7A4C] text-white">
                    <Check size={10} strokeWidth={2.8} />
                  </span>
                  {t('Tích hợp khép kín', 'Built-in closed loop')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-amber-wash text-amber">
                    <TriangleAlert size={9} strokeWidth={2.2} />
                  </span>
                  {t('Chỉ hỗ trợ một phần / thủ công', 'Partial or manual')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-ink/[0.06] text-ink/35">
                    <Minus size={10} strokeWidth={2.2} />
                  </span>
                  {t('Không hỗ trợ', 'Not supported')}
                </span>
              </div>
              <span>{t('Rê chuột vào từng hàng hoặc cột để đối chiếu nhanh', 'Hover any row or competitor column to compare')}</span>
            </div>
          </div>
        </ScrollReveal>

        {/* MOBILE & TABLET (< lg): Interactive Head-to-Head Competitor Switcher */}
        <div className="mt-8 lg:hidden">
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2" role="tablist">
            {COMPETITORS.map((c) => {
              const on = c.id === mobileComp
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setMobileComp(c.id)}
                  className={cn(
                    'shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition-all',
                    on ? 'bg-ink text-white shadow-sm' : 'bg-white text-muted ring-1 ring-ink/[0.08]',
                  )}
                >
                  vs. {c.name}
                </button>
              )
            })}
          </div>

          <div className="mt-3 overflow-hidden rounded-[24px] bg-white shadow-card ring-1 ring-ink/[0.06]">
            <div className="grid grid-cols-2 border-b border-ink/[0.07] text-[12px] font-semibold">
              <div className="bg-cream/70 px-4 py-3 text-muted">
                {activeMobileComp.name} · {lang === 'en' ? activeMobileComp.roleEn : activeMobileComp.roleVi}
              </div>
              <div className="bg-[#191A18] px-4 py-3 text-white">
                Savory · {t('Tất cả trong 1', 'All-in-One')}
              </div>
            </div>
            <div className="divide-y divide-ink/[0.06]">
              {ROWS.map((row) => {
                const cell = row.competitors[mobileComp]
                const note = lang === 'en' ? cell.noteEn : cell.noteVi
                return (
                  <div key={row.id} className="p-4">
                    <p className="text-[14px] font-semibold text-ink">{lang === 'en' ? row.labelEn : row.labelVi}</p>
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5 text-[12.5px]">
                      <div className="flex items-center gap-2 rounded-[14px] bg-cream/70 px-3 py-2 text-muted">
                        {cell.kind === 'partial' ? (
                          <TriangleAlert size={13} className="shrink-0 text-amber" />
                        ) : (
                          <Minus size={13} className="shrink-0 text-ink/30" />
                        )}
                        <span className="leading-snug">{note || t('Không hỗ trợ', 'No')}</span>
                      </div>
                      <div className="flex items-center gap-2 rounded-[14px] bg-[#191A18] px-3 py-2 font-medium text-white">
                        <Check size={13} strokeWidth={2.6} className="shrink-0 text-[#4ade80]" />
                        <span className="leading-snug">{lang === 'en' ? row.savoryEn : row.savoryVi}</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
