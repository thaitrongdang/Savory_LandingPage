'use client'

import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Clock, Flame } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { recipeById } from '@/data/mock'
import { weeklyPlan } from '@/lib/planner'
import { trMealReason, trRecipeTitle } from '@/lib/i18n/en'
import { Badge, Button, MoneyText } from '@/components/ui'
import { BlurText, Magnet, ScrollReveal, ShinyText } from '@/components/effects/ReactBits'
import { useLang } from '@/state/LanguageContext'
import { DAY_LONG, DAY_SHORT, SLOT_LABEL, cn } from '@/lib/format'

const DAY_EN = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const DAY_SHORT_EN = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']
const SLOT_EN = { sang: 'Breakfast', trua: 'Lunch', toi: 'Dinner' } as const

export function SampleMenu() {
  const router = useRouter()
  const { lang, t } = useLang()
  const picks = [0, 3, 4, 7, 10, 13].map((i) => weeklyPlan.meals[i])
  const [active, setActive] = useState(0)

  const activeMeal = picks[active]
  const activeRecipe = recipeById(activeMeal.recipeId)
  const activeTitle = trRecipeTitle(activeRecipe.id, activeRecipe.title, lang)
  const budgetPct = Math.round((activeMeal.cost / weeklyPlan.budget) * 100)

  return (
    <section id="thuc-don" className="scroll-mt-28 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end md:gap-6">
            <div>
              <p className="text-[12.5px] font-semibold tracking-[0.14em] uppercase">
                <ShinyText text={t('Thực đơn mẫu · Lookbook tuần', 'Sample Menu · Weekly Lookbook')} />
              </p>
              <h2 className="mt-3 max-w-[650px] text-[30px] leading-[1.12] font-semibold tracking-[-0.035em] text-ink sm:text-[48px]">
                <BlurText
                  key={lang}
                  text={t('Một tuần cơm nhà, gói gọn trong 486.000đ.', 'A full week of home cooking, all within 486,000đ.')}
                  delay={50}
                />
              </h2>
              <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
                <Badge tone="neutral">{t('364+ công thức AI', '364+ AI recipes')}</Badge>
                <Badge tone="neutral">{t('2 người · Duy trì', '2 people · Maintain')}</Badge>
                <Badge tone="alert">{t('Không tôm, không đậu phộng', 'No shrimp, no peanuts')}</Badge>
                <Badge tone="amber">{t('Không cay', 'Non-spicy')}</Badge>
                <Badge tone="herb">
                  {t('Dư', 'Saved')} <MoneyText value={114000} sign />
                </Badge>
              </div>
            </div>
            <span className="hidden md:inline-flex">
              <Magnet padding={44} magnetStrength={5}>
                <Button to="/workspace" variant="dark" trailing={<ArrowRight size={16} strokeWidth={1.8} />}>
                  {t('Khám phá 364+ món ăn', 'Explore 364+ recipes')}
                </Button>
              </Magnet>
            </span>
          </div>
        </ScrollReveal>

        {/* DESKTOP: Awwwards / Codrops-inspired Expanding Culinary Lookbook Rail */}
        <ScrollReveal delay={90}>
          <div className="mt-10 hidden md:block lg:mt-12">
            <div className="flex h-[500px] gap-2.5 lg:h-[540px] lg:gap-3">
              {picks.map((m, idx) => {
                const r = recipeById(m.recipeId)
                const isOpen = idx === active
                const title = trRecipeTitle(r.id, r.title, lang)
                const dayLong = lang === 'en' ? DAY_EN[m.day] : DAY_LONG[m.day]
                const dayShort = lang === 'en' ? DAY_SHORT_EN[m.day] : DAY_SHORT[m.day].toUpperCase()
                const slot = lang === 'en' ? SLOT_EN[m.slot] : SLOT_LABEL[m.slot]
                const reason = trMealReason(m.reason, m.reasonEn, lang)

                return (
                  <article
                    key={m.id}
                    onMouseEnter={() => setActive(idx)}
                    onClick={() => (isOpen ? router.push(`/workspace/recipe/${m.recipeId}`) : setActive(idx))}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        if (isOpen) router.push(`/workspace/recipe/${m.recipeId}`)
                        else setActive(idx)
                      }
                    }}
                    aria-label={`${dayLong} — ${title}`}
                    style={{
                      flex: isOpen ? '4.4 1 0%' : '0.72 1 0%',
                      transition: 'flex 760ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 500ms ease',
                    }}
                    className={cn(
                      'group relative cursor-pointer overflow-hidden rounded-[28px] bg-[#191A18] will-change-[flex] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra',
                      isOpen
                        ? 'shadow-[0_32px_72px_-26px_rgba(25,26,24,0.45)] ring-1 ring-ink/10'
                        : 'ring-1 ring-ink/[0.08] hover:ring-terra/40',
                    )}
                  >
                    {/* Full-bleed culinary photography with monochrome-to-vivid art transition */}
                    <img
                      src={r.image}
                      alt={title}
                      className={cn(
                        'absolute inset-0 h-full w-full object-cover transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
                        isOpen
                          ? 'scale-[1.01] brightness-100 saturate-[1.06] grayscale-0'
                          : 'scale-[1.12] brightness-[0.68] saturate-[0.75] grayscale-[30%] group-hover:brightness-[0.82] group-hover:grayscale-0',
                      )}
                    />

                    {/* Atmospheric editorial gradient veil */}
                    <div
                      aria-hidden
                      className={cn(
                        'absolute inset-0 transition-opacity duration-700',
                        isOpen
                          ? 'bg-gradient-to-t from-[#141413]/88 via-[#141413]/20 to-[#141413]/15'
                          : 'bg-gradient-to-t from-[#141413]/85 via-[#141413]/35 to-[#141413]/30',
                      )}
                    />

                    {/* COLLAPSED SPINE: Sculptural Kinfolk book-spine typography */}
                    <div
                      aria-hidden={isOpen}
                      className={cn(
                        'pointer-events-none absolute inset-0 flex flex-col items-center justify-between py-6 text-white transition-all duration-500',
                        isOpen ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0',
                      )}
                    >
                      <span className="tabular text-[11px] font-semibold tracking-[0.14em] text-white/60">
                        0{idx + 1}
                      </span>
                      <span
                        className="text-[13px] font-semibold tracking-[0.18em] whitespace-nowrap text-white/90 uppercase"
                        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                      >
                        {dayShort} · {title}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-white/45 transition-colors group-hover:bg-terra" />
                    </div>

                    {/* EXPANDED CINEMA PANEL: Clean magazine editorial composition */}
                    <div
                      aria-hidden={!isOpen}
                      className={cn(
                        'absolute inset-0 flex flex-col justify-between p-7 text-white transition-all duration-500 lg:p-8',
                        isOpen ? 'opacity-100 delay-150' : 'pointer-events-none opacity-0',
                      )}
                    >
                      {/* Top editorial metadata strip */}
                      <div className="flex items-center justify-between gap-4">
                        <div className="inline-flex items-center gap-2.5 rounded-full bg-black/35 px-3.5 py-1.5 text-[11.5px] font-semibold tracking-[0.1em] text-white/90 uppercase ring-1 ring-white/15 backdrop-blur-md">
                          <span className="tabular text-terra">0{idx + 1}</span>
                          <span className="h-3 w-px bg-white/25" />
                          <span>
                            {dayLong} · {slot}
                          </span>
                        </div>
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink shadow-md transition-transform duration-300 group-hover:scale-105 group-hover:bg-terra group-hover:text-white">
                          <ArrowUpRight size={18} strokeWidth={2.2} />
                        </span>
                      </div>

                      {/* Bottom editorial title + culinary specs */}
                      <div className="max-w-[520px]">
                        <h3 className="text-[28px] leading-[1.12] font-semibold tracking-[-0.03em] text-white lg:text-[34px]">
                          {title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-white/75">
                          {reason}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-3 text-[13px] text-white/90">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 backdrop-blur-md">
                            <Clock size={13} strokeWidth={2} />
                            {r.cookMinutes} {t('phút', 'min')}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 backdrop-blur-md">
                            <Flame size={13} strokeWidth={2} />
                            {m.kcal} kcal
                          </span>
                          <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 font-semibold text-ink">
                            <MoneyText value={m.cost} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            {/* Quiet Gallery Index Bar beneath the lookbook rail */}
            <div className="mt-5 flex items-center justify-between gap-4 border-t border-ink/[0.08] pt-4 text-[13px] text-muted">
              <div className="flex min-w-0 items-center gap-3">
                <span className="tabular font-semibold text-ink">
                  0{active + 1} / 0{picks.length}
                </span>
                <span className="h-3.5 w-px bg-ink/15" />
                <span className="truncate font-medium text-ink">{activeTitle}</span>
                <span className="hidden text-muted lg:inline">
                  · {budgetPct}% {t('ngân sách tuần', 'of weekly budget')} · {activeRecipe.proteinG}g protein
                </span>
              </div>
              <span className="shrink-0 text-[12px] text-muted/85">
                {t('Rê chuột qua từng lát món — bấm để xem công thức', 'Hover any slice to expand — click to open recipe')}
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* MOBILE: Sculptural Editorial Horizontal Snap Gallery */}
        <div className="mt-7 md:hidden">
          <div className="mb-3 flex items-center justify-between text-[12px] text-muted">
            <span>{t('6 món tiêu biểu trong tuần', '6 signature dishes this week')}</span>
            <span className="font-semibold text-terra">{t('Vuốt ngang →', 'Swipe →')}</span>
          </div>
          <div className="-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {picks.map((m, idx) => {
              const r = recipeById(m.recipeId)
              const title = trRecipeTitle(r.id, r.title, lang)
              const dayLong = lang === 'en' ? DAY_EN[m.day] : DAY_LONG[m.day]
              const slot = lang === 'en' ? SLOT_EN[m.slot] : SLOT_LABEL[m.slot]
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => router.push(`/workspace/recipe/${m.recipeId}`)}
                  className="group relative aspect-[3/4] w-[76vw] max-w-[290px] shrink-0 snap-start overflow-hidden rounded-[26px] bg-[#191A18] text-left shadow-card"
                >
                  <img
                    src={r.image}
                    alt={title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-active:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/90 via-[#141413]/20 to-transparent" />
                  <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between">
                    <span className="rounded-full bg-black/40 px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-white uppercase backdrop-blur-md">
                      0{idx + 1} · {dayLong}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink">
                      <ArrowUpRight size={15} strokeWidth={2.2} />
                    </span>
                  </div>
                  <div className="absolute inset-x-4 bottom-4 text-white">
                    <p className="text-[11px] font-semibold tracking-[0.1em] text-white/70 uppercase">{slot}</p>
                    <p className="mt-1 text-[19px] leading-[1.2] font-semibold tracking-[-0.02em]">{title}</p>
                    <div className="mt-2.5 flex items-center gap-2.5 text-[12px] text-white/85">
                      <span>
                        {r.cookMinutes} {t('phút', 'min')}
                      </span>
                      <span>·</span>
                      <MoneyText value={m.cost} className="font-semibold text-white" />
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
          <div className="mt-3">
            <Button to="/workspace" block variant="dark" trailing={<ArrowRight size={16} strokeWidth={1.8} />}>
              {t('Khám phá 364+ món ăn', 'Explore 364+ recipes')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
