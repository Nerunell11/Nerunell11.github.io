---
theme: default
title: "表示言語とフォールバック言語を設定するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/125
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp
// Sandbox/FrontendDemo.cpp
        m_strings.SetFallbackLanguage(kLanguageEn);
        m_strings.SetLanguage(kLanguageJa);
```
