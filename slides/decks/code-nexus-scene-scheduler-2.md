---
theme: default
title: "Engine/Scene/Src/SystemScheduler.cpp のコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/277
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp
// Engine/Scene/Src/SystemScheduler.cpp
usize wave = 0;
for (usize previousIndex = 0; previousIndex < systemIndex; ++previousIndex)
{
    if (SystemsConflict(m_systems[systemIndex], m_systems[previousIndex]))
    {
        wave = Max(wave, m_systems[previousIndex].wave + 1u);
    }
}

m_systems[systemIndex].wave = wave;
```
