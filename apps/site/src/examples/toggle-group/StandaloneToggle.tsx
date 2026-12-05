import { StarIcon } from '@hoon-ds/icons';
import { Toggle } from '@hoon-ds/react';
import { useState } from 'react';

export default function StandaloneToggleExample() {
  const [starred, setStarred] = useState(false);

  return (
    <>
      <Toggle
        icon={<StarIcon weight={starred ? 'fill' : 'regular'} />}
        pressed={starred}
        onPressedChange={setStarred}
      >
        {/* 켜짐 여부는 aria-pressed 가 알린다. 이름까지 바꾸면 두 번 읽힌다 */}
        즐겨찾기
      </Toggle>
      <Toggle icon={<StarIcon />} aria-label="즐겨찾기" size="sm" />
      <Toggle disabled>비활성</Toggle>
    </>
  );
}
