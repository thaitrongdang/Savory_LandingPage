'use client'

import { Brain, Code2, Crown, Palette, type LucideIcon } from 'lucide-react'
import { BlurText, ScrollReveal, VeloCard } from '@/components/effects/ReactBits'
import { useLang } from '@/state/LanguageContext'
import { cn } from '@/lib/format'

interface Member {
  name: string
  nameEn: string
  initials: string
  role: string
  bioVi: string
  bioEn: string
  photo?: string
  photoPos?: string
  icon: LucideIcon
  pillCls: string
  placeholderBg: string
  isLeader?: boolean
}

const MEMBERS: Member[] = [
  {
    name: 'Vi Tuấn Khoa',
    nameEn: 'Vi Tuan Khoa',
    initials: 'TK',
    role: 'UI/UX Developer',
    bioVi: 'Thiết kế trải nghiệm người dùng, giao diện Landing Page & Mobile Webapp song ngữ.',
    bioEn: 'Product design, interactive Landing Page & bilingual Mobile Webapp experience.',
    photo: '/assets/team/tuan-khoa.jpg',
    photoPos: 'object-[50%_68%]',
    icon: Palette,
    pillCls: 'bg-terra-wash text-terra',
    placeholderBg: 'from-terra/20 via-cream-deep to-cream',
  },
  {
    name: 'Nguyễn Quang Dũng',
    nameEn: 'Nguyen Quang Dung',
    initials: 'QD',
    role: 'DevOps & Backend Developer',
    bioVi: 'Kiến trúc Supabase, hệ thống so giá siêu thị thật, thanh toán VietQR & sổ tiết kiệm.',
    bioEn: 'Supabase architecture, live supermarket pricing engine, VietQR payments & savings ledger.',
    photo: '/assets/team/quang-dung.jpg',
    photoPos: 'object-[50%_22%]',
    icon: Code2,
    pillCls: 'bg-info-wash text-info',
    placeholderBg: 'from-slate-deep via-[#22272c] to-[#191a18]',
  },
  {
    name: 'Thái Trọng Đăng',
    nameEn: 'Thai Trong Dang',
    initials: 'TĐ',
    role: 'AI Engineer',
    bioVi: 'Hệ thống RAG + pgvector, bộ lọc cứng dị ứng 0% lọt & mô hình học khẩu vị cá nhân.',
    bioEn: 'RAG + pgvector retrieval, zero-leakage allergen filter & personalized taste learning.',
    photo: '/assets/team/trong-dang.jpg',
    photoPos: 'object-[50%_78%]',
    icon: Brain,
    pillCls: 'bg-herb-wash text-herb',
    placeholderBg: 'from-herb/20 via-cream-deep to-cream',
    isLeader: true,
  },
]

export function Team() {
  const { lang, t } = useLang()

  return (
    <section id="doi-ngu" className="scroll-mt-24 py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-[680px] text-center">
            <p className="text-[13px] font-medium tracking-wide text-terra uppercase sm:text-[14px]">
              {t('Đội ngũ thực hiện', 'The Team')}
            </p>
            <h2 className="mt-2.5 text-[30px] leading-[1.15] font-semibold tracking-[-0.03em] sm:mt-3 sm:text-[46px]">
              <BlurText key={lang} text={t('Những người đứng sau Savory.', 'The people behind Savory.')} delay={55} />
            </h2>
            <p className="mt-3.5 text-[15px] leading-[1.6] text-muted sm:mt-4 sm:text-[17px]">
              {t(
                'Ba thành viên kết hợp thiết kế sản phẩm, hạ tầng fintech và AI để biến bữa cơm nhà thành thói quen tiết kiệm mỗi tuần.',
                'Three builders combining product craft, fintech infrastructure, and RAG AI to make weekly home cooking effortless and rewarding.',
              )}
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid gap-5 sm:mt-14 md:grid-cols-3 lg:gap-7">
          {MEMBERS.map((m, idx) => {
            const Icon = m.icon
            return (
              <ScrollReveal key={m.name} delay={idx * 90}>
                <VeloCard
                  maxTilt={2.2}
                  glowColor="rgba(232, 76, 43, 0.36)"
                  className="flex h-full flex-col rounded-[26px] bg-white p-3.5 shadow-card ring-1 ring-ink/[0.04] sm:rounded-[30px] sm:p-4"
                >
                  <article className="flex h-full flex-col">
                  {/* Portrait frame */}
                  <div className="relative aspect-[3/3.8] w-full overflow-hidden rounded-[20px] bg-cream-deep sm:rounded-[22px]">
                    {m.photo ? (
                      <img
                        src={m.photo}
                        alt={m.name}
                        className={cn(
                          'h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]',
                          m.photoPos ?? 'object-center',
                        )}
                      />
                    ) : (
                      <div className={cn('relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br text-white', m.placeholderBg)}>
                        <div className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-info/25 blur-3xl" />
                        <div className="pointer-events-none absolute -bottom-12 -left-12 h-36 w-36 rounded-full bg-terra/20 blur-3xl" />
                        <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white/10 text-[26px] font-semibold tracking-[-0.02em] text-white ring-1 ring-white/15 backdrop-blur-sm">
                          {m.initials}
                        </span>
                        <span className="relative mt-3 text-[11.5px] font-medium tracking-[0.06em] text-white/50 uppercase">
                          {t('Ảnh đang cập nhật', 'Photo coming soon')}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Member info */}
                  <div className="flex flex-1 flex-col px-1.5 pt-4 pb-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {m.isLeader && (
                        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-[11.5px] font-semibold text-white">
                          <Crown size={12} strokeWidth={2.1} className="text-gold" />
                          {t('Nhóm trưởng · Leader', 'Team Leader')}
                        </span>
                      )}
                      <span className={cn('inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-semibold', m.pillCls)}>
                        <Icon size={12.5} strokeWidth={2} />
                        {m.role}
                      </span>
                    </div>
                    <h3 className="mt-3 text-[20px] leading-snug font-semibold tracking-[-0.02em] text-ink sm:text-[21px]">
                      {t(m.name, m.nameEn)}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted sm:text-[14px]">
                      {t(m.bioVi, m.bioEn)}
                    </p>
                  </div>
                </article>
                </VeloCard>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
