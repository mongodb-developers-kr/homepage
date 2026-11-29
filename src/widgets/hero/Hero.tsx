import { heldEventCount, site } from '@shared/content'
import { Braces, Punct } from '@shared/ui/Braces'
import { HeroImage } from './ui/HeroImage'
import { PlatformLinks } from './ui/PlatformLinks'

export const Hero = () => {
  return (
    // 태블릿·모바일: 헤더(80px) 아래에 이미지 띠 → 글자. 데스크톱(1024px~): 이미지가 오른쪽 배경, 글자는 왼쪽.
    <section id="about" className="relative isolate overflow-hidden pt-20 lg:pt-0">
      <HeroImage />

      <div className="container relative z-10 mx-auto px-4 pb-16 lg:pt-40 lg:pb-20">
        <div className="max-w-xl">
          {/* md:text-5xl 은 line-height: 1 을 함께 넣으므로 md:leading 을 따로 줘야 줄 간격이 적용됩니다. */}
          <h1 className="mb-6 text-3xl font-bold leading-[1.35] tracking-tight md:text-5xl md:leading-[1.3]">
            <Braces>
              MongoDB<Punct>:</Punct>{' '}
              {/* 문자열 값은 한 줄로 묶어, 좁은 화면에서는 콜론 뒤에서 줄이 바뀌게 합니다. */}
              <span className="whitespace-nowrap">
                <Punct>"</Punct>한국 개발자 모임<Punct>"</Punct>
              </span>
            </Braces>
          </h1>
          <div className="space-y-3 text-pretty">
            <p className="text-lg leading-relaxed text-fg/90 md:text-xl">
              {site.description}
            </p>
            <p className="text-sm leading-relaxed text-fg-muted md:text-base">
              {site.activityNote}
            </p>
          </div>

          {/* 예전 통계 섹션을 숫자 두 개로 줄였습니다. 행사 수는 이미 열린 행사만 셉니다. */}
          <dl className="mt-8 flex gap-10">
            <div className="flex flex-col-reverse">
              <dt className="text-sm text-fg-muted">멤버</dt>
              <dd className="font-display text-4xl leading-tight">
                {site.memberCount}+
              </dd>
            </div>
            <div className="flex flex-col-reverse">
              <dt className="text-sm text-fg-muted">열린 행사</dt>
              <dd className="font-display text-4xl leading-tight">
                {heldEventCount}
              </dd>
            </div>
          </dl>
          <p className="mt-2 text-xs text-fg-subtle">
            멤버 수는 {site.memberCountNote}
          </p>
        </div>

        <div className="mt-12">
          <PlatformLinks />
        </div>
      </div>
    </section>
  )
}
