---
theme: default
title: "縮小の前後でリニア変換とアルファを扱うコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/405
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|6-9|12-15}
// src/core/image/TextureConverter.cpp
FloatPixel ReadPremultiplied(const ImageData& image, uint32_t x, uint32_t y, bool srgb) {
    const size_t at = (static_cast<size_t>(y) * image.width + x) * 4;
    const double alpha = static_cast<double>(image.pixels[at + 3]) / 255.0;
    const auto colour = [&](size_t channel) {
        const double encoded = static_cast<double>(image.pixels[at + channel]) / 255.0;
        return (srgb ? SrgbToLinear(encoded) : encoded) * alpha;
    };
    return FloatPixel{colour(0), colour(1), colour(2), alpha};
}
// ... Lanczos フィルタ処理 ...
const auto straight = [&](double premultiplied) {
    const double linear = std::clamp(premultiplied * inverseAlpha, 0.0, 1.0);
    return ToByte(srgb ? LinearToSrgb(linear) : linear);
};
```

<StepBar :notes="['縮小の前後で、リニア変換とアルファの乗除を行う', '縮小前: リニアへ変換してアルファを掛けて返す', '縮小後: アルファで割り戻し、元の色空間へ戻す']" />
