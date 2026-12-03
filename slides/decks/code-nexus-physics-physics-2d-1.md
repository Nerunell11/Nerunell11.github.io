---
theme: default
title: "剛体の速度を更新するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/234
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2|3|4|5-6}
// Engine/Physics/Src/PhysicsWorld2D.cpp
                body.def.linearVelocity += (gravity * body.def.gravityScale + body.force * body.invMass) * dt;
                body.def.angularVelocity += body.torque * body.invInertia * dt;
                body.def.linearVelocity *= Max(0.0f, 1.0f - body.def.linearDamping * dt);
                body.force = Vec2::kZero;
                body.torque = 0.0f;
```

<StepBar :notes="['重力、力、ダンピングから剛体の速度を更新する', '重力と力から線形速度を更新する', 'トルクから角速度を更新する', 'ダンピングで線形速度を減らす', '力とトルクを0に戻す']" />
