---
'@hoon-ds/react': minor
---

번들 크기와 서버 컴포넌트 지원을 고쳤다.

- 쓰는 컴포넌트만 번들에 들어간다. 전에는 `Button` 하나만 import 해도 전체(gzip 77KB)가 들어갔고, 이제 약 2KB 다.
- React 서버 컴포넌트(Next.js App Router)에서 `Tabs.Root`, `Card.Root` 처럼 점으로 접근하는 부품을 쓸 수 있다. 전에는 `undefined` 가 되어 빌드가 실패했다.
