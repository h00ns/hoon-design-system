import { Button, Checkbox, RadioGroup } from '@hoon-ds/react';
import { useState } from 'react';

const KEYS = [
  { key: 'Tab', label: 'Tab' },
  { key: 'Shift', label: 'Shift' },
  { key: ' ', label: 'Space' },
  { key: 'Enter', label: 'Enter' },
  { key: 'ArrowUp', label: '↑' },
  { key: 'ArrowDown', label: '↓' },
  { key: 'ArrowLeft', label: '←' },
  { key: 'ArrowRight', label: '→' },
];

/** 이 영역 안에서 누른 키를 키캡으로 보여준다. 컴포넌트는 모두 실제로 동작한다. */
/** 포커스된 컨트롤의 보이는 이름 (체크박스·라디오는 레이블까지 포함한 줄 전체) */
function nameOf(el: EventTarget | null) {
  if (!(el instanceof HTMLElement)) return null;
  const row = el.closest('.hds-checkbox, .hds-radio') ?? el;
  return row.textContent?.trim() || null;
}

export default function KeyboardDemo() {
  const [pressed, setPressed] = useState<Set<string>>(new Set());
  const [focused, setFocused] = useState<string | null>(null);

  const onKey = (down: boolean) => (e: React.KeyboardEvent) => {
    const k = KEYS.find((x) => x.key === e.key)?.key;
    if (!k) return;
    setPressed((prev) => {
      const next = new Set(prev);
      if (down) next.add(k);
      else next.delete(k);
      return next;
    });
  };

  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- 키 입력을 시각화만 한다 (조작은 자식 컨트롤이 담당)
    <div
      className="kb-demo"
      onKeyDown={onKey(true)}
      onKeyUp={onKey(false)}
      onFocus={(e) => setFocused(nameOf(e.target))}
      onBlur={(e) => {
        setPressed(new Set());
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(null);
      }}
    >
      {/* 스크린리더는 포커스 이동을 직접 읽으므로 이 줄은 눈으로만 본다 */}
      <p className="kb-demo__status" aria-hidden="true" data-active={focused ? '' : undefined}>
        <span className="kb-demo__dot" />
        {focused ? (
          <>
            포커스 <strong>{focused}</strong>
          </>
        ) : (
          '여기를 누른 뒤 Tab 으로 이동해 보세요'
        )}
      </p>
      <div className="kb-demo__keys" aria-hidden="true">
        {KEYS.map(({ key, label }) => (
          <kbd key={key} className="keycap" data-pressed={pressed.has(key) || undefined}>
            {label}
          </kbd>
        ))}
      </div>
      <div className="kb-demo__controls">
        <Checkbox defaultChecked>이용 약관에 동의</Checkbox>
        <RadioGroup.Root defaultValue="fast" aria-label="배송 방법" orientation="horizontal">
          <RadioGroup.Item value="fast">빠른 배송</RadioGroup.Item>
          <RadioGroup.Item value="normal">일반 배송</RadioGroup.Item>
        </RadioGroup.Root>
        <Button size="sm">주문하기</Button>
      </div>
    </div>
  );
}
