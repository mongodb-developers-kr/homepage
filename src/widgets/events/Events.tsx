import { site } from '@shared/content'
import { SectionHeader } from '@shared/ui/SectionHeader'
import { FiArrowUpRight } from 'react-icons/fi'
import { EventArchive } from './ui/EventArchive'

/** 지금까지의 행사 기록. 읽는 영역이라 밝은 섹션(mist)으로 둡니다. */
export const Events = () => {
  return (
    <section id="events" className="theme-light relative isolate py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 max-w-3xl">
          <SectionHeader index={2} label="Archive" title="행사 아카이브" />
          <p className="text-fg-muted">
            MongoDB Developers KR에서 진행한 공식 밋업과 기술 세션을 모았습니다.
            발표 자료는{' '}
            <a
              href={site.platforms.archive.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-semibold text-accent underline-offset-4 hover:underline"
            >
              자료 아카이브
              <FiArrowUpRight size={14} aria-hidden />
            </a>
            에서 볼 수 있습니다.
          </p>
        </div>
        <EventArchive />
      </div>
    </section>
  )
}
