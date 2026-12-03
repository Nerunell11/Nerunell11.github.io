---
theme: default
title: "画面を積んでフェードインを始めるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 760
aspectRatio: 760/329
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|5-6|8-10}
// Sandbox/FrontendDemo.cpp
    void FrontendDemo::PushScreen(FrontendScreen screen)
    {
        nx::ScreenCallbacks callbacks;
        m_screens.Push(ScreenId(screen), callbacks);
        ++m_screenChanges;

        // Every screen entry fades in; the tween is what actually drives the alpha the
        // renderer reads, rather than an ad-hoc timer in the update loop.
        m_fade.Start(0.0f, 1.0f, 0.35f);
    }
```

<StepBar :notes="['画面を積み、フェードインを始める', '画面を積み、画面変更の回数を数える', '透明度を0から1へ、0.35秒かけて動かす']" />
