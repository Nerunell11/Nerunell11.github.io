---
theme: default
title: "値を範囲内で量子化するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 700
aspectRatio: 700/234
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|3|4-5|6}
// Engine/Network/Include/Nexus/Network/BitStream.h
            const f64 maxQuantized = MaxQuantizedValue(bits);
            const f32 clamped = Clamp(value, min, max);
            const f64 normalized =
                static_cast<f64>(clamped - min) / static_cast<f64>(max - min);
            f64 rounded = std::floor(normalized * maxQuantized + 0.5);
```

<StepBar :notes="['浮動小数点の値を、範囲と bit 数に合わせて整数にする', '値を範囲内に丸める', '範囲に対する割合に直す', '割合を最大の整数値に掛けて四捨五入する']" />
