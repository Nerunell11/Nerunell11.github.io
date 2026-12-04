---
title: Ballistic
period: 2026.08 - 現在
category: チーム制作（10人）
role: スキル・ULT、ネットワーク
tech: ["Unity", "C#", "Netcode for GameObjects"]
summary: |-
  3対3のサッカーと三人称シューターを組み合わせた対戦ゲーム。
  最大6人のオンライン対戦に対応しています。
cover: /images/works/ballistic-key.webp
order: 32
ongoing: true
links: []
---

## 概要

3対3のサッカーと三人称シューターを組み合わせた対戦ゲームです。撃って相手を倒すだけでなく、ボールを撃って押し出し、ゴールを狙います。キャラクターごとにスキルと、溜めて使う必殺技（ULT）があります。オフラインの AI 戦と、最大6人のオンライン対戦があります。

オンライン対戦が始まるまでの流れです。

```mermaid
flowchart TD
    A["部屋を作成・参加"] -->|"Relay"| B["セッションに接続"]
    B --> C{"全員 Ready か"}
    C -->|"はい"| D["ホストが試合シーンを読み込む"]
    D --> E["各プレイヤーのキャラクターを生成"]
    E --> F["空いた枠を AI で埋める"]
    F --> G["試合開始"]
```

## 担当1：スキルと ULT

ULT は、キャラクターの定義が持つ ULT のデータを、キャラクターに付いた `UltimateController` が実行する形にしています。ULT ごとの数値はデータ（ScriptableObject）に、処理は ULT ごとの実行クラスに分けています。

ゲージは、時間の経過、相手に与えたダメージ、撃破、ボールに当てたとき、味方のゴールで溜まります。実装した ULT は次の6種類です。

- 一定時間、武器を火炎弾に変える
- 溜めた「響き」を消費して回復し続ける
- 周期的に咆哮し、敵を封印して味方を強化する
- 狙った場所に壁を置く（もう一度押すと壊す）
- 敵へのダメージ・味方の回復・ボールの押し出しを同時に行うビーム
- 敵やボールを吹き飛ばす溜めキック

発動してよい状態かを確かめている部分です。操作しているのが自分の端末か、倒れていないか、ゴール演出中でないかを見てから実行します。

<iframe class="code-step" style="aspect-ratio: 680 / 519" src="/slides/code-ballistic-try-activate/index.html" loading="lazy" title="ULT を発動してよい状態かを確かめるコード"></iframe>

## 担当2：ネットワーク

Unity Gaming Services のセッションと Relay で部屋をつなぎ、Netcode for GameObjects で同期しています。専用サーバーは使わず、部屋を作った人がホストになります。

AWS などで専用サーバーを立てる構成にしなかったのは、次の 2 点からです。

- サーバーを常に動かしておく費用や、構築・監視の手間がかからない
- Netcode for GameObjects と同じ Unity の仕組みなので、部屋の作成、コードでの参加、NAT 越えの中継までが Multiplayer パッケージ 1 つで揃う

- 準備完了（Ready）は、セッションのプレイヤー情報として持たせています
- 試合の進行（キックオフ、得点、残り時間、試合終了）はホストが決め、`MatchNetSync` が各端末へ伝えます
- ダメージは、撃った側の端末がホストに申告し、ホストが送り主・倒れていないか・試合中か・相手のチームなどを確かめてから体力に反映します
- 空いている枠や、途中で抜けたプレイヤーの枠は AI が引き継ぎます

```mermaid
classDiagram
    OnlineSessionManager --> GameManager : 試合シーンへ
    GameManager --> MatchNetSync : 進行を伝える
    GameManager --> OnlinePlayerSpawner : 生成を開始
    OnlinePlayerSpawner --> CharacterNetSync : 枠を割り当てる
    UltimateController --> CombatNetSync : 発動の演出を送る
```

全員が準備完了したら、ホストが試合のシーンを読み込みます。

<iframe class="code-step" style="aspect-ratio: 780 / 557" src="/slides/code-ballistic-start-match/index.html" loading="lazy" title="全員が準備完了したら試合シーンを読み込むコード"></iframe>

## 判断と振り返り

- **自分で決めたこと**: 専用サーバーを置かず、部屋を作った人がホストになる方式にしたのは自分の判断です。専用サーバーを立てると、開発中もサーバー費用がかかり続けてしまうためです。
- **プランナーのための設計**: ULT の数値をデータに、処理を ULT ごとのクラスに分けたのも自分の判断です。プランナーが作業しやすい形を考えてこうしました。
- **改善の結果**: この分け方のおかげで、スキルや ULT の作り直しがしやすくなりました。
- **いまの状態**: ネットワークの部分は、まだ開発中です。
