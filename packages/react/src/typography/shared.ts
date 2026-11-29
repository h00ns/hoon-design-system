import type * as React from 'react';

export type TextTone = 'default' | 'muted' | 'accent' | 'success' | 'warning' | 'critical';
export type TextWeight = 'regular' | 'medium' | 'semibold' | 'bold';
export type TextAlign = 'start' | 'center' | 'end';

/** Heading 과 Text 가 함께 받는 모양 옵션 */
export interface TypographyStyleProps {
  /**
   * 글자색. 생략하면 부모 색을 따른다.
   * 색만으로 의미를 전하지 않는다. 오류라면 "오류:" 같은 문구나 아이콘을 함께 둔다.
   */
  tone?: TextTone;
  /** 굵기. 생략하면 크기 기본값(Heading) 또는 부모(Text)를 따른다. */
  weight?: TextWeight;
  /** 정렬. 왼쪽·오른쪽 대신 논리 방향(start·end)이라 RTL 에서도 맞다. */
  align?: TextAlign;
  /**
   * 한 줄로 자르고 말줄임(…)을 붙인다. 잘린 내용도 스크린리더는 모두 읽는다.
   * 눈으로 보는 사용자가 전체를 볼 방법(상세 화면, Tooltip 등)을 함께 둔다.
   * @default false
   */
  truncate?: boolean;
  /** 지정한 줄 수까지만 보여 주고 말줄임을 붙인다. `truncate` 보다 우선한다. */
  lineClamp?: number;
}

/** 모양 props 를 data 속성과 style 로 바꾼다. */
export function typographyAttributes(
  { tone, weight, align, truncate, lineClamp }: TypographyStyleProps,
  style: React.CSSProperties | undefined,
) {
  const clamp =
    lineClamp != null && Number.isFinite(lineClamp) && lineClamp >= 1
      ? Math.floor(lineClamp)
      : undefined;
  return {
    'data-tone': tone,
    'data-weight': weight,
    'data-align': align,
    'data-truncate': truncate && clamp == null ? '' : undefined,
    'data-line-clamp': clamp,
    style: clamp == null ? style : ({ ...style, '--hds-line-clamp': clamp } as React.CSSProperties),
  };
}
