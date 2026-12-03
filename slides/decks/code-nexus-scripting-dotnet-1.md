---
theme: default
title: ".NET ホストの初期化と関数ポインタ取得を宣言するコード"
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

```cpp {all|2-4|6-11}
// Engine/Scripting/Include/Nexus/Scripting/DotNetHost.h
        // Boots the runtime from a component .runtimeconfig.json (idempotent). Returns false on
        // failure with details in LastError().
        bool Initialize(const char* runtimeConfigPath);

        // Resolves a static [UnmanagedCallersOnly] method to a raw callable pointer.
        // typeName: "Namespace.Type, AssemblyName"; methodName: the method name.
        // Returns nullptr on failure (see LastError()). Cast the result to the matching C
        // function-pointer type to call it.
        void* GetFunctionPointer(const char* assemblyPath, const char* typeName,
                                 const char* methodName);
```

<StepBar :notes="['.NET ランタイムを起動し、C# のメソッドを関数ポインタで受け取る', 'runtimeconfig を渡して起動する。失敗時は false を返す', '静的メソッドを関数ポインタに解決する。失敗時は nullptr']" />
