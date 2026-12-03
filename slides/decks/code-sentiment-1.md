---
theme: default
title: "経路探索で使い回す作業用コンテナのコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 700
aspectRatio: 700/291
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|3-4|5-7}
// src/Core/Systems/Pathfinding/Pathfinding.h
struct PathfinderContext {
    std::priority_queue<Node, std::vector<Node>, std::greater<Node>> openList;
    std::unordered_set<GridCoord, GridCoordHash> closedSet;
    std::unordered_map<GridCoord, float, GridCoordHash> gCostMap;
    std::unordered_map<GridCoord, GridCoord, GridCoordHash> parentMap;
    std::vector<GridCoord> pathBuffer;
    // ...
};
```

<StepBar :notes="['経路探索で使い回す作業用コンテナを、構造体にまとめる', '探索待ちのキューと、探索済みの集合', 'コストと親の対応表、経路の出力先']" />
