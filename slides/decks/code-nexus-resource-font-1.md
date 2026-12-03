---
theme: default
title: "フォントの読み込みとグリフ問い合わせを宣言するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/443
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-7|9-14|17}
// Engine/Resource/Include/Nexus/Resource/Font.h
    // The caller owns the font bytes and must keep them alive for this face.
    struct FontFace
    {
        const void* data = nullptr;
        usize size = 0;
        u32 faceIndex = 0;

        bool HasGlyph(u32 codepoint) const;
        Result<FontGlyphMetrics, FontError> GetGlyphMetrics(u32 codepoint, f32 pixelHeight,
                                                           IAllocator& allocator) const;
        Result<void, FontError> RasterizeGlyph(u32 codepoint, f32 pixelHeight, u8* dest,
                                               usize destStride, IAllocator& allocator) const;
        Result<FontVerticalMetrics, FontError> GetVerticalMetrics(f32 pixelHeight) const;
    };

    Result<FontFace, FontError> LoadFontFace(const void* data, usize size, u32 faceIndex);
```

<StepBar :notes="['フォントを表す構造体と、その読み込み関数', 'バイト列は呼び出し側が所有する。データ、サイズ、面番号を持つ', 'グリフの有無、寸法、ラスタライズ、縦方向の寸法を問い合わせる', 'バイト列から FontFace を読み込む']" />
