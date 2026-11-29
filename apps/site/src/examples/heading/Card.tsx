import { Badge, Heading, Text } from '@hoon-ds/react';

export default function CardExample() {
  return (
    <article
      style={{
        display: 'grid',
        gap: 4,
        width: '100%',
        maxWidth: 360,
        padding: 20,
        border: '1px solid var(--hds-color-border-default)',
        borderRadius: 'var(--hds-radius-lg)',
        background: 'var(--hds-color-bg-raised)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* 문서 구조상 h4 지만, 카드 안이라 작게 보인다 */}
        <Heading as="h4" size="md">
          자동 백업
        </Heading>
        <Badge tone="success" size="sm">
          켜짐
        </Badge>
      </div>
      <Text size="sm" tone="muted">
        매일 새벽 3시에 모든 프로젝트를 백업합니다.
      </Text>
    </article>
  );
}
