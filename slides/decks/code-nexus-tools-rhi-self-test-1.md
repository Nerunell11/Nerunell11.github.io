---
theme: default
title: "RHI 自己検査の合否を集約するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/125
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp
// Tools/RhiSelfTest/Main.cpp
    const bool passed = bindlessBufferReuse && storageWrite && storageSample && volume &&
                        volumeValidation && bgraReadback && patchRegion;
```
