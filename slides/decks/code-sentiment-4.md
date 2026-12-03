---
theme: default
title: "仮の壁を足した状態で経路を探すコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/272
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|3-4|5-7}
// src/Core/Systems/Placement/WallPlacementSystem.cpp
std::vector<Pathfinding::GridCoord> path;
constexpr int maxIterations =
    GameConstants::Rendering::Pathfinding::QUICK_CHECK_ITERATIONS;
const auto* obstacles = &pendingObstacles;
bool pathExists = Pathfinding::findPath(
    ecs, startCoord, goalCoord, path, maxIterations, obstacles);
// ...
```

<StepBar :notes="['仮の壁を含めて、ゴールまでの経路があるか探す', '反復回数の上限を、定数から取る', '仮置きの障害物を渡して findPath を呼ぶ']" />
