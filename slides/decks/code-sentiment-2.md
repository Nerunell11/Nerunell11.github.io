---
theme: default
title: "斜線ストライプの効果範囲を描くシェーダーのコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 700
aspectRatio: 700/253
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```hlsl {all|2-3|6-7}
// ワールド座標から斜線ストライプを作り、位相をずらして流す
float stripeValue = (i.worldPos.x + i.worldPos.z) / stripeWidth + stripePhase;
float pattern     = frac(stripeValue);

// 境界を柔らかくしてジャギーを消す
float edge  = abs(pattern - 0.5f) * 4.0f;
float alpha = 1.0f - smoothstep(0.3f, 0.5f, edge);
```

<StepBar :notes="['斜線のストライプを作り、境界を柔らかくする', 'X と Z から斜線を作り、位相で流す', '境界を smoothstep で柔らかくし、ジャギーを消す']" />
