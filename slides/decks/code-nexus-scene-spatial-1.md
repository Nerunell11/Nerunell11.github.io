---
theme: default
title: "Engine/Scene/Src/UniformGrid2D.cpp のコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/296
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp
// Engine/Scene/Src/UniformGrid2D.cpp
for (usize i = 0; i < count; ++i)
{
    ++m_cellStart[static_cast<usize>(CellIndex(positions[i])) + 1u];
}
// ...
m_indices.Resize(count);
for (usize i = 0; i < count; ++i)
{
    const u32 cell = CellIndex(positions[i]);
    m_indices[m_cellStart[cell]++] = static_cast<u32>(i);
}
```
