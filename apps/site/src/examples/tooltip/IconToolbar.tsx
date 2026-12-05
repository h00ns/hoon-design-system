import { GearIcon, TrashIcon } from '@hoon-ds/icons';
import { IconButton, SimpleTooltip, Tooltip } from '@hoon-ds/react';

export default function IconToolbarExample() {
  return (
    // Provider 로 감싸면 툴팁 사이를 옮겨 다닐 때 지연 없이 바로 열린다
    <Tooltip.Provider>
      <div role="toolbar" aria-label="게시글 도구" style={{ display: 'flex', gap: 4 }}>
        <SimpleTooltip content="설정">
          <IconButton aria-label="설정">
            <GearIcon />
          </IconButton>
        </SimpleTooltip>
        <SimpleTooltip content="삭제">
          <IconButton aria-label="삭제">
            <TrashIcon />
          </IconButton>
        </SimpleTooltip>
      </div>
    </Tooltip.Provider>
  );
}
