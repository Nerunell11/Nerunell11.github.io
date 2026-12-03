---
theme: default
title: "加算ポーズを基準ポーズとの差分で重ねるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/405
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-3|4-6|7-10|12-15}
// Engine/Animation/Src/PoseBlend.cpp
            const Vec3 translationDelta =
                (additiveTransform.translation - referenceTransform.translation) * t;
            const Quat rotationDelta =
                Normalize(Inverse(referenceTransform.rotation) * additiveTransform.rotation);
            const Quat weightedRotationDelta = Slerp(Quat::kIdentity, rotationDelta, t);
            const Vec3 scaleDelta =
                Lerp(Vec3::kOne, SafeScaleRatio(additiveTransform.scale,
                                                referenceTransform.scale),
                     t);

            BoneTransform result;
            result.translation = baseTransform.translation + translationDelta;
            result.rotation = Normalize(baseTransform.rotation * weightedRotationDelta);
            result.scale = baseTransform.scale * scaleDelta;
```

<StepBar :notes="['加算ポーズと基準ポーズの差分を重みで弱め、土台のポーズに足す', '移動の差分を求め、重みを掛ける', '回転の差分を求め、重みの分だけ Slerp で補間する', 'スケールの比を求め、重みの分だけ Lerp で補間する', '土台の移動、回転、スケールに差分を適用して結果にする']" />
