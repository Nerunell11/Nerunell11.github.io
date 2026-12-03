---
theme: default
title: "出荷ビルドで計測マクロを消すコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/291
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-6|7-9}
// Engine/Foundation/Include/Nexus/Foundation/Profile/Profiler.h
#if NX_BUILD_SHIPPING
    #define NX_PROFILE_SCOPE(name) ((void)0)
    #define NX_PROFILE_FUNCTION() ((void)0)
    #define NX_PROFILE_FRAME_BEGIN() ((void)0)
    #define NX_PROFILE_FRAME_END() ((void)0)
#else
    #define NX_PROFILE_SCOPE(name)                                                              \
        ::nx::ProfileScope NX_PROFILE_CONCAT(nxProfileScope_, __LINE__)(name)
```

<StepBar :notes="['ビルドの種類で、計測用マクロの中身を切り替える', '出荷ビルドでは、マクロを ((void)0) に置き換える', 'それ以外では、スコープごとに ProfileScope の変数を作る']" />
