---
theme: default
title: "ゴールまでの推定費用を求めるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 700
aspectRatio: 700/291
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|4-5|6-7|8}
// Engine/AI/Src/GridPathfind.cpp
        f32 OctileDistance(GridCoord a, GridCoord b)
        {
            const i32 dx = AbsI32(a.x - b.x);
            const i32 dy = AbsI32(a.y - b.y);
            const f32 minDistance = static_cast<f32>(MinI32(dx, dy));
            const f32 maxDistance = static_cast<f32>(MaxI32(dx, dy));
            return (kDiagonalCost * minDistance) + (maxDistance - minDistance);
        }
```

<StepBar :notes="['斜め移動を含む、ゴールまでの推定費用を返す', '各軸のマス数の差を出す', '差の小さいほうと大きいほうに分ける', '斜め費用と直進の残りを合計する']" />
