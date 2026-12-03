---
theme: default
title: "行動の点数を求めるコード"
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

```cpp {all|2|6-9|10-11|13}
// Engine/AI/Src/UtilityAi.cpp
        f32 score = m_actions[actionIndex].weight;
        for (usize i = 0; i < m_considerations.Size(); ++i)
        {
            const Consideration& c = m_considerations[i];
            if (c.actionIndex != actionIndex)
            {
                continue;
            }
            const f32 x = c.input != nullptr ? c.input(bb, c.user) : 0.0f;
            score *= EvaluateUtilityCurve(c.curve, x);
        }
        return score;
```

<StepBar :notes="['行動の点数を、重みに評価値を掛けて求める', '行動の重みを点数の初期値にする', '別の行動の評価項目は飛ばす', '入力から評価値を出し、点数に掛ける', '点数を返す']" />
