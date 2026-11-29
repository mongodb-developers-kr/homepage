import {
  type EventContent,
  getEventStatus,
  heldEventCount,
  nextEvent,
  site,
} from '@shared/content'
import { Braces, Punct } from '@shared/ui/Braces'
import { LinkButton } from '@shared/ui/Button'
import { FiArrowRight, FiCalendar, FiMessageSquare } from 'react-icons/fi'
import { HeroBands } from './ui/HeroBands'
import { PlatformLinks } from './ui/PlatformLinks'

/** 지금 신청할 수 있는 다음 행사. 있으면 히어로의 첫 번째 버튼이 신청 버튼이 됩니다. */
const registrableEvent: (EventContent & { link: string }) | undefined =
  nextEvent?.link && getEventStatus(nextEvent) === 'open'
    ? { ...nextEvent, link: nextEvent.link }
    : undefined

const SlackJoinButton = ({ primary }: { primary: boolean }) => (
  <LinkButton
    href={site.platforms.slack.url}
    external
    variant={primary ? 'primary' : 'ghost'}
    className={primary ? 'gap-2 font-bold' : 'gap-2'}
  >
    <FiMessageSquare size={20} />
    Slack 워크스페이스 가입하기
  </LinkButton>
)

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

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {registrableEvent ? (
            <>
              <LinkButton
                href={registrableEvent.link}
                external
                className="gap-2 font-bold"
              >
                <FiCalendar size={20} />
                {registrableEvent.linkLabel}
              </LinkButton>
              <SlackJoinButton primary={false} />
            </>
          ) : (
            <>
              <SlackJoinButton primary />
              <LinkButton href="#events" variant="ghost" className="gap-2">
                지난 행사 보기
                <FiArrowRight size={18} />
              </LinkButton>
            </>
          )}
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
