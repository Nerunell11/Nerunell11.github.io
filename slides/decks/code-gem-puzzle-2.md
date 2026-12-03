---
theme: default
title: "対戦モードの 2 人分のメンバーと Stage の受け渡しのコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/348
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-7|10-12}
// src/scene/VsMode.h
std::unique_ptr<VsModeBlock>   m_Block1;
std::unique_ptr<VsModeBlock>   m_Block2;
std::unique_ptr<VsModeCarrier> m_Carrier1;
std::unique_ptr<VsModeCarrier> m_Carrier2;
std::unique_ptr<VsModeStage>   m_Stage1;
std::unique_ptr<VsModeStage>   m_Stage2;

// src/scene/VsMode.cpp
m_Carrier1->SetStage(m_Stage1.get());
// ...
m_Carrier2->SetStage(m_Stage2.get());
```

<StepBar :notes="['2 人分のオブジェクトを持ち、Carrier に Stage を渡す', 'Block、Carrier、Stage を 1 と 2 でそれぞれ持つ', 'Carrier1 と Carrier2 に、それぞれの Stage を渡す']" />
