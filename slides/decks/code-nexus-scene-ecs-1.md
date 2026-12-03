---
theme: default
title: "Engine/Scene/Src/World.cpp のコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/220
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp
// Engine/Scene/Src/World.cpp
usize capacity = kChunkSize / sizeof(Entity);
while (capacity > 0 && LayoutBytesForCapacity(archetype->columns, capacity) > kChunkSize)
{
    --capacity;
}
NX_ASSERT(capacity > 0, "ECS component set does not fit in a 16KB chunk");
archetype->capacity = capacity == 0 ? 1 : capacity;
```
