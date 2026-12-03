---
theme: default
title: "CVar の値を設定するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/519
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|4-7|9-13|15-19}
// Engine/Foundation/Include/Nexus/Foundation/Config/CVar.h
bool Set(T newValue)
{
    if (IsReadOnly())
    {
        return false;
    }

    const T oldValue = Get();
    if (Traits::Equal(oldValue, newValue))
    {
        return true;
    }

    Traits::Store(m_value, newValue);
    if (m_onChange != nullptr)
    {
        m_onChange(*this);
    }
    return true;
}
```

<StepBar :notes="['値を設定し、変わったときだけコールバックを呼ぶ', '読み取り専用なら、false を返して何もしない', '今の値と同じなら、何もせず true を返す', '値を保存し、コールバックがあれば呼ぶ']" />
