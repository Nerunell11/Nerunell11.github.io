---
theme: default
title: "バックエンドごとにデバイスを作るコード"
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

```cpp {all|4-5|6-7}
// Engine/RHI/Src/RHI.cpp
switch (backend)
{
case Backend::kVulkan:
    return CreateVulkanDevice(desc);
case Backend::kD3D12:
    return CreateD3D12Device(desc);
}
```

<StepBar :notes="['選ばれたバックエンドの生成関数を呼ぶ', 'Vulkan なら CreateVulkanDevice を呼ぶ', 'D3D12 なら CreateD3D12Device を呼ぶ']" />
