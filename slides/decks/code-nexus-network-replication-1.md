---
theme: default
title: "変わったフィールドだけを書き出すコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 740
aspectRatio: 740/329
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|4-6|7-10}
// Engine/Network/Src/Replication/Replication.cpp
        for (usize fieldIndex = 0; fieldIndex < schema.fields.Size(); ++fieldIndex)
        {
            const ReplicatedField& field = schema.fields[fieldIndex];
            const bool changed = FieldChanged(field, baseline, current);
            writer.WriteBool(changed);
            if (changed)
            {
                WriteField(writer, field, current);
            }
        }
```

<StepBar :notes="['フィールドごとに変更の有無を書き、変わったものだけ値を続ける', '基準と比べ、変わったかのフラグを書く', '変わったフィールドだけ値を書く']" />
