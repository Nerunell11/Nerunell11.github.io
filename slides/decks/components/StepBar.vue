<script setup>
// 埋め込み用デッキ (code-*.md) の下に置く操作バー。
// コードブロックの {all|4-5|...} で刻んだ段階を、ボタンで前後に送る。notes は段階ごとの説明。
defineProps({ notes: { type: Array, required: true } });
</script>

<template>
  <div class="step-bar">
    <button class="step-button" :disabled="$nav.clicks <= 0" aria-label="前の段階" @click="$nav.prev()">←</button>
    <span class="step-count">{{ $nav.clicks + 1 }} / {{ notes.length }}</span>
    <button
      class="step-button"
      :disabled="$nav.clicks >= notes.length - 1"
      aria-label="次の段階"
      @click="$nav.next()"
    >
      →
    </button>
    <span class="step-note" aria-live="polite">{{ notes[$nav.clicks] }}</span>
  </div>
</template>
