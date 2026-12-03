---
theme: default
title: "予測を作り直すコード"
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

```cpp {all|4|5-10}
// Engine/Network/Src/Prediction.cpp
        // Rebuild the prediction from the authoritative state by replaying the inputs the server
        // has not yet acknowledged. If the prediction was correct, this reproduces it exactly.
        m_predicted = authoritative;
        if (m_sim != nullptr)
        {
            for (usize i = 0; i < m_pending.Size(); ++i)
            {
                m_predicted = m_sim(m_predicted, m_pending[i], m_user);
            }
        }
```

<StepBar :notes="['サーバの状態に、未確認の入力を重ねて予測を作り直す', 'サーバから届いた状態を起点にする', '未確認の入力を順に更新関数へ通す']" />
