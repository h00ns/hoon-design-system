import { GearIcon } from '@hoon-ds/icons';
import { IconButton, SimpleTooltip } from '@hoon-ds/react';

export default function BasicExample() {
  return (
    <SimpleTooltip content="설정">
      {/* 툴팁은 '설명'으로 연결되므로 아이콘 버튼의 이름(aria-label)은 따로 준다 */}
      <IconButton aria-label="설정" variant="secondary">
        <GearIcon />
      </IconButton>
    </SimpleTooltip>
  );
}
