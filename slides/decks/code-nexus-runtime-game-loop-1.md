---
theme: default
title: "1 フレームの経過時間を測って body を呼ぶコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/405
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-7|9-13|15}
// Engine/Runtime/Include/Nexus/Runtime/Application.h
            f32 dt = static_cast<f32>(frameTimer.Elapsed().Seconds());
            if (dt > kMaxDeltaSeconds)
            {
                dt = kMaxDeltaSeconds;
            }
            frameTimer.Restart();

            FrameInfo frame;
            frame.dt = dt;
            frame.time = static_cast<f32>(runTimer.Elapsed().Seconds());
            frame.index = m_frameCount;
            frame.smoke = m_config.smokeFrames != 0;

            body(frame);
```

<StepBar :notes="['フレームの経過時間を測り、フレーム情報を作って body を呼ぶ', '経過時間を上限で打ち切り、タイマーを再始動する', '経過時間、起動からの時間、番号、smoke 設定を入れる', 'フレーム情報を渡して body を呼ぶ']" />
