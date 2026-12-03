---
theme: default
title: "Engine/Scene/Src/SystemScheduler.cpp のコード"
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
// Engine/Scene/Src/SystemScheduler.cpp
return MasksIntersect(lhs.writes, rhs.writes) ||
       MasksIntersect(lhs.writes, rhs.reads) ||
       MasksIntersect(lhs.reads, rhs.writes);
```
