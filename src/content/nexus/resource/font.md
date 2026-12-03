TrueType のフォントを読み込んで、グリフごとに寸法と文字の形をラスタライズします。クッカーを通すと `.ttf` / `.otf` のフォントとして格納されます。エディタの新しい UI では、使われた文字だけを動的にアトラスへ載せます（ADR 037）。

### 仕組み

フォントのバイト列は呼び出し側が所有し、FontFace の使用中は保持する必要があります。グリフの有無、寸法、ラスタライズを別々に問い合わせられます。

```mermaid
flowchart TD
    A["フォントデータ"] --> B["文字の寸法"] --> C["グリフを描画"]
```

### 実装

<iframe class="code-step" style="aspect-ratio: 780 / 443" src="/slides/code-nexus-resource-font-1/index.html" loading="lazy" title="フォントの読み込みとグリフ問い合わせを宣言するコード"></iframe>
