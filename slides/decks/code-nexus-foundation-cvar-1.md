---
theme: default
title: "CVar をグローバルな変数として宣言するコード"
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
// Sandbox/Main.cpp
static nx::CVar<bool> s_showBanner{"sandbox.showBanner", true, "Draw the demo banner text",
                                   nx::CVarFlags::kNone};
```
