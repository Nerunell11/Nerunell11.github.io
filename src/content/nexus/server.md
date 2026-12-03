描画もウィンドウもない、ヘッドレスの権威サーバ（`NexusServer`）です。UDP のポート（既定 27015）で待ち受け、ワールドを 30 Hz の固定ステップで進めて、スナップショットをクライアントに送ります。最初のパケットを送ってきたクライアントは「準備待ち」で登録し、準備完了の合図が来るまで何も送りません。

中身は 6 個のエンティティが一定の速度で動くだけのデモで、クライアントからの入力の処理はまだありません。`--smoke` を付けると 120 ティックで終了するので、CI での動作確認に使えます。

### 仕組み

固定ステップは 1/30 秒で、--smoke の上限は 120 ティックです。以下は Ryzen 7 9800X3D / Radeon RX 9070、16 スレッドでの実行結果です。接続クライアントは 0 でした。

```mermaid
flowchart TD
    A["UDP 受信"] --> B["固定ステップ"] --> C["スナップショット送信"]
```

### 実装

<iframe class="code-step" style="aspect-ratio: 680 / 182" src="/slides/code-nexus-server-1/index.html" loading="lazy" title="サーバーのループ定数を定義するコード"></iframe>

### 実行結果

```text
[Info][LogServer] Headless server listening on UDP port 27015
[Info][LogServer] Smoke finished: 120 ticks in 4.004708 s, 0 client(s)
```
