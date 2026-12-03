---
theme: default
title: "キーから表示文字列を引くコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/443
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-5|7-13|15-17}
// Engine/Runtime/Src/Localization.cpp
        if (const char* text = FindString(m_language, key))
        {
            return text;
        }

        if (m_fallbackLanguage != m_language)
        {
            if (const char* text = FindString(m_fallbackLanguage, key))
            {
                return text;
            }
        }

        m_missingBuffer.Assign("?");
        m_missingBuffer.AppendU64(key.Hash());
        return m_missingBuffer.CStr();
```

<StepBar :notes="['キーに対応する文字列を探し、なければ代わりの値を返す', '表示言語で見つかれば、その文字列を返す', 'フォールバック言語が別なら、そちらでも探す', 'どちらにもなければ、?とキーのハッシュ値を返す']" />
