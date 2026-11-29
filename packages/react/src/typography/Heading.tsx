import * as React from 'react';
import { cx } from '../utils/cx';
import { typographyAttributes, type TypographyStyleProps } from './shared';

export type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
export type HeadingSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';

/** 제목 단계별 기본 크기 */
const DEFAULT_SIZE: Record<HeadingLevel, HeadingSize> = {
  h1: '3xl',
  h2: '2xl',
  h3: 'xl',
  h4: 'lg',
  h5: 'md',
  h6: 'sm',
};

export interface HeadingProps
  extends React.HTMLAttributes<HTMLHeadingElement>, TypographyStyleProps {
  /**
   * 제목 단계. 문서 구조대로 고른다(h1 다음은 h2, 그다음은 h3).
   * 보이는 크기가 필요하면 단계를 바꾸지 말고 `size` 를 쓴다.
   * 스크린리더 사용자는 제목 단계로 페이지 구조를 파악하므로 반드시 정해야 한다.
   */
  as: HeadingLevel;
  /** 보이는 크기. 생략하면 단계에 맞는 크기(h1 3xl → h6 sm)를 쓴다. */
  size?: HeadingSize;
}

/** 제목. 태그는 문서 구조(`as`)로, 모양은 `size` 로 따로 정한다. */
export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(function Heading(
  { as: Tag, size, tone, weight, align, truncate, lineClamp, className, style, ...rest },
  ref,
) {
  return (
    <Tag
      {...rest}
      ref={ref}
      className={cx('hds-heading', className)}
      data-size={size ?? DEFAULT_SIZE[Tag]}
      {...typographyAttributes({ tone, weight, align, truncate, lineClamp }, style)}
    />
  );
});
