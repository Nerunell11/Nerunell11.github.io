---
theme: default
title: "世代を読み、1 つ進めて書き込むコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/144
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp
// Engine/Foundation/Src/Jobs/JobSystem.cpp
const u64 generation = state->status.Load(MemoryOrder::kAcquire) >> 1;
// ...
state->status.Store((generation + 1) << 1, MemoryOrder::kSeqCst);
```
