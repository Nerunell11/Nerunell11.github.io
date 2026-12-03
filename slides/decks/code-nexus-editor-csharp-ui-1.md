---
theme: default
title: "C# UI の描画コマンドを定義するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/500
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```csharp {all|2-5|6-7|9-14|16-19}
// Editor/Managed/Nexus.UI/Types.cs
public enum DrawCommandKind : uint
{
    Rect, RoundedRect, Line, Image, Text, PushClip, PopClip
}
[StructLayout(LayoutKind.Sequential)]
public struct DrawCommand
{
    public DrawCommandKind Kind;
    public uint Color;
    public float X;
    public float Y;
    public float W;
    public float H;
    public float Param;
    public int TextOffset;
    public int TextLength;
    public uint Reserved;
    public ulong TextureId;
}
```

<StepBar :notes="['C# 側が作る描画コマンドの種類と、1 件分の構造体', '種類は矩形、角丸矩形、線、画像、テキスト、クリップの出し入れ', 'フィールドを宣言順に並べる構造体', '種類、色、位置と大きさ', 'テキストのオフセットと長さ、予約枠、テクスチャ ID']" />
