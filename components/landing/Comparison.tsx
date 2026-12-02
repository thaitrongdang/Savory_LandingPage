'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { BlurText, ScrollReveal } from '@/components/effects/ReactBits'
import { Logo } from '@/components/Logo'
import { useLang } from '@/state/LanguageContext'
import { cn } from '@/lib/format'

type CompetitorId = 'cookpad' | 'grabmart' | 'moneylover' | 'chatgpt'

interface CellVal {
  noteVi?: string
  noteEn?: string
}

interface Row {
  id: string
  labelVi: string
  labelEn: string
  savoryVi: string
  savoryEn: string
  competitors: Record<CompetitorId, CellVal>
}

const COMPETITORS: Array<{ id: CompetitorId; name: string; roleVi: string; roleEn: string }> = [
  { id: 'cookpad', name: 'Cookpad', roleVi: 'Công thức', roleEn: 'Recipes' },
  { id: 'grabmart', name: 'GrabMart', roleVi: 'Đi chợ', roleEn: 'Groceries' },
  { id: 'moneylover', name: 'MoneyLover', roleVi: 'Chi tiêu', roleEn: 'Expenses' },
  { id: 'chatgpt', name: 'ChatGPT', roleVi: 'AI tổng quát', roleEn: 'General AI' },
]

const ROWS: Row[] = [
  {
    id: 'menu',
    labelVi: 'Thực đơn theo khẩu vị, dị ứng & đồ bếp',
    labelEn: 'Menu by taste, allergies & kitchen gear',
    savoryVi: 'Tự động · Chặn cứng dị ứng',
    savoryEn: 'Automated · Hard allergen block',
    competitors: {
      cookpad: { noteVi: 'Tìm thủ công', noteEn: 'Manual search' },
      grabmart: {},
      moneylover: {},
      chatgpt: { noteVi: 'Dễ sót / ảo giác', noteEn: 'Prompt-based' },
    },
  },
  {
    id: 'price',
    labelVi: 'Khóa ngân sách theo giá siêu thị thật',
    labelEn: 'Locked to real supermarket prices',
    savoryVi: 'Khớp 3.621 SKU thật',
    savoryEn: '3,621 live store SKUs',
    competitors: {
      cookpad: {},
      grabmart: {},
      moneylover: {},
      chatgpt: { noteVi: 'Chỉ ước lượng', noteEn: 'Estimated only' },
    },
  },
  {
    id: 'cart',
    labelVi: 'Gộp giỏ tuần, trừ đồ sẵn có & so giá chuỗi',
    labelEn: 'Auto-cart, pantry deduct & store compare',
    savoryVi: '1 chạm · Co.op Online vs GO!',
    savoryEn: '1-tap · Co.op Online vs GO!',
    competitors: {
      cookpad: {},
      grabmart: { noteVi: 'Chọn từng món', noteEn: 'Manual add' },
      moneylover: {},
      chatgpt: {},
    },
  },
  {
    id: 'pay',
    labelVi: 'Thanh toán VietQR & gom tiền dư tiết kiệm',
    labelEn: 'VietQR checkout & weekly surplus savings',
    savoryVi: 'VietQR tự động · 1 chạm tiết kiệm',
    savoryEn: 'Auto VietQR · 1-tap savings',
    competitors: {
      cookpad: {},
      grabmart: { noteVi: 'Chỉ thanh toán', noteEn: 'Pay only' },
      moneylover: { noteVi: 'Nhập tay', noteEn: 'Manual log' },
      chatgpt: {},
    },
  },
  {
    id: 'taste',
    labelVi: 'Càng dùng càng hiểu khẩu vị gia đình',
    labelEn: 'Learns household taste every week',
    savoryVi: 'Tự học từ chấm sao 1–5★',
    savoryEn: 'Learns from 1–5★ ratings',
    competitors: {
      cookpad: {},
      grabmart: {},
      moneylover: {},
      chatgpt: { noteVi: 'Phải nhắc lại', noteEn: 'Must re-prompt' },
    },
  },
]

export function Comparison() {
  const { lang, t } = useLang()
  const [mobileComp, setMobileComp] = useState<CompetitorId>('chatgpt')
  const activeMobileComp = COMPETITORS.find((c) => c.id === mobileComp) ?? COMPETITORS[0]

  return (
    <section id="so-sanh" className="scroll-mt-24 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[680px]">
              <p className="text-[12.5px] font-semibold tracking-[0.14em] text-terra uppercase">
                {t('So sánh thực tế', 'How Savory Compares')}
              </p>
              <h2 className="mt-3 text-[30px] leading-[1.12] font-semibold tracking-[-0.035em] text-ink sm:text-[44px]">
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
            <p className="max-w-[390px] text-[14.5px] leading-[1.65] text-muted sm:text-[15.5px]">
              {t(
                'Cookpad cho công thức, ChatGPT cho gợi ý chữ, GrabMart để đi chợ, MoneyLover để ghi lại khoản đã chi. Savory gom trọn thành một vòng lặp khép kín.',
                'Cookpad gives recipes, ChatGPT gives text prompts, GrabMart delivers, MoneyLover logs after you spend. Savory closes the entire loop.',
              )}
            </p>
          </div>
        </ScrollReveal>

        {/* DESKTOP: Crisp High-Contrast Swiss Editorial Table */}
        <ScrollReveal delay={80}>
          <div className="mt-12 hidden lg:block">
            <div className="overflow-hidden rounded-[26px] bg-white shadow-[0_24px_64px_-28px_rgba(25,26,24,0.16)] ring-1 ring-ink/[0.09]">
              <table className="w-full border-collapse text-left">
                <colgroup>
                  <col className="w-[29%]" />
                  <col className="w-[11%]" />
                  <col className="w-[11%]" />
                  <col className="w-[11%]" />
                  <col className="w-[11%]" />
                  <col className="w-[27%]" />
                </colgroup>
                <thead>
                  <tr className="border-b border-ink/[0.1] bg-cream/70">
                    <th className="py-5 pr-5 pl-7 align-bottom text-[11px] font-semibold tracking-[0.12em] text-muted uppercase">
                      {t('Tiêu chí', 'Capability')}
                    </th>
                    {COMPETITORS.map((c) => (
                      <th key={c.id} className="px-3 py-5 text-center align-bottom font-normal">
                        <span className="block text-[14.5px] font-semibold tracking-[-0.01em] text-ink">{c.name}</span>
                        <span className="mt-0.5 block text-[11.5px] text-muted">{lang === 'en' ? c.roleEn : c.roleVi}</span>
                      </th>
                    ))}
                    <th className="border-l-2 border-l-terra bg-[#191A18] px-6 py-5 align-bottom text-white">
                      <div className="flex items-center justify-between gap-2">
                        <Logo dark className="h-[20px]" />
                        <span className="rounded-full bg-terra px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.08em] text-white uppercase">
                          {t('Tất cả trong 1', 'All-in-One')}
                        </span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/[0.08]">
                  {ROWS.map((row) => (
                    <tr key={row.id} className="transition-colors duration-150 hover:bg-cream/40">
                      <td className="py-5 pr-5 pl-7 text-[15px] leading-snug font-semibold text-ink">
                        {lang === 'en' ? row.labelEn : row.labelVi}
                      </td>
                      {COMPETITORS.map((c) => {
                        const cell = row.competitors[c.id]
                        const note = lang === 'en' ? cell.noteEn : cell.noteVi
                        return (
                          <td key={c.id} className="px-3 py-5 text-center text-[13px]">
                            {note ? (
                              <span className="font-medium text-ink/65">{note}</span>
                            ) : (
                              <span aria-label={t('Không hỗ trợ', 'Not supported')} className="text-[15px] text-ink/30">
                                —
                              </span>
                            )}
                          </td>
                        )
                      })}
                      <td className="border-l-2 border-l-terra/35 bg-[#FFF4EE] px-6 py-5">
                        <span className="inline-flex items-start gap-2.5 text-[14.5px] leading-snug font-semibold text-ink">
                          <Check size={17} strokeWidth={2.8} className="mt-0.5 shrink-0 text-terra" />
                          <span>{lang === 'en' ? row.savoryEn : row.savoryVi}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </ScrollReveal>

        {/* MOBILE & TABLET (< lg): Clean Head-to-Head Diff */}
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
                    on ? 'bg-ink text-white' : 'bg-white text-muted ring-1 ring-ink/[0.08]',
                  )}
                >
                  vs. {c.name}
                </button>
              )
            })}
          </div>

          <div className="mt-3 overflow-hidden border-y border-ink/[0.1] bg-white/80">
            <div className="grid grid-cols-2 border-b border-ink/[0.08] text-[12px] font-semibold">
              <div className="px-4 py-3 text-muted">{activeMobileComp.name}</div>
              <div className="border-l border-ink/[0.08] bg-white px-4 py-3 text-terra">Savory</div>
            </div>
            <div className="divide-y divide-ink/[0.07]">
              {ROWS.map((row) => {
                const cell = row.competitors[mobileComp]
                const note = lang === 'en' ? cell.noteEn : cell.noteVi
                return (
                  <div key={row.id} className="px-4 py-3.5">
                    <p className="text-[13.5px] font-medium text-ink">{lang === 'en' ? row.labelEn : row.labelVi}</p>
                    <div className="mt-2 grid grid-cols-2 gap-3 text-[13px]">
                      <div className="text-ink/50">{note || '—'}</div>
                      <div className="inline-flex items-start gap-1.5 font-semibold text-ink">
                        <Check size={14} strokeWidth={2.5} className="mt-0.5 shrink-0 text-terra" />
                        <span>{lang === 'en' ? row.savoryEn : row.savoryVi}</span>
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
