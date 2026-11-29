import { Text } from '@hoon-ds/react';

const BODY =
  '한글은 받침과 모음 구조 때문에 라틴 문자보다 조금 더 넉넉한 행간이 읽기 편하다. 설명이 몇 줄을 넘는 긴 글에는 relaxed 를 쓴다.';

export default function LeadingExample() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 24,
        width: '100%',
      }}
    >
      <div>
        <Text size="xs" tone="muted" weight="medium">
          normal (1.5)
        </Text>
        <Text>{BODY}</Text>
      </div>
      <div>
        <Text size="xs" tone="muted" weight="medium">
          relaxed (1.7)
        </Text>
        <Text leading="relaxed">{BODY}</Text>
      </div>
    </div>
  );
}
