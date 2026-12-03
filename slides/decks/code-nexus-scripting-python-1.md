---
theme: default
title: "Python ホストの実行と評価の関数を宣言するコード"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/367
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|2-5|7-9|11-13}
// Engine/Scripting/Include/Nexus/Scripting/PythonHost.h
        // Executes a code string in the shared __main__ namespace (so functions/variables it
        // defines persist for later Eval/Call). Returns false and records LastError on a Python
        // exception.
        bool Exec(const char* code);

        // Evaluates an expression from __main__ globals to an integer / double.
        bool EvalI64(const char* expression, i64& out);
        bool EvalF64(const char* expression, f64& out);

        // Calls __main__.<funcName>(intArg, doubleArg) and returns its integer result. The
        // function must have been defined by a prior Exec.
        bool CallI64(const char* funcName, i64 intArg, f64 doubleArg, i64& out);
```

<StepBar :notes="['Python のコード実行、式の評価、関数呼び出しの関数', '文字列のコードを共有の __main__ 名前空間で実行する', '__main__ の式を整数や浮動小数として評価する', '定義済みの関数を整数と浮動小数の引数で呼ぶ']" />
