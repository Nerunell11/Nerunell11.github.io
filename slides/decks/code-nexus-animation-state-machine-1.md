---
theme: default
title: "遷移中の 2 つのクリップを補間するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 700
aspectRatio: 700/329
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-5|7-10|11}
// Engine/Animation/Src/AnimationStateMachine.cpp
        const f32 blendDuration = Max(m_activeTransition.blendDuration, 0.0f);
        const f32 weight = (blendDuration <= 0.0f)
                               ? 1.0f
                               : Saturate(m_transitionTime / blendDuration);

        Pose fromPose;
        Pose toPose;
        SampleStateClip(fromState, m_fromTime, fromPose);
        SampleStateClip(toState, m_toTime, toPose);
        BlendPoses(fromPose, toPose, weight, outPose);
```

<StepBar :notes="['遷移中の 2 つのクリップを重みで補間して出力する', 'ブレンド時間が 0 以下なら重み 1、それ以外は経過時間との比', '遷移元と遷移先のクリップを、それぞれの時間でサンプリングする', '2 つのポーズを重みでブレンドして出力ポーズにする']" />
