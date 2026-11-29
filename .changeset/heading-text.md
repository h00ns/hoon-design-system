---
'@hoon-ds/tokens': minor
'@hoon-ds/css': minor
'@hoon-ds/react': minor
---

글자 컴포넌트 `Heading`·`Text` 와 글자 스타일 토큰을 추가했다.

- `Heading`: 제목 단계(`as`, 필수)와 보이는 크기(`size`)를 따로 정한다. 크기를 생략하면 단계에 맞는 크기(h1 3xl → h6 sm)를 쓴다.
- `Text`: 기본 `<p>`. `size`·`tone`·`weight` 를 생략하면 부모를 따르므로 문장 안에서도 쓸 수 있다. `leading`·`numeric="tabular"` 를 받는다.
- 둘 다 `tone`(default·muted·accent·success·warning·critical), `align`, `truncate`, `lineClamp` 를 받는다.
- CSS: `.hds-heading`·`.hds-text` 클래스와 data 속성으로 React 없이도 쓸 수 있다.
- 토큰: 자간 `--hds-font-letter-spacing-{tight,snug,normal}`, 행간 `--hds-font-line-height-snug`, 역할별 글자 스타일 `--hds-text-{heading,body}-{size}-{size,line-height,letter-spacing,weight}` 을 추가했다.
