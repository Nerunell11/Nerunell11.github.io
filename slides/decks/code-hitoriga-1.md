---
theme: default
title: "出現の保証と重み付き抽選のコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/652
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```csharp {all|3-12|14-17|19-24}
// Assets/_Project/Scripts/Runtime/Map/MapLottery.cs
// 注②: 残りのマップ全部で出しても足りるかぎりは確率に任せ、ぎりぎりになったら固定で入れる
RoomKind guaranteed = _config.GuaranteedKind;
if (mapNumber <= _config.GuaranteedByMap && GuaranteedShown < _config.GuaranteedCount)
{
    int mapsLeft = _config.GuaranteedByMap - mapNumber + 1;
    if (_config.GuaranteedCount - GuaranteedShown >= mapsLeft)
    {
        result.Add(guaranteed);
        _candidates.Remove(guaranteed);
    }
}

while (result.Count < _config.ChoiceCount && _candidates.Count > 0)
{
    RoomKind picked = PickWeighted(mapNumber);
    _candidates.Remove(picked);

    if (picked == RoomKind.Boss)
    {
        result.Clear();
        result.Add(RoomKind.Boss);
        break;
    }

    result.Add(picked);
    // ...
}
```

<StepBar :notes="['保証する部屋を差し込み、重み付き抽選で候補を埋める', '残りのマップ数に余裕がなくなったら、保証の部屋を固定で入れる', '選ぶ数に達するまで、重み付きで 1 つ選んで候補から外す', 'Boss が選ばれたら、それだけを残して抽選を終える']" />
