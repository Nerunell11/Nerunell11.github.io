---
title: TriGear
period: 2026.04 - 2026.07
category: チーム制作（10人）
role: メインプログラマー
tech: ["Unity", "C#"]
summary: |-
  剣・盾・弓を切り替えて戦う、三人称視点の3Dアクション。
  武器をまたいでコンボをつなぎ、ステージ最奥のボスを目指します。
cover: /images/works/trigear-title.webp
order: 35
links: []
---

## 概要

剣・盾・弓の3種類の武器をその場で切り替えながら戦う、三人称視点の3Dアクションです。雑魚敵を倒しながら進み、ステージの最奥にいるボスの撃破を目指します。ロックオン、コンボ、ガード、回避、カウンター、必殺攻撃があります。

<video src="/images/works/trigear-play.mp4#t=0.1" poster="/images/works/trigear-play.webp" controls loop muted playsinline preload="metadata" width="1280" height="720"></video>

戦闘全体の流れです。

```mermaid
flowchart TD
    A["入力<br/>剣・盾・弓"] --> B["PlayerAttack<br/>武器とコンボ段を決める"]
    B --> C{"攻撃の種類"}
    C -->|"剣・盾"| D["アニメーションの<br/>ヒット窓で判定"]
    C -->|"弓"| E["矢を生成"]
    D --> F["ダメージ"]
    E --> F
    F --> G{"相手"}
    G -->|"通常の敵"| H["怯み・撃破"]
    G -->|"ボス"| I["怯み・撃破<br/>次の行動を抽選"]
```

## 担当：メインプログラマー

### 3つの武器をまたぐコンボ

同じ武器を続けて押すと1段目から3段目へつながり、コンボの途中で別の武器に持ち替えると、武器の組み合わせごとの専用の攻撃に派生します。武器ごとの攻撃データと、武器間の派生のデータは分けて持っています。

攻撃の入力を受けて、派生かコンボの何段目かを決めている部分です。

<iframe class="code-step" style="aspect-ratio: 700 / 690" src="/slides/code-trigear-1/index.html" loading="lazy" title="Assets/Script/Player/PlayerAttack.cs のコード"></iframe>

剣と盾の当たり判定は、アニメーションのうち攻撃が当たってよい区間だけで行い、同じ相手に同じ攻撃が二重に当たらないようにしています。

### 敵とボスで共有する状態マシン

状態マシンは「入る・毎フレーム・出る」の3つだけを持つ軽い作りにして、通常の敵とボスで同じものを使っています。

```mermaid
classDiagram
    IState <|.. EnemyIdleState
    IState <|.. EnemyChaseState
    IState <|.. EnemyAttackState
    IState <|.. BossAttackState
    StateMachine --> IState : 現在の状態
    EnemyController --> StateMachine
    BossController --> StateMachine
```

通常の敵は「待機 → 追跡 → 攻撃」を繰り返し、攻撃を受けると怯み、体力がなくなると撃破されます。追跡中に、探知範囲から外れたか、攻撃範囲に入ったかを見ている部分です。

<iframe class="code-step" style="aspect-ratio: 680 / 443" src="/slides/code-trigear-2/index.html" loading="lazy" title="Assets/Script/Enemy/States/EnemyChaseState.cs のコード"></iframe>

### ボスの行動の抽選

ボスは、プレイヤーとの距離が近い・中くらい・遠いかで候補の行動を絞り、設定した重みで次の行動を抽選します。攻撃はそれぞれ独立した部品になっていて、予兆、当たり判定、演出、次に使えるまでの待ち時間を、その部品の中で管理しています。

## 判断と振り返り

- **自分で決めたこと**: 状態マシンを軽い作りにして、通常の敵とボスで共用したのは自分の判断です。武器ごとの攻撃データと、武器をまたぐ派生のデータを分けて持つ形も自分で決めました。
- **改善の結果**: 状態マシンを共用したことで、新しい雑魚敵やボスを作るのが楽になりました。
- **プランナーとの進め方**: 実装は、プランナーが触って調整しやすい形を優先しています。
- **反省点**: 攻撃の手触りやカメラワークに、もっとこだわりたかったです。
