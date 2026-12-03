---
theme: default
title: "リモートコンソールのメッセージ種類を定義するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 720
aspectRatio: 720/329
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|4-6|8-10}
// Engine/Runtime/Include/Nexus/Runtime/RemoteConsole.h
    enum class RemoteMessage : u8
    {
        kExecuteCommand = 1, // payload: command line text
        kRequestStats   = 2, // payload: empty
        kRequestProfile = 3, // payload: empty

        kCommandOutput  = 128, // payload: console output produced by the command
        kStatsSnapshot  = 129, // payload: "name=current,avg" per line
        kProfileSnapshot = 130, // payload: profiler summary text
    };
```

<StepBar :notes="['要求と応答のメッセージ種類を並べた列挙型', '要求側。コマンド実行、統計、プロファイルの取得', '応答側。出力、統計、プロファイルのスナップショット']" />
