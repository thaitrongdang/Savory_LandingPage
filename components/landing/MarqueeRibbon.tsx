'use client'

const WORDS = ['Saving', 'Meal-prep', 'Cooking', 'Chef', 'Healthy', 'Safety', 'Tasty']

export function MarqueeRibbon() {
  // Repeat enough times for seamless 50% translate loop on ultra-wide screens
  const track = [...WORDS, ...WORDS, ...WORDS]

  return (
    <div
      aria-label="Savory highlights"
      className="relative overflow-hidden border-y border-ink/[0.06] bg-white/65 py-5 backdrop-blur-sm"
      style={{
        maskImage: 'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
      }}
    >
      <div className="savory-marquee flex w-max items-center hover:[animation-play-state:paused]">
        {[0, 1].map((dup) => (
          <div key={dup} aria-hidden={dup === 1} className="flex shrink-0 items-center gap-14 pr-14 sm:gap-20 sm:pr-20">
            {track.map((word, idx) => (
              <span
                key={`${dup}-${idx}`}
                className="shrink-0 text-[18px] font-medium tracking-[-0.01em] text-ink/70 transition-colors hover:text-terra sm:text-[20px]"
              >
                {word}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function MomoBadge() {
  return (
    <span className="group inline-flex items-center gap-2.5 text-ink/75 transition-all duration-300 hover:text-[#A50064]">
      <img
        src="/assets/partners/momo.png"
        alt="MoMo"
        className="h-9 w-9 rounded-[10px] object-contain opacity-90 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
      />
      <span className="text-[17px] font-bold tracking-[-0.03em]">MoMo</span>
    </span>
  )
}

function BachKhoaBadge() {
  return (
    <span className="group inline-flex items-center gap-2.5 text-ink/75 transition-all duration-300 hover:text-[#004B8D]">
      <img
        src="/assets/partners/bachkhoa.png"
        alt="Bách Khoa TP.HCM (HCMUT)"
        className="h-10 w-10 object-contain opacity-90 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
      />
      <span className="leading-tight">
        <span className="block text-[15px] font-bold tracking-[-0.02em]">Bách Khoa</span>
        <span className="block text-[10px] font-medium tracking-[0.06em] uppercase opacity-75">HCMUT · VNU</span>
      </span>
    </span>
  )
}

function UtsBadge() {
  return (
    <span className="group inline-flex items-center text-ink/80 transition-all duration-300 hover:text-ink">
      <img
        src="/assets/partners/uts.png"
        alt="University of Technology Sydney (UTS)"
        className="-my-4 h-20 w-auto object-contain opacity-90 mix-blend-multiply transition-all duration-300 group-hover:scale-105 group-hover:opacity-100 sm:-my-5 sm:h-24"
      />
    </span>
  )
}

export function PartnerLogoMarquee({ label }: { label: string }) {
  const items = [0, 1, 2, 3]
  return (
    <div className="mt-10 sm:mt-14">
      <p className="mb-4 text-center text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">{label}</p>
      <div
        className="relative overflow-hidden py-3"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
        }}
      >
        <div className="savory-marquee-slow flex w-max items-center hover:[animation-play-state:paused]">
          {[0, 1].map((dup) => (
            <div key={dup} aria-hidden={dup === 1} className="flex shrink-0 items-center">
              {items.map((k) => (
                <div key={`${dup}-${k}`} className="flex shrink-0 items-center gap-12 px-6 sm:gap-16 sm:px-8">
                  <MomoBadge />
                  <BachKhoaBadge />
                  <UtsBadge />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
