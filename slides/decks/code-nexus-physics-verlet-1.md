---
theme: default
title: "粒子を動かして拘束を補正するコード"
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

```cpp {all|2-4|7-13}
// Engine/Physics/Src/VerletSolver.cpp
            const Vec3 velocity = particle.position - particle.prevPosition;
            particle.prevPosition = particle.position;
            particle.position += velocity + m_gravity * dtSq;
        }

        for (u32 iteration = 0; iteration < iterations; ++iteration)
        {
            for (const VerletDistanceConstraint& constraint : m_constraints)
            {
                ProjectDistanceConstraint(constraint);
            }
        }
```

<StepBar :notes="['粒子の位置を進めてから、距離拘束を繰り返し補正する', '前回との位置の差を速度にし、重力を加えて位置を進める', '距離拘束を反復回数だけ順に補正する']" />
