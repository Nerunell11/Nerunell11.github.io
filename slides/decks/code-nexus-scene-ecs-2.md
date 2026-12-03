---
theme: default
title: "Engine/Scene/Include/Nexus/Scene/World.h のコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/163
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp
// Engine/Scene/Include/Nexus/Scene/World.h
handles.Push(jobs.Submit([&, archetype, chunk]() {
    fn(chunk->entities, chunk->count,
       ComponentArray<Ts>(*chunk, *archetype)...);
}));
```
