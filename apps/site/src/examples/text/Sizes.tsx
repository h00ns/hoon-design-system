import { Text } from '@hoon-ds/react';

const SIZES = ['xl', 'lg', 'md', 'sm', 'xs'] as const;

export default function SizesExample() {
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      {SIZES.map((size) => (
        <Text key={size} size={size}>
          {size} · 카드는 최대 3개까지 등록할 수 있어요.
        </Text>
      ))}
    </div>
  );
}
