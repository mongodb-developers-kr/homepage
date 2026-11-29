import { useEffect, useRef, useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import mainLogo from './styles/main-logo.png'

/**
 * 페이지 목차. 각 섹션의 번호 라벨(SectionHeader 의 01 · NEXT MEETUP 등)과 순서·이름을 맞춥니다.
 * 섹션을 추가·삭제하거나 순서를 바꾸면 여기와 SectionHeader 의 index 를 함께 고치세요.
 * 히어로(맨 위)는 로고를 누르면 갑니다.
 * 모임(groups) 섹션은 가려둔 동안 목차에서도 뺍니다. (LandingPage 참고)
 */
const NAV_ITEMS = [
  { id: 'next-event', label: 'Next Meetup' },
  { id: 'events', label: 'Archive' },
  { id: 'join', label: 'Join' },
  { id: 'qna', label: 'FAQ' },
  { id: 'partners', label: 'Partners' },
]

const navNumber = (index: number) => String(index + 1).padStart(2, '0')

const HEADER_HEIGHT = 80

export const Header = () => {
  const currentSectionRef = useRef<string | null>(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isMenuOpen])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    currentSectionRef.current = null
    setIsMenuOpen(false)
  }

  const scrollToSection = (
    sectionId: string,
    e: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    e.preventDefault()
    setIsMenuOpen(false)

    const element = document.getElementById(sectionId)
    if (!element) return

    const offsetPosition =
      element.getBoundingClientRect().top + window.pageYOffset - HEADER_HEIGHT

    window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
    currentSectionRef.current = sectionId
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface border-b border-line">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 flex-shrink-0 hover:opacity-80 transition-opacity cursor-pointer"
          aria-label="홈으로 이동"
        >
          <img
            src={mainLogo}
            alt="MongoDB 한국 개발자 모임"
            className="w-50 h-10 flex-shrink-0"
          />
          <span className="text-xl font-bold tracking-tight flex-shrink-0">
            Developers KR
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-fg-muted">
          {NAV_ITEMS.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => scrollToSection(item.id, e)}
              className="group hover:text-accent transition-colors"
            >
              {/* 번호는 폭이 넉넉한 1024px 이상에서만 보여줍니다 */}
              <span
                aria-hidden
                className="mr-1.5 hidden font-display tracking-wider text-accent/70 group-hover:text-accent lg:inline"
              >
                {navNumber(index)}
              </span>
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="md:hidden w-10 h-10 -mr-2 flex items-center justify-center rounded-lg text-fg hover:bg-fg/10 transition-colors"
          aria-label={isMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
        >
          {isMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-nav"
          className="md:hidden border-t border-line bg-surface"
        >
          <ul className="container mx-auto px-4 py-2">
            {NAV_ITEMS.map((item, index) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(item.id, e)}
                  className="flex items-baseline gap-3 py-3 text-base font-medium text-fg/90 hover:text-accent transition-colors"
                >
                  {/* 숫자마다 폭이 달라(01 이 더 좁음) 칸 폭을 고정해 메뉴 이름을 한 줄로 맞춥니다 */}
                  <span aria-hidden className="w-6 shrink-0 font-display tracking-wider text-accent">
                    {navNumber(index)}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
