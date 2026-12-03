CPython を組み込み、文字列のコードの実行、式の評価（整数と浮動小数）、定義済みの関数を整数と浮動小数の引数で呼ぶところまでを提供しています。ゲームのオブジェクトを触れるようにするバインディングは、まだありません。

Python の開発用ランタイムが見つかったときだけ有効になり、無い環境では何もせず「使えない」と返します。

### 仕組み

実行したコードは共有の __main__ 名前空間に残ります。関数には整数と浮動小数の引数を渡し、整数の結果を受け取ります。呼び出し中は GIL を保持します。

```mermaid
flowchart TD
    A["コードを実行"] --> B["名前を保持"] --> C["評価と関数呼び出し"]
```

### 実装

<iframe class="code-step" style="aspect-ratio: 780 / 367" src="/slides/code-nexus-scripting-python-1/index.html" loading="lazy" title="Python ホストの実行と評価の関数を宣言するコード"></iframe>
