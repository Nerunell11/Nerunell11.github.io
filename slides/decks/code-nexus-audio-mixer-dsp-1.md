---
theme: default
title: "パンと音量から左右のゲインを決めるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/272
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|4|5|6-7}
// Engine/Audio/Src/AudioMixer.cpp
    void AudioMixer::UpdateGains(Voice& voice)
    {
        const f32 pan = Clamp(voice.pan, -1.0f, 1.0f);
        const f32 angle = (pan + 1.0f) * (kPi * 0.25f);
        voice.leftGain = std::cos(angle) * voice.volume;
        voice.rightGain = std::sin(angle) * voice.volume;
    }
```

<StepBar :notes="['パンと音量から、ボイスの左右のゲインを更新する', 'パンを -1 から 1 の範囲に制限する', 'パンから角度を求める', '角度の cos と sin に音量を掛けて、左右のゲインにする']" />
