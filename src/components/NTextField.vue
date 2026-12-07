<script setup lang="ts">
import { computed, useId } from 'vue'

const model = defineModel<string>({ default: '' })

const props = defineProps<{
  label: string
  hint?: string
  /** When set, the field is marked invalid and the message is announced. */
  error?: string
  type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url'
  placeholder?: string
  required?: boolean
  disabled?: boolean
  inputmode?: 'text' | 'decimal' | 'numeric' | 'email' | 'tel' | 'search' | 'url'
}>()

const id = useId()
const hintId = `${id}-hint`
const errorId = `${id}-error`

const describedBy = computed(() => {
  if (props.error) return errorId
  if (props.hint) return hintId
  return undefined
})
</script>

<template>
  <div class="n-field" :class="{ 'n-field--invalid': !!error }">
    <label :for="id" class="n-field__label">
      {{ label }}<span v-if="required" class="n-field__required" aria-hidden="true">*</span>
    </label>
    <input
      :id="id"
      v-model="model"
      class="n-field__input"
      :type="type ?? 'text'"
      :inputmode="inputmode"
      :placeholder="placeholder"
      :required="required"
      :disabled="disabled"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="describedBy"
    />
    <p v-if="error" :id="errorId" class="n-field__message n-field__message--error" role="alert">
      {{ error }}
    </p>
    <p v-else-if="hint" :id="hintId" class="n-field__message">{{ hint }}</p>
  </div>
</template>

<style>
.n-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-family: var(--n-font);
}
.n-field__label {
  font-size: 13px;
  font-weight: 600;
  color: var(--n-color-text);
}
.n-field__required {
  margin-left: 2px;
  color: var(--n-color-danger-fg);
}
.n-field__input {
  padding: 10px 12px;
  border: 1px solid var(--n-color-border);
  border-radius: var(--n-radius-sm);
  background: var(--n-color-surface);
  color: var(--n-color-text);
  font: 14px var(--n-font);
  transition: border-color 0.15s, box-shadow 0.15s;
}
.n-field__input:focus {
  outline: none;
  border-color: var(--n-color-primary);
  box-shadow: 0 0 0 3px var(--n-color-focus);
}
.n-field__input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.n-field--invalid .n-field__input { border-color: var(--n-color-danger-fg); }
.n-field__message {
  margin: 0;
  font-size: 12px;
  color: var(--n-color-text-muted);
}
.n-field__message--error { color: var(--n-color-danger-fg); }
</style>
