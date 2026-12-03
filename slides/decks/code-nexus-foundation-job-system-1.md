---
theme: default
title: "ジョブの完了を待つループのコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 700
aspectRatio: 700/367
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|5-8|10-12}
// Engine/Foundation/Src/Jobs/JobSystem.cpp
while (state->status.Load(MemoryOrder::kSeqCst) == pending)
{
    // Help first: executing a queued job is always better than blocking on it.
    if (ExecuteOne())
    {
        continue;
    }

    ParkUntilJobCompletes([state, pending]() {
        return state->status.Load(MemoryOrder::kSeqCst) != pending;
    });
}
```

<StepBar :notes="['完了するまで、キューの仕事を実行しながら待つ', '仕事を 1 つ実行できたら、状態を確かめ直す', '仕事がなければ、状態が変わるまで眠る']" />
