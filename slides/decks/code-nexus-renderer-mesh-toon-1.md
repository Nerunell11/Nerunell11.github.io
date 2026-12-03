---
theme: default
title: "トゥーンの明るさを段階に量子化するコード"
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

```hlsl {all|4|5|6}
// Shaders/MeshToon.hlsl
float3 QuantizeToonBand(float d, float3 shadowColor, float stepCount)
{
    const float steps = max(stepCount, 2.0);
    const float band = saturate(floor(d * steps) / (steps - 1.0));
    return lerp(shadowColor, float3(1.0, 1.0, 1.0), band);
}
```

<StepBar :notes="['明るさを段階に量子化し、色を返す', '段数は最低でも 2', '明るさに段数を掛けて切り捨て、0 から 1 の band にする', '影色と白を band で補間する']" />
