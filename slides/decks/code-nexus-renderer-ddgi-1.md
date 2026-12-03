---
theme: default
title: "プローブの補間の重みを求めるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/367
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```hlsl {all|3-7|8|10-12}
// Shaders/DdgiCommon.hlsli
        float visibility = 1.0;
        if (distanceToProbe > moments.x)
        {
            const float variance = max(moments.y - moments.x * moments.x, 1.0e-4);
            const float difference = distanceToProbe - moments.x;
            visibility = variance / (variance + difference * difference);
            visibility = pow(saturate(visibility), max(visibilitySharpness / 16.0, 1.0));
        }

        const float3 trilinear = lerp(1.0 - alpha, alpha, float3(bit));
        const float weight = max(trilinear.x * trilinear.y * trilinear.z * visibility,
                                 1.0e-6);
```

<StepBar :notes="['プローブの重みを、トリリニアと可視性の積で決める', '距離が平均より遠いときだけ、分散から可視性を求める', '可視性を、visibilitySharpness から決めた指数で累乗する', 'トリリニアの重みと可視性を掛けて、重みにする']" />
