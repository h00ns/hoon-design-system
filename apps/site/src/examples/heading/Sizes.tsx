import { Heading } from '@hoon-ds/react';

const SIZES = ['4xl', '3xl', '2xl', 'xl', 'lg', 'md', 'sm'] as const;

export default function SizesExample() {
  return (
    <div style={{ display: 'grid', gap: 10 }}>
      {/* 모두 같은 h4. 단계는 그대로 두고 보이는 크기만 바꾼다 */}
      {SIZES.map((size) => (
        <Heading key={size} as="h4" size={size}>
          {size} · 결제 수단 관리
        </Heading>
      ))}
    </div>
  );
}
