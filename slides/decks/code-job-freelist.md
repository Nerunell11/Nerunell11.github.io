---
theme: default
title: ジョブ状態の空きリストをワーカーごとに分ける
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 10/9
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

<div class="step-label">
  <span v-if="$clicks === 0">変更前 — 空きリストは 1 本。<code>Submit</code> が毎回 <code>m_jobsMutex</code> を取る</span>
  <span v-else>変更後 — まず自分のバケットから取る。全体のロックは、新しく確保するときだけ</span>
</div>

````md magic-move {lines: false}
```cpp {1,15}
m_jobsMutex.Lock();
if (!m_freeStates.IsEmpty())
{
    state = m_freeStates.Back();
    m_freeStates.Pop();
    // ...
}
else
{
    m_jobStorage.EmplaceBack(std::move(function));
    state = &m_jobStorage.Back();
    // ...
}
generation = state->status.Load(MemoryOrder::kAcquire) >> 1;
m_jobsMutex.Unlock();
```

```cpp {1-2,15,19}
const usize localBucketIndex = CurrentFreeStateBucketIndex();
state = PopFreeState(localBucketIndex);
if (state == nullptr)
{
    // 自分のバケットが空なら、ほかのバケットを順に見る
    // ...
}

if (state != nullptr)
{
    // ...
}
else
{
    m_jobsMutex.Lock();
    m_jobStorage.EmplaceBack(std::move(function));
    state = &m_jobStorage.Back();
    // ...
    m_jobsMutex.Unlock();
}
generation = state->status.Load(MemoryOrder::kAcquire) >> 1;
```
````

<div class="step-result">
  <span v-if="$clicks === 0">ECS 800,000 体: 15.64 ms → <strong>17.49 ms</strong> に悪化</span>
  <span v-else>ECS 800,000 体: 17.49 ms → <strong>14.62 ms</strong></span>
</div>

<button class="step-button" @click="$clicks === 0 ? $nav.next() : $nav.prev()">
  {{ $clicks === 0 ? '変更後を見る →' : '← 変更前に戻す' }}
</button>
