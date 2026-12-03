Windows の WASAPI を直接呼び、ミキサの出力をデバイスへ渡します。共有モードを使い、専用スレッドをイベント通知で動かします。

### デバイスへの出力

デバイスの形式を確認して共有ストリームを初期化し、イベントを登録します。通知に応じてデバイスバッファを取得し、ミキサの出力を書き込みます。デバイス形式が PCM でも浮動小数でも扱います。

```mermaid
flowchart TD
    A["イベント通知"] --> B["バッファ取得"]
    B --> C["ミキサの出力"]
    C --> D["バッファを返す"]
```

<iframe class="code-step" style="aspect-ratio: 700 / 272" src="/slides/code-nexus-audio-wasapi-1/index.html" loading="lazy" title="WASAPI の共有ストリームを初期化するコード"></iframe>

ADR 004 はミキサの自作と WASAPI の直接利用を方針としています。miniaudio のようなライブラリは使っていません。Sandbox でミキサとデバイスを初期化しています。
