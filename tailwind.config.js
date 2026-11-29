/**
 * 색은 두 층으로 나눕니다.
 *
 * 1. mdb.*  — MUG 이벤트 덱(MongoDB User Groups Event Deck, 2026-09)의 팔레트. 값이 고정됩니다.
 * 2. 의미 이름 (surface, fg, accent, line, action) — 섹션 테마에 따라 값이 바뀝니다.
 *    실제 값은 src/app/styles/index.css 의 .theme-dark / .theme-light / .theme-spring 에 있습니다.
 *
 * 컴포넌트에서는 되도록 2번만 쓰세요. 그래야 같은 카드가 어두운 섹션과 밝은 섹션에서 모두 읽힙니다.
 */
const themed = (name) => `rgb(var(--${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './links/index.html', './src/**/*.{js,ts,tsx,jsx}'],
  theme: {
    extend: {
      colors: {
        mdb: {
          slate: '#001E2B',
          spring: '#00ED64',
          forest: '#00684A',
          evergreen: '#023430',
          lime: '#B1FF05',
          mist: '#FDFFF5',
          mint: '#E3FCF7',
        },
        /** 섹션 배경, 카드 배경 */
        surface: {
          DEFAULT: themed('surface'),
          raised: themed('surface-raised'),
        },
        /** 글자: 본문 / 보조 / 캡션. 모두 해당 테마 배경에서 WCAG AA(4.5:1) 이상 */
        fg: {
          DEFAULT: themed('fg'),
          muted: themed('fg-muted'),
          subtle: themed('fg-subtle'),
        },
        /** 강조 글자·아이콘·링크 (어두운 배경: spring, 밝은 배경: forest) */
        accent: themed('accent'),
        /** 테두리·구분선 */
        line: {
          DEFAULT: themed('line'),
          strong: themed('line-strong'),
        },
        /** primary 버튼 (화면당 하나) */
        action: {
          DEFAULT: themed('action'),
          hover: themed('action-hover'),
          fg: themed('action-fg'),
          'hover-fg': themed('action-hover-fg'),
        },
        /** secondary 버튼 (어두운 기본 배경) */
        control: {
          DEFAULT: themed('control'),
          hover: themed('control-hover'),
          fg: themed('control-fg'),
          line: themed('control-line'),
          'line-hover': themed('control-line-hover'),
        },
      },
      fontFamily: {
        sans: [
          '"Pretendard Variable"',
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'system-ui',
          '"Apple SD Gothic Neo"',
          '"Noto Sans KR"',
          'sans-serif',
        ],
        /** { } 코드 장식, 날짜·시간 */
        // Source Code Pro 에는 한글이 없어, 한글은 Pretendard 로 넘깁니다. (빠뜨리면 요일 등이 □ 로 보일 수 있음)
        mono: ['"Source Code Pro"', '"Pretendard Variable"', 'Pretendard', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        /** 영문 대문자 라벨·숫자 (덱의 Special Gothic). 한글이 섞이면 Pretendard 로 넘어갑니다. */
        display: ['"Special Gothic Condensed One"', '"Pretendard Variable"', 'Pretendard', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
