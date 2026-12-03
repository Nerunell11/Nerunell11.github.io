---
theme: default
title: "同じスロットの世代を 1 つ進めるコード"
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
// Engine/Foundation/Include/Nexus/Foundation/Handle.h
// 8-bit generations can wrap after 256 releases of the same slot.
// Use Handle64 for long-lived or high-churn object domains.
slot.generation = static_cast<u8>(slot.generation + 1u);
```
