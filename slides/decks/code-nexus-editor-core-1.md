---
theme: default
title: "コンポーネントの UI 用登録を定義するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/405
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|4-7|8-11|12-14}
// Editor/Src/Core/EditorState.h
    struct EditorComponentUi
    {
        const char* name = nullptr;
        const TypeInfo* typeInfo = nullptr;
        bool (*has)(World& world, Entity entity) = nullptr;
        void* (*getMutable)(World& world, Entity entity) = nullptr;
        // Adds a default-constructed component. No-op when the entity already has one.
        void (*add)(World& world, Entity entity) = nullptr;
        // Removes it. No-op when the entity does not have one.
        void (*remove)(World& world, Entity entity) = nullptr;
        // Copies the component from one entity to another, used by duplicate. Does nothing
        // when the source lacks it.
        void (*copyTo)(World& world, Entity source, Entity destination) = nullptr;
    };
```

<StepBar :notes="['コンポーネントごとの UI 用登録を、関数ポインタで持つ構造体', '名前、型情報、有無の確認、可変ポインタの取得', '追加と削除。すでにある、またはない場合は何もしない', 'コピー。複製に使い、コピー元に無ければ何もしない']" />
