---
theme: default
title: "全員が準備完了したら、ホストが試合シーンを読み込む"
routerMode: hash
colorSchema: dark
wakeLock: false
canvasWidth: 780
aspectRatio: 780/557
fonts:
  sans: Space Grotesk
  mono: JetBrains Mono
layout: default
class: code-step
---

```csharp {all|4-5|11-12|14-18|20-21}
// Assets/Scripts/Online/OnlineSessionManager.cs
public bool CanStartMatch()
{
    return IsHost && CurrentSession.Players.Count >= 2 &&
           CurrentSession.Players.All(IsReady);
}

public void StartMatch()
{
    // ...
    if (_matchStarted || !CanStartMatch())
        return;

    if (NetworkManager.Singleton == null || !NetworkManager.Singleton.IsServer)
    {
        ReportError("NetworkManager が Host として起動していません。", null);
        return;
    }

    _matchStarted = true;
    NetworkManager.Singleton.SceneManager.LoadScene(SceneNames.Game, LoadSceneMode.Single);
    // ...
}
```

<StepBar :notes="['始められるかを確かめてから、試合のシーンを読み込む', 'ホストで、2人以上いて、全員が Ready のときだけ始められる', '二重に始めない', 'ホストとして起動していなければ、エラーにして止める', 'ホストが試合のシーンを読み込む']" />
