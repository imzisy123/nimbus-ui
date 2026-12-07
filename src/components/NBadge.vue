<script setup lang="ts">
import type { Tone } from '../types'

withDefaults(defineProps<{ tone?: Tone; dot?: boolean }>(), { tone: 'neutral', dot: false })
</script>

<template>
  <span class="n-badge" :class="`n-badge--${tone}`">
    <span v-if="dot" class="n-badge__dot" aria-hidden="true" />
    <slot />
  </span>
</template>

<style>
.n-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: var(--n-radius-pill);
  font: 600 12px/1.5 var(--n-font);
  white-space: nowrap;
}
.n-badge__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
.n-badge--neutral { background: var(--n-color-neutral-bg); color: var(--n-color-neutral-fg); }
.n-badge--info { background: var(--n-color-info-bg); color: var(--n-color-info-fg); }
.n-badge--success { background: var(--n-color-success-bg); color: var(--n-color-success-fg); }
.n-badge--warning { background: var(--n-color-warning-bg); color: var(--n-color-warning-fg); }
.n-badge--danger { background: var(--n-color-danger-bg); color: var(--n-color-danger-fg); }
</style>
