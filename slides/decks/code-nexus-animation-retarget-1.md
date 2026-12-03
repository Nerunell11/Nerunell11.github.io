---
theme: default
title: "骨の対応を取って目標ポーズを作るコード"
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

```cpp {all|2-6|7-11|12-15}
// Engine/Animation/Src/Retarget.cpp
            if (srcIndex >= 0 && static_cast<usize>(srcIndex) < sourcePose.Size())
            {
                // Matched: copy the source's local transform (identity retarget is exact).
                outTargetPose[t] = sourcePose[static_cast<usize>(srcIndex)];
            }
            else if (t < target.bindPoseLocal.Size())
            {
                // Unmatched: keep the target's bind pose for this bone.
                outTargetPose[t] = target.bindPoseLocal[t];
            }
            else
            {
                outTargetPose[t] = BoneTransform{};
            }
```

<StepBar :notes="['元ポーズの骨との対応を見て、目標ポーズの各骨を決める', '対応する骨があれば、元のローカル変換をコピーする', '対応がなければ、目標のバインドポーズを使う', 'どちらもなければ、既定値の変換を入れる']" />
