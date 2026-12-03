---
theme: default
title: "ゲームモジュールの状態と関数表を定義するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/443
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-8|12|13-15|16}
// Engine/Scripting/Include/Nexus/Scripting/GameModuleApi.h
    struct NxGameState
    {
        float time;
        int   counter;
        float positions[64];
        int   entityCount;
    };

    struct NxGameModule
    {
        int (*abiVersion)(void);
        void (*init)(struct NxGameState* state);
        void (*update)(struct NxGameState* state, float dt);
        void (*shutdown)(struct NxGameState* state);
        const char* (*name)(void);
    };
```

<StepBar :notes="['ゲーム DLL とエンジンが共有する、状態と関数表の定義', 'ゲームの状態。時刻、カウンタ、位置、エンティティ数', 'ABI バージョンを返す関数', '初期化、更新、終了の関数', 'モジュール名を返す関数']" />
