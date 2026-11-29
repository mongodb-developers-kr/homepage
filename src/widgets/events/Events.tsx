import { site } from '@shared/content'
import { LinkButton } from '@shared/ui/Button'
import { SectionHeader } from '@shared/ui/SectionHeader'
import { FiPlus } from 'react-icons/fi'
import { EventsGrid } from './ui/EventsGrid'

export const Events = () => {
  return (
    <section id="events" className="relative isolate py-24 bg-surface -mt-px">
      <div className="container mx-auto px-4">
        <div className="mb-16">
          <SectionHeader index={1} label="Events" title="이벤트" />
          <p className="text-fg-muted mb-6">
            MongoDB Developers KR에서 진행한 공식 밋업과 기술 세션을 모았습니다.
          </p>
          <p className="text-fg/90 mb-6">
            경험을 공유하고 피드백을 나누고 싶으신가요? <br />
            완성된 발표가 아니어도 괜찮습니다. 짧은 사례 공유, 시행착오, MongoDB
            를 사용하며 경험한 모든 것을 환영합니다.
          </p>

          <LinkButton
            href={site.links.speakerForm}
            external
            variant="outline"
            className="w-fit bg-surface-raised text-fg hover:bg-action hover:text-action-fg hover:border-accent"
          >
            <FiPlus size={20} />
            발표 제안하기
          </LinkButton>
        </div>
        <EventsGrid />
      </div>
    </section>
  )
}
