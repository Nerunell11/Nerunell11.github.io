ミキサは最大 64 ボイスを合成します。各ボイスに音量とパンがあり、再生・停止・音量変更は固定長コマンドキューを介してメインスレッドからオーディオスレッドへ渡します。

### パンとミックス

パンを -1〜1 に制限し、角度に変換して左右のゲインを計算します。オーディオスレッドはコマンドを取り出し、有効なボイスを混ぜて出力を制限します。

```math
\theta=(\operatorname{clamp}(p,-1,1)+1)\frac{\pi}{4},\quad
g_L=V\cos\theta,\quad g_R=V\sin\theta
```

`$p$` はパン、`$V$` は音量、`$g_L,g_R$` は左右のゲインです。

<iframe class="code-step" style="aspect-ratio: 680 / 272" src="/slides/code-nexus-audio-mixer-dsp-1/index.html" loading="lazy" title="パンと音量から左右のゲインを決めるコード"></iframe>

WAV は PCM 16/24 bit と IMA ADPCM を読めます。ローパス・ハイパスフィルタとフィードバックディレイは別クラスとしてありますが、ミキサ内で呼ぶ処理はまだなく、バスの階層もありません。Sandbox はミキサを使用します。
