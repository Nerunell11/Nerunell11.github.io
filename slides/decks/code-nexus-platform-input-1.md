---
theme: default
title: "キーの押下状態を更新するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/348
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-6|8|9-12}
// Engine/Platform/Src/Input.cpp
        const bool wasDown = m_keyDown[index];
        if (wasDown == isDown)
        {
            return;
        }

        m_keyDown[index] = isDown;
        if (isDown)
        {
            m_keyPressed[index] = true;
        }
```

<StepBar :notes="['キーの状態を更新し、押された瞬間のフラグを立てる', '前回と同じ状態なら何もしない', '押下状態を記録する', '押された場合だけ、押された瞬間のフラグを立てる']" />
