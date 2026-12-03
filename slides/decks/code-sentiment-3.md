---
theme: default
title: "つままれた NPC の揺れを更新するコード"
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

```cpp {all|2-3|4|5-6}
// src/Graphics/UI/Gameplay/CardUI.cpp
m_pinchAngleVel +=
    (io.MousePos.x - m_prevMousePosForPinch.x) * PINCH_SENSITIVITY;
m_pinchAngle += m_pinchAngleVel;
m_pinchAngleVel *= PINCH_VEL_DAMPING;
m_pinchAngle *= PINCH_ANGLE_DAMPING;
// ...
const float c = std::cos(m_pinchAngle);
const float s = std::sin(m_pinchAngle);
```

<StepBar :notes="['角度と角速度を更新して、NPC を揺らす', 'マウスの横方向の移動量を、角速度に加える', '角速度を角度に足す', '角速度と角度に、それぞれ減衰を掛ける']" />
