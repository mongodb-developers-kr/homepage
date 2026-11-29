import { site } from '@shared/content'
import { LinkButton } from '@shared/ui/Button'
import { SectionHeader } from '@shared/ui/SectionHeader'
import { QnAList } from './ui/QnAList'

export const QnA = () => {
  return (
    <section id="qna" className="relative isolate py-24 bg-surface -mt-px">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <SectionHeader index={2} label="FAQ" title="자주 묻는 질문" align="center" />
          <p className="text-fg-muted text-lg max-w-2xl mx-auto">
            MongoDB Developers KR에 관심을 가지신 분들이 <br />
            자주 궁금해하시는 질문들을 정리해봤습니다.
          </p>
        </div>

        <QnAList />

        <div className="mt-16 text-center">
          <p className="text-fg-muted mb-6 text-lg">
            더 궁금한 점이 있거나,
            <br />
            커뮤니티에 바라는 점이 있다면
            <br />
            언제든지 편하게 알려주세요.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <LinkButton
              href={site.links.questionForm}
              external
              variant="outline"
              className="w-fit bg-surface-raised text-fg hover:bg-action hover:text-action-fg hover:border-accent"
            >
              질문 폼 작성하기
            </LinkButton>
            <LinkButton
              href={site.links.slackQuestions}
              external
              variant="ghost"
              className="w-fit"
            >
              Slack #질문 채널에서 바로 묻기
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  )
}
