---
theme: default
title: "ワールド座標を画面座標に直すコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/253
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-4|6-7}
// Engine/Runtime/Src/UiAnim.cpp
        const f32 invW = 1.0f / clip.w;
        const f32 ndcX = clip.x * invW;
        const f32 ndcY = clip.y * invW;

        outScreen.x = ((ndcX * 0.5f) + 0.5f) * screenSize.x;
        outScreen.y = (1.0f - ((ndcY * 0.5f) + 0.5f)) * screenSize.y;
```

<StepBar :notes="['クリップ座標を、画面のピクセル座標に直す', 'w の逆数を掛けて、正規化デバイス座標にする', 'ピクセルに直す。Y は上下を反転する']" />
