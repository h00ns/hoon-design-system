import { Text } from '@hoon-ds/react';

export default function BasicExample() {
  return (
    <div style={{ display: 'grid', gap: 6, maxWidth: 440 }}>
      <Text>등록한 카드로 매월 5일에 자동 결제됩니다. 결제일 전날 알림을 보내 드려요.</Text>
      <Text size="sm" tone="muted">
        마지막 변경: 2026년 11월 28일
      </Text>
    </div>
  );
}
