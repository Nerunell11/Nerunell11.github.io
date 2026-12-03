---
theme: default
title: "目標に近づくほど減速する力を求めるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/291
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|3|4-7|9}
// Engine/AI/Src/Steering.cpp
        const f32 distance = Sqrt(distanceSq);
        f32 desiredSpeed = agent.maxSpeed;
        if (slowRadius > 0.0f && distance < slowRadius)
        {
            desiredSpeed = agent.maxSpeed * (distance / slowRadius);
        }

        return SteeringForce(toTarget * (desiredSpeed / distance), agent);
```

<StepBar :notes="['目標へ向かう力を、近づくほど減速して求める', '希望速度を最高速度で始める', '減速半径の内側では距離に比例して下げる', '目標方向へ希望速度を向けた力を返す']" />
