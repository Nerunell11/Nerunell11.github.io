---
theme: default
title: "クック対象のアセット種別を定義するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/258
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp
// Engine/Resource/Include/Nexus/Resource/AssetCooker.h
    enum class CookAssetType
    {
        kUnsupported, // Not an asset at all: .nxmeta sidecars.
        kTexture,     // .png / .jpg / .jpeg
        kMesh,        // .gltf / .glb / .fbx
        kMaterial,    // .nxmat (see CookedAssets.h)
        kFont,        // .ttf / .otf (see CookedAssets.h)
        kBinary,      // Anything else: stored byte for byte, so nothing is dropped silently.
    };
```
