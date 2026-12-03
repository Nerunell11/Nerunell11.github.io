---
theme: default
title: "クライアント領域の大きさを読み直すコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/272
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|4|6-7}
// Engine/Platform/Src/Win32/Win32Window.cpp
        const HWND hwnd = static_cast<HWND>(m_handle);
        RECT clientRect{};
        if (hwnd != nullptr && GetClientRect(hwnd, &clientRect) != FALSE)
        {
            m_width = static_cast<u32>(std::max<LONG>(0, clientRect.right - clientRect.left));
            m_height = static_cast<u32>(std::max<LONG>(0, clientRect.bottom - clientRect.top));
        }
```

<StepBar :notes="['ウィンドウのクライアント領域の大きさを読み直す', 'ハンドルがあり、領域を取得できたときだけ進む', '幅と高さを0以上の値で更新する']" />
