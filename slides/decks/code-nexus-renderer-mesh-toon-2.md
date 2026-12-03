---
theme: default
title: "輪郭線の頂点を法線方向に膨らませるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 700
aspectRatio: 700/163
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```hlsl
// Shaders/MeshToonOutline.hlsl
    const float4 outlineColor = LoadOutlineColor(matBuf);
    const float3 normalWS = normalize(mul(input.normal, (float3x3)gPush.model));
    float4 world = mul(float4(input.position, 1.0), gPush.model);
    world.xyz += normalWS * outlineColor.w;
```
