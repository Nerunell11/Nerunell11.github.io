シェーダは HLSL を 1 つのソースで書き、DXC で DXIL (DirectX 12 用) と SPIR-V (Vulkan 用) の両方へオフラインでコンパイルします。バックエンドごとにシェーダを書き分けません。シェーダコンパイラだけは、自作が非現実的なため、フルスクラッチ方針の例外としています (ADR 002、ADR 004)。

### 仕組み

ビルドでは、1 つの HLSL ファイルとエントリポイントから、2 つの成果物を出します。CMake の関数 `nx_compile_hlsl` が、同じソースに対して DXC を 2 回呼びます。

```mermaid
flowchart TD
    A["HLSL"] --> B["DXC -spirv"]
    A --> C["DXC (DXIL)"]
    B --> D[".spv<br/>Vulkan"]
    C --> E[".dxil<br/>DirectX 12"]
```

実行時は、使っているバックエンドに応じて拡張子を選んで読み込みます (`dxil` か `spv`)。

<iframe class="code-step" style="aspect-ratio: 720 / 234" src="/slides/code-nexus-rhi-hlsl-1/index.html" loading="lazy" title="HLSL を SPIR-V にコンパイルするコマンドのコード"></iframe>

SPIR-V 側では、エントリポイントの名前を `VSMain` / `PSMain` / `CSMain` に付け替えます。Vulkan バックエンドが、ステージごとに決まった名前でシェーダを作るためです。DXIL は名前を見ずにステージで引くので、1 つのファイルに同じステージの複数のエントリを置けます。

### 実装

リソースの宣言は `Shaders/Bindless.hlsli` に集めています。同じ宣言が、Vulkan では `set 0` のバインディングに、DirectX 12 ではレジスタ空間に対応します。

<iframe class="code-step" style="aspect-ratio: 680 / 144" src="/slides/code-nexus-rhi-hlsl-2/index.html" loading="lazy" title="バインドレスのリソース宣言のコード"></iframe>

プッシュ定数は、`__spirv__` が定義されているかどうかで書き分けます。Vulkan ではプッシュ定数、DirectX 12 ではルート定数になります。

<iframe class="code-step" style="aspect-ratio: 760 / 234" src="/slides/code-nexus-rhi-hlsl-3/index.html" loading="lazy" title="プッシュ定数を API ごとに書き分けるコード"></iframe>

頂点入力は、`TEXCOORD<location>` のセマンティクスと、明示した `[[vk::location(N)]]` に統一しています。RHI の location 番号で決まる頂点レイアウトが、両 API で一致します。

### 設計判断

- **バックエンドごとに別の HLSL を書かない**: 二重のメンテナンスになるためです。DXC の 2 通りの出力で足ります (ADR 009)。
- **独自のシェーダ言語は作らない**: ADR 002 では、後期の検討事項として保留しています。
- **DXC はフルスクラッチ方針の例外**: 自作が非現実的なためです。

### 限界

- コンパイルはビルド時のオフラインです。
- レイトレース用のバインディング (加速構造) は、`NX_RAY_QUERY` を定義したコンピュートシェーダだけが使えます。使えるのは、`DeviceCaps::rayQuery` が真のデバイスだけです。
