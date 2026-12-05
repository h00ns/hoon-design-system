import { TextBoldIcon, TextItalicIcon, TextUnderlineIcon } from '@hoon-ds/icons';
import { ToggleGroup } from '@hoon-ds/react';

export default function MultipleExample() {
  return (
    <ToggleGroup.Root type="multiple" aria-label="글자 서식" defaultValue={['bold']}>
      {/* 아이콘만 있는 항목은 aria-label 이 타입 단계에서 필수다 */}
      <ToggleGroup.Item value="bold" icon={<TextBoldIcon />} aria-label="굵게" />
      <ToggleGroup.Item value="italic" icon={<TextItalicIcon />} aria-label="기울임" />
      <ToggleGroup.Item value="underline" icon={<TextUnderlineIcon />} aria-label="밑줄" />
    </ToggleGroup.Root>
  );
}
