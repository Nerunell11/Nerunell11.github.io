---
theme: default
title: "JPEG と EXR のデコード関数を宣言するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/367
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-6|8-12|13}
// Engine/Resource/Include/Nexus/Resource/Image.h
    // Baseline sequential DCT JPEG (JFIF/Exif): 8-bit huffman, grayscale or YCbCr,
    // 4:4:4 / 4:2:2 / 4:2:0 chroma subsampling, restart markers. Progressive,
    // arithmetic-coded, and 12-bit files are rejected with kUnsupportedFormat.
    // Output is RGBA8 (alpha = 255), same contract as DecodePng.
    Result<Image, ImageError> DecodeJpeg(const void* data, usize size, IAllocator& allocator);

    // OpenEXR subset: single-part scanline images, increasing line order,
    // NONE/ZIPS/ZIP/PIZ/DWAA/DWAB compression, half or float R/G/B or Y-only grayscale
    // (A optional, defaults to 1). Covers the HDRI environment maps and Poly Haven
    // texture EXRs (roughness/metallic/normal); tiled/deep/multi-part files are rejected.
    Result<ImageF, ImageError> DecodeExr(const void* data, usize size, IAllocator& allocator);
    void FreeImage(ImageF& image);
```

<StepBar :notes="['JPEG と EXR をデコードする関数の宣言', 'ベースライン JPEG を RGBA8 にデコードする。非対応形式は拒否する', 'EXR の一部形式をデコードする。タイルなどは拒否する', 'EXR 画像を解放する']" />
