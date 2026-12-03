---
theme: default
title: "シーンの色に露出とトーンマップをかけるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/310
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```hlsl {all|2|4-8|10}
// Shaders/PostComposite.hlsl
    float3 color = SampleScene(uv) * exposure;

    if (gPush.gainMapIndex != kInvalidIndex && gPush.gainMapWidth > 0u && gPush.gainMapHeight > 0u)
    {
        const float logLuminance = log2(max(Luminance(color), 1.0e-5));
        color *= exp2(BilateralGain(uv, logLuminance));
    }
    // ...
    color = AcesFilm(SanitizeHdr(color));
```

<StepBar :notes="['シーンの色を、露出、ゲインマップ、ACES の順に処理する', 'シーンの色に露出を掛ける', 'ゲインマップがあれば、輝度に応じたゲインを掛ける', 'SanitizeHdr で有限の値に丸めてから、ACES の曲線に通す']" />
