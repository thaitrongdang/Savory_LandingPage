'use client'

import { ArrowRight, Play, ShieldCheck, Smartphone } from 'lucide-react'
import { BlurText, CountUp, Magnet, ScrollReveal, ShinyText, VeloCard } from '@/components/effects/ReactBits'
import { Button } from '@/components/ui'
import { useLang } from '@/state/LanguageContext'
import { cn } from '@/lib/format'

const CONFIGURED_APP_URL = process.env.NEXT_PUBLIC_APP_URL?.trim() || 'https://savory-kappa.vercel.app/workspace'

interface ValueCard {
  id: string
  numTo: number
  decimals: number
  prefixVi?: string
  prefixEn?: string
  suffixVi: string
  suffixEn: string
  separatorVi?: string
  separatorEn?: string
  subVi: string
  subEn: string
  titleVi: string
  titleEn: string
  bodyVi: string
  bodyEn: string
  accentCls: string
  glowColor: string
}

const VALUE_CARDS: ValueCard[] = [
  {
    id: 'time',
    numTo: 5,
    decimals: 0,
    prefixVi: '< ',
    prefixEn: '< ',
    suffixVi: ' phút / tuần',
    suffixEn: ' mins / week',
    subVi: 'Thay vì 37,3 phút/bữa nghĩ món & đi chợ',
    subEn: 'vs. 37.3 mins/meal average in urban Vietnam',
    titleVi: 'Hết cảnh 5 giờ chiều nghĩ “hôm nay ăn gì?”',
    titleEn: 'End the 5 PM “what’s for dinner?” stress',
    bodyVi:
      'Khai báo 60 giây một lần duy nhất. Savory AI (RAG + pgvector) dựng trọn thực đơn 7 ngày từ 364+ công thức chuẩn hóa (tự tìm web khi thiếu món đặc thù), kèm lý do chọn món và đổi món 1 chạm không vỡ ngân sách.',
    bodyEn:
      'One-time 60-second setup. Savory AI (RAG + pgvector) builds a 7-day menu from 364+ standardized recipes (with automatic web fallback for niche dishes), explains every pick, and swaps dishes in one tap within budget.',
    accentCls: 'text-terra',
    glowColor: 'rgba(232, 76, 43, 0.42)',
  },
  {
    id: 'safety',
    numTo: 0,
    decimals: 0,
    suffixVi: '% lọt dị ứng',
    suffixEn: '% allergen slip',
    subVi: '2 lớp chặn cứng dưới 1 ms · hỗ trợ 10 thiết bị bếp',
    subEn: '2-layer hard block < 1 ms · 10 kitchen appliances',
    titleVi: 'An toàn cho cả nhà trước khi AI kịp gợi ý',
    titleEn: 'Hard-blocked before AI ever ranks a dish',
    bodyVi:
      'Bộ lọc dị ứng SQL tách từng nguyên liệu và chặn triệt để món chứa chất gây dị ứng (tôm, đậu phộng…) trước khi đưa vào AI; tự quy đổi khẩu phần chuẩn (1 suất người lớn / 0,5 suất trẻ em).',
    bodyEn:
      'Hard SQL filtering decomposes every recipe into ingredients and strips allergens completely before the LLM sees candidates, while scaling portions automatically (1 adult / 0.5 child).',
    accentCls: 'text-herb',
    glowColor: 'rgba(31, 122, 76, 0.42)',
  },
  {
    id: 'prices',
    numTo: 3621,
    decimals: 0,
    suffixVi: ' SKU thật',
    suffixEn: ' real SKUs',
    separatorVi: '.',
    separatorEn: ',',
    subVi: 'Co.op Online (1.310) & GO! (2.311) · tổng giỏ luôn ≤ ngân sách',
    subEn: 'Co.op Online (1,310) & GO! (2,311) · basket always ≤ budget',
    titleVi: 'Đi chợ đúng giá siêu thị, luôn chọn nơi rẻ hơn',
    titleEn: 'Real supermarket prices, zero over-buying',
    bodyVi:
      'Tự gộp nguyên liệu cả tuần theo đúng gói bán lẻ, trừ sẵn đồ trong tủ lạnh và so trực tiếp tổng giỏ giữa các siêu thị — không còn cảnh mua dư bỏ quên hay sốc hóa đơn lúc thanh toán.',
    bodyEn:
      'Consolidates weekly ingredients into real retail packs, deducts pantry items you already own, and compares live basket totals across chains — no wasted groceries, no checkout sticker shock.',
    accentCls: 'text-ink',
    glowColor: 'rgba(25, 26, 24, 0.28)',
  },
  {
    id: 'savings',
    numTo: 5.7,
    decimals: 1,
    prefixVi: '+',
    prefixEn: '+',
    suffixVi: ' triệu / năm',
    suffixEn: 'M VND / year',
    subVi: 'Dư trung bình ~110k–114k / tuần (ngân sách 600k) · không giữ tiền',
    subEn: '~110k–114k/week surplus (600k budget) · 100% non-custodial',
    titleVi: 'Biến tiền dư bữa cơm nhà thành khoản tiết kiệm thật',
    titleEn: 'Turn home-cooking surplus into visible savings',
    bodyVi:
      'Tạo mã SePay VietQR khớp từng đồng với webhook xác nhận tự động, chuyển phần dư 1 chạm vào Sổ tiết kiệm cá nhân theo sổ cái kép — tiền luôn nằm trong ngân hàng của bạn (tuân thủ NĐ 52/2024/NĐ-CP).',
    bodyEn:
      'Generates exact-amount SePay VietQR codes with instant webhook confirmation, then logs unspent budget into your goal-based double-entry Savings Ledger — your money always stays in your own bank.',
    accentCls: 'text-herb',
    glowColor: 'rgba(31, 122, 76, 0.42)',
  },
]

export function WhySavory() {
  const { lang, t } = useLang()
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=6&color=191a18&bgcolor=ffffff&data=${encodeURIComponent(CONFIGURED_APP_URL)}`

  return (
    <section id="vi-sao-savory" className="scroll-mt-24 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <ScrollReveal>
          <div className="max-w-[740px]">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] uppercase">
              <ShinyText text={t('Lý do chọn Savory', 'Why Savory')} />
            </p>
            <h2 className="mt-3 text-[30px] leading-[1.12] font-semibold tracking-[-0.035em] text-ink sm:text-[46px]">
              <BlurText
                key={lang}
                text={t(
                  'Ăn ngon hơn, nhẹ đầu hơn, và thấy tiền tiết kiệm tăng thật mỗi tuần.',
                  'Eat better, stress less, and watch your savings grow every single week.',
                )}
                delay={45}
              />
            </h2>
            <p className="mt-4 max-w-[580px] text-[15.5px] leading-[1.65] text-muted sm:text-[17px]">
              {t(
                'Không chỉ gợi ý công thức — Savory giải quyết trọn vẹn từ câu hỏi “hôm nay ăn gì?” đến con số tiền dư trong sổ tiết kiệm.',
                'More than recipe ideas — Savory bridges the gap from “what’s for dinner?” to real weekly savings.',
              )}
            </p>
          </div>
        </ScrollReveal>

        {/* Outcome-First 2x2 Bento Grid with VeloCard + Velo CountUp */}
        <div className="mt-10 grid gap-5 sm:mt-14 md:grid-cols-2 lg:gap-6">
          {VALUE_CARDS.map((card, idx) => (
            <ScrollReveal key={card.id} delay={idx * 80}>
              <VeloCard
                maxTilt={2}
                glowColor={card.glowColor}
                className="flex h-full flex-col rounded-[26px] bg-white p-6 shadow-card ring-1 ring-ink/[0.05] sm:rounded-[30px] sm:p-8"
              >
                <div className="flex h-full flex-col">
                  <p className={cn('tabular text-[36px] leading-[1.05] font-bold tracking-[-0.04em] sm:text-[44px]', card.accentCls)}>
                    {card.numTo === 0 ? (
                      <span>
                        0{lang === 'en' ? card.suffixEn : card.suffixVi}
                      </span>
                    ) : (
                      <CountUp
                        to={card.numTo}
                        decimals={card.decimals}
                        decimalChar={lang === 'en' ? '.' : ','}
                        prefix={lang === 'en' ? (card.prefixEn ?? '') : (card.prefixVi ?? '')}
                        suffix={lang === 'en' ? card.suffixEn : card.suffixVi}
                        separator={lang === 'en' ? (card.separatorEn ?? '') : (card.separatorVi ?? '')}
                        duration={1700}
                        repeat
                      />
                    )}
                  </p>
                  <p className="mt-2 text-[12.5px] font-semibold text-muted">
                    {lang === 'en' ? card.subEn : card.subVi}
                  </p>

                  <div className="my-5 h-px bg-ink/[0.07]" />

                  <h3 className="text-[19px] leading-[1.28] font-semibold tracking-[-0.02em] text-ink sm:text-[21px]">
                    {lang === 'en' ? card.titleEn : card.titleVi}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[14.5px] leading-[1.65] text-muted">
                    {lang === 'en' ? card.bodyEn : card.bodyVi}
                  </p>
                </div>
              </VeloCard>
            </ScrollReveal>
          ))}
        </div>

        {/* Closing Obsidian Conversion Banner + Live Desktop QR */}
        <ScrollReveal delay={160}>
          <div className="relative mt-8 overflow-hidden rounded-[28px] bg-[#191A18] p-7 text-white shadow-[0_30px_76px_-28px_rgba(25,26,24,0.55)] ring-1 ring-white/10 sm:mt-10 sm:rounded-[34px] sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-12 lg:py-11">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-28 -left-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
              style={{ background: 'radial-gradient(circle, #E84C2B 0%, transparent 70%)' }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -bottom-28 h-72 w-72 rounded-full opacity-20 blur-3xl"
              style={{ background: 'radial-gradient(circle, #1F7A4C 0%, transparent 70%)' }}
            />

            <div className="relative max-w-[640px]">
              <p className="inline-flex items-center gap-2 text-[11.5px] font-semibold tracking-[0.12em] text-[#ff9375] uppercase">
                <ShieldCheck size={14} strokeWidth={2} />
                {t('Không lưu ký tiền · Tuân thủ NĐ 52/2024/NĐ-CP', '100% Non-Custodial · Safe Personal Ledger')}
              </p>
              <h3 className="mt-3 text-[23px] leading-[1.22] font-semibold tracking-[-0.025em] text-white sm:text-[30px]">
                {t(
                  'Đừng tốn thêm thời gian xoay vòng giữa 3 ứng dụng và những câu hỏi rời rạc với AI.',
                  'Stop juggling three disconnected apps and generic AI prompts every week.',
                )}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.65] text-white/65 sm:text-[15.5px]">
                {t(
                  'Để Savory lo trọn từ thực đơn cá nhân hóa, giỏ đi chợ giá thật đến sổ tiết kiệm — chỉ trong một vòng lặp duy nhất.',
                  'Let Savory handle your personalized menu, real-price grocery cart, and weekly savings in one effortless loop.',
                )}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Magnet padding={44} magnetStrength={5}>
                  <Button to="/workspace" variant="primary" size="lg" trailing={<ArrowRight size={16} strokeWidth={2} />}>
                    {t('Dùng thử ngay — Miễn phí', 'Try Savory Free')}
                  </Button>
                </Magnet>
                <Button
                  to="/workspace/demo"
                  variant="ghost"
                  size="lg"
                  icon={<Play size={14} strokeWidth={2} className="fill-current" />}
                  className="!text-white ring-1 ring-white/20 hover:!bg-white/10"
                >
                  {t('Xem Demo tự chạy (8 bước)', 'Watch 8-Step Auto Demo')}
                </Button>
              </div>
            </div>

            {/* Desktop QR Handoff Card */}
            <div className="relative mt-8 hidden shrink-0 lg:mt-0 lg:flex lg:flex-col lg:items-center">
              <div className="rounded-[24px] bg-white p-3.5 text-center text-ink shadow-xl">
                <img
                  src={qrSrc}
                  alt={t('Mã QR mở ứng dụng Savory trên điện thoại', 'QR code to open Savory on mobile')}
                  width={136}
                  height={136}
                  className="h-[136px] w-[136px] rounded-[12px]"
                />
                <p className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink">
                  <Smartphone size={12} className="text-terra" />
                  {t('Quét mở trên điện thoại', 'Scan for mobile app')}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
