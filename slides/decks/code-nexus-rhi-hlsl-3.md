---
theme: default
title: "プッシュ定数を API ごとに書き分けるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 760
aspectRatio: 760/234
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```hlsl {all|2-3|4-5}
// Shaders/Bindless.hlsli
#ifdef __spirv__
#define NX_PUSH_CONSTANTS(Type, name) [[vk::push_constant]] Type name;
#else
#define NX_PUSH_CONSTANTS(Type, name) ConstantBuffer<Type> name : register(b0, space0);
#endif
```

<StepBar :notes="['プッシュ定数の宣言を、API ごとに書き分ける', 'SPIR-V では、vk::push_constant 属性で宣言する', 'それ以外では、ConstantBuffer をレジスタ b0 に置く']" />
