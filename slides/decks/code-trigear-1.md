---
theme: default
title: "Assets/Script/Player/PlayerAttack.cs のコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 700
aspectRatio: 700/690
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```csharp {all|4-11|16-20|22-23|25-28}
// Assets/Script/Player/PlayerAttack.cs
private void ProcessWeaponAttackInput(bool grounded, float now)
{
    if (!TryGetPressedWeaponType(out var weapon))
        return;

    if (_groundComboJustEnded || _groundComboEndCooldownTimer > 0f)
        return;

    if (!grounded)
        return;

    _weaponChange?.SetEquipped(weapon);
    // ...

    if (TryProcessWeaponPairGroundTransition(weapon, now, logPrefix))
    {
        // ...
        return;
    }

    if (now - _animComboState.GetLastGroundAttackTime(weapon) > comboResetDelay)
        _animComboState.ResetGroundComboIndex(weapon);

    var gIdx = _animComboState.GetGroundComboIndex(weapon);
    var stage = gIdx + 1;
    PlayGroundAttackAnimation(stage);
    _animComboState.SetGroundComboIndex(weapon, (gIdx + 1) % 3);
    // ...
}
```

<StepBar :notes="['攻撃の入力から、派生かコンボの何段目かを決める', '入力がない・コンボ直後・空中のときは何もしない', '別の武器への持ち替えなら、組み合わせ専用の攻撃に派生する', '前の攻撃から時間が空いていたら、1段目に戻す', 'いまの段の攻撃を出し、次の段へ進める（3段で一巡）']" />
