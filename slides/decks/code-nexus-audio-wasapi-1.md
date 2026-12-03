---
theme: default
title: "WASAPI の共有ストリームを初期化するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 700
aspectRatio: 700/272
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2|3-8}
// Engine/Audio/Src/Win32/AudioDeviceWasapi.cpp
            constexpr REFERENCE_TIME kBufferDuration = 10000000 / 20; // 50 ms.
            hr = audioClient->Initialize(AUDCLNT_SHAREMODE_SHARED,
                                         AUDCLNT_STREAMFLAGS_EVENTCALLBACK,
                                         kBufferDuration,
                                         0,
                                         &format.Format,
                                         nullptr);
```

<StepBar :notes="['共有モードのストリームを、バッファ長を指定して初期化する', 'バッファ長の定数。コメントは 50 ms', '共有モードとイベント通知のフラグを渡して初期化する']" />
