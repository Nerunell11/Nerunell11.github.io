---
theme: default
title: "音の聞こえる強さを求めるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/291
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-6|8|9}
// Engine/AI/Src/Perception.cpp
        const f32 distance = Length(listener - sound.position);
        if (distance > sound.maxRadius)
        {
            return false;
        }

        outIntensity = Saturate(sound.loudness * (1.0f - (distance / sound.maxRadius)));
        return outIntensity > 0.0f;
```

<StepBar :notes="['音源までの距離から、聞こえるかと強さを求める', '距離が最大半径を超えたら聞こえない', '音の大きさを距離に応じて減らし、0から1に収める', '強さが0より大きければ聞こえたとする']" />
