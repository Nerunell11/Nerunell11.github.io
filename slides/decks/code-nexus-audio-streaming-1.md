---
theme: default
title: "先読みが追いつかないときの処理のコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 700
aspectRatio: 700/367
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-4|6-7|8-10}
// Engine/Audio/Src/AudioMixer.cpp
            const f32* block = nullptr;
            u32 blockFrames = 0;
            if (!pump.PeekBlock(block, blockFrames))
            {
                // 先読みが追いつかない(アンダーラン)。残りは無音のままにして、
                // 終端に達しているならボイスを止める。
                if (pump.IsEnded())
                {
                    voice.active = false;
                }
                return;
            }
```

<StepBar :notes="['先読み済みの連続ブロックを取得する', 'ブロックの取得を試みる', '取得できなければ、残りは無音のままにする', '終端に達していれば、ボイスを停止する']" />
