---
theme: default
title: "サイズから 2 段のインデックスを求めるコード"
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

```cpp {all|2|3-4|5|6-9}
// Engine/Foundation/Src/Memory/TLSFAllocator.cpp
first = BitScanReverse64(static_cast<u64>(size));
const usize base = static_cast<usize>(1) << first;
const usize step = first >= kSecondLevelBits ? base >> kSecondLevelBits : 1;
second = static_cast<u32>((size - base) / step);
if (second >= kSecondLevelCount)
{
    second = kSecondLevelCount - 1;
}
```

<StepBar :notes="['サイズから、2 段のインデックスを求める', '最上位ビットの位置を、1 段目にする', '基準値と、2 段目の刻み幅を求める', '基準からの差を刻み幅で割り、2 段目にする', '2 段目が上限を超えたら、最大値に収める']" />
