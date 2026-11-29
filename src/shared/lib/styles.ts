/**
 * 공통 스타일 유틸리티
 * 
 * 섹션, 링크, 카드 등에서 자주 사용되는 스타일 조합을 제공합니다.
 * 테마 토큰을 사용하여 일관성 있는 스타일링을 보장합니다.
 */

export const sectionStyles = {
  /** 어두운 배경 섹션 */
  dark: 'relative isolate py-24 bg-surface',
  
  /** 밝은 배경 섹션 (이전 섹션과의 경계 겹침 방지) */
  light: 'theme-light relative isolate py-24 -mt-px',
  
  /** 반투명 배경 섹션 */
  transparent: 'relative isolate py-20 bg-surface',
  
  /** 헤더용 섹션 */
  header: 'fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-md border-b border-line',
} as const

export const linkStyles = {
  /** 기본 링크 스타일 */
  default: 'hover:text-accent transition-colors',
  
  /** 밑줄이 있는 링크 스타일 */
  underline: 'hover:text-accent transition-colors underline',
  
  /** 소셜 미디어 아이콘 링크 스타일 */
  social: 'w-10 h-10 bg-fg/5 rounded-full flex items-center justify-center text-fg-subtle hover:bg-accent/20 hover:text-accent transition-all',
} as const

export const cardStyles = {
  /** 기본 카드 (섹션 테마를 따름) */
  dark: 'bg-surface-raised border border-line rounded-xl p-6 transition-all hover:border-accent/30',
  
  /** 테두리 없는 카드 */
  light: 'bg-surface-raised border-none',
  
  /** 파트너 로고 카드 */
  partner: 'h-16 flex items-center justify-center bg-surface-raised text-fg rounded-lg font-medium text-sm px-4',
} as const

export const buttonStyles = {
  /** 이벤트 카드 내부 버튼 */
  eventCard: 'w-full border-line text-fg hover:bg-action hover:text-action-fg hover:border-accent',
} as const

export const badgeStyles = {
  /** 다가오는 이벤트 배지 */
  upcoming: 'bg-accent/10 text-accent border border-accent',
  
  /** 지난 이벤트 배지 */
  past: 'bg-fg/10 text-fg-subtle border border-line',
} as const

/**
 * 스타일 유틸리티 타입
 */
export type SectionStyle = keyof typeof sectionStyles
export type LinkStyle = keyof typeof linkStyles
export type CardStyle = keyof typeof cardStyles
export type ButtonStyle = keyof typeof buttonStyles
export type BadgeStyle = keyof typeof badgeStyles
