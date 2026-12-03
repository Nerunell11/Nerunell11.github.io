---
theme: default
title: "FBX の読み込み関数を宣言するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 740
aspectRatio: 740/386
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-7|9-10|12-14}
// Engine/Resource/Include/Nexus/Resource/Fbx.h
    // Loads a binary FBX into engine conventions: left-handed Y-up, meters
    // (UnitScaleFactor applied), triangulated (polygon fan), row-vector transforms
    // baked into the vertices per Model node. Missing normals/tangents are generated
    // the same way as in the glTF importer.
    Result<FbxData, FbxError> LoadFbx(const void* data, usize size,
                                      IAllocator& allocator = GetSystemAllocator());

    Result<FbxSkinnedData, FbxError> LoadFbxSkinned(
        const void* data, usize size, IAllocator& allocator = GetSystemAllocator());

    Result<AnimationClip, FbxError> LoadFbxAnimation(
        const void* data, usize size, const Skeleton& skeleton,
        IAllocator& allocator = GetSystemAllocator());
```

<StepBar :notes="['バイナリ FBX を読み込む関数の宣言', 'エンジンの座標系と単位に直し、三角形に分割して読み込む', 'スキン付きのデータを読み込む', 'スケルトンを渡して、アニメーションを読み込む']" />
