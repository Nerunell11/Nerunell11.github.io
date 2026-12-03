---
theme: default
title: "衝突の衝撃を求めて適用するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/253
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-3|4-6|7}
// Engine/Physics/Src/PhysicsWorld3D.cpp
                    const f32 restitution = Max(a->def.restitution, b->def.restitution);
                    const f32 j = -(1.0f + restitution) * velAlongNormal / invMassSum;
                    const Vec3 impulse = contact.normal * j;
                    ApplyImpulseToBody(*a, -impulse, ra);
                    ApplyImpulseToBody(*b, impulse, rb);
                    contact.normalImpulse += j;
```

<StepBar :notes="['反発係数から衝撃量を求め、両方の剛体に与える', '2つの剛体のうち大きいほうの反発係数で衝撃量を出す', '衝撃を法線方向に作り、両方の剛体へ逆向きに与える', '衝撃量を接触に積算する']" />
