---
theme: default
title: "前フレームの値と混ぜて書き込むコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/163
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```hlsl
// Shaders/Ddgi.hlsl
        const float hysteresis = gPush.phase == 0u ? 0.0 :
                                                      saturate(DdgiLoadHysteresis(parameters));
        gStorageTextures[gPush.irradianceTextureIndex][atlasTexel] =
            float4(lerp(current, previous, hysteresis), 1.0);
```
