---
theme: default
title: "太陽の影のレイを撃つコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/310
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```hlsl {all|2|3-5|6-7|8-10}
// Shaders/HybridSunShadow.hlsl
    RayQuery<RAY_FLAG_FORCE_OPAQUE | RAY_FLAG_ACCEPT_FIRST_HIT_AND_END_SEARCH> query;
    query.TraceRayInline(gAccelStructs[NonUniformResourceIndex(f.tlasIndex)],
                         RAY_FLAG_FORCE_OPAQUE | RAY_FLAG_ACCEPT_FIRST_HIT_AND_END_SEARCH,
                         kPtMaskShadowCaster, ray);
    while (query.Proceed()) {}
    const bool occluded = query.CommittedStatus() == COMMITTED_TRIANGLE_HIT;
    // A miss has no blocker and therefore no penumbra to blur. Keeping its distance at zero
    // also prevents fully lit regions from paying the maximum spatial kernel cost.
    const float hitDistance = occluded ? query.CommittedRayT() : 0.0;
```

<StepBar :notes="['太陽の影のレイを撃ち、遮られたかと距離を求める', '最初に当たったところで探索を打ち切るレイクエリ', 'シャドウキャスターのマスクで、TLAS にレイを撃つ', '探索を進め、三角形に当たったかで遮蔽を決める', '外れなら距離は 0。当たったときだけ距離を持つ']" />
