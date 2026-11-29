import { cn } from '@shared/lib/utils'
import type { ReactNode } from 'react'

const punct = 'font-mono font-medium text-accent'

/**
 * 이 사이트의 { } 코드 장식. 괄호만 고정폭 글꼴 + 강조색으로 보여줍니다.
 * 스크린리더에는 괄호를 읽히지 않습니다.
 */
export const Braces = ({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) => (
  <span className={className}>
    <span aria-hidden className={cn(punct, 'mr-[0.35em]')}>
      {'{'}
    </span>
    {children}
    <span aria-hidden className={cn(punct, 'ml-[0.35em]')}>
      {'}'}
    </span>
  </span>
)

/** Braces 안에서 키: 값 의 콜론 같은 문장 부호에 씁니다. */
export const Punct = ({ children }: { children: ReactNode }) => (
  <span aria-hidden className={punct}>
    {children}
  </span>
)
