import {
  type EventContent,
  formatEventDate,
  getEventStatus,
  nextEvent,
  site,
} from '@shared/content'
import { LinkButton } from '@shared/ui/Button'
import { FiArrowRight, FiCalendar, FiMessageSquare } from 'react-icons/fi'
import { PlatformLinks } from './ui/PlatformLinks'

const badgeClassName =
  'flex flex-col sm:flex-row items-center gap-x-3 gap-y-1 rounded-full border border-primary/40 bg-primary/5 px-5 py-3 text-sm text-gray-300'

const NextEventBadge = ({ event }: { event: EventContent }) => {
  const content = (
    <>
      <span className="flex items-center gap-2 text-primary font-semibold">
        <FiCalendar size={16} />
        다음 밋업
      </span>
      <span>
        {formatEventDate(event.date)} · {event.location}
      </span>
      <span className="text-text-primary font-medium">{event.title}</span>
    </>
  )

  if (!event.link) return <div className={badgeClassName}>{content}</div>

  // 링크로 두어야 모바일에서 길게 눌러 공유·복사할 수 있습니다.
  return (
    <a
      href={event.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`${badgeClassName} hover:border-primary transition-colors`}
    >
      {content}
    </a>
  )
}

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
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 text-center relative z-10">
        <h1 className="text-3xl md:text-5xl mb-6 tracking-tight leading-tight">
          {'{ '}MongoDB : "한국 개발자 모임" {'}'}
        </h1>
        {/* 줄바꿈은 고정하지 않고 화면 폭에 맡깁니다. break-keep 은 한국어 단어 중간에서 끊기지 않게 합니다. */}
        <div className="max-w-2xl mx-auto mb-10 space-y-3 break-keep text-balance">
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
            {site.description}
          </p>
          <p className="text-sm md:text-base text-gray-400 leading-relaxed">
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

        <div className="mt-12 flex justify-center">
          {nextEvent ? (
            <NextEventBadge event={nextEvent} />
          ) : (
            <p className="flex items-center gap-2 rounded-full border border-border bg-white/5 px-5 py-3 text-sm text-gray-400">
              <FiCalendar size={16} />
              다음 밋업을 준비하고 있습니다. 일정이 확정되면 Slack에서 가장 먼저
              안내드립니다.
            </p>
          )}
        </div>

        <div className="mt-12">
          <PlatformLinks />
        </div>
      </div>
    </section>
  )
}
