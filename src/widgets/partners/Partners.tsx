import { site } from '@shared/content'
import { LinkButton } from '@shared/ui/Button'
import { SectionHeader } from '@shared/ui/SectionHeader'
import { PartnersGrid } from './ui/PartnersGrid'

export const Partners = () => {
  return (
    <section
      id="partners"
      className="theme-light relative isolate py-24 text-center border-t border-line"
    >
      <div className="container mx-auto px-4">
        <SectionHeader
          index={5}
          label="Partners"
          title="밋업 콜라보 및 후원 파트너"
          align="center"
        />
        <div className="mb-12">
          <p className="text-xl">
            MongoDB Developers KR의 밋업과 기술 세션은 다양한 파트너와의 협업으로
            만들어지고 있습니다.
          </p>
          <p className="mt-4 text-fg-subtle text-sm">
            아래 폼은 커뮤니티와의 협업·후원·세션 제안에 대한 관심 표현
            창구입니다.
            <br />
            정식 스폰서 패키지나 일정은 추후 개별적으로 논의됩니다.
          </p>
        </div>

        <div className="mb-12">
          <LinkButton
            href={site.links.partnershipForm}
            external
            variant="outline"
            className="w-fit bg-surface-raised text-fg hover:bg-action hover:text-action-fg hover:border-accent"
          >
            협업·후원 제안하기
          </LinkButton>
        </div>
        <PartnersGrid />
      </div>
    </section>
  )
}
