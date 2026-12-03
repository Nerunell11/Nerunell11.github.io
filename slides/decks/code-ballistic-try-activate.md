---
theme: default
title: "ULT を発動してよい状態かを確かめる"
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

```csharp {all|4-5|11-12|14-15}
// Assets/Scripts/UltimateController.cs
public bool TryActivate()
{
    if (!CharacterNetSync.IsControlledHere(gameObject))
        return false;

    UltimateAction ultimate = Ultimate;
    if (ultimate == null)
        return false;

    if (_health != null && _health.IsDead)
        return false;

    if (_gameManager != null && _gameManager.IsGameplayLocked)
        return false;

    if (ultimate.TryHandlePress(_shot))
        return true;

    // ...
}
```

<StepBar :notes="['発動の前に、3つの状態を上から順に確かめる', '操作しているのが自分の端末か', '倒れていないか', 'ゴール演出中でないか']" />
