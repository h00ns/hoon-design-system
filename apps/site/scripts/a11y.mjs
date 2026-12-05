/**
 * 빌드된 문서 사이트의 모든 페이지를 실제 브라우저에서 axe 로 검사한다 (라이트·다크).
 * `pnpm build:site` 다음에 실행한다. 설치된 Chrome 을 쓰므로 브라우저를 따로 내려받지 않는다.
 */
import { readFileSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const BASE = '/hoon-design-system/';
const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
  '.wasm': 'application/wasm',
};

const server = createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(BASE, '');
  if (path === '' || path.endsWith('/')) path += 'index.html';
  try {
    const body = await readFile(join(dist, path));
    res.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}${BASE}`;

const files = (await readdir(dist, { recursive: true })).filter((f) => f.endsWith('.html'));
const pages = files
  .map((f) =>
    relative('.', f)
      .split(sep)
      .join('/')
      .replace(/(^|\/)index\.html$/, '$1'),
  )
  .sort();
if (pages.length === 0) throw new Error('dist 에 페이지가 없다. 먼저 pnpm build:site 를 실행한다.');

const browser = await chromium.launch({ channel: 'chrome' });
const failures = [];

/**
 * Starlight 검색 버튼: 화면의 단축키 표시(⌘K)까지 이름에 없다고 보고된다.
 * 단축키는 이름이 아니라 aria-keyshortcuts 로 전달되므로 이 버튼만 예외로 둔다.
 */
const isKnown = (rule, target) =>
  rule === 'label-content-name-mismatch' && target === 'button[data-open-modal=""]';

async function check(path) {
  for (const theme of ['light', 'dark']) {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 900 },
      colorScheme: theme,
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    page.on('pageerror', (e) =>
      failures.push(`${path || '/'} (${theme}) 스크립트 오류: ${e.message}`),
    );
    await page.goto(origin + path, { waitUntil: 'networkidle' });
    // 코드 블록 영역 이름은 레이아웃이 잡힌 뒤에 붙는다
    await page.waitForTimeout(500);
    await page.evaluate(axe);
    const { violations } = await page.evaluate(() =>
      globalThis.axe.run(document, {
        runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'],
      }),
    );
    for (const v of violations) {
      const found = v.nodes.filter((n) => !isKnown(v.id, n.target.join(' ')));
      if (found.length === 0) continue;
      const nodes = found.slice(0, 3).map((n) => `    ${n.target.join(' ')}`);
      failures.push(`${path || '/'} (${theme}) ${v.id}: ${v.help}\n${nodes.join('\n')}`);
    }
    await context.close();
  }
}

const queue = [...pages];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let path = queue.shift(); path !== undefined; path = queue.shift()) await check(path);
  }),
);
await browser.close();
server.close();

console.log(`${pages.length}페이지 × 라이트·다크 검사`);
if (failures.length) {
  console.error(`\n${failures.join('\n')}\n\n✗ ${failures.length}건`);
  process.exit(1);
}
console.log('✓ 접근성 위반 없음');
