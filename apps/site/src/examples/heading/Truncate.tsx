import { Heading } from '@hoon-ds/react';

export default function TruncateExample() {
  return (
    <div style={{ display: 'grid', gap: 16, width: '100%', maxWidth: 300 }}>
      <Heading as="h4" size="lg" truncate>
        2026년 상반기 고객 만족도 조사 결과 보고서
      </Heading>
      <Heading as="h4" size="lg" lineClamp={2}>
        2026년 상반기 고객 만족도 조사 결과 보고서와 하반기 개선 계획
      </Heading>
    </div>
  );
}
