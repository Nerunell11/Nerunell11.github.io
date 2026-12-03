---
theme: default
title: "アーカイブのヘッダと TOC 1 件分の定義"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/576
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|3-9|10-20|22-23}
// src/runtime/AcpkReader.h
#pragma pack(push, 1)
struct Header {
    uint32_t magic;
    uint32_t version;
    uint32_t flags;
    uint32_t entryCount;
    uint64_t tocOffset;
    uint64_t stringOffset;
};
struct EntryRecord {
    uint64_t pathHash;
    uint32_t pathOffset;
    uint32_t pathLength;
    uint64_t dataOffset;
    uint64_t rawSize;
    uint64_t compressedSize;
    uint16_t algorithm;
    uint16_t reserved;
    uint32_t crc32;
};
#pragma pack(pop)
static_assert(sizeof(Header) == 32);
static_assert(sizeof(EntryRecord) == 48);
```

<StepBar :notes="['ヘッダと TOC 1 件分のレコードを固定サイズで定義する', 'ヘッダ: 件数と TOC や文字列の位置を持つ', 'TOC 1 件: パスのハッシュ、データの位置、サイズなど', 'static_assert でサイズを 32 と 48 に固定する']" />
