---
theme: default
title: "Function が本体を中に置けるかを決めるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/234
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|4|5|6}
// Engine/Foundation/Include/Nexus/Foundation/Containers/Function.h
template <typename Callable>
static constexpr bool kFitsInline =
    sizeof(Callable) <= kFunctionInlineCapacity &&
    alignof(Callable) <= kInlineAlignment &&
    (kInlineAlignment % alignof(Callable)) == 0;
```

<StepBar :notes="['コンパイル時に、本体を中に置けるかを決める', 'サイズが、中の領域に収まる', 'アラインが、中のアライン以下である', '中のアラインが、割り切れる値である']" />
