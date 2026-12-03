ゲームのコードを DLL にして読み込み、再読み込みできます。DLL は `NxGetGameModule` という入口だけを公開する C の ABI（バージョン番号つき）で、ABI が合わなければ読み込みを断ります。

現在のゲーム側の状態は、時刻・カウンタ・位置 64 個だけの小さな構造体です。エンジンの ECS を C++ のゲーム DLL から触る段階には、まだ来ていません。

### 仕組み

関数表には初期化、更新、終了、名前の取得と ABI バージョンの問い合わせがあります。境界にエンジンの型や STL を持ち込まない設計です。

```mermaid
flowchart TD
    A["DLL の入口"] --> B["ABI を確認"] --> C["関数表を使用"]
```

### 実装

<iframe class="code-step" style="aspect-ratio: 680 / 443" src="/slides/code-nexus-scripting-native-module-1/index.html" loading="lazy" title="ゲームモジュールの状態と関数表を定義するコード"></iframe>
