---
theme: default
title: "DirectX 12 非対応時に Vulkan へ切り替えるコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 740
aspectRatio: 740/310
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-4|6-7|8-9}
// Engine/Runtime/Src/Application.cpp
if (!createdDevice && m_backend == rhi::Backend::kD3D12 &&
    !m_config.allowSoftwareAdapter &&
    createdDevice.Error() == rhi::RHIError::kUnsupported)
{
    NX_LOG_WARN(LogApplication,
                "DX12 backend unsupported on this machine; falling back to Vulkan");
    m_backend = rhi::Backend::kVulkan;
    createdDevice = rhi::CreateDevice(m_backend, deviceDesc);
}
```

<StepBar :notes="['DirectX 12 が非対応のとき、Vulkan にフォールバックする', 'D3D12 を選び、ソフトウェア許可なしで、非対応エラーのときだけ', '警告ログを出す', 'バックエンドを Vulkan にして、デバイスを作り直す']" />
