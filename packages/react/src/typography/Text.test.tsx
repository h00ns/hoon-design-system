import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Text } from './Text';

describe('Text', () => {
  it('기본은 문단(p)이다', () => {
    render(<Text>본문</Text>);
    const text = screen.getByText('본문');
    expect(text.tagName).toBe('P');
    expect(text).toHaveClass('hds-text');
  });

  it('as 로 태그를 바꾼다', () => {
    render(
      <Text>
        가격은 <Text as="strong">12,000원</Text> 입니다
      </Text>,
    );
    expect(screen.getByText('12,000원').tagName).toBe('STRONG');
  });

  it('크기·색·굵기를 생략하면 data 속성을 붙이지 않아 부모를 따른다', () => {
    render(<Text as="span">상속</Text>);
    const text = screen.getByText('상속');
    for (const attr of ['data-size', 'data-tone', 'data-weight', 'data-leading', 'data-numeric']) {
      expect(text).not.toHaveAttribute(attr);
    }
  });

  it('모양 props 를 data 속성으로 노출한다', () => {
    render(
      <Text
        size="sm"
        tone="critical"
        weight="medium"
        align="end"
        leading="relaxed"
        numeric="tabular"
      >
        오류: 금액이 올바르지 않습니다
      </Text>,
    );
    const text = screen.getByText('오류: 금액이 올바르지 않습니다');
    expect(text).toHaveAttribute('data-size', 'sm');
    expect(text).toHaveAttribute('data-tone', 'critical');
    expect(text).toHaveAttribute('data-weight', 'medium');
    expect(text).toHaveAttribute('data-align', 'end');
    expect(text).toHaveAttribute('data-leading', 'relaxed');
    expect(text).toHaveAttribute('data-numeric', 'tabular');
  });

  it('lineClamp 는 1 이상의 정수만 쓰고, 잘못된 값이면 무시한다', () => {
    const { rerender } = render(<Text lineClamp={2.7}>긴 글</Text>);
    const text = screen.getByText('긴 글');
    expect(text).toHaveAttribute('data-line-clamp', '2');
    rerender(<Text lineClamp={0}>긴 글</Text>);
    expect(text).not.toHaveAttribute('data-line-clamp');
    expect(text.style.getPropertyValue('--hds-line-clamp')).toBe('');
  });

  it('잘린 글자도 DOM 에 남아 보조기기가 전체를 읽는다', () => {
    render(
      <Text truncate style={{ width: 80 }}>
        2026년 상반기 실적 보고서 최종본.pdf
      </Text>,
    );
    expect(screen.getByText('2026년 상반기 실적 보고서 최종본.pdf')).toHaveAttribute(
      'data-truncate',
    );
  });

  it('ref 는 렌더링한 요소를 가리킨다', () => {
    const ref = React.createRef<HTMLElement>();
    render(
      <Text as="span" ref={ref}>
        참조
      </Text>,
    );
    expect(ref.current?.tagName).toBe('SPAN');
  });

  it('제목 태그로는 렌더링할 수 없다', () => {
    // @ts-expect-error 제목은 Heading 을 쓴다
    const element = <Text as="h2">제목</Text>;
    expect(element).toBeTruthy();
  });

  it('접근성 위반 없음', async () => {
    const { container } = render(
      <div>
        <Text size="lg">카드는 최대 3개까지 등록할 수 있어요.</Text>
        <Text size="sm" tone="muted">
          마지막 저장:{' '}
          <Text as="span" numeric="tabular">
            3분 전
          </Text>
        </Text>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
