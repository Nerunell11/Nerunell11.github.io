---
theme: default
title: "散乱光と透過率をステップごとに更新するコード"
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
// Shaders/Volumetric.hlsl
        scattering += transmittance * incident * (medium.x * stepLength);
        transmittance *= exp(-medium.x * stepLength);
```
