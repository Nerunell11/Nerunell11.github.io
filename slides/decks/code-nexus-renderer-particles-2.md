---
theme: default
title: "粒子の速度と位置を更新するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/253
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2|5|6|7}
// Engine/Renderer/Src/ParticleSystem.cpp
        const f32 dragFactor = Max(0.0f, 1.0f - m_desc.drag * dt);
        for (Particle& particle : m_particles)
        {
            particle.velocity += m_desc.acceleration * dt;
            particle.velocity *= dragFactor;
            particle.position += particle.velocity * dt;
```

<StepBar :notes="['全粒子の速度と位置を dt 分だけ進める', '抵抗の係数を求める。下限は 0', '加速度を速度に足す', '抵抗の係数を速度に掛ける', '速度を位置に足す']" />
