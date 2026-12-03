---
theme: default
title: "トリガーで状態を遷移させるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/519
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|4-6|7-10|11-14|16-18}
// Engine/Runtime/Src/GameFlow.cpp
    bool GameFlow::Fire(StringId trigger)
    {
        for (usize i = 0; i < m_transitions.Size(); ++i)
        {
            const Transition& t = m_transitions[i];
            if (t.trigger != trigger)
            {
                continue;
            }
            if (t.from != -1 && t.from != m_current)
            {
                continue;
            }
            // ...
            m_current = t.to;
            // ...
            return true;
        }
        return false;
    }
```

<StepBar :notes="['トリガーに合う最初の遷移で、現在の状態を切り替える', '遷移表を登録順に見ていく', 'トリガーが違う遷移は飛ばす', '遷移元が指定され、現在の状態と違えば飛ばす', '現在の状態を遷移先に変え、true を返す']" />
