<script setup lang="ts">
import type { ButtonSize, ButtonVariant } from '../types'

withDefaults(
  defineProps<{
    variant?: ButtonVariant
    size?: ButtonSize
    type?: 'button' | 'submit' | 'reset'
    /** Shows a spinner and blocks clicks while an action runs. */
    loading?: boolean
    disabled?: boolean
  }>(),
  { variant: 'primary', size: 'md', type: 'button', loading: false, disabled: false },
)

defineEmits<{ click: [event: MouseEvent] }>()
</script>

<template>
  <button
    :type="type"
    class="n-button"
    :class="[`n-button--${variant}`, `n-button--${size}`]"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
    @click="$emit('click', $event)"
  >
    <span v-if="loading" class="n-button__spinner" aria-hidden="true" />
    <slot />
  </button>
</template>

<style>
.n-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--n-space-2);
  border: 1px solid transparent;
  border-radius: var(--n-radius-sm);
  font: 600 14px/1 var(--n-font);
  cursor: pointer;
  transition: background-color 0.15s, border-color 0.15s, color 0.15s;
}
.n-button:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--n-color-focus);
}
.n-button:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.n-button--sm { padding: 6px 10px; font-size: 13px; }
.n-button--md { padding: 10px 16px; }
.n-button--lg { padding: 13px 22px; font-size: 15px; }

.n-button--primary {
  background: var(--n-color-primary);
  color: var(--n-color-primary-text);
}
.n-button--primary:not(:disabled):hover { background: var(--n-color-primary-hover); }

.n-button--secondary {
  background: var(--n-color-surface);
  border-color: var(--n-color-border);
  color: var(--n-color-text);
}
.n-button--secondary:not(:disabled):hover { border-color: var(--n-color-primary); }

.n-button--danger {
  background: var(--n-color-danger-fg);
  color: #fff;
}
.n-button--danger:not(:disabled):hover { filter: brightness(0.92); }

.n-button--ghost {
  background: transparent;
  color: var(--n-color-primary);
}
.n-button--ghost:not(:disabled):hover { background: var(--n-color-info-bg); }

.n-button__spinner {
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: n-spin 0.7s linear infinite;
}
@keyframes n-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  .n-button__spinner { animation-duration: 2s; }
}
</style>
