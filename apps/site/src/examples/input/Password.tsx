import { EyeIcon, EyeSlashIcon } from '@hoon-ds/icons';
import { Field, IconButton, Input } from '@hoon-ds/react';
import { useState } from 'react';

export default function PasswordExample() {
  const [visible, setVisible] = useState(false);

  return (
    <Field.Root style={{ width: '100%', maxWidth: 360 }}>
      <Field.Label>비밀번호</Field.Label>
      <Input
        type={visible ? 'text' : 'password'}
        autoComplete="current-password"
        endSlot={
          <IconButton
            size="sm"
            aria-label={visible ? '비밀번호 숨기기' : '비밀번호 보기'}
            onClick={() => setVisible((v) => !v)}
          >
            {visible ? <EyeSlashIcon /> : <EyeIcon />}
          </IconButton>
        }
      />
    </Field.Root>
  );
}
