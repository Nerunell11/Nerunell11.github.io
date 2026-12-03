---
theme: default
title: "エディタのコマンドを C の列挙で定義するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/315
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp
// Editor/Include/NexusEditor/EditorCoreAbi.h
enum NxEditorCommand
{
    NxEditorCommand_NewScene     = 0,
    NxEditorCommand_AddEntity    = 1,
    NxEditorCommand_DeleteEntity = 2,
    NxEditorCommand_SaveScene    = 3,
    NxEditorCommand_LoadScene    = 4,
    NxEditorCommand_Undo         = 5,
    NxEditorCommand_Redo         = 6,
    NxEditorCommand_Play         = 7,
    NxEditorCommand_Stop         = 8
};
```
