---
theme: default
title: "NexusCook の使い方を表示するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 740
aspectRatio: 740/220
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp
// Tools/Cook/Main.cpp
    void PrintUsage(FILE* stream)
    {
        std::fprintf(stream,
                     "Usage: NexusCook --input <dir> --output <file.nxpak> "
                     "[--manifest <file.json>] [--force] [--compress] [--verbose] "
                     "[--mips] [--texture-format <rgba8|bc1|bc3|bc5>]\n");
    }
```
