import { Button, Heading, Text } from '@hoon-ds/react';

export default function BasicExample() {
  return (
    <section style={{ display: 'grid', gap: 6, width: '100%', maxWidth: 420 }}>
      <Heading as="h2" size="xl">
        결제 수단
      </Heading>
      <Text size="sm" tone="muted">
        카드는 최대 3개까지 등록할 수 있어요.
      </Text>
      <div style={{ marginTop: 10 }}>
        <Button size="sm" variant="secondary">
          카드 추가
        </Button>
      </div>
    </section>
  );
}
