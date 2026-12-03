---
theme: default
title: "フレームの流れを表すデバイスの関数のコード"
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

```cpp {all|2|4-5|7-8}
// Engine/RHI/Include/Nexus/RHI/Device.h
virtual Result<void, RHIError> BeginFrame(ISwapchain& swapchain) = 0;

// Valid between a successful BeginFrame() and EndFrame().
virtual ICommandList& FrameCommandList() = 0;

// Submits the frame command list and presents.
virtual Result<void, RHIError> EndFrame(ISwapchain& swapchain) = 0;
```

<StepBar :notes="['フレームの流れを表す、3 つの仮想関数', 'BeginFrame で、スワップチェーンを受けてフレームを始める', 'BeginFrame と EndFrame の間だけ使える、フレームのコマンドリスト', 'EndFrame で、コマンドリストを提出して表示する']" />
