---
theme: default
title: "フィールド 1 つ分の情報を持つ FieldInfo の定義"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/291
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|4-5|6|7|8}
// Engine/Foundation/Include/Nexus/Foundation/Reflect/TypeInfo.h
struct FieldInfo
{
    const char*     name       = nullptr;
    StringId        nameId     = StringId::kInvalid;
    FieldKind       kind       = FieldKind::kBool;
    usize           offset     = 0;
    const TypeInfo* structType = nullptr;
};
```

<StepBar :notes="['フィールド 1 つ分の情報を持つ構造体', '名前と、その名前の ID', '種類を FieldKind で持つ', '構造体の先頭からのオフセット', '構造体型のフィールドなら、その TypeInfo を指す']" />
