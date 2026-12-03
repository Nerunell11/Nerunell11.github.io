---
theme: default
title: "接続の設定を定義するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/310
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|4-6|7-9}
// Engine/Network/Include/Nexus/Network/Transport.h
    struct ConnectionConfig
    {
        u32 connectionId = 1;
        u32 protocolVersion = 1;
        u32 mtu = kDefaultTransportMtu;
        f32 resendDelaySeconds = 0.08f;
        f32 heartbeatSeconds = 0.10f;
        f32 timeoutSeconds = 3.0f;
    };
```

<StepBar :notes="['接続の設定をまとめた構造体', '接続ID、プロトコルバージョン、MTU', '再送、ハートビート、タイムアウトの秒数']" />
