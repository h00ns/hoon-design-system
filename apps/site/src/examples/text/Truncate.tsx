import { Text } from '@hoon-ds/react';

export default function TruncateExample() {
  return (
    <div style={{ display: 'grid', gap: 16, width: '100%', maxWidth: 300 }}>
      <Text truncate title="2026년 상반기 고객 만족도 조사 결과 보고서 최종본.pdf">
        2026년 상반기 고객 만족도 조사 결과 보고서 최종본.pdf
      </Text>
      <Text size="sm" tone="muted" lineClamp={2}>
        여러 줄 자르기는 목록의 미리보기처럼 일부만 보여 줘도 되는 곳에 쓴다. 잘린 내용도
        스크린리더는 모두 읽으므로, 눈으로 보는 사용자에게도 전체를 볼 방법을 함께 둔다.
      </Text>
    </div>
  );
}
