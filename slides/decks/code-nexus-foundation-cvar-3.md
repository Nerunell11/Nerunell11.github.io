---
theme: default
title: "コマンドライン引数を名前と値に分けるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/310
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2|3-7|9-10}
// Engine/Foundation/Src/Config/CVar.cpp
StringView  option(argument + 1);
const usize equals = option.FindChar('=');
if (equals == StringView::kNpos || equals == 0u)
{
    continue;
}

const StringView name  = option.Substr(0, equals);
const StringView value = option.Substr(equals + 1u);
```

<StepBar :notes="['コマンドラインの引数を、名前と値に分ける', '引数から先頭の 1 文字を除いた部分を取り出す', '= がない、または名前が空の引数は飛ばす', '= の前を名前、後ろを値として切り出す']" />
