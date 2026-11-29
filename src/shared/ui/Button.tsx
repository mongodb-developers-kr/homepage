import { cn } from '@shared/lib/utils'
import {
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  forwardRef,
} from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonStyleProps {
  variant?: ButtonVariant
  size?: ButtonSize
}

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-text-dark hover:bg-primary-hover',
  secondary: 'bg-primary-dark text-text-primary hover:bg-primary-dark/90',
  outline: 'border border-primary text-primary hover:bg-primary/10',
  ghost: 'text-text-primary hover:bg-white/10',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg font-bold',
}

/** Button 과 LinkButton 이 같은 모양을 쓰도록 클래스만 따로 만듭니다. */
const buttonClassName = ({
  variant = 'primary',
  size = 'md',
}: ButtonStyleProps = {}) =>
  cn(
    'inline-flex items-center justify-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:opacity-50 disabled:pointer-events-none',
    variants[variant],
    sizes[size],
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
