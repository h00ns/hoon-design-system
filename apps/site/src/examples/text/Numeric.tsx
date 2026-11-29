import { Text } from '@hoon-ds/react';

const ROWS = [
  ['기본 요금', '9,900원'],
  ['추가 저장 공간', '1,100원'],
  ['할인', '-1,000원'],
  ['합계', '10,000원'],
];

export default function NumericExample() {
  return (
    <dl style={{ display: 'grid', gridTemplateColumns: 'auto auto', gap: '6px 32px', margin: 0 }}>
      {ROWS.map(([label, amount]) => (
        <div key={label} style={{ display: 'contents' }}>
          <dt>
            <Text as="span" tone="muted">
              {label}
            </Text>
          </dt>
          <dd style={{ margin: 0 }}>
            {/* 숫자 폭이 같아서 자릿수가 세로로 맞는다 */}
            <Text as="span" numeric="tabular" align="end" style={{ display: 'block' }}>
              {amount}
            </Text>
          </dd>
        </div>
      ))}
    </dl>
  );
}
