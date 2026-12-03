Dear ImGui を、自作の RHI の上で動かすバックエンドです。公式のバックエンドを使わず自前で書いたのは、DirectX 12 と Vulkan の両対応という RHI の一貫性を、迂回して崩さないためです（ADR 012）。

用途はインゲーム UI とデバッグオーバーレイで、エディタの UI は対象外です。エディタは当初 ImGui で作っていましたが、現在は C# の自前 UI へ移行しています（ADR 012、ADR 037）。

### 仕組み

初期化には描画先フォーマットと頂点・ピクセルシェーダを渡します。フレーム開始時にウィンドウと経過時間を渡し、描画には RHI のコマンドリストを使います。日本語フォントを統合できない場合、保証されるのは ASCII のフォールバックです。

```mermaid
flowchart TD
    A["入力と経過時間"] --> B["ImGui フレーム"] --> C["RHI コマンド"]
```

### 実装

<iframe class="code-step" style="aspect-ratio: 780 / 329" src="/slides/code-nexus-imgui-1/index.html" loading="lazy" title="ImGui バックエンドの公開関数を宣言するコード"></iframe>

<figure>
  <img src="/images/works/nexus/sandbox-overlay.webp" alt="Sandbox の Controls と Performance パネル" loading="lazy" />
  <figcaption>Sandbox の Controls と Performance パネルの実行画面です。</figcaption>
</figure>
