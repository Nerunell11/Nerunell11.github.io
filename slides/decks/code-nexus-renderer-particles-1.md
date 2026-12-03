---
theme: default
title: "粒子の板を並べ替える比較関数のコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 760
aspectRatio: 760/424
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|5-9|11-14|15}
// Engine/Renderer/Src/ParticleRenderer.cpp
        std::sort(m_quads.begin(), m_quads.end(),
                  [](const Quad& lhs, const Quad& rhs)
                  {
                      const bool lhsAdditive = lhs.blend == rhi::BlendMode::kAdditive;
                      const bool rhsAdditive = rhs.blend == rhi::BlendMode::kAdditive;
                      if (lhsAdditive != rhsAdditive)
                      {
                          return !lhsAdditive;
                      }
                      if (!lhsAdditive && lhs.viewDepth != rhs.viewDepth)
                      {
                          return lhs.viewDepth > rhs.viewDepth;
                      }
                      return lhs.texture.Index() < rhs.texture.Index();
                  });
```

<StepBar :notes="['粒子の板を、ブレンドと深度で並べ替える', '加算でない板を、加算の板より先にする', '加算でない板どうしは、視線方向の深度が大きい順', '上で決まらなければ、テクスチャの番号順']" />
