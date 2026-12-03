---
theme: default
title: "一度抽選した候補を使い回すコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/652
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```csharp {all|4-7|9-14|19-26}
// Assets/_Project/Scripts/Runtime/Map/MapRoute.cs
public static IReadOnlyList<RoomKind> NextChoices()
{
    if (!IsRunning || IsLastMap)
    {
        return System.Array.Empty<RoomKind>();
    }

    if (_choices == null)
    {
        _choices = _lottery.Draw(CurrentMap + 1);
    }

    return _choices;
}

public static bool Enter(RoomKind kind)
{
    if (_choices == null || !_choices.Contains(kind))
    {
        // ...
        return false;
    }

    _choices = null;
    CurrentMap++;
    // ...
}
```

<StepBar :notes="['候補は一度だけ抽選し、部屋に入ったら破棄する', '進行中でない、または最後のマップなら空を返す', 'まだ抽選していないときだけ抽選し、同じ候補を返す', '候補にない部屋は拒否し、入れたら次のマップへ進む']" />
