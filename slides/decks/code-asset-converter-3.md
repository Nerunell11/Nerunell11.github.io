---
theme: default
title: "TGA の属性ビットからアルファの扱いを決めるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/386
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|4-5|7-10|12-14}
// src/core/image/WicIO.cpp
// Bits 0-3 are the attribute bits per pixel. A 32-bit file that declares 0 of them is BGRX:
// the fourth byte carries nothing.
const bool hasAlphaChannel =
    bytesPerPixel == 4 && (descriptor & 0x0F) != 0;
// ...
out[0] = pixel[2];
out[1] = pixel[1];
out[2] = pixel[0];
out[3] = hasAlphaChannel ? pixel[3] : 255;

if (bytesPerPixel == 4 && !hasAlphaChannel && pixel[3] != 255) {
    discardedSomething = true;
}
```

<StepBar :notes="['属性ビットを見て、4 バイト目をアルファとして読むか決める', '属性ビットが 0 でない 32bit だけアルファありとする', 'BGR を並べ替え、アルファなしなら 255 を入れる', 'アルファなしで 4 バイト目が 255 以外なら、捨てたと記録する']" />
