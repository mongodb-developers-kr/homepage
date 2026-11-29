import { cn } from '@shared/lib/utils'
import type { ReactNode } from 'react'

/**
 * 문장 부호(콜론·따옴표)는 본문보다 한 단계 가볍게(600) 둡니다.
 * font-semibold 는 제목의 굵기 보정('wght' 780)을 끊고 원래 굵기를 쓰게 합니다. (index.css)
 */
const punct = 'font-semibold text-accent'

/**
 * Special Gothic 의 { } 는 아래로 길게 내려와서 대문자·한글보다 처져 보입니다.
 * 글자 높이 가운데에 오도록 살짝 끌어올립니다.
 */
const brace = cn(punct, 'relative -top-[0.06em]')

/**
 * 이 사이트의 { } 코드 장식. 스크린리더에는 괄호를 읽히지 않습니다.
 *
 * 줄이 바뀌면 코드의 객체처럼 둘째 줄이 여는 괄호 뒤(내용 시작점)에 맞춰 들여쓰기됩니다.
 *   {  MongoDB:
 *      "한국 개발자 모임" }
 * 닫는 괄호는 마지막 글자에 붙여 혼자 다음 줄로 떨어지지 않게 합니다.
 */
export const Braces = ({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) => (
  <span className={cn('inline-flex items-baseline gap-[0.3em]', className)}>
    <span aria-hidden className={brace}>
      {'{'}
    </span>
    <span>
      {children}
      {/* 닫는 따옴표 오른쪽 여백이 있어 여는 쪽보다 조금 좁게 둡니다. */}
      <span aria-hidden className={cn(brace, 'ml-[0.2em]')}>
        {'}'}
      </span>
    </span>
  </span>
)

/** Braces 안에서 키: 값 의 콜론·따옴표 같은 문장 부호에 씁니다. */
export const Punct = ({ children }: { children: ReactNode }) => (
  <span aria-hidden className={punct}>
    {children}
  </span>
)
