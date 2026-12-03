---
theme: default
title: "パスごとの GPU 時間をミリ秒にするコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/163
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp
// Engine/Renderer/Src/RenderGraph.cpp
            const u64 begin = ticks[2 * i];
            const u64 end   = ticks[2 * i + 1];
            // Unwritten/unavailable slots read back as 0; skip those (report 0 ms).
            const f64 ms = (end > begin) ? (static_cast<f64>(end - begin) * periodNs) / 1.0e6 : 0.0;
```
