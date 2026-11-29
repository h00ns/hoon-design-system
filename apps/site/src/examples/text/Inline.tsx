import { Text } from '@hoon-ds/react';

export default function InlineExample() {
  return (
    <Text size="lg" style={{ maxWidth: 460 }}>
      이번 달 결제 예정 금액은{' '}
      <Text as="strong" weight="bold">
        12,900원
      </Text>
      입니다.{' '}
      <Text as="span" size="sm" tone="muted">
        (부가세 포함)
      </Text>
    </Text>
  );
}
