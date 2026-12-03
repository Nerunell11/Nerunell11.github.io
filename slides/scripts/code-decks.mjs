// 本文のコードブロックを Slidev の埋め込み (decks/code-*.md) に置き換える道具。
//
//   node slides/scripts/code-decks.mjs convert src/content/works/trigear.md
//     本文中の ```cpp / ```hlsl / ```csharp / ```cmake を 1 つずつデッキにし、本文側は <iframe> に置き換える。
//   node slides/scripts/code-decks.mjs resize src/content/works/trigear.md
//     その本文が参照しているデッキの大きさ (canvasWidth / aspectRatio) を中身から計算し直し、
//     本文の <iframe> の aspect-ratio も同じ値に揃える。段階 ({all|4-5}) や StepBar を足したあとに実行する。
//
// 大きさは手で書かない。デッキと iframe の縦横比がずれると、余白が出たり切れたりするため。
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const slidesRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const repoRoot = resolve(slidesRoot, '..');
const decksDir = join(slidesRoot, 'decks');
const LANGS = ['cpp', 'hlsl', 'csharp', 'cmake'];

// slides/decks/style.css の .code-step と合わせる: 13px / 行高 19px、レイアウトの余白 20px 24px。
const LINE_HEIGHT = 19;
const CHAR_WIDTH = 7.8;
const MIN_WIDTH = 680;
const MAX_WIDTH = 780; // これより長い行はコード枠の中で横スクロールさせる (縮小しすぎないため)

const read = (p) => readFileSync(p, 'utf8');
function write(p, text, like) {
  const crlf = like !== undefined ? like.includes('\r\n') : false;
  writeFileSync(p, crlf ? text.replace(/\r?\n/g, '\r\n') : text);
}

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function displayWidth(line) {
  let w = 0;
  for (const ch of line.replace(/\t/g, '    ')) w += ch.codePointAt(0) > 0x2e7f ? 2 : 1;
  return w;
}

function sizeOf(codeLines, hasBar) {
  const cols = Math.max(...codeLines.map(displayWidth), 1);
  const width = Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, Math.ceil((cols * CHAR_WIDTH + 76) / 20) * 20));
  // 上下の余白 40 + ゆとり 8 + コード (行 + 枠の余白 20) + 操作バー (間隔 12 + 高さ 40)
  const height = 48 + codeLines.length * LINE_HEIGHT + 20 + (hasBar ? 52 : 0);
  return { width, height };
}

function deckNamePrefix(contentPath) {
  const rel = relative(join(repoRoot, 'src', 'content'), resolve(contentPath)).replace(/\\/g, '/');
  const m = rel.match(/^(works|nexus)\/(.+)\.md$/);
  if (!m) throw new Error(`src/content/works か src/content/nexus の .md を指定してください: ${contentPath}`);
  const slug = m[2].replace(/\//g, '-');
  return m[1] === 'nexus' ? `code-nexus-${slug}` : `code-${slug}`;
}

function deckText({ title, lang, meta, codeLines, tail, width, height }) {
  return [
    '---',
    'theme: default',
    `title: ${JSON.stringify(title)}`,
    'routerMode: hash',
    'colorSchema: dark',
    'wakeLock: false',
    `canvasWidth: ${width}`,
    `aspectRatio: ${width}/${height}`,
    'fonts:',
    '  sans: Space Grotesk',
    '  mono: JetBrains Mono',
    'layout: default',
    'class: code-step',
    '---',
    '',
    '```' + lang + (meta ? ' ' + meta : ''),
    ...codeLines,
    '```',
    ...(tail.length ? ['', ...tail] : []),
    '',
  ].join('\n');
}

// デッキの本文 (headmatter の後ろ) から、コードブロックとその後ろ (StepBar など) を取り出す。
function parseDeck(text) {
  const t = text.replace(/\r\n/g, '\n');
  const head = t.match(/^---\n([\s\S]*?)\n---\n/);
  if (!head) return null;
  const body = t.slice(head[0].length);
  const m = body.match(/^\s*```(\w+)([^\n]*)\n([\s\S]*?)\n```\n?([\s\S]*)$/);
  if (!m) return null;
  const title = (head[1].match(/^title: (.*)$/m) || [, '""'])[1];
  return {
    title: title.startsWith('"') ? JSON.parse(title) : title,
    lang: m[1],
    meta: m[2].trim(),
    codeLines: m[3].split('\n'),
    tail: m[4].trim() ? m[4].trim().split('\n') : [],
  };
}

function convert(contentPath) {
  const src = read(contentPath);
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  const prefix = deckNamePrefix(contentPath);
  const out = [];
  let n = 0;
  let made = 0;
  for (let i = 0; i < lines.length; i++) {
    const open = lines[i].match(/^```(\w+)\s*$/);
    if (!open || !LANGS.includes(open[1])) {
      // 対象外のフェンス (mermaid / math / text) は中身ごとそのまま通す
      if (/^```\w+/.test(lines[i])) {
        out.push(lines[i]);
        for (i++; i < lines.length && !/^```\s*$/.test(lines[i]); i++) out.push(lines[i]);
        if (i < lines.length) out.push(lines[i]);
        continue;
      }
      out.push(lines[i]);
      continue;
    }
    const codeLines = [];
    for (i++; i < lines.length && !/^```\s*$/.test(lines[i]); i++) codeLines.push(lines[i]);
    let name;
    do name = `${prefix}-${++n}`;
    while (existsSync(join(decksDir, `${name}.md`)));
    const pathComment = codeLines[0]?.match(/^\s*(?:\/\/|#)\s*(\S+\.\w+)/);
    const title = pathComment ? `${pathComment[1]} のコード` : `${prefix.replace(/^code-/, '')} のコード ${n}`;
    const { width, height } = sizeOf(codeLines, false);
    write(join(decksDir, `${name}.md`), deckText({ title, lang: open[1], meta: '', codeLines, tail: [], width, height }));
    out.push(
      `<iframe class="code-step" style="aspect-ratio: ${width} / ${height}" src="/slides/${name}/index.html" loading="lazy" title="${escapeAttr(title)}"></iframe>`,
    );
    made++;
  }
  write(contentPath, out.join('\n'), src);
  console.log(`${contentPath}: ${made} 個のコードをデッキにしました (${prefix}-*)`);
}

function resize(contentPath) {
  const src = read(contentPath);
  let text = src.replace(/\r\n/g, '\n');
  let problems = 0;
  const names = [...text.matchAll(/src="\/slides\/(code-[\w-]+)\/index\.html"/g)].map((m) => m[1]);
  for (const name of names) {
    const deckPath = join(decksDir, `${name}.md`);
    if (!existsSync(deckPath)) {
      console.error(`  ! ${name}: デッキがありません`);
      problems++;
      continue;
    }
    const raw = read(deckPath);
    if (raw.includes('magic-move')) continue; // 変更前後を切り替えるデッキは手で大きさを決めている
    const deck = parseDeck(raw);
    if (!deck) {
      console.error(`  ! ${name}: headmatter の直後にコードブロックが 1 つある形になっていません`);
      problems++;
      continue;
    }
    const hasBar = deck.tail.some((l) => l.includes('<StepBar'));
    const steps = deck.meta ? deck.meta.replace(/[{}]/g, '').split('|').length : 1;
    const notes = hasBar ? (deck.tail.join('\n').match(/'(?:[^'\\]|\\.)*'/g) || []).length : 0;
    if (hasBar && steps !== notes) {
      console.error(`  ! ${name}: 段階が ${steps} 個、説明が ${notes} 個で合っていません`);
      problems++;
    }
    if (!hasBar && steps > 1) {
      console.error(`  ! ${name}: 段階があるのに <StepBar> がありません`);
      problems++;
    }
    const total = deck.codeLines.length;
    for (const r of deck.meta.match(/\d+/g) || []) {
      if (Number(r) < 1 || Number(r) > total) {
        console.error(`  ! ${name}: 行番号 ${r} がコードの範囲 (1-${total}) の外です`);
        problems++;
      }
    }
    const { width, height } = sizeOf(deck.codeLines, hasBar);
    write(deckPath, deckText({ ...deck, width, height }));
    const re = new RegExp(`style="aspect-ratio: [\\d.]+ / [\\d.]+" src="/slides/${name}/index\\.html"`);
    if (!re.test(text)) {
      console.error(`  ! ${name}: 本文の iframe に style="aspect-ratio: W / H" がありません`);
      problems++;
    }
    text = text.replace(re, `style="aspect-ratio: ${width} / ${height}" src="/slides/${name}/index.html"`);
  }
  write(contentPath, text, src);
  console.log(`${contentPath}: ${names.length} 個のデッキの大きさを揃えました${problems ? ` (要修正 ${problems} 件)` : ''}`);
  if (problems) process.exitCode = 1;
}

const [cmd, ...files] = process.argv.slice(2);
if (!['convert', 'resize'].includes(cmd) || files.length === 0) {
  console.error('使い方: node slides/scripts/code-decks.mjs <convert|resize> <src/content/...md> [...]');
  process.exit(2);
}
for (const f of files) (cmd === 'convert' ? convert : resize)(f);
