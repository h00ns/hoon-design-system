import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from '@hoon-ds/react';

const meta = {
  title: 'Components/Text',
  component: Text,
  args: { children: '카드는 최대 3개까지 등록할 수 있어요.' },
  argTypes: {
    as: { control: 'select', options: ['p', 'span', 'div', 'strong', 'em', 'small'] },
    size: { control: 'select', options: [undefined, 'xs', 'sm', 'md', 'lg', 'xl'] },
    tone: {
      control: 'select',
      options: [undefined, 'default', 'muted', 'accent', 'success', 'warning', 'critical'],
    },
    weight: { control: 'select', options: [undefined, 'regular', 'medium', 'semibold', 'bold'] },
    leading: { control: 'select', options: [undefined, 'tight', 'snug', 'normal', 'relaxed'] },
    align: { control: 'inline-radio', options: [undefined, 'start', 'center', 'end'] },
    numeric: { control: 'select', options: [undefined, 'tabular'] },
    truncate: { control: 'boolean' },
    lineClamp: { control: { type: 'number', min: 1, max: 5 } },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 8 }}>
      {(['xl', 'lg', 'md', 'sm', 'xs'] as const).map((size) => (
        <Text key={size} size={size}>
          {size} · 카드는 최대 3개까지 등록할 수 있어요.
        </Text>
      ))}
    </div>
  ),
};

export const Tones: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 8 }}>
      <Text tone="default">default · 기본 본문</Text>
      <Text tone="muted">muted · 보조 설명</Text>
      <Text tone="accent">accent · 강조</Text>
      <Text tone="success">success · 저장했습니다</Text>
      <Text tone="warning">warning · 저장 공간이 거의 찼습니다</Text>
      <Text tone="critical">critical · 오류: 카드 번호가 올바르지 않습니다</Text>
    </div>
  ),
};

/** 크기·색·굵기를 정하지 않으면 부모를 따른다. 문장 안에서는 span·strong 을 쓴다. */
export const Inline: Story = {
  render: () => (
    <Text size="lg">
      이번 달 결제 예정 금액은{' '}
      <Text as="strong" weight="bold" numeric="tabular">
        12,900원
      </Text>
      이고,{' '}
      <Text as="span" tone="muted">
        (부가세 포함)
      </Text>{' '}
      5일에 결제됩니다.
    </Text>
  ),
};

export const Truncate: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16, maxWidth: 280 }}>
      <Text truncate>2026년 상반기 고객 만족도 조사 결과 보고서 최종본.pdf</Text>
      <Text lineClamp={2} tone="muted" size="sm">
        여러 줄 자르기는 목록의 미리보기처럼 일부만 보여 줘도 되는 곳에 쓴다. 잘린 내용도
        스크린리더는 모두 읽으므로, 눈으로 보는 사용자에게도 전체를 볼 방법을 함께 둔다.
      </Text>
    </div>
  ),
};
