---
theme: default
title: "接触面から押し戻して速度を補正するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 720
aspectRatio: 720/272
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2|4-8}
// Engine/Physics/Src/CharacterController.cpp
            result.position += deepest.normal * deepest.depth;

            const f32 velocityIntoSurface = Dot(result.velocity, deepest.normal);
            if (velocityIntoSurface < 0.0f)
            {
                result.velocity -= deepest.normal * velocityIntoSurface;
            }
```

<StepBar :notes="['最も深い接触から位置と速度を補正する', '侵入深さの分だけ、法線方向へ位置を押し戻す', '面に向かう速度成分があれば取り除く']" />
