<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue'
import { NBadge, NButton, NDataTable, NTextField, formatAmount, parseAmount } from '../src'
import type { Column, Tone } from '../src'

type Status = 'Pending approval' | 'Approved' | 'Rejected'

interface Transfer extends Record<string, unknown> {
  reference: string
  payee: string
  amount: number
  status: Status
  createdAt: string
}

const statusTone: Record<Status, Tone> = {
  'Pending approval': 'warning',
  Approved: 'success',
  Rejected: 'danger',
}

const theme = ref<'light' | 'dark'>(
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
)
watchEffect(() => document.documentElement.setAttribute('data-theme', theme.value))

const transfers = ref<Transfer[]>([
  { reference: 'TRF-1042', payee: 'Alpha Trading Sdn Bhd', amount: 1250000, status: 'Approved', createdAt: '2026-11-28' },
  { reference: 'TRF-1043', payee: 'Kopi Corner Enterprise', amount: 18990, status: 'Pending approval', createdAt: '2026-11-30' },
  { reference: 'TRF-1044', payee: 'Beta Logistics', amount: 452075, status: 'Rejected', createdAt: '2026-12-01' },
  { reference: 'TRF-1045', payee: 'Gamma Retail', amount: 7300, status: 'Pending approval', createdAt: '2026-12-03' },
])

const columns: Column<Transfer>[] = [
  { key: 'reference', label: 'Reference', sortable: true },
  { key: 'payee', label: 'Payee', sortable: true },
  { key: 'createdAt', label: 'Created', sortable: true },
  { key: 'status', label: 'Status', sortable: true },
  { key: 'amount', label: 'Amount', sortable: true, align: 'right', format: (v) => formatAmount(Number(v), 'MYR') },
]

let nextReference = 1046

const payee = ref('')
const amount = ref('')
const submitted = ref(false)
const saving = ref(false)

const payeeError = computed(() =>
  submitted.value && payee.value.trim().length < 3 ? 'Enter at least 3 characters' : undefined,
)
const amountError = computed(() =>
  submitted.value && !parseAmount(amount.value) ? 'Enter an amount such as 1,250.00' : undefined,
)

async function createTransfer() {
  submitted.value = true
  const minorUnits = parseAmount(amount.value)
  if (payeeError.value || !minorUnits) return

  saving.value = true
  await new Promise((resolve) => setTimeout(resolve, 600))
  transfers.value.unshift({
    reference: `TRF-${nextReference++}`,
    payee: payee.value.trim(),
    amount: minorUnits,
    status: 'Pending approval',
    createdAt: new Date().toISOString().slice(0, 10),
  })
  payee.value = ''
  amount.value = ''
  submitted.value = false
  saving.value = false
}

function decide(reference: string, status: Status) {
  const transfer = transfers.value.find((t) => t.reference === reference)
  if (transfer) transfer.status = status
}

const pendingCount = computed(() => transfers.value.filter((t) => t.status === 'Pending approval').length)
</script>

<template>
  <div class="page">
    <header class="header">
      <div>
        <h1>Nimbus UI</h1>
        <p class="muted">Accessible Vue 3 + TypeScript components for data-heavy fintech screens.</p>
      </div>
      <NButton variant="secondary" size="sm" @click="theme = theme === 'dark' ? 'light' : 'dark'">
        {{ theme === 'dark' ? '☀️ Light' : '🌙 Dark' }} theme
      </NButton>
    </header>

    <section class="card">
      <h2>Buttons and badges</h2>
      <div class="row">
        <NButton>Primary</NButton>
        <NButton variant="secondary">Secondary</NButton>
        <NButton variant="ghost">Ghost</NButton>
        <NButton variant="danger">Danger</NButton>
        <NButton loading>Saving</NButton>
        <NButton disabled>Disabled</NButton>
      </div>
      <div class="row">
        <NBadge>Neutral</NBadge>
        <NBadge tone="info">Info</NBadge>
        <NBadge tone="success" dot>Approved</NBadge>
        <NBadge tone="warning" dot>Pending</NBadge>
        <NBadge tone="danger" dot>Rejected</NBadge>
      </div>
    </section>

    <section class="card">
      <h2>New transfer <span class="muted small">(maker)</span></h2>
      <form class="form" novalidate @submit.prevent="createTransfer">
        <NTextField v-model="payee" label="Payee" required :error="payeeError" placeholder="Company name" />
        <NTextField
          v-model="amount"
          label="Amount (MYR)"
          required
          inputmode="decimal"
          hint="Up to 2 decimal places"
          :error="amountError"
          placeholder="0.00"
        />
        <NButton type="submit" :loading="saving">Submit for approval</NButton>
      </form>
    </section>

    <section class="card">
      <div class="section-head">
        <h2>Transfers <span class="muted small">(checker)</span></h2>
        <NBadge tone="warning">{{ pendingCount }} pending</NBadge>
      </div>
      <NDataTable :columns="columns" :rows="transfers" row-key="reference" caption="Transfers">
        <template #cell-status="{ row }">
          <NBadge :tone="statusTone[row.status as Status]" dot>{{ row.status }}</NBadge>
        </template>
        <template #cell-reference="{ row }">
          <span class="mono">{{ row.reference }}</span>
          <span v-if="row.status === 'Pending approval'" class="actions">
            <NButton size="sm" variant="ghost" @click="decide(String(row.reference), 'Approved')">Approve</NButton>
            <NButton size="sm" variant="ghost" @click="decide(String(row.reference), 'Rejected')">Reject</NButton>
          </span>
        </template>
      </NDataTable>
    </section>

    <footer class="muted small">
      Built with Vue 3, TypeScript and Vite · tested with Vitest ·
      <a href="https://github.com/imzisy123/nimbus-ui">Source on GitHub</a>
    </footer>
  </div>
</template>

<style>
body {
  margin: 0;
  background: var(--n-color-bg);
  color: var(--n-color-text);
  font-family: var(--n-font);
  transition: background-color 0.2s;
}
.page {
  max-width: 1040px;
  margin: 0 auto;
  padding: 40px 24px 64px;
  display: grid;
  gap: 24px;
}
.header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}
h1 { margin: 0 0 4px; font-size: 28px; }
h2 { margin: 0 0 16px; font-size: 17px; }
.muted { color: var(--n-color-text-muted); margin: 0; }
.small { font-size: 13px; font-weight: 400; }
.mono { font-family: var(--n-font-mono); font-size: 13px; }
.card {
  padding: 24px;
  border: 1px solid var(--n-color-border);
  border-radius: var(--n-radius-md);
  background: var(--n-color-surface);
  box-shadow: var(--n-shadow-sm);
}
.row { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
.row + .row { margin-top: 16px; }
.form {
  display: grid;
  grid-template-columns: 2fr 1fr auto;
  gap: 16px;
  align-items: start;
}
.form .n-button { margin-top: 24px; }
.section-head { display: flex; align-items: baseline; justify-content: space-between; }
.actions { display: inline-flex; gap: 4px; margin-left: 8px; }
a { color: var(--n-color-primary); }
@media (max-width: 720px) {
  .form { grid-template-columns: 1fr; }
  .form .n-button { margin-top: 0; }
}
</style>
