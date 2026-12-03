---
theme: default
title: "Assets/Script/Enemy/States/EnemyChaseState.cs のコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/443
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```csharp {all|2-3|5-10|12-17}
// Assets/Script/Enemy/States/EnemyChaseState.cs
var offset = targetPos - _owner.transform.position;
var distSqr = offset.sqrMagnitude;

// 探知範囲外に出たら Idle へ戻る
if (distSqr > detectionRangeSqr)
{
    _owner.StateMachine.ChangeState(_owner.IdleState);
    return;
}

// 攻撃範囲内かつクールダウン完了で Attack へ
if (distSqr <= attackRangeSqr && _owner.CanAttack)
{
    _owner.StateMachine.ChangeState(_owner.AttackState);
    return;
}
```

<StepBar :notes="['追跡中に、相手との距離で次の状態を決める', '相手までの距離を、2乗のまま求める', '探知範囲の外に出たら、待機へ戻る', '攻撃範囲に入り、クールダウンが済んでいたら、攻撃へ移る']" />
