---
theme: default
title: "パイプラインの重複をなくす作成関数のコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/234
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-4|5-6}
// Engine/RHI/Include/Nexus/RHI/Device.h
// Pipelines are deduplicated through a hash cache (design 03 section 1):
// creating an identical desc returns the same handle with an incremented
// internal refcount; DestroyPipeline releases one reference.
virtual Result<PipelineHandle, RHIError>
CreateGraphicsPipeline(const GraphicsPipelineDesc& desc) = 0;
```

<StepBar :notes="['パイプラインは、ハッシュのキャッシュで重複をなくす', '同じ内容なら同じハンドルを返し、参照カウントを増やす', '作成の関数。内容は GraphicsPipelineDesc で渡す']" />
