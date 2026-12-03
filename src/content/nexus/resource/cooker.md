画像（PNG / JPEG）はミップマップと BC1 / BC3 / BC5 の圧縮を選べるテクスチャにします（ADR 016）。メッシュ（glTF / glb / FBX）、マテリアル、フォントもクックします。知らない形式のファイルは、黙って捨てずにそのまま格納します。

実行ファイルは `NexusCook` です。入力フォルダを `.nxpak` にまとめ、指定すればマニフェストも書き出します。マニフェストの並びを ID の昇順に固定しているのは、書き出す順序が実行ごとに変わらないようにするためです（ADR 017）。

### 仕組み

テクスチャは RGBA8 と BC1 / BC3 / BC5 を選べます。ミップ生成は既定では無効で、設定で有効にできます。.nxmeta は設定用のサイドカーです。

```mermaid
flowchart TD
    A["入力ファイル"] --> B["形式を判定"] --> C["クック済みデータ"]
```

### 実装

<iframe class="code-step" style="aspect-ratio: 780 / 258" src="/slides/code-nexus-resource-cooker-1/index.html" loading="lazy" title="クック対象のアセット種別を定義するコード"></iframe>
