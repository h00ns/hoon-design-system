# @hoon-ds/react

## 0.3.0

### Minor Changes

- c4b4349: **이름 변경(호환되지 않음):** `danger` 를 `critical` 로 바꿨다. 토큰(`--hds-color-danger-*` → `--hds-color-critical-*`), CSS(`data-tone="critical"`, `data-variant="critical"`), React API(`Button variant="critical"`, `Badge`·`Alert`·`Progress` 의 `tone="critical"`, Toast 톤)를 모두 바꿔야 한다. `toast.critical()` 을 추가했고 `toast.error()` 는 별칭으로 남는다.
  
  - 경고 색(amber)을 갈색 없이 맑은 노랑으로 다시 만들었다 (밝은 단계는 노랑, 글자용 어두운 단계는 호박색).
  - 상태 아이콘(Alert·Toast)을 두 색으로: 바탕 도형은 톤 색, 안쪽 기호는 대비 큰 색. `*-icon`, `*-icon-mark` 토큰 추가.
  - Tabs: 탭을 바꾸면 선택 표시(밑줄·칩)가 새 탭으로 미끄러지듯 이동한다 (동작 줄이기면 즉시). 마우스로 누를 때 포커스 링이 그려지던 문제 수정.
  - Toaster 기본 위치를 `top-right` 로.
- 8fb9856: 글자 컴포넌트 `Heading`·`Text` 와 글자 스타일 토큰을 추가했다.
  
  - `Heading`: 제목 단계(`as`, 필수)와 보이는 크기(`size`)를 따로 정한다. 크기를 생략하면 단계에 맞는 크기(h1 3xl → h6 sm)를 쓴다.
  - `Text`: 기본 `<p>`. `size`·`tone`·`weight` 를 생략하면 부모를 따르므로 문장 안에서도 쓸 수 있다. `leading`·`numeric="tabular"` 를 받는다.
  - 둘 다 `tone`(default·muted·accent·success·warning·critical), `align`, `truncate`, `lineClamp` 를 받는다.
  - CSS: `.hds-heading`·`.hds-text` 클래스와 data 속성으로 React 없이도 쓸 수 있다.
  - 토큰: 자간 `--hds-font-letter-spacing-{tight,snug,normal}`, 행간 `--hds-font-line-height-snug`, 역할별 글자 스타일 `--hds-text-{heading,body}-{size}-{size,line-height,letter-spacing,weight}` 을 추가했다.
- a0b9f73: 번들 크기와 서버 컴포넌트 지원을 고쳤다.
  
  - 쓰는 컴포넌트만 번들에 들어간다. 전에는 `Button` 하나만 import 해도 전체(gzip 77KB)가 들어갔고, 이제 약 2KB 다.
  - React 서버 컴포넌트(Next.js App Router)에서 `Tabs.Root`, `Card.Root` 처럼 점으로 접근하는 부품을 쓸 수 있다. 전에는 `undefined` 가 되어 빌드가 실패했다.

### Patch Changes

- Updated dependencies [ec8b996]
- Updated dependencies [c4b4349]
- Updated dependencies [8fb9856]
  - @hoon-ds/css@0.3.0

## 0.2.0

### Minor Changes

- 1592717: 전수 QA 수정: 팔레트 채도를 낮추고 accent 를 한 단계 깊게(blue-700), `bg-selected` 토큰 추가. Badge 를 테두리 없는 옅은 배경으로 재디자인. Avatar 이니셜에 이름 기반 색(`color` prop, `getAvatarColor`). Toaster 알림 영역을 body 로 포털해 부모 쌓임 맥락에 가려지지 않게(`container` prop). Tooltip 이 Tab 이동 시 자동 스크롤 때문에 바로 닫히던 문제 수정. Pagination 페이지 이름을 "3 페이지" 로 바꿔 보이는 숫자와 일치(WCAG 2.5.3). ToggleGroup·Tabs segmented 의 선택 칸이 다크 모드에서 보이지 않던 문제 수정.

### Patch Changes

- 1212ba0: Tabs: `segmented` 목록이 Root 의 직계 자식이 아니어도 스타일을 받도록 수정하고, 탭 목록이 스크롤 영역이라 잘리던 포커스 링을 안쪽에 그린다.
- 79e50c0: 시각 리프레시: OKLCH 기반 새 팔레트, 색조별 테두리(`*-border`)·포커스 번짐(`focus-halo`)·컨트롤 hover(`border-control-hover`)·`border-strong`·`shadow-xs` 토큰 추가, 모서리(radius) 한 단계 키움, 다크 모드 옅은 배경을 반투명 색으로. 입력 컨트롤 포커스를 "강조 테두리 + 바깥 번짐"으로 통일하고 hover 가 포커스를 덮지 않게 수정. Button·Badge·Alert 재디자인.
- Updated dependencies [1592717]
- Updated dependencies [1212ba0]
- Updated dependencies [79e50c0]
  - @hoon-ds/css@0.2.0

## 0.1.0

### Minor Changes

- 1572f39: Card, Table, Breadcrumb, Pagination, Link, Kbd 컴포넌트 추가. 누를 수 있는 카드(대표 링크 확장), 정렬·선택·고정 머리 행을 지원하는 표, 경로 접기, 링크/버튼 겸용 페이지 이동, 새 창 안내가 붙는 외부 링크, 기호 키 이름을 전달하는 키 표시.
- 094c84b: Combobox, Slider, ToggleGroup·Toggle 추가. Combobox 는 WAI-ARIA APG 의 listbox popup 패턴을 따르며 한글 IME 조합 중 Enter 를 무시한다. Slider 는 범위 손잡이에 한국어 이름과 `aria-valuetext` 를 지원한다.
- 6557bd9: Sheet, HoverCard, Progress, Collapsible, ScrollArea 컴포넌트 추가. Dialog.Body 의 넘침 감지 로직을 공용 훅으로 분리.
- f772bd9: 첫 공개 릴리스. 디자인 토큰(light/dark, WCAG 대비 검증), 순수 CSS 컴포넌트 스타일, 접근성을 갖춘 React 컴포넌트 24종.

### Patch Changes

- Updated dependencies [1572f39]
- Updated dependencies [094c84b]
- Updated dependencies [6557bd9]
- Updated dependencies [f772bd9]
  - @hoon-ds/css@0.1.0
