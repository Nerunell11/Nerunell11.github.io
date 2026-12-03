---
theme: default
title: "Samples/TowerDefense/Core/TdSystems.cpp のコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/182
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp
// Samples/TowerDefense/Core/TdSystems.cpp
scheduler.Add<nx::Reads<TdPosition, TdEnemyStats, TdLagState>,
              nx::Writes<TdVelocity>>(
    "TD/EnemyAI", &EnemyAiSystem, &context);
scheduler.Add<nx::Reads<TdVelocity>, nx::Writes<TdPosition>>(
    "TD/Movement", &MovementSystem, &context);
```
