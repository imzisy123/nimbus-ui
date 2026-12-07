<script setup lang="ts" generic="T extends Record<string, unknown>">
import { computed, ref } from 'vue'
import type { Column, SortDirection } from '../types'

const props = withDefaults(
  defineProps<{
    columns: Column<T>[]
    rows: T[]
    /** Property that identifies a row. Used as the render key. */
    rowKey: keyof T & string
    /** Accessible table name. Visually hidden. */
    caption?: string
    emptyText?: string
  }>(),
  { caption: undefined, emptyText: 'No records found' },
)

const emit = defineEmits<{ sort: [key: string, direction: SortDirection] }>()

const sortKey = ref<string | null>(null)
const sortDirection = ref<SortDirection>('asc')

function toggleSort(column: Column<T>) {
  if (!column.sortable) return
  if (sortKey.value === column.key) {
    sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortKey.value = column.key
    sortDirection.value = 'asc'
  }
  emit('sort', column.key, sortDirection.value)
}

function compare(a: unknown, b: unknown): number {
  if (typeof a === 'number' && typeof b === 'number') return a - b
  return String(a ?? '').localeCompare(String(b ?? ''), undefined, { numeric: true })
}

const sortedRows = computed(() => {
  const key = sortKey.value
  if (key === null) return props.rows
  const factor = sortDirection.value === 'asc' ? 1 : -1
  return [...props.rows].sort((a, b) => compare(a[key], b[key]) * factor)
})

function ariaSort(column: Column<T>) {
  if (!column.sortable) return undefined
  if (sortKey.value !== column.key) return 'none'
  return sortDirection.value === 'asc' ? 'ascending' : 'descending'
}

function cellText(row: T, column: Column<T>): string {
  const value = row[column.key]
  return column.format ? column.format(value, row) : String(value ?? '')
}
</script>

<template>
  <div class="n-table">
    <table>
      <caption v-if="caption" class="n-sr-only">{{ caption }}</caption>
      <thead>
        <tr>
          <th
            v-for="column in columns"
            :key="column.key"
            scope="col"
            :aria-sort="ariaSort(column)"
            :class="`n-table__cell--${column.align ?? 'left'}`"
          >
            <button
              v-if="column.sortable"
              type="button"
              class="n-table__sort"
              :class="{ 'n-table__sort--active': sortKey === column.key }"
              @click="toggleSort(column)"
            >
              {{ column.label }}
              <span class="n-table__sort-icon" aria-hidden="true">
                {{ sortKey !== column.key ? '↕' : sortDirection === 'asc' ? '↑' : '↓' }}
              </span>
            </button>
            <template v-else>{{ column.label }}</template>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in sortedRows" :key="String(row[rowKey])">
          <td
            v-for="column in columns"
            :key="column.key"
            :class="`n-table__cell--${column.align ?? 'left'}`"
          >
            <slot :name="`cell-${column.key}`" :row="row" :value="row[column.key]">
              {{ cellText(row, column) }}
            </slot>
          </td>
        </tr>
        <tr v-if="sortedRows.length === 0">
          <td :colspan="columns.length" class="n-table__empty">{{ emptyText }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style>
.n-table {
  overflow-x: auto;
  border: 1px solid var(--n-color-border);
  border-radius: var(--n-radius-md);
  background: var(--n-color-surface);
  box-shadow: var(--n-shadow-sm);
}
.n-table table {
  width: 100%;
  border-collapse: collapse;
  font: 14px var(--n-font);
  color: var(--n-color-text);
}
.n-table th,
.n-table td {
  padding: 12px 16px;
  border-bottom: 1px solid var(--n-color-border);
}
.n-table th {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--n-color-text-muted);
  background: var(--n-color-bg);
}
.n-table tbody tr:last-child td { border-bottom: none; }
.n-table tbody tr:hover td { background: var(--n-color-bg); }
.n-table__cell--left { text-align: left; }
.n-table__cell--center { text-align: center; }
.n-table__cell--right { text-align: right; font-variant-numeric: tabular-nums; }
.n-table__sort {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  text-transform: inherit;
  cursor: pointer;
}
.n-table__sort:focus-visible {
  outline: 2px solid var(--n-color-primary);
  outline-offset: 2px;
}
.n-table__sort--active { color: var(--n-color-text); }
.n-table__sort-icon { font-size: 11px; opacity: 0.7; }
.n-table__empty {
  padding: 32px 16px;
  text-align: center;
  color: var(--n-color-text-muted);
}
.n-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
</style>
