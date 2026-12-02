'use client'

import { useState, type ReactNode } from 'react'
import { ArrowRight, Camera, Check, Sparkles, TrendingUp, Users, Wallet } from 'lucide-react'
import { BlurText, Magnet, ScrollReveal, ShinyText, TiltedCard, VeloCard } from '@/components/effects/ReactBits'
import { Button, ProgressRing } from '@/components/ui'
import { useLang } from '@/state/LanguageContext'
import { cn } from '@/lib/format'

interface Horizon {
  id: string
  tabVi: string
  tabEn: string
  periodVi: string
  periodEn: string
  titleVi: string
  titleEn: string
  descVi: string
  descEn: string
  pointsVi: string[]
  pointsEn: string[]
  preview: (t: (vi: string, en: string) => string) => ReactNode
}

const HORIZONS: Horizon[] = [
  {
    id: 'now',
    tabVi: 'Hiện tại',
    tabEn: 'Now',
    periodVi: 'Giai đoạn 01 · Live MVP',
    periodEn: 'Horizon 01 · Live Today',
    titleVi: 'Cốt lõi AI, giỏ hàng giá thật & VietQR tức thì.',
    titleEn: 'AI meal core, live store prices & instant VietQR.',
    descVi: 'Toàn bộ vòng khép kín đã chạy thật hôm nay: từ 5 bước khai báo khẩu vị đến thực đơn RAG 14 bữa, so giá 3.621 mã hàng Co.op Online & GO! và sổ tiết kiệm tuần.',
    descEn: 'The full closed loop is live today: from 5-step onboarding to 14-meal RAG plans, 3,621 live Co.op Online & GO! SKUs, SePay VietQR, and weekly savings.',
    pointsVi: [
      'Lên thực đơn 7 ngày bằng RAG + pgvector, chặn cứng 100% dị ứng',
      'Giỏ đi chợ so giá thật Co.op Online & GO!, tự trừ đồ sẵn có',
      'Thanh toán SePay VietQR xác nhận tự động & ghi nhận tiền dư tuần',
    ],
    pointsEn: [
      '7-day RAG + pgvector meal planning with zero-leakage allergen lock',
      'Live Co.op Online & GO! cart matching with automatic pantry deduction',
      'SePay VietQR auto-confirmation wired to your weekly savings ledger',
    ],
    preview: (t) => (
      <div className="rounded-[26px] bg-white p-6 text-ink shadow-[0_24px_60px_-24px_rgba(25,26,24,0.22)] ring-1 ring-ink/[0.07]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-terra-wash px-3 py-1 text-[11.5px] font-semibold text-terra">
            <span className="live-dot h-2 w-2 rounded-full bg-terra" />
            {t('Đang chạy thực tế', 'Live in Production')}
          </span>
          <span className="tabular text-[12px] font-medium text-muted">3,621 SKUs</span>
        </div>
        <div className="mt-6 flex items-center gap-5">
          <ProgressRing value={0.81} size={88} stroke={9}>
            <span className="tabular text-[17px] font-bold">81%</span>
          </ProgressRing>
          <div>
            <p className="text-[12.5px] text-muted">{t('Ngân sách tuần này', 'This week’s grocery cap')}</p>
            <p className="tabular mt-0.5 text-[24px] font-bold tracking-[-0.03em]">486.500đ</p>
            <p className="mt-1 text-[12.5px] font-semibold text-herb">{t('+113.500đ sẵn sàng bỏ ống', '+113,500đ ready to save')}</p>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-2.5 text-[12.5px]">
          <div className="rounded-[16px] bg-cream p-3">
            <p className="text-muted">Co.op Online & GO!</p>
            <p className="mt-0.5 font-semibold text-ink">{t('So giá trực tiếp', 'Real-time compare')}</p>
          </div>
          <div className="rounded-[16px] bg-cream p-3">
            <p className="text-muted">SePay VietQR</p>
            <p className="mt-0.5 font-semibold text-herb">{t('Xác nhận tự động', 'Auto-confirmed')}</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: '2027',
    tabVi: '2027',
    tabEn: '2027',
    periodVi: 'Giai đoạn 02 · Đa phương thức',
    periodEn: 'Horizon 02 · Multimodal & Family',
    titleVi: 'Chụp tủ lạnh bằng Vision AI & thực đơn chung cả nhà.',
    titleEn: 'Vision AI fridge scan & shared family meal spaces.',
    descVi: 'Mở rộng cho gia đình nhiều thế hệ và nhóm ở ghép: chụp một tấm ảnh tủ lạnh để Savory tự nhận diện nguyên liệu đang có, kết hợp phân tích dinh dưỡng sâu hơn.',
    descEn: 'Built for multi-member households: snap a photo of your fridge so Savory deducts ingredients on hand automatically, paired with deeper nutrition insights.',
    pointsVi: [
      'Vision AI quét tủ lạnh & hóa đơn — tự động trừ khỏi giỏ đi chợ',
      'Không gian thực đơn chung đồng bộ khẩu vị & dị ứng từng thành viên',
      'Mục tiêu tiết kiệm thông minh & gợi ý dinh dưỡng theo thể trạng',
    ],
    pointsEn: [
      'Vision AI fridge & receipt scanning to auto-deduct pantry items',
      'Shared household spaces syncing every member’s taste & allergies',
      'Personalized health & nutrition tracking with smarter savings goals',
    ],
    preview: (t) => (
      <div className="rounded-[26px] bg-[#191A18] p-6 text-white shadow-[0_24px_60px_-24px_rgba(25,26,24,0.45)] ring-1 ring-white/10">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11.5px] font-semibold text-white">
            <Camera size={13} className="text-terra" />
            {t('Vision AI · Quét tủ lạnh', 'Vision AI · Fridge Scan')}
          </span>
          <span className="inline-flex items-center gap-1 text-[12px] text-white/55">
            <Users size={13} /> {t('Gia đình 4 người', '4-person home')}
          </span>
        </div>
        <div className="mt-5 space-y-2.5">
          {[
            { name: t('Trứng gà (6 quả)', 'Eggs (6 pcs)'), save: '-24.000đ' },
            { name: t('Ức gà tươi (400g)', 'Chicken breast (400g)'), save: '-32.000đ' },
            { name: t('Cà chua & hành lá', 'Tomatoes & scallions'), save: '-12.000đ' },
          ].map((row) => (
            <div key={row.name} className="flex items-center justify-between rounded-[15px] bg-white/[0.06] px-3.5 py-2.5 text-[13.5px] ring-1 ring-white/[0.07]">
              <span className="inline-flex items-center gap-2 text-white/90">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-herb text-white">
                  <Check size={11} strokeWidth={2.6} />
                </span>
                {row.name}
              </span>
              <span className="tabular font-semibold text-[#4ade80]">{row.save}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between rounded-[16px] bg-terra/15 px-4 py-3 text-[13px] ring-1 ring-terra/30">
          <span className="text-white/85">{t('Đã tự trừ khỏi giỏ siêu thị', 'Auto-deducted from grocery cart')}</span>
          <span className="tabular font-bold text-[#ff8d70]">-68.000đ</span>
        </div>
      </div>
    ),
  },
  {
    id: 'momo',
    tabVi: '2028+ · MoMo',
    tabEn: '2028+ · MoMo',
    periodVi: 'Giai đoạn 03 · Tầm nhìn hệ sinh thái',
    periodEn: 'Horizon 03 · MoMo Ecosystem',
    titleVi: 'MoMo Mini App & sinh lời tự động cùng Túi Thần Tài.',
    titleEn: 'Native MoMo Mini App & auto-yield with Túi Thần Tài.',
    descVi: 'Từ trợ lý bữa ăn trở thành người bạn đồng hành tài chính thông minh ngay trong MoMo — tiền dư đi chợ mỗi tuần không nằm yên mà tự động sinh lời.',
    descEn: 'Evolving from a meal planner into a smarter financial companion inside MoMo — weekly grocery surplus flows automatically into yield-bearing savings.',
    pointsVi: [
      'MoMo Mini App chạm tới hơn 30 triệu người dùng với thanh toán 1 chạm',
      'Tự động đưa khoản dư bữa ăn hàng tuần vào Túi Thần Tài sinh lời',
      'Dịch vụ tài chính cá nhân & chuỗi siêu thị đối tác phủ khắp Việt Nam',
    ],
    pointsEn: [
      'Native MoMo Mini App reaching 30M+ users with seamless 1-tap checkout',
      'Auto-route weekly meal surplus directly into MoMo Túi Thần Tài for yield',
      'Personal wealth & retail ecosystem spanning national Vietnamese grocers',
    ],
    preview: (t) => (
      <div className="relative overflow-hidden rounded-[26px] bg-[#191A18] p-6 text-white shadow-[0_24px_60px_-24px_rgba(165,0,100,0.45)] ring-1 ring-white/10">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(circle, #A50064 0%, #E84C2B 60%, transparent 100%)' }}
        />
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#A50064] text-white shadow-[0_8px_20px_-6px_rgba(165,0,100,0.85)]">
              <span className="grid grid-cols-2 gap-[1.5px] text-[10px] leading-none font-extrabold">
                <span>m</span>
                <span>o</span>
                <span>m</span>
                <span>o</span>
              </span>
            </span>
            <div>
              <p className="text-[14px] font-semibold">MoMo Mini App</p>
              <p className="text-[11.5px] text-white/55">{t('30M+ người dùng ví', '30M+ wallet users')}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#4ade80]/15 px-2.5 py-1 text-[11px] font-semibold text-[#4ade80]">
            <TrendingUp size={12} /> {t('Sinh lời tự động', 'Auto-yield')}
          </span>
        </div>

        <div className="relative mt-6 rounded-[18px] bg-white/[0.06] p-4 ring-1 ring-white/10">
          <p className="text-[12px] text-white/55">{t('Túi Thần Tài · Từ tiền dư cơm nhà', 'Túi Thần Tài · From meal surplus')}</p>
          <p className="tabular mt-1 text-[28px] font-bold tracking-[-0.03em] text-white">+5.928.000đ</p>
          <div className="mt-3 flex items-center gap-2 text-[12px] text-white/70">
            <Wallet size={14} className="text-[#ff7cc3]" />
            <span>{t('Tự động chuyển +114.000đ mỗi Chủ Nhật', 'Auto-swept +114,000đ every Sunday')}</span>
          </div>
        </div>
      </div>
    ),
  },
]

export function FuturePathway() {
  const { lang, t } = useLang()
  const [selected, setSelected] = useState(0)
  const activeIdx = selected
  const cur = HORIZONS[activeIdx]

  return (
    <section id="lo-trinh" className="scroll-mt-24 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-[680px]">
              <p className="text-[12.5px] font-semibold tracking-[0.14em] uppercase">
                <ShinyText text={t('Chặng đường phía trước', 'What Comes Next')} />
              </p>
              <h2 className="mt-3 text-[30px] leading-[1.12] font-semibold tracking-[-0.035em] text-ink sm:text-[46px]">
                <BlurText
                  key={lang}
                  text={t(
                    'Từ trợ lý bữa ăn AI đến người bạn đồng hành tài chính trên MoMo.',
                    'From an AI meal assistant to a smarter financial companion on MoMo.',
                  )}
                  delay={45}
                />
              </h2>
            </div>

            {/* Interactive Horizon Switcher Pills */}
            <div className="inline-flex w-fit rounded-full bg-white p-1.5 shadow-card ring-1 ring-ink/[0.06]" role="tablist">
              {HORIZONS.map((h, i) => {
                const on = i === activeIdx
                return (
                  <button
                    key={h.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setSelected(i)}
                    className={cn(
                      'rounded-full px-4 py-2 text-[13px] font-semibold whitespace-nowrap transition-all duration-300 sm:px-5 sm:text-[13.5px]',
                      on
                        ? i === 2
                          ? 'bg-[#A50064] text-white shadow-[0_8px_18px_-6px_rgba(165,0,100,0.75)]'
                          : 'bg-ink text-white shadow-sm'
                        : 'text-muted hover:text-ink',
                    )}
                  >
                    {lang === 'en' ? h.tabEn : h.tabVi}
                  </button>
                )
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Interactive Showcase Stage */}
        <ScrollReveal delay={100}>
          <VeloCard
            maxTilt={1.2}
            glowColor={activeIdx === 2 ? 'rgba(165, 0, 100, 0.42)' : 'rgba(232, 76, 43, 0.36)'}
            className="mt-8 rounded-[28px] bg-white/90 p-6 shadow-card ring-1 ring-ink/[0.06] backdrop-blur-sm sm:mt-10 sm:rounded-[34px] sm:p-8 lg:p-11"
          >
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12">
              <div key={cur.id} className="animate-fade-in">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.1em] text-terra uppercase">
                  <Sparkles size={13} strokeWidth={2} />
                  {lang === 'en' ? cur.periodEn : cur.periodVi}
                </span>
                <h3 className="mt-3 text-[24px] leading-[1.2] font-semibold tracking-[-0.025em] text-ink sm:text-[32px]">
                  {lang === 'en' ? cur.titleEn : cur.titleVi}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-muted sm:text-[16px]">
                  {lang === 'en' ? cur.descEn : cur.descVi}
                </p>

                <ul className="mt-6 space-y-3 border-t border-ink/[0.08] pt-5">
                  {(lang === 'en' ? cur.pointsEn : cur.pointsVi).map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-[14.5px] leading-[1.55] text-ink/85">
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cream text-terra">
                        <Check size={12} strokeWidth={2.6} />
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Magnet padding={40} magnetStrength={5}>
                    <Button to="/workspace" variant="primary" size="lg" trailing={<ArrowRight size={16} strokeWidth={2} />}>
                      {t('Trải nghiệm bản hiện tại', 'Try Live MVP')}
                    </Button>
                  </Magnet>
                  <button
                    type="button"
                    onClick={() => setSelected((activeIdx + 1) % HORIZONS.length)}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-muted transition-colors hover:text-ink"
                  >
                    {t('Xem giai đoạn tiếp theo', 'Next horizon')} <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* Right: Live Tactile Product Preview Card */}
              <TiltedCard maxTilt={5} key={`preview-${cur.id}`} className="animate-fade-in">
                {cur.preview(t)}
              </TiltedCard>
            </div>
          </VeloCard>
        </ScrollReveal>
      </div>
    </section>
  )
}
