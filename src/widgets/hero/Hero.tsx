import { heldEventCount, site } from '@shared/content'
import { Braces, Punct } from '@shared/ui/Braces'
import { HeroBands } from './ui/HeroBands'
import { PlatformLinks } from './ui/PlatformLinks'

export const Hero = () => {
  return (
    <section id="about" className="relative isolate pt-40 pb-20 overflow-hidden">
      <HeroBands />

      <div className="container mx-auto px-4 text-center relative z-10">
        <h1 className="mb-6 text-3xl font-bold leading-tight tracking-tight break-keep md:text-5xl">
          <Braces>
            MongoDB<Punct>:</Punct>{' '}
            {/* 문자열 값은 한 줄로 묶어, 좁은 화면에서는 콜론 뒤에서 줄이 바뀌게 합니다. */}
            <span className="whitespace-nowrap">
              <Punct>"</Punct>한국 개발자 모임<Punct>"</Punct>
            </span>
          </Braces>
        </h1>
        {/* 줄바꿈은 고정하지 않고 화면 폭에 맡깁니다. break-keep 은 한국어 단어 중간에서 끊기지 않게 합니다. */}
        <div className="max-w-2xl mx-auto mb-10 space-y-3 break-keep text-balance">
          <p className="text-lg md:text-xl text-fg/90 leading-relaxed">
            {site.description}
          </p>
          <p className="text-sm md:text-base text-fg-muted leading-relaxed">
            {site.activityNote}
          </p>
        </div>

        {/* 예전 통계 섹션을 한 줄로 줄였습니다. 행사 수는 이미 열린 행사만 셉니다. */}
        <p className="mt-10 text-sm text-fg-muted">
          <Braces className="font-mono">
            멤버<Punct>:</Punct> <strong className="text-fg">{site.memberCount}+</strong>
            <Punct>,</Punct> 열린 행사<Punct>:</Punct>{' '}
            <strong className="text-fg">{heldEventCount}회</strong>
          </Braces>
          <span className="mt-1 block text-xs text-fg-subtle">
            멤버 수는 {site.memberCountNote}
          </span>
        </p>

        <div className="mt-12">
          <PlatformLinks />
        </div>
      </div>
    </section>
  )
}
