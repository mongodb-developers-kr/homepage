import type { PlatformContent, PlatformId } from '@shared/content/schema'
import type { IconType } from 'react-icons'
import { FaGithub, FaLinkedin, FaSlack } from 'react-icons/fa'
import { FiCalendar, FiFolder } from 'react-icons/fi'

export type { PlatformId }
export type Platform = PlatformContent & { id: PlatformId }

/**
 * 플랫폼별 아이콘.
 * - luma: react-icons 에 Luma 로고가 없어 달력 아이콘을 쓰고, 이름을 함께 보여줍니다.
 * - archive: 보관 위치(지금은 Google Drive)가 바뀔 수 있어 특정 서비스 로고를 쓰지 않습니다.
 */
export const platformIcons: Record<PlatformId, IconType> = {
  slack: FaSlack,
  luma: FiCalendar,
  linkedin: FaLinkedin,
  archive: FiFolder,
  github: FaGithub,
}
