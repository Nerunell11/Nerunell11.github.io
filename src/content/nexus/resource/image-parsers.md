PNG、JPEG、EXR を読みます。JPEG はベースラインのみで、プログレッシブ形式には対応していません（ADR 010）。EXR は、PIZ と DWAA / DWAB の圧縮を展開できます。クッカーの対象は PNG と JPEG で、EXR は入っていません。

### 仕組み

JPEG の出力はアルファ 255 の RGBA8 です。EXR は単一パートのスキャンライン画像を対象とし、タイル、deep、複数パートは対象外です。出力は 32 ビット浮動小数の RGBA です。

```mermaid
flowchart TD
    A["画像データ"] --> B["形式別にデコード"] --> C["画素データ"]
```

### 実装

<iframe class="code-step" style="aspect-ratio: 780 / 367" src="/slides/code-nexus-resource-image-parsers-1/index.html" loading="lazy" title="JPEG と EXR のデコード関数を宣言するコード"></iframe>
