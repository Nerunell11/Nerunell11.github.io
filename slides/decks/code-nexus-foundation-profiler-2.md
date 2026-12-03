---
theme: default
title: "名前から統計カウンタへの参照を取るコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/234
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|4|5}
// Engine/Foundation/Include/Nexus/Foundation/Profile/Stats.h
#define NX_STAT_COUNTER_REF(name)                                                           \
    ([]() -> ::nx::StatCounter& {                                                           \
        static ::nx::StatCounter& nxStatCounter = ::nx::FindOrCreateStatCounter(name);      \
        return nxStatCounter;                                                               \
    }())
```

<StepBar :notes="['名前から、統計カウンタへの参照を取るマクロ', 'static な参照に、名前で探した、または作ったカウンタを入れる', '保持した参照をそのまま返す']" />
