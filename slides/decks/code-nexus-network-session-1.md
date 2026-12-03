---
theme: default
title: "スナップショットの送信間隔を管理するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/253
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-3|4-7}
// Engine/Network/Src/Session/NetworkSession.cpp
                m_snapshotAccumulator =
                    deltaDue ? m_snapshotAccumulator - snapshotInterval : 0.0f;
                if (m_snapshotAccumulator < 0.0f || m_snapshotAccumulator >= snapshotInterval)
                {
                    m_snapshotAccumulator = 0.0f;
                }
```

<StepBar :notes="['溜めた時間から、送信ごとの周期分を引いて整える', '差分の送信が必要なときは1周期分を引き、そうでなければ0にする', '負の値や1周期以上に残った値は0に捨てる']" />
