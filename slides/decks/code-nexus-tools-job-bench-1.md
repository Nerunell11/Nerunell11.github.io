---
theme: default
title: "ParallelFor を繰り返し測定するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 720
aspectRatio: 720/367
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-4|6-7|8-13}
// Tools/JobBench/Main.cpp
        // One untimed warm-up so first-touch page faults and queue growth are not
        // charged to the first measured repetition.
        jobs.ParallelFor(count, grain, workload);

        std::vector<f64> samples;
        samples.reserve(static_cast<nx::usize>(reps));
        for (int rep = 0; rep < reps; ++rep)
        {
            const auto start = Clock::now();
            jobs.ParallelFor(count, grain, workload);
            samples.push_back(MillisecondsSince(start));
        }
```

<StepBar :notes="['ウォームアップの後、ParallelFor の時間を繰り返し記録する', '計測に入れないウォームアップを 1 回実行する', '記録用の配列を、反復回数分だけ確保する', '反復ごとに ParallelFor の経過時間を記録する']" />
