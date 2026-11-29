import { asset } from '@shared/content'

/**
 * 히어로 배경: 서울 야경 + MUG 덱의 사선 띠 (MongoDB 커뮤니티 팀 제공, MUG 활동용).
 * 원본은 design/backgrounds/hero-source.png (빌드에 포함되지 않음) 이고,
 * public/assets/backgrounds/hero-* 는 그것을 AVIF/WebP 로 줄이고 자른 것입니다.
 * 이미지 왼쪽의 어두운 영역이 페이지 배경(#001E2B)과 같은 색이라 그라데이션으로 이어 붙입니다.
 *
 * - 데스크톱(1024px~): 섹션 오른쪽 72% 에 깔고, 글자는 왼쪽 어두운 영역에 둡니다.
 * - 태블릿·모바일: 남산타워가 보이는 부분(hero-mobile)을 위쪽 띠로 보여주고, 글자는 그 아래에 둡니다.
 *   (768px 에서 배경으로 깔면 설명 문단이 도시 사진 위에 겹쳐 읽기 어려웠습니다.)
 */
const dir = asset('assets/backgrounds/')
const desktop = (ext: string) =>
  `${dir}hero-1280.${ext} 1280w, ${dir}hero-1920.${ext} 1920w`
const MOBILE = '(max-width: 1023px)'

export const HeroImage = () => (
  <div
    aria-hidden
    className="relative h-64 sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[72%]"
  >
    <picture>
      <source media={MOBILE} type="image/avif" srcSet={`${dir}hero-mobile.avif`} />
      <source media={MOBILE} type="image/webp" srcSet={`${dir}hero-mobile.webp`} />
      <source type="image/avif" srcSet={desktop('avif')} sizes="72vw" />
      <source type="image/webp" srcSet={desktop('webp')} sizes="72vw" />
      <img
        src={`${dir}hero-1920.webp`}
        alt=""
        fetchPriority="high"
        className="h-full w-full object-cover object-center lg:object-right"
      />
    </picture>
    {/* 이미지 가장자리를 페이지 배경과 이어 붙입니다 (태블릿·모바일: 아래쪽, 데스크톱: 왼쪽) */}
    <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent lg:bg-gradient-to-r lg:via-surface/20" />
  </div>
)
