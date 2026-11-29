import { Events } from '@widgets/events/Events'
import { Footer } from '@widgets/footer/Footer'
import { Header } from '@widgets/header/Header'
import { Hero } from '@widgets/hero/Hero'
import { Partners } from '@widgets/partners/Partners'
import { QnA } from '@widgets/qna/QnA'
import { Stats } from '@widgets/stats/Stats'

export const LandingPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="relative overflow-hidden">
        <Hero />
        <Stats />
        {/*
          모임(Groups) 섹션은 지금 서울 한 곳뿐이라 잠시 가려둡니다.
          새 지역 모임이 생기면 아래 주석을 풀고 Header 의 NAV_ITEMS 에 groups 를 다시 넣으세요.
          데이터(content/groups.json)와 위젯 코드는 그대로 두었습니다.
          <Groups />
        */}
        <Events />
        <QnA />
        <Partners />
      </main>
      <Footer />
    </div>
  )
}
