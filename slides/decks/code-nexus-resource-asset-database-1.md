---
theme: default
title: "アセットデータベースの公開関数を宣言するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/481
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-6|8-10|12-17|19}
// Engine/Resource/Include/Nexus/Resource/AssetDatabase.h
        // packPath / manifestPath are read through FileSystem. manifestPath may be nullptr; in
        // that mode only AssetId-based reads are available.
        Result<void, MountError> Mount(FileSystem& fs,
                                       const char* packPath,
                                       const char* manifestPath);

        void Unmount();
        bool IsMounted() const;
        u32 MountedPackCount() const;

        bool ResolvePath(StringView sourcePath, AssetId& outId) const;
        // Reverse of ResolvePath, for tools that enumerate assets and need a name to show.
        // Only available for packs mounted with a manifest. The view points into the
        // database and stays valid until Unmount().
        bool TryGetSourcePath(AssetId id, StringView& outSourcePath) const;
        bool TryGetTypeTag(AssetId id, u64& outTypeTag) const;

        Result<PackBlob, AssetError> Read(AssetId id, Array<u8>& outStorage) const;
```

<StepBar :notes="['パックをマウントし、アセット ID やパスから中身を引く', 'パックとマニフェストのパスを渡してマウントする。マニフェストは省略可', 'アンマウントと、マウント状態の確認', 'パスから ID、ID からパスと型タグを引く', 'ID を指定してパックの中身を読む']" />
