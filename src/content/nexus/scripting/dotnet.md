nethost / hostfxr で CoreCLR を起動し、C# の `[UnmanagedCallersOnly]` な静的メソッドを、C の関数ポインタとして受け取ります。C# 側からは普通の C 関数のように呼べます。

起動まで来ていて、できるのは関数ポインタを引くところまでです。.NET の SDK が見つかったときだけ有効になり、無い環境ではホストは「使えない」と返すだけで、エンジンはそのままビルドできます。エディタの新しい C# の UI は、このホストを通して起動します（ADR 037）。

### 仕組み

初期化には対象コンポーネントの runtimeconfig.json を渡します。取得に失敗すると null を返し、詳細を LastError で調べられます。

```mermaid
flowchart TD
    A["runtimeconfig"] --> B["CoreCLR 起動"] --> C["関数ポインタ取得"]
```

### 実装

<iframe class="code-step" style="aspect-ratio: 780 / 329" src="/slides/code-nexus-scripting-dotnet-1/index.html" loading="lazy" title=".NET ホストの初期化と関数ポインタ取得を宣言するコード"></iframe>
