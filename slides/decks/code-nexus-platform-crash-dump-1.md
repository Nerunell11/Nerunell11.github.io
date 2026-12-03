---
theme: default
title: "クラッシュダンプを書く前の処理のコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 720
aspectRatio: 720/291
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-6|8-9}
// Engine/Platform/Src/Win32/Win32CrashHandler.cpp
            // Give the app a chance to flush logs / attach replay before we dump.
            if (g_crashCallback != nullptr)
            {
                g_crashCallback(g_crashUser);
            }

            SYSTEMTIME now = {};
            GetLocalTime(&now);
```

<StepBar :notes="['ダンプを書く前に、コールバックを呼んで時刻を取る', '登録されたコールバックがあれば呼ぶ', '現在のローカル時刻を取る']" />
