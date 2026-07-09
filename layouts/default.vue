
<script setup lang="ts">
const currentTheme = ref<'light' | 'dark'>('light');
const toggleTheme = () => {
  currentTheme.value = currentTheme.value === 'light' ? 'dark' : 'light';
};
</script>

<template>
  <div :class="['app-theme-wrapper', currentTheme]">
    <header class="navbar border-bottom py-3 px-4 d-flex justify-content-between align-items-center">
      <NuxtLink to="/" class="navbar-brand font-weight-bold m-0">🇲🇩 DeviceMarket</NuxtLink>
      <button class="theme-toggle-btn" @click="toggleTheme" :aria-label="`Switch to ${currentTheme === 'light' ? 'dark' : 'light'} mode`">
        Mode: <span class="text-capitalize">{{ currentTheme }}</span>
      </button>
    </header>
    
    <slot />
  </div>
</template>

<style>
/* Global CSS variables defining our custom properties theme system */
.app-theme-wrapper.light {
  --theme-background: #f4f6f9;
  --theme-bg: #fdfdfd;
  --theme-surface: #ffffff;
  --theme-border: #dee2e6;
  --theme-text-main: #212529;
  --theme-text-muted: #6c757d;
  --theme-image-bg: #f8f9fa;
  --theme-primary: #0d6efd;
  --theme-primary-hover: #0b5ed7;
  --theme-primary-text: #ffffff;
  --theme-shadow: rgba(0,0,0,0.05);
  --theme-focus: #0b5ed7;
}

.app-theme-wrapper.dark {
  --theme-background: #0f172a;
  --theme-bg: #121212;
  --theme-surface: #1e1e1e;
  --theme-border: #333333;
  --theme-text-main: #f8f9fa;
  --theme-text-muted: #a0a0a0;
  --theme-image-bg: #2a2a2a;
  --theme-primary: #375a7f;
  --theme-primary-hover: #2b4764;
  --theme-primary-text: #ffffff;
  --theme-shadow: rgba(0,0,0,0.5);
  --theme-focus: #375a7f;
}

/* Global resets utilizing variables */
body {
  margin: 0;
  background-color: var(--theme-bg);
  color: var(--theme-text-main);
  transition: background-color 0.2s ease, color 0.2s ease;
}

.navbar {
  background-color: var(--theme-surface);
  border-color: var(--theme-border) !important;
}

.navbar-brand {
  color: var(--theme-text-main) !important;
}

.theme-toggle-btn {
  background: none;
  border: 1px solid var(--theme-border);
  color: var(--theme-text-main);
  padding: 0.375rem 0.75rem;
  border-radius: 4px;
  cursor: pointer;
}
</style>