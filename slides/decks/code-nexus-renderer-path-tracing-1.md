---
theme: default
title: "à-trous の 1 タップ分の重みを求めるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/272
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```hlsl {all|2|3-5|6-8}
// Shaders/DenoiseAtrous.hlsl
            const float kernelWeight = DnB3Kernel(x) * DnB3Kernel(y);
            const float geometryWeight = DnEdgeWeight(
                centerGuide.z, guide.z, centerNormal, DnOctDecode(guide.xy),
                gPush.stepSize, gPush);
            const float diffuseWeight = kernelWeight * geometryWeight * DnLuminanceWeight(
                centerLuminance.x, DnLuminance(diffuse.rgb),
                filteredVariance.x, gPush.luminanceSigma);
```

<StepBar :notes="['à-trous の 1 タップ分の重みを求める', 'x 方向と y 方向のカーネルの重みを掛ける', 'ガイドと法線の差から、幾何の重みを求める', 'カーネルと幾何の重みに輝度の重みを掛け、拡散の重みにする']" />
