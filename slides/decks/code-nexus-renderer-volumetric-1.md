---
theme: default
title: "1 つの光から届く光量を求めるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/291
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```hlsl {all|2-5|6|7-8|9}
// Shaders/Volumetric.hlsl
            const float coneCosine = dot(coneDirection, directionOuter.xyz);
            const float coneT = saturate((coneCosine - directionOuter.w) /
                                         max(colorInner.w - directionOuter.w, 1.0e-6));
            const float cone = coneT * coneT * (3.0 - 2.0 * coneT);
            const float attenuation = DistanceAttenuation(distanceToLight, positionRange.w);
            const float phase = HenyeyGreenstein(dot(directionOuter.xyz, -rayDirection),
                                                 medium.y);
            incident += colorInner.rgb * (cone * attenuation * phase);
```

<StepBar :notes="['マーチの 1 ステップで、1 つの光から届く光量を足す', 'コーンの角度から、滑らかな減衰 cone を求める', '光までの距離による減衰を求める', 'Henyey-Greenstein の位相関数を求める', 'cone、減衰、位相を掛けて、光の色を incident に足す']" />
