import { cn } from '@shared/lib/utils'
import type { ReactNode } from 'react'

interface SectionHeaderProps {
  /** 페이지 안에서의 순서. 01, 02 … 로 표시됩니다. */
  index: number
  /** 영문 라벨. MUG 이벤트 덱의 섹션 구분 슬라이드(01 WELCOME)처럼 대문자로 보입니다. */
  label: string
  title: ReactNode
  align?: 'left' | 'center'
  className?: string
}

/** 섹션 위의 번호 라벨 + 제목. 설명 문단은 각 섹션이 이어서 둡니다. */
export const SectionHeader = ({
  index,
  label,
  title,
  align = 'left',
  className,
}: SectionHeaderProps) => (
  <div className={cn(align === 'center' && 'text-center', className)}>
    <p className="mb-3 font-display text-base uppercase tracking-[0.18em] text-accent">
      {String(index).padStart(2, '0')}
      <span aria-hidden className="mx-2 opacity-60">
        ·
      </span>
      {label}
    </p>
    <h2 className="mb-4 text-3xl font-bold tracking-tight break-keep md:text-4xl">
      {title}
    </h2>
  </div>
)
