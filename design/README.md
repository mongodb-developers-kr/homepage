# design/

빌드(`docs/`)에 포함되지 않는 디자인 원본을 둡니다. `public/` 에 두면 쓰지 않아도 사이트에 함께 올라갑니다.

## backgrounds/hero-source.png

히어로 배경 원본 (1919×1079, 서울 야경 + MUG 이벤트 덱의 사선 띠).
MongoDB 커뮤니티 팀이 MUG 활동용으로 제공한 이미지입니다.

사이트에서는 이 원본을 줄이고 자른 아래 파일을 씁니다 (`src/widgets/hero/ui/HeroImage.tsx`).

| 파일 (`public/assets/backgrounds/`) | 크기 | 용도 |
| --- | --- | --- |
| `hero-1920.{avif,webp}` | 1920×1080 | 데스크톱 (1024px 이상, 고해상도) |
| `hero-1280.{avif,webp}` | 1280×720 | 데스크톱 (1024px 이상) |
| `hero-mobile.{avif,webp}` | 750×562 | 태블릿·모바일. 원본의 오른쪽 위(남산타워)를 4:3 으로 자른 것 (left 1060, top 0, 859×644) |

원본을 바꾸면 위 파일들도 다시 만들어야 합니다. 예 ([sharp](https://sharp.pixelplumbing.com/) 사용, AVIF 품질 55 · WebP 품질 78):

```js
import sharp from 'sharp'
const src = 'design/backgrounds/hero-source.png'
const out = 'public/assets/backgrounds'
const jobs = {
  'hero-1920': (s) => s.resize(1920),
  'hero-1280': (s) => s.resize(1280),
  'hero-mobile': (s) => s.extract({ left: 1060, top: 0, width: 859, height: 644 }).resize(750),
}
for (const [name, fn] of Object.entries(jobs)) {
  await fn(sharp(src)).avif({ quality: 55, effort: 6 }).toFile(`${out}/${name}.avif`)
  await fn(sharp(src)).webp({ quality: 78 }).toFile(`${out}/${name}.webp`)
}
```
