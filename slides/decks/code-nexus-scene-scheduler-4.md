---
theme: default
title: "Engine/Scene/Src/SystemScheduler.cpp のコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/201
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp
// Engine/Scene/Src/SystemScheduler.cpp
for (usize slot = begin; slot < end; ++slot)
{
    EntityCommandBuffer* commands = m_commands[m_waveSystems[slot]];
    commands->Apply(world);
    commands->Clear();
}
```
