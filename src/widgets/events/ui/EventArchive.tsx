import {
  type EventCategory,
  EventCategoryText,
  EventTypeText,
} from '@entities/event'
import {
  type EventContent,
  archiveEvents,
  eventDateParts,
  getEventStatus,
} from '@shared/content'
import { cn } from '@shared/lib/utils'
import { useMemo, useState } from 'react'
import { FiArrowUpRight, FiUsers } from 'react-icons/fi'

type Filter = EventCategory | 'all'

// schema.ts 의 eventCategories 를 값으로 가져오면 브라우저 번들에 zod 가 들어가므로 라벨 객체의 키를 씁니다.
const CATEGORIES = Object.keys(EventCategoryText) as EventCategory[]

/** ?category=meetup 처럼 주소로 필터를 공유할 수 있게 합니다. 모르는 값이면 전체를 보여줍니다. */
const readFilter = (): Filter => {
  const value = new URLSearchParams(window.location.search).get('category')
  return CATEGORIES.includes(value as EventCategory)
    ? (value as EventCategory)
    : 'all'
}

const writeFilter = (filter: Filter) => {
  const url = new URL(window.location.href)
  if (filter === 'all') url.searchParams.delete('category')
  else url.searchParams.set('category', filter)
  // 기록을 쌓지 않고 주소만 바꿉니다. 해시(#events)는 그대로 둡니다.
  window.history.replaceState(null, '', url)
}

const EventRow = ({ event }: { event: EventContent }) => {
  const { month, day, weekday } = eventDateParts(event.date)
  const isUpcoming = getEventStatus(event) !== 'closed'

  return (
    <li className="grid gap-x-8 gap-y-3 border-t border-line py-6 md:grid-cols-[6.5rem_1fr_auto]">
      <p className="flex items-baseline gap-2">
        <span className="font-display text-3xl leading-none">
          {month}.{day}
        </span>
        <span className="text-sm text-fg-subtle">{weekday}</span>
      </p>

      <div className="min-w-0">
        <h4 className="text-lg font-bold leading-snug">
          {isUpcoming && (
            <span className="mr-2 rounded-full bg-accent px-2 py-0.5 align-middle text-xs font-semibold text-surface">
              예정
            </span>
          )}
          {event.title}
        </h4>
        <p className="mt-1 text-sm text-fg-subtle">
          {[
            EventCategoryText[event.category],
            EventTypeText[event.type],
            // 온라인 행사는 장소가 "온라인" 이라 겹치므로 생략합니다.
            event.location !== EventTypeText[event.type] && event.location,
          ]
            .filter(Boolean)
            .join(' · ')}
        </p>
        <p className="mt-2 line-clamp-2 text-sm text-fg-muted">
          {event.description.join(' · ')}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm md:flex-col md:items-end md:justify-start">
        {/* 0 은 아직 집계 전인 경우라 표시하지 않습니다. */}
        {Boolean(event.attendees) && (
          <span className="inline-flex items-center gap-1.5 text-fg-subtle">
            <FiUsers size={14} aria-hidden />
            {event.attendees}명 참여
          </span>
        )}
        {event.link && (
          <a
            href={event.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
          >
            {event.linkLabel}
            <FiArrowUpRight size={14} aria-hidden />
          </a>
        )}
      </div>
    </li>
  )
}

export const EventArchive = () => {
  const [filter, setFilter] = useState<Filter>(readFilter)

  const counts = useMemo(() => {
    const map = new Map<Filter, number>([['all', archiveEvents.length]])
    archiveEvents.forEach((event) =>
      map.set(event.category, (map.get(event.category) ?? 0) + 1),
    )
    return map
  }, [])

  // 데이터에 있는 카테고리만 필터로 보여줍니다.
  const filters: Filter[] = ['all', ...CATEGORIES.filter((c) => counts.has(c))]

  const byYear = useMemo(() => {
    const groups = new Map<string, EventContent[]>()
    archiveEvents
      .filter((event) => filter === 'all' || event.category === filter)
      .forEach((event) => {
        const year = event.date.slice(0, 4)
        groups.set(year, [...(groups.get(year) ?? []), event])
      })
    return [...groups.entries()]
  }, [filter])

  const select = (next: Filter) => {
    setFilter(next)
    writeFilter(next)
  }

  return (
    <div>
      <div role="group" aria-label="행사 종류" className="mb-10 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => select(f)}
            className={cn(
              'rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50',
              filter === f
                ? 'border-fg bg-fg text-surface'
                : 'border-line-strong text-fg-muted hover:border-fg hover:text-fg',
            )}
          >
            {f === 'all' ? '전체' : EventCategoryText[f]}
            <span className="ml-1.5 font-normal tabular-nums opacity-70">
              {counts.get(f)}
            </span>
          </button>
        ))}
      </div>

      <div className="space-y-12">
        {byYear.map(([year, items]) => (
          <section key={year} aria-labelledby={`events-${year}`}>
            <h3
              id={`events-${year}`}
              className="mb-2 font-display text-3xl tracking-wide text-fg-subtle"
            >
              {year}
            </h3>
            <ul>
              {items.map((event) => (
                <EventRow key={event.id} event={event} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
