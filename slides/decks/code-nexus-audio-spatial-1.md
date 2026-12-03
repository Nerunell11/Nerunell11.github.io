---
theme: default
title: "距離から音量の減衰を求めるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/272
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-5|7|8}
// Engine/Audio/Src/Spatial3D.cpp
                if (atten.maxDistance <= minDistance)
                {
                    return 0.0f;
                }

                const f32 volume = (atten.maxDistance - distance) / (atten.maxDistance - minDistance);
                return Saturate(volume);
```

<StepBar :notes="['距離に応じた減衰後の音量を返す', '最大距離が最小距離以下なら 0 を返す', '最大距離までの残りの割合を音量にする', '音量を 0 から 1 に制限して返す']" />
