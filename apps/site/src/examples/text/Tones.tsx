import { Text } from '@hoon-ds/react';

export default function TonesExample() {
  return (
    <div style={{ display: 'grid', gap: 6 }}>
      <Text tone="default">default · 기본 본문</Text>
      <Text tone="muted">muted · 보조 설명</Text>
      <Text tone="accent">accent · 강조할 정보</Text>
      <Text tone="success">success · 저장했습니다</Text>
      <Text tone="warning">warning · 저장 공간이 10% 남았습니다</Text>
      {/* 색만으로 오류를 알리지 않도록 문구에 "오류" 를 함께 쓴다 */}
      <Text tone="critical">critical · 오류: 카드 번호가 올바르지 않습니다</Text>
    </div>
  );
}
