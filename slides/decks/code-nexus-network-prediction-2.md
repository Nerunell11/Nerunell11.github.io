---
theme: default
title: "スナップショットを補間するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 700
aspectRatio: 700/291
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-3|4-5|7-8}
// Engine/Network/Src/Prediction.cpp
                const f32 span = t1 - t0;
                const f32 alpha = span > 0.0f ? (renderTick - t0) / span : 0.0f;
                const PredictedState& a = m_snapshots[i].state;
                const PredictedState& b = m_snapshots[i + 1].state;
                PredictedState out;
                out.position = Lerp(a.position, b.position, alpha);
                out.velocity = Lerp(a.velocity, b.velocity, alpha);
                return out;
```

<StepBar :notes="['前後のスナップショットから、位置と速度を補間する', '区間の長さと描画ティックの位置から割合を出す', '描画ティックを挟む2つの状態を取り出す', '位置と速度を線形補間する']" />
