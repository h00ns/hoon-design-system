import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading, Text } from '@hoon-ds/react';

const SIZES = ['4xl', '3xl', '2xl', 'xl', 'lg', 'md', 'sm'] as const;

const meta = {
  title: 'Components/Heading',
  component: Heading,
  args: { as: 'h2', children: '결제 수단 관리' },
  argTypes: {
    as: { control: 'inline-radio', options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] },
    size: { control: 'select', options: [undefined, ...SIZES] },
    tone: {
      control: 'select',
      options: [undefined, 'default', 'muted', 'accent', 'success', 'warning', 'critical'],
    },
    weight: { control: 'select', options: [undefined, 'regular', 'medium', 'semibold', 'bold'] },
    align: { control: 'inline-radio', options: [undefined, 'start', 'center', 'end'] },
    truncate: { control: 'boolean' },
    lineClamp: { control: { type: 'number', min: 1, max: 5 } },
  },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** size 를 생략하면 단계에 맞는 크기를 쓴다. */
export const Levels: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      {(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const).map((level) => (
        <Heading key={level} as={level}>
          {level} · 결제 수단 관리
        </Heading>
      ))}
    </div>
  ),
};

/** 카드 안의 제목: 구조는 h3, 모양은 작게. */
export const SizeIsNotLevel: Story = {
  render: () => (
    <div
      style={{
        maxWidth: 360,
        padding: 20,
        border: '1px solid var(--hds-color-border-default)',
        borderRadius: 12,
      }}
    >
      <Heading as="h3" size="md">
        결제 수단
      </Heading>
      <Text size="sm" tone="muted" style={{ marginTop: 4 }}>
        카드는 최대 3개까지 등록할 수 있어요.
      </Text>
    </div>
  ),
};

export const Truncate: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16, maxWidth: 280 }}>
      <Heading as="h3" size="lg" truncate>
        2026년 상반기 고객 만족도 조사 결과 보고서
      </Heading>
      <Heading as="h3" size="lg" lineClamp={2}>
        2026년 상반기 고객 만족도 조사 결과 보고서와 하반기 개선 계획
      </Heading>
    </div>
  ),
};
