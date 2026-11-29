import { EventCategoryText, EventTypeText } from '@entities/event'
import {
  type EventContent,
  eventDateParts,
  getEventStatus,
  nextEvent,
  site,
} from '@shared/content'
import { LinkButton } from '@shared/ui/Button'
import { SectionHeader } from '@shared/ui/SectionHeader'
import { FiArrowUpRight, FiCalendar, FiClock, FiMapPin } from 'react-icons/fi'

const badge =
  'rounded-full border border-line-strong/40 px-2.5 py-0.5 text-xs font-semibold'

const Details = ({ event }: { event: EventContent }) => {
  const { year, month, day, weekday } = eventDateParts(event.date)
  const canRegister = Boolean(event.link) && getEventStatus(event) === 'open'

  return (
    <div className="rounded-2xl bg-surface-raised p-6 md:p-8">
      <p className="font-display text-lg tracking-widest text-fg-muted">
        {year}
      </p>
      <p className="mb-6 flex items-baseline gap-3">
        <span className="font-display text-7xl leading-none">
          {month}.{day}
        </span>
        <span className="text-2xl font-bold">({weekday})</span>
      </p>

      <ul className="mb-8 space-y-3 text-fg-muted">
        <li className="flex items-center gap-3">
          <FiClock size={18} aria-hidden className="flex-shrink-0" />
          <span className="font-display text-xl tracking-wide">
            {event.time}
          </span>
        </li>
        <li className="flex items-start gap-3">
          <FiMapPin size={18} aria-hidden className="mt-1 flex-shrink-0" />
          <span>{event.location}</span>
        </li>
      </ul>

      {canRegister && event.link ? (
        <LinkButton
          href={event.link}
          external
          size="lg"
          className="w-full"
        >
          {event.linkLabel}
          <FiArrowUpRight size={20} aria-hidden />
        </LinkButton>
      ) : (
        <>
          <p className="mb-3 text-sm font-semibold">
            신청 페이지를 준비하고 있습니다.
          </p>
          <LinkButton
            href={site.platforms.luma.url}
            external
            className="w-full"
          >
            Luma에서 구독하고 알림 받기
            <FiArrowUpRight size={18} aria-hidden />
          </LinkButton>
        </>
      )}
    </div>
  )
}

const Upcoming = ({ event }: { event: EventContent }) => (
  <div className="grid items-start gap-10 lg:grid-cols-12">
    <div className="lg:col-span-7">
      <SectionHeader index={1} label="Next Meetup" title={event.title} />
      <div className="mb-6 flex flex-wrap gap-2">
        <span className={badge}>{EventCategoryText[event.category]}</span>
        <span className={badge}>{EventTypeText[event.type]}</span>
      </div>
      <ul className="space-y-2 text-lg text-fg-muted">
        {event.description.map((line) => (
          <li key={line} className="flex gap-3">
            <span aria-hidden className="font-semibold">
              -
            </span>
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </div>
    <div className="lg:col-span-5">
      <Details event={event} />
    </div>
  </div>
)

const Empty = () => (
  <div className="max-w-2xl">
    <SectionHeader
      index={1}
      label="Next Meetup"
      title="다음 밋업을 준비하고 있습니다"
    />
    <p className="mb-8 text-lg text-fg-muted">
      일정이 확정되면 Luma와 Slack에서 가장 먼저 안내드립니다.
    </p>
    <div className="flex flex-col gap-3 sm:flex-row">
      <LinkButton href={site.platforms.luma.url} external>
        <FiCalendar size={18} aria-hidden />
        Luma에서 구독하기
      </LinkButton>
      <LinkButton
        href={site.platforms.slack.url}
        external
        variant="secondary"
      >
        Slack 워크스페이스 가입하기
      </LinkButton>
    </div>
  </div>
)

/** 히어로 바로 아래, 가장 강하게 강조하는 섹션 (MUG 이벤트 덱의 spring 전면 슬라이드) */
export const NextEvent = () => (
  <section id="next-event" className="theme-spring relative isolate py-20 md:py-24">
    <div className="container mx-auto px-4">
      {nextEvent ? <Upcoming event={nextEvent} /> : <Empty />}
    </div>
  </section>
)
