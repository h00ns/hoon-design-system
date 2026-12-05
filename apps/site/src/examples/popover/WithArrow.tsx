import { InfoIcon } from '@hoon-ds/icons';
import { IconButton, Popover } from '@hoon-ds/react';

export default function WithArrowExample() {
  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <IconButton aria-label="적립금 안내" variant="secondary">
          <InfoIcon />
        </IconButton>
      </Popover.Trigger>
      <Popover.Content arrow>
        <div style={{ maxWidth: 240 }}>
          <Popover.Title>적립금 안내</Popover.Title>
          <Popover.Description>
            구매 확정 후 7일 뒤에 지급되며 1년간 사용할 수 있습니다.{' '}
            <a href="#points" style={{ color: 'var(--hds-color-accent-fg)' }}>
              자세히 보기
            </a>
          </Popover.Description>
        </div>
      </Popover.Content>
    </Popover.Root>
  );
}
