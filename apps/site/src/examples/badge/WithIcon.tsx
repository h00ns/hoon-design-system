import { CheckIcon } from '@hoon-ds/icons';
import { Badge } from '@hoon-ds/react';

export default function WithIconExample() {
  return (
    <Badge tone="success">
      <CheckIcon weight="bold" />
      인증됨
    </Badge>
  );
}
