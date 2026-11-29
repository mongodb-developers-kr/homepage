import { GroupsGrid } from './ui/GroupsGrid'

export const Groups = () => {
  return (
    <section
      id="groups"
      className="theme-light relative isolate py-24 -mt-px z-10"
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">모임</h2>
          <p className="text-fg-subtle max-w-2xl mx-auto">
            지역별 모임부터 다양한 형식의 세션으로 확대될 수 있습니다. <br />
            MongoDB를 중심으로 한 개발자 모임을 소개합니다.
          </p>
        </div>
        <GroupsGrid />
      </div>
    </section>
  )
}
