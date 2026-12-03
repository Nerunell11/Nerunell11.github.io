---
theme: default
title: "ソフトウェアアダプタ要求時のバックエンドを決めるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/310
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-4|6-9}
// Engine/Runtime/Src/Application.cpp
if (softwareAdapterRequested)
{
    config.allowSoftwareAdapter = true;
    // ...
    if (!explicitBackend)
    {
        config.backend = rhi::Backend::kD3D12;
    }
}
```

<StepBar :notes="['ソフトウェアアダプタが要求されたときの設定', 'ソフトウェアアダプタを許可する', 'バックエンドが明示されていなければ、D3D12 にする']" />
