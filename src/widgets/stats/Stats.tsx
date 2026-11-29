import { StatsGrid } from './ui/StatsGrid'

export const Stats = () => {
  return (
    <section className="relative isolate py-20 border-t border-line bg-surface overflow-hidden">
      <div className="container mx-auto px-4">
        <StatsGrid />
      </div>
    </section>
  )
}
