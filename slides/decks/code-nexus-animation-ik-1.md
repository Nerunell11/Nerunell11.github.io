---
theme: default
title: "2 本の骨の IK で中間関節の位置を求めるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 760
aspectRatio: 760/329
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-4|5-7|8-9|10-11}
// Engine/Animation/Src/TwoBoneIk.cpp
            const f32 upperSq = upperLength * upperLength;
            const f32 lowerSq = lowerLength * lowerLength;
            const f32 solveSq = solveDistance * solveDistance;
            const f32 projectedDistance =
                Clamp((upperSq + solveSq - lowerSq) / (2.0f * solveDistance),
                      -upperLength, upperLength);
            const f32 heightSq = Max(upperSq - (projectedDistance * projectedDistance),
                                     0.0f);
            desiredMid = root + (targetDir * projectedDistance) +
                         (bendDir * Sqrt(heightSq));
```

<StepBar :notes="['2 本の骨の長さと目標距離から、中間関節の位置を求める', '骨の長さと目標距離をそれぞれ二乗する', '投影距離を求め、上の骨の長さの範囲に制限する', '高さの二乗を 0 以上に制限する', '根元から目標方向と曲げ方向へ進め、中間の位置を決める']" />
