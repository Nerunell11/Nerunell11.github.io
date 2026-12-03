---
theme: default
title: "固定ステップを必要な回数だけ実行するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/367
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-4|6-7|8-11}
// Engine/Runtime/Src/FrameScheduler.cpp
        m_fixedAccumulator += dt;
        while (m_fixedAccumulator + kAccumulatorEpsilon >= m_fixedTimestep &&
               m_lastFixedStepCount < kMaxCatchupSteps)
        {
            ExecuteGroup(TickGroup::kFixedUpdate, m_fixedTimestep);
            m_fixedAccumulator -= m_fixedTimestep;
            if (m_fixedAccumulator < kAccumulatorEpsilon)
            {
                m_fixedAccumulator = 0.0f;
            }
            ++m_lastFixedStepCount;
        }
```

<StepBar :notes="['溜めた時間から、固定ステップを必要な回数だけ実行する', '時間を溜め、1ステップ分以上あり上限未満の間は回す', '固定更新を実行し、1ステップ分の時間を引く', '余りがごく小さければ0にする']" />
