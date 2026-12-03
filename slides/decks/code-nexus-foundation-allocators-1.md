---
theme: default
title: "確保先を抽象化する IAllocator の定義"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 680
aspectRatio: 680/291
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```cpp {all|6|7|8}
// Engine/Foundation/Include/Nexus/Foundation/Memory/Allocator.h
class IAllocator
{
public:
    virtual ~IAllocator() = default;
    virtual void* Alloc(usize size, usize align) = 0;
    virtual void  Free(void* ptr) = 0;
    virtual const char* Name() const = 0;
};
```

<StepBar :notes="['確保先を抽象化する、3 つの関数だけの小さな口', 'Alloc: サイズとアラインを受け取って確保する', 'Free: ポインタを渡して解放する', 'Name: 確保先の名前を返す']" />
