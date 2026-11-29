import { resolveParticipationUrl, site } from '@shared/content'
import { SectionHeader } from '@shared/ui/SectionHeader'
import { FiArrowUpRight } from 'react-icons/fi'

/**
 * 참여 방법. 가벼운 참여(둘러보기)에서 깊은 참여(발표·기여) 순서로 보여줍니다.
 * 문구와 순서는 content/site.json 의 participation 을 따릅니다.
 */
export const Join = () => (
  <section id="join" className="theme-dark relative isolate py-24">
    <div className="container mx-auto px-4">
      <div className="mb-12 max-w-3xl">
        <SectionHeader index={3} label="Join" title="참여 방법" />
        <p className="text-fg-muted">
          처음이라면 위에서부터 하나씩 해보세요. 어느 단계에서 시작해도
          괜찮습니다.
        </p>
      </div>

      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {site.participation.map((item, index) => (
          <li key={item.title}>
            <a
              href={resolveParticipationUrl(item.target)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-2xl border border-line bg-surface-raised p-6 transition-colors hover:border-accent/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
            >
              <span
                aria-hidden
                className="mb-4 font-display text-2xl tracking-wide text-accent"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="mb-2 text-lg font-bold">{item.title}</span>
              <span className="mb-6 flex-1 text-sm leading-relaxed text-fg-muted">
                {item.description}
              </span>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
                {item.cta}
                <FiArrowUpRight
                  size={16}
                  aria-hidden
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  </section>
)
