import { GearIcon } from '@hoon-ds/icons';
import { IconButton, SimpleTooltip } from '@hoon-ds/react';

export default function WithTooltipExample() {
  // aria-label 과 같은 문구를 툴팁으로 보여 시각 사용자도 의미를 알 수 있게 한다
  return (
    <SimpleTooltip content="설정">
      <IconButton aria-label="설정" variant="secondary">
        <GearIcon />
      </IconButton>
    </SimpleTooltip>
  );
}
