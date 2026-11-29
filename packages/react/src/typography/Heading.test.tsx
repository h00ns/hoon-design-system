import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Heading } from './Heading';

describe('Heading', () => {
  it('as 로 정한 단계의 제목 요소를 렌더링한다', () => {
    render(<Heading as="h3">결제 수단</Heading>);
    const heading = screen.getByRole('heading', { level: 3, name: '결제 수단' });
    expect(heading.tagName).toBe('H3');
    expect(heading).toHaveClass('hds-heading');
  });

  it('size 를 생략하면 단계에 맞는 기본 크기를 쓴다', () => {
    const expected = { h1: '3xl', h2: '2xl', h3: 'xl', h4: 'lg', h5: 'md', h6: 'sm' } as const;
    for (const [level, size] of Object.entries(expected)) {
      const { unmount } = render(<Heading as={level as keyof typeof expected}>제목</Heading>);
      expect(screen.getByRole('heading')).toHaveAttribute('data-size', size);
      unmount();
    }
  });

  it('보이는 크기를 바꿔도 제목 단계는 그대로다', () => {
    render(
      <Heading as="h2" size="sm">
        작은 h2
      </Heading>,
    );
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveAttribute('data-size', 'sm');
  });

  it('as 를 빠뜨리면 타입 오류다', () => {
    // @ts-expect-error 제목 단계(as)는 필수다
    const element = <Heading>단계 없음</Heading>;
    expect(element).toBeTruthy();
  });

  it('지정하지 않은 모양은 data 속성을 붙이지 않아 부모를 따른다', () => {
    render(<Heading as="h2">제목</Heading>);
    const heading = screen.getByRole('heading');
    expect(heading).not.toHaveAttribute('data-tone');
    expect(heading).not.toHaveAttribute('data-weight');
    expect(heading).not.toHaveAttribute('data-align');
  });

  it('tone·weight·align 을 data 속성으로 노출한다', () => {
    render(
      <Heading as="h2" tone="muted" weight="medium" align="center">
        제목
      </Heading>,
    );
    const heading = screen.getByRole('heading');
    expect(heading).toHaveAttribute('data-tone', 'muted');
    expect(heading).toHaveAttribute('data-weight', 'medium');
    expect(heading).toHaveAttribute('data-align', 'center');
  });

  it('truncate·lineClamp 로 말줄임하고, lineClamp 가 우선한다', () => {
    const { rerender } = render(
      <Heading as="h3" truncate>
        아주 긴 제목
      </Heading>,
    );
    const heading = screen.getByRole('heading');
    expect(heading).toHaveAttribute('data-truncate');
    rerender(
      <Heading as="h3" truncate lineClamp={2} style={{ maxWidth: 200 }}>
        아주 긴 제목
      </Heading>,
    );
    expect(heading).not.toHaveAttribute('data-truncate');
    expect(heading).toHaveAttribute('data-line-clamp', '2');
    expect(heading.style.getPropertyValue('--hds-line-clamp')).toBe('2');
    expect(heading.style.maxWidth).toBe('200px');
  });

  it('ref·className·HTML 속성을 전달한다', () => {
    const ref = React.createRef<HTMLHeadingElement>();
    render(
      <Heading as="h1" ref={ref} id="title" className="page-title">
        제목
      </Heading>,
    );
    expect(ref.current).toBe(screen.getByRole('heading'));
    expect(ref.current).toHaveAttribute('id', 'title');
    expect(ref.current).toHaveClass('hds-heading', 'page-title');
  });

  it('접근성 위반 없음', async () => {
    const { container } = render(
      <main>
        <Heading as="h1">설정</Heading>
        <Heading as="h2" size="lg">
          알림
        </Heading>
      </main>,
    );
    await expectNoA11yViolations(container);
  });
});
