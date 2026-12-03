---
theme: default
title: "レンダーグラフの最小の使い方のコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/291
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2|3-6|7-8|9}
// Engine/Renderer/Include/Nexus/Renderer/RenderGraph.h
//   graph.Reset();
//   graph.AddPass(
//       "Scene",
//       [&](nx::RenderGraph::PassBuilder& b)
//       { b.WriteBackbuffer(nx::rhi::LoadOp::kClear, clearColor); },
//       [&](nx::RenderGraph::PassContext& ctx)
//       { ctx.cmd.SetPipeline(...); ctx.cmd.Draw(...); });
//   graph.Execute(*swapchain);
```

<StepBar :notes="['レンダーグラフの最小の使い方 (ヘッダのコメント)', 'グラフをリセットする', 'Scene パスを追加し、バックバッファへクリアして書くと宣言する', '実行側で、パイプラインを設定して描画する', 'スワップチェーンを渡して、グラフを実行する']" />
