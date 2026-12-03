---
theme: default
title: "サーバーのループ定数を定義するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/182
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp
// Server/Src/Main.cpp
    constexpr nx::f64 kSimStepSeconds = 1.0 / 30.0;
    constexpr nx::f64 kMaxCatchupSeconds = 0.25;
    constexpr nx::f64 kMaxSleepSeconds = 0.002;
    constexpr int kMaxDatagramsPerLoop = 64;
    constexpr nx::u64 kSmokeTicks = 120;
```
