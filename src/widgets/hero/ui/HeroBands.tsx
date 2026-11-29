/**
 * 히어로 배경의 사선 색 띠.
 * MUG 이벤트 덱 표지의 "어두운 녹색 → spring → lime 으로 겹쳐 내려가는 띠"를 참고해 새로 그린 장식입니다.
 * 글자와 겹치지 않도록 오른쪽 위 구석에 두고, 안쪽으로 갈수록 흐려지게 마스크를 씌웁니다.
 */
const BANDS = [
  { x: 40, fill: '#023430' }, // evergreen
  { x: 110, fill: '#00684A' }, // forest
  { x: 180, fill: '#00A35C' },
  { x: 250, fill: '#00ED64' }, // spring
  { x: 320, fill: '#B1FF05' }, // lime
]

const BAND_HEIGHT = 58
const BAND_GAP = 10

export const HeroBands = () => (
  <div
    aria-hidden
    className="pointer-events-none absolute -right-24 -top-10 h-[420px] w-[520px] opacity-40 sm:opacity-60 md:-right-10 md:h-[560px] md:w-[700px] md:opacity-90"
    style={{
      maskImage:
        'radial-gradient(ellipse at 100% 0%, black 25%, transparent 72%)',
      WebkitMaskImage:
        'radial-gradient(ellipse at 100% 0%, black 25%, transparent 72%)',
    }}
  >
    <svg
      viewBox="0 0 700 560"
      preserveAspectRatio="xMaxYMin slice"
      className="h-full w-full"
    >
      <g transform="rotate(32 350 280)">
        {BANDS.map((band, i) => (
          <rect
            key={band.fill}
            x={band.x + 120}
            y={60 + i * (BAND_HEIGHT + BAND_GAP)}
            width={760}
            height={BAND_HEIGHT}
            fill={band.fill}
          />
        ))}
      </g>
    </svg>
  </div>
)
