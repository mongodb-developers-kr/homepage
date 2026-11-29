import { cn } from '@shared/lib/utils'
import {
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  forwardRef,
} from 'react'

/**
 * 버튼은 세 종류뿐입니다. 색은 섹션 테마(theme-dark / light / spring)가 정하므로
 * 위젯에서 className 으로 색을 덮어쓰지 마세요. 폭·여백 같은 배치만 className 으로 줍니다.
 *
 * - primary   : 화면(섹션)당 하나. spring 배경, hover 시 lime
 * - secondary : 나머지 대부분. 어두운 기본 배경(evergreen), hover 시 forest + spring 테두리
 * - text      : 카드·문장 안의 링크. 배경 없이 강조색 글자, hover 시 밑줄
 */
type ButtonVariant = 'primary' | 'secondary' | 'text'
type ButtonSize = 'md' | 'lg'

interface ButtonStyleProps {
  variant?: ButtonVariant
  size?: ButtonSize
}

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-action text-action-fg hover:bg-action-hover hover:text-action-hover-fg',
  secondary:
    'border border-control-line bg-control text-control-fg hover:border-control-line-hover hover:bg-control-hover',
  text: 'text-accent underline-offset-4 hover:underline',
}

// 모바일 터치 영역 44px 이상 (min-h-11)
const sizes: Record<ButtonSize, string> = {
  md: 'min-h-11 px-6 py-2.5 text-base',
  lg: 'min-h-14 px-8 py-3 text-lg',
}

/** Button 과 LinkButton 이 같은 모양을 쓰도록 클래스만 따로 만듭니다. */
const buttonClassName = ({
  variant = 'primary',
  size = 'md',
}: ButtonStyleProps = {}) =>
  cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background-color,border-color,color,transform] duration-150',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
    'active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    // text 는 문장 안에 들어가므로 버튼 크기·여백을 주지 않습니다.
    variant !== 'text' && sizes[size],
  )

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    ButtonStyleProps {}

/** 화면 안에서 동작을 일으킬 때 씁니다. 다른 페이지로 이동한다면 LinkButton 을 쓰세요. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonClassName({ variant, size }), className)}
      {...props}
    />
  ),
)

Button.displayName = 'Button'

interface LinkButtonProps
  extends AnchorHTMLAttributes<HTMLAnchorElement>,
    ButtonStyleProps {
  href: string
  /** 새 탭으로 엽니다 (target="_blank" rel="noopener noreferrer"). */
  external?: boolean
}

/**
 * 버튼 모양의 링크입니다.
 * <a> 여야 모바일에서 길게 눌러 공유·복사하고, 새 탭으로 열 수 있습니다.
 */
export const LinkButton = forwardRef<HTMLAnchorElement, LinkButtonProps>(
  ({ className, variant, size, external, ...props }, ref) => (
    <a
      ref={ref}
      className={cn(buttonClassName({ variant, size }), className)}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      {...props}
    />
  ),
)

LinkButton.displayName = 'LinkButton'
