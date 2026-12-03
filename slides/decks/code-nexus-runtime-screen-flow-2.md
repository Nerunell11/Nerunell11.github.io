---
theme: default
title: "画面を外すコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 720
aspectRatio: 720/424
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|4-7|9-13|15}
// Engine/Runtime/Src/ScreenStack.cpp
    void ScreenStack::Pop()
    {
        if (m_stack.IsEmpty())
        {
            return;
        }

        const ScreenCallbacks callbacks = m_stack[m_stack.Size() - 1u].callbacks;
        if (callbacks.onExit != nullptr)
        {
            callbacks.onExit(callbacks.user);
        }

        m_stack.Pop();
    }
```

<StepBar :notes="['一番上の画面の出る処理を呼んでから、画面を外す', 'スタックが空なら何もしない', '一番上の画面に onExit があれば呼ぶ', '画面をスタックから外す']" />
