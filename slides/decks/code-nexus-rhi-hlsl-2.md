---
theme: default
title: "バインドレスのリソース宣言のコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/144
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```hlsl
// Shaders/Bindless.hlsli
[[vk::binding(0, 0)]] Texture2D        gTextures[] : register(t0, space0);
[[vk::binding(1, 0)]] SamplerState     gSampler    : register(s0, space0);
[[vk::binding(2, 0)]] ByteAddressBuffer gBuffers[] : register(t0, space1);
```
