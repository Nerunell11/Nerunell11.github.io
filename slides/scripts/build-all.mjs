// decks/code-*.md (本文に埋め込むコードの段階表示) を 1 つずつ Slidev でビルドし、../public/slides/<name>/ に出す。
// それ以外のデッキは手元の発表用で、サイトには出さない。
// デッキが多いので数本ずつ並べてビルドする。ログは失敗したデッキの分だけ出す。
import { spawn } from 'node:child_process';
import { existsSync, readdirSync, rmSync, mkdirSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outRoot = resolve(root, '..', 'public', 'slides');

// 引数で名前の一部を渡すと、それを含むデッキだけをビルドする (手元の確認用)。
// そのときは、ほかのデッキのビルド結果を消さない。
const only = process.argv[2];
if (!only) rmSync(outRoot, { recursive: true, force: true });
mkdirSync(outRoot, { recursive: true });
const decks = readdirSync(join(root, 'decks'))
  .filter((f) => f.endsWith('.md') && f.startsWith('code-'))
  .map((f) => f.slice(0, -3))
  .filter((name) => !only || name.includes(only));

function build(name) {
  rmSync(join(outRoot, name), { recursive: true, force: true });
  return new Promise((done) => {
    const child = spawn(
      'npx',
      ['slidev', 'build', `decks/${name}.md`, '--base', `/slides/${name}/`, '--out', join(outRoot, name)],
      { cwd: root, shell: true },
    );
    let log = '';
    child.stdout.on('data', (d) => (log += d));
    child.stderr.on('data', (d) => (log += d));
    child.on('close', (code) => {
      const ok = code === 0 && existsSync(join(outRoot, name, 'index.html'));
      done({ name, ok, log });
    });
  });
}

const started = Date.now();
const jobs = Math.max(1, Math.min(4, availableParallelism()));
const queue = [...decks];
const retry = [];
const failed = [];
let finished = 0;

async function worker() {
  for (let name = queue.shift(); name; name = queue.shift()) {
    const r = await build(name);
    if (r.ok) {
      console.log(`[slides] ${++finished}/${decks.length} ${name}`);
    } else {
      retry.push(name);
    }
  }
}

await Promise.all(Array.from({ length: jobs }, worker));

// 並べてビルドすると、まれに 1 本だけ失敗することがある (単独では通る)。失敗分は 1 本ずつやり直す。
for (const name of retry) {
  console.log(`[slides] ${name} をやり直します`);
  rmSync(join(outRoot, name), { recursive: true, force: true });
  const r = await build(name);
  if (r.ok) {
    console.log(`[slides] ${++finished}/${decks.length} ${name}`);
  } else {
    failed.push(name);
    console.error(`[slides] ${name} のビルドに失敗しました\n${r.log}`);
  }
}
console.log(`[slides] ${decks.length - failed.length}/${decks.length} 本をビルドしました (${Math.round((Date.now() - started) / 1000)} 秒)`);
if (failed.length) {
  console.error(`[slides] 失敗: ${failed.join(', ')}`);
  process.exit(1);
}
