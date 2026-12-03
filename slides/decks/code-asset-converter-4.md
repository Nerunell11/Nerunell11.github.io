---
theme: default
title: "空のファイルと LFS ポインタを変換前に弾くコード"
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

```cpp {all|6-8|9-11|13-19}
// src/core/Convert.cpp
const auto size = std::filesystem::file_size(path, ec);
if (ec) {
    return {};
}
if (size == 0) {
    return "ファイルが空です (0 バイト)。ダウンロードや書き出しが中断した可能性があります";
}
if (size > 1024) {
    return {};
}

std::ifstream file(path, std::ios::binary);
std::array<char, 64> head{};
file.read(head.data(), static_cast<std::streamsize>(head.size()));
const std::string_view prefix(head.data(), static_cast<size_t>(file.gcount()));
if (prefix.starts_with("version https://git-lfs.github.com/spec/")) {
    return "Git LFS のポインタファイルです。`git lfs pull` で実体を取得してください";
}
```

<StepBar :notes="['変換に渡す前に、空のファイルと LFS ポインタを判別する', 'サイズ 0 なら、空だという理由を返す', '1024 バイトを超えるファイルは対象外にして戻る', '先頭を読み、LFS のポインタなら理由を返す']" />
