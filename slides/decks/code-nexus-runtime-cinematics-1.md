---
theme: default
title: "区間内のイベントを発火させるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/500
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|4-7|9-12|14-17|19}
// Engine/Runtime/Src/CinematicTimeline.cpp
        for (const CineEventKey& event : m_events)
        {
            if (event.time > end)
            {
                break;
            }

            if (event.time < start)
            {
                continue;
            }

            if (!includeStart && event.time == start)
            {
                continue;
            }

            outFired.Push(event.id);
        }
```

<StepBar :notes="['区間にあるイベントの id を集める', '終了時刻を過ぎたら打ち切る', '開始時刻より前のイベントは飛ばす', '始点を含めない指定なら、始点ちょうどのイベントも飛ばす', '残ったイベントの id を発火リストへ積む']" />
