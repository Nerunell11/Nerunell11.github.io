---
theme: default
title: "シーン種別から実体を作る生成の窓口のコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/519
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2|8-18|11-15}
// src/scene/scene.cpp
static std::unique_ptr<BaseScene> g_CurrentScene;

static std::unique_ptr<BaseScene> CreateScene(SCENE scene)
{
    switch (scene)
    {
    case SCENE_TITLE:          return std::make_unique<TitleScene>();
    case SCENE_MODE_SELECTION: return std::make_unique<ModeSelectionScene>();
    case SCENE_GAME:           return std::make_unique<SinglePlayerGame>();
    case SCENE_VS_MODE: {
        auto vs = std::make_unique<VsMode>();
        SetVsModeInstance(vs.get());
        return vs;
    }
    case SCENE_RESULT:         return std::make_unique<ResultScene>();
    case SCENE_SETTINGS:       return std::make_unique<SettingsScene>();
    case SCENE_RANKING:        return std::make_unique<RankingScene>();
    default:                   return nullptr;
    }
}
```

<StepBar :notes="['シーン種別を受け取り、対応するシーンを生成して返す', '現在のシーンを unique_ptr で 1 つ保持する', '種別ごとに make_unique で生成して返す', 'VS モードだけ、生成したものを SetVsModeInstance に渡す']" />
