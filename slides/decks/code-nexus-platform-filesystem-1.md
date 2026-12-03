---
theme: default
title: "親フォルダへの参照を拒否するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/234
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2|3-6}
// Engine/Platform/Src/Win32/Win32FileSystem.cpp
        const char* relativePath = separator + 3;
        if (ContainsParentSegment(relativePath))
        {
            return Result<void, FileError>::Err(FileError::kInvalidPath);
        }
```

<StepBar :notes="['相対パスに親フォルダへの参照があれば拒否する', '区切りより後ろを相対パスとして取り出す', '親フォルダへの参照を含めば kInvalidPath を返す']" />
