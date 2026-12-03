---
theme: default
title: "ノードの主軸方向の長さを決めるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 740
aspectRatio: 740/253
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-5|7}
// Engine/Runtime/Src/UiLayout.cpp
            if (node.flexGrow > 0.0f && totalGrow > 0.0f)
            {
                return remainingMain * (node.flexGrow / totalGrow);
            }

            return MainFromSize(MeasureContentSize(nodes, index), parentDirection);
```

<StepBar :notes="['ノードの並べる方向の長さを決める', 'flexGrow があれば、残りの長さを比率で配分する', 'なければ、内容の大きさから求める']" />
