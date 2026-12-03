---
theme: default
title: "ImGui バックエンドの公開関数を宣言するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/329
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-4|6-7|9-11}
// Engine/ImGui/Include/Nexus/ImGui/ImGuiBackend.h
        Result<void, rhi::RHIError> Initialize(rhi::IDevice& device, rhi::Format colorFormat,
                                               rhi::ShaderBlob vertexShader,
                                               rhi::ShaderBlob pixelShader);
        void Shutdown(rhi::IDevice& device);
        void NewFrame(const Window& window, f32 deltaSeconds);
        void Render(rhi::IDevice& device, rhi::ICommandList& cmd);

        // Reports whether a Japanese font was merged into the default ImGui font atlas.
        // When false, the backend remains usable but only the ASCII fallback is guaranteed.
        bool HasJapaneseGlyphs() const { return m_hasJapaneseGlyphs; }
```

<StepBar :notes="['RHI 上で動く ImGui バックエンドの公開関数', '描画先フォーマットとシェーダを渡して初期化する', 'ウィンドウと経過時間でフレームを始め、コマンドリストへ描画する', '日本語フォントを統合できたかを返す']" />
