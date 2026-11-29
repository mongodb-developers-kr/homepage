import { platformIcons } from '@entities/platform'
import { platformList } from '@shared/content'

/**
 * 히어로의 플랫폼 칩. 이름만으로는 어디서 무엇을 하는지 알기 어려워
 * 각 칩에 용도(purpose)를 한 줄 붙입니다.
 * 순서와 문구는 content/site.json 의 platforms 를 따릅니다.
 */
export const PlatformLinks = () => (
  <nav aria-label="커뮤니티 플랫폼" className="mx-auto max-w-5xl">
    {/* 줄이 넘칠 때 남는 칩이 가운데에 오도록 grid 대신 flex-wrap 을 씁니다. */}
    <ul className="flex flex-wrap justify-center gap-3">
      {platformList.map((platform) => {
        const Icon = platformIcons[platform.id]
        return (
          <li
            key={platform.id}
            // 모바일 2열에서 마지막 칩이 혼자 남으면 한 줄을 다 씁니다.
            className="basis-[calc(50%-0.375rem)] max-sm:[&:last-child:nth-child(odd)]:basis-full sm:basis-[calc(33.333%-0.5rem)] lg:basis-[calc(20%-0.6rem)]"
          >
            <a
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full min-h-16 items-center gap-3 rounded-2xl border border-line-strong bg-surface-raised px-4 py-3 text-left transition-[background-color,border-color,transform] duration-150 hover:border-accent hover:bg-control active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <Icon size={24} aria-hidden className="flex-shrink-0 text-accent" />
              <span className="min-w-0">
                <span className="block font-semibold text-fg">
                  {platform.label}
                </span>
                <span className="block text-xs text-fg-muted break-keep">
                  {platform.purpose}
                </span>
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  </nav>
)
