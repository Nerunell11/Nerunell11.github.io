---
theme: default
title: "Engine/Scene/Include/Nexus/Scene/UniformGrid2D.h のコード"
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
// Engine/Scene/Include/Nexus/Scene/UniformGrid2D.h
template<typename Fn>
void QueryCircle(Vec2 center, f32 radius, Fn&& fn) const
{
    const f32 queryRadius = radius > 0.0f ? radius : 0.0f;
    QueryRange(center - queryRadius, center + queryRadius, fn);
}
```
