起動、メニュー、プレイ、ポーズといったゲームの大きな流れと、画面の重なりを別々の部品で扱います。流れは状態機械の `GameFlow`、画面は積み重ねの `ScreenStack` です。

### 仕組み

`GameFlow` は、状態の一覧と、トリガーで遷移する表を持つ平らな状態機械です。状態には入るときと出るときのコールバックを付けられます。`Fire(trigger)` は表を登録順に見て、最初に合った遷移を実行します。遷移元に `-1` を指定すると「どの状態からでも」の意味になります。

<iframe class="code-step" style="aspect-ratio: 680 / 519" src="/slides/code-nexus-runtime-screen-flow-1/index.html" loading="lazy" title="トリガーで状態を遷移させるコード"></iframe>

`ScreenStack` は、画面を積む(`Push`)、外す(`Pop`)、置き換える(`Replace`、外してから積む)の 3 操作を持ちます。画面ごとに入ったとき、出たとき、更新のコールバックを渡せます。更新は一番上の画面だけに届きます。ポーズ画面をゲーム画面の上に積めば、下のゲーム画面は積まれたまま止まる、という使い方になります。

<iframe class="code-step" style="aspect-ratio: 720 / 424" src="/slides/code-nexus-runtime-screen-flow-2/index.html" loading="lazy" title="画面を外すコード"></iframe>

### Sandbox での使い方

Sandbox の `FrontendDemo`(`--frontend` で有効)が、この 2 つの唯一の利用者です。画面は ScreenStack に積み、`GameFlow` には 2 つの状態(タイトル、ゲーム)と、`ui.startGame` で移る遷移を 1 つだけ登録しています。ゲームの時間の進み方を画面の処理に混ぜないため、というコメントがあります。

```mermaid
stateDiagram-v2
    [*] --> タイトル
    タイトル --> メニュー : キー入力 (積む)
    メニュー --> タイトル : Esc (外す)
    メニュー --> 設定 : 設定を選ぶ (積む)
    設定 --> メニュー : Esc / Enter (外す)
    メニュー --> ゲーム : はじめるを選ぶ (積む)
    ゲーム --> ポーズ : Esc (積む)
    ポーズ --> ゲーム : Esc / Enter (外す)
```

画面に入るたびに、透明度を 0 から 1 へ 0.35 秒かけて動かします(外すときは 0.2 秒)。この動きには `UiAnim` の `Tween` を使っています。

<iframe class="code-step" style="aspect-ratio: 760 / 329" src="/slides/code-nexus-runtime-screen-flow-3/index.html" loading="lazy" title="画面を積んでフェードインを始めるコード"></iframe>

### 限界

- `ScreenStack` と `GameFlow` を使っているのは、このデモと Runtime のテストだけです。Samples、Server、Editor、Tools を検索した範囲に、ほかの利用者はありません。
- デモのコールバックは、画面ごとのものを渡さず空のままです。`GameFlow` の入退場のコールバックも使っていません。
- 画面の入退場を演出する仕組みは、`Tween` を手で組み合わせる形です。画面の遷移そのものにアニメーションを持たせる機能は `ScreenStack` にはありません。
