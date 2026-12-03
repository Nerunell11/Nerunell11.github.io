import { defineShikiSetup } from '@slidev/types';

// 本文のコードブロック (astro.config.mjs の shikiConfig) と同じ、Visual Studio 系の配色にする。
export default defineShikiSetup(() => ({
  themes: {
    dark: 'dark-plus',
    light: 'light-plus',
  },
}));
