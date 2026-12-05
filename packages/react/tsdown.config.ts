import { defineConfig } from 'tsdown';

const isRootIndex = (fileName: string) => /^index\.c?js$/.test(fileName);

/**
 * `Tabs.Root` 같은 묶음(namespace)을 클라이언트 경계 밖인 index 에서 만든다.
 *
 * 기본 출력은 묶음 객체를 'use client' 파일 안에서 만든다. 그러면 React 서버 컴포넌트에서는
 * 객체 전체가 불투명한 참조가 되어 `Tabs.Root` 가 undefined 다.
 * index 가 파일의 개별 export 를 직접 묶으면 서버에서도 부품 하나하나가 참조로 풀린다.
 */
const serverSafeNamespaces = {
  name: 'hds:server-safe-namespaces',
  renderChunk(code: string, chunk: { fileName: string }) {
    if (!isRootIndex(chunk.fileName)) return null;
    const next = code
      .replace(/import \{ (\w+_exports) \} from/g, 'import * as $1 from')
      .replace(/return (require_\w+)\.\w+_exports;/g, 'return $1;');
    if (next === code || /import \{[^}]*_exports/.test(next)) {
      throw new Error('묶음 export 형식이 바뀌었다. serverSafeNamespaces 를 확인한다.');
    }
    return { code: next, map: null };
  },
};

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  platform: 'neutral',
  // 파일 하나로 합치면 Button 하나만 import 해도 전체가 번들에 남는다.
  // 모듈을 나눠 내보내야 쓰지 않는 컴포넌트가 빠진다. (scripts/check-dist.mjs 가 지킨다)
  unbundle: true,
  plugins: [serverSafeNamespaces],
  outputOptions: {
    // 컴포넌트 파일에만 클라이언트 경계를 표시한다. index 는 묶기만 하므로 서버에 둔다.
    banner: (chunk) => (isRootIndex(chunk.fileName) ? '' : "'use client';"),
  },
});
