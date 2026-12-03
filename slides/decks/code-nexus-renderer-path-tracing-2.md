---
theme: default
title: "最終の反復で色を合成するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/125
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```hlsl
// Shaders/DenoiseAtrous.hlsl
    const float3 outputColor = emission + diffuseAlbedo * diffuse +
                               specularAlbedo * specular;
```
