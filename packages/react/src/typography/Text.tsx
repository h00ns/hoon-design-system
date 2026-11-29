import * as React from 'react';
import { cx } from '../utils/cx';
import { typographyAttributes, type TypographyStyleProps } from './shared';

export type TextElement = 'p' | 'span' | 'div' | 'strong' | 'em' | 'small';
export type TextSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type TextLeading = 'tight' | 'snug' | 'normal' | 'relaxed';

export interface TextProps extends React.HTMLAttributes<HTMLElement>, TypographyStyleProps {
  /**
   * 렌더링할 태그. 문단은 `p`, 문장 안 일부는 `span`.
   * 강조의 의미가 있으면 `strong`·`em` 을 써야 스크린리더와 검색엔진에도 전달된다.
   * `p` 안에 `p` 를 넣을 수 없으니 문단 안에서는 `span` 을 쓴다.
   * @default 'p'
   */
  as?: TextElement;
  /** 크기. 생략하면 부모 크기를 따른다. 본문은 `md`, 보조 텍스트는 `sm` 이상을 권장한다. */
  size?: TextSize;
  /** 행간. 생략하면 크기 기본값(1.5)을 쓴다. 긴 글은 `relaxed` 가 읽기 편하다. */
  leading?: TextLeading;
  /** 숫자를 같은 폭으로 그린다. 금액·시간·표처럼 숫자를 세로로 맞출 때 쓴다. */
  numeric?: 'tabular';
}

/** 본문 텍스트. 크기·색·굵기를 정하지 않으면 주변 글자를 그대로 따른다. */
export const Text = React.forwardRef<HTMLElement, TextProps>(function Text(
  {
    as: Tag = 'p',
    size,
    leading,
    numeric,
    tone,
    weight,
    align,
    truncate,
    lineClamp,
    className,
    style,
    ...rest
  },
  ref,
) {
  return (
    <Tag
      {...rest}
      // 태그가 바뀌어도 ref 는 HTMLElement 로 같다
      ref={ref as React.Ref<HTMLParagraphElement>}
      className={cx('hds-text', className)}
      data-size={size}
      data-leading={leading}
      data-numeric={numeric}
      {...typographyAttributes({ tone, weight, align, truncate, lineClamp }, style)}
    />
  );
});
