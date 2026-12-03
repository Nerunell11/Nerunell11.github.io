コアを WinUI 3 のシェルへ渡すための境界で、`NexusEditorHost.dll` として出しています（ADR 013）。ヘッダは C99 の型だけで書いています。エンジンは例外と RTTI を切ってビルドしますが、C++/WinRT はそれらを要求し、STL の中身が `_HAS_EXCEPTIONS` で変わるためです。混ぜると実行時に壊れます。

WinUI 3 のシェルは、新しい UI が同等の機能に達した時点で撤去します（ADR 037 の P4）。この ABI の DLL もそのとき不要になります。

### 仕組み

境界に渡す操作は列挙値で表し、シェルは保存や Undo などをコアに伝えます。各エントリは初期化したスレッドから呼ぶ必要があります。

```mermaid
flowchart TD
    A["WinUI シェル"] --> B["C ABI"] --> C["エディタコア"]
```

### 実装

<iframe class="code-step" style="aspect-ratio: 680 / 315" src="/slides/code-nexus-editor-c-abi-1/index.html" loading="lazy" title="エディタのコマンドを C の列挙で定義するコード"></iframe>
