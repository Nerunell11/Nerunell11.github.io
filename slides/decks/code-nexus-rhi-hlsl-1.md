---
theme: default
title: "HLSL を SPIR-V にコンパイルするコマンドのコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 720
aspectRatio: 720/234
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cmake {all|3|4}
# Shaders/CMakeLists.txt
COMMAND ${NX_DXC_EXECUTABLE}
        -T ${PROFILE} -E ${ENTRY}
        -spirv -fspv-target-env=vulkan1.3 -fspv-entrypoint-name=${SPV_ENTRY_NAME}
        -WX -Zi -Fo ${SPV_OUTPUT}
        ${CMAKE_CURRENT_SOURCE_DIR}/${SOURCE}
```

<StepBar :notes="['dxc で HLSL を SPIR-V にコンパイルするコマンド', 'プロファイルとエントリポイントを指定する', 'SPIR-V を出力し、エントリポイントの名前を付け替える']" />
