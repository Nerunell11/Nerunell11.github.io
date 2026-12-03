---
theme: default
title: "ImGui ライブラリの CMake 定義のコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/182
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cmake
// Engine/ImGui/CMakeLists.txt
add_library(NexusImGui STATIC ${NX_IMGUI_SOURCES} ${NX_IMGUI_HEADERS})
add_library(Nexus::ImGui ALIAS NexusImGui)

target_include_directories(NexusImGui PUBLIC ${CMAKE_CURRENT_SOURCE_DIR}/Include)
target_link_libraries(NexusImGui PUBLIC Nexus::Foundation Nexus::Platform Nexus::RHI imgui)
```
