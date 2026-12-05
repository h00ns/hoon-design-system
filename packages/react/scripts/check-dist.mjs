/**
 * 빌드 결과 검사. `pnpm build` 다음에 실행한다.
 * 1. 컴포넌트 하나만 import 했을 때 그 컴포넌트만 번들에 남는가 (gzip 상한)
 * 2. 서버 컴포넌트에서 `Tabs.Root` 같은 묶음을 쓸 수 있는가 (index 는 클라이언트 경계 밖)
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { build } from 'esbuild';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const entry = join(root, 'dist/index.js');
const errors = [];

/** 상한(gzip KB). 실제 크기보다 조금 넉넉하게 잡는다. */
const BUDGET = { Heading: 1, Button: 3, Checkbox: 9, Tabs: 13, Dialog: 19, Combobox: 32 };

for (const [name, limit] of Object.entries(BUDGET)) {
  const result = await build({
    stdin: { contents: `export { ${name} } from ${JSON.stringify(entry)};`, resolveDir: root },
    bundle: true,
    minify: true,
    write: false,
    format: 'esm',
    external: ['react', 'react-dom', 'react/jsx-runtime'],
    logLevel: 'error',
  });
  const kb = gzipSync(result.outputFiles[0].contents).length / 1024;
  console.log(`${name.padEnd(10)} ${kb.toFixed(1).padStart(5)} KB / ${limit} KB`);
  if (kb > limit) errors.push(`${name} 번들이 ${kb.toFixed(1)}KB 로 상한 ${limit}KB 를 넘었다.`);
}

const index = readFileSync(entry, 'utf8');
if (/^\s*['"]use client['"]/.test(index)) errors.push("dist/index.js 에 'use client' 가 있다.");
for (const [, file] of index.matchAll(/import \* as \w+ from "(.+?)"/g)) {
  const source = readFileSync(join(root, 'dist', file), 'utf8');
  if (!/^['"]use client['"]/.test(source)) errors.push(`dist/${file} 에 'use client' 가 없다.`);
}

if (errors.length) {
  console.error(`\n${errors.map((e) => `✗ ${e}`).join('\n')}`);
  process.exit(1);
}
console.log('✓ 빌드 결과 정상');
