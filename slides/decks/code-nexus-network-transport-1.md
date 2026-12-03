---
theme: default
title: "再送のタイムアウトを更新するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/329
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-4|5|6|7-11}
// Engine/Network/Src/Transport/Transport.cpp
        const f32 delta = sampleSeconds - m_smoothedRtt;
        const f32 absDelta = (delta < 0.0f) ? -delta : delta;
        m_smoothedRtt += delta * 0.125f;
        m_rttVariance += (absDelta - m_rttVariance) * 0.25f;
        m_resendTimeout = m_smoothedRtt + MaxF32(0.01f, m_rttVariance * 4.0f);
        const f32 maxTimeout = MaxF32(m_config.resendDelaySeconds, m_config.timeoutSeconds * 0.5f);
        if (m_resendTimeout > maxTimeout)
        {
            m_resendTimeout = maxTimeout;
        }
```

<StepBar :notes="['確認応答までの時間から、再送のタイムアウトを更新する', '標本と平滑化した往復時間の差を出し、往復時間を更新する', '差の大きさで、往復時間のばらつきを更新する', '往復時間とばらつきから、タイムアウトを決める', '上限を超えたら頭打ちにする']" />
