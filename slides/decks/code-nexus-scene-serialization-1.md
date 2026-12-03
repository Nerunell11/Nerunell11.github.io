---
theme: default
title: "Engine/Scene/Src/SceneSerializer.cpp のコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/372
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp
// Engine/Scene/Src/SceneSerializer.cpp
const Parent* parent = world.Get<Parent>(entity);
const i64 parentOrdinal = (parent != nullptr && world.IsAlive(parent->value))
                              ? FindOrdinal(entities, parent->value)
                              : -1;
writer.Key("parent");
writer.Number(parentOrdinal);

writer.Key("components");
writer.BeginObject();
for (const detail::SceneComponentEntry& component : Registry())
{
    // ...
    writer.Key(component.name);
    JsonWriteObject(writer, componentData, *component.typeInfo);
}
```
