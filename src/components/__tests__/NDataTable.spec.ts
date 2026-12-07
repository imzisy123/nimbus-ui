import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import type { Column } from '../../types'
import NDataTable from '../NDataTable.vue'

// @vue/test-utils mounts generic components with T = Record<string, unknown>,
// so the test data uses that type.
type Payment = Record<string, unknown>

const rows: Payment[] = [
  { id: 'p1', payee: 'Beta Sdn Bhd', amount: 500 },
  { id: 'p2', payee: 'Alpha Trading', amount: 12000 },
  { id: 'p3', payee: 'Gamma Retail', amount: 90 },
]

const columns: Column<Payment>[] = [
  { key: 'payee', label: 'Payee', sortable: true },
  { key: 'amount', label: 'Amount', sortable: true, align: 'right', format: (v) => `#${String(v)}` },
]

const firstColumn = (wrapper: ReturnType<typeof mount>) =>
  wrapper.findAll('tbody tr').map((tr) => tr.find('td').text())

describe('NDataTable', () => {
  it('renders rows in the given order and applies format', () => {
    const wrapper = mount(NDataTable, { props: { columns, rows, rowKey: 'id' } })
    expect(firstColumn(wrapper)).toEqual(['Beta Sdn Bhd', 'Alpha Trading', 'Gamma Retail'])
    expect(wrapper.find('tbody td.n-table__cell--right').text()).toBe('#500')
  })

  it('sorts text ascending, then descending, and updates aria-sort', async () => {
    const wrapper = mount(NDataTable, { props: { columns, rows, rowKey: 'id' } })
    const header = wrapper.findAll('th')[0]!
    expect(header.attributes('aria-sort')).toBe('none')

    await header.find('button').trigger('click')
    expect(firstColumn(wrapper)).toEqual(['Alpha Trading', 'Beta Sdn Bhd', 'Gamma Retail'])
    expect(header.attributes('aria-sort')).toBe('ascending')

    await header.find('button').trigger('click')
    expect(firstColumn(wrapper)).toEqual(['Gamma Retail', 'Beta Sdn Bhd', 'Alpha Trading'])
    expect(header.attributes('aria-sort')).toBe('descending')
    expect(wrapper.emitted('sort')).toEqual([
      ['payee', 'asc'],
      ['payee', 'desc'],
    ])
  })

  it('sorts numbers by value, not as text', async () => {
    const wrapper = mount(NDataTable, { props: { columns, rows, rowKey: 'id' } })
    await wrapper.findAll('th')[1]!.find('button').trigger('click')
    expect(firstColumn(wrapper)).toEqual(['Gamma Retail', 'Beta Sdn Bhd', 'Alpha Trading'])
  })

  it('does not change the rows prop when sorting', async () => {
    const input = [...rows]
    const wrapper = mount(NDataTable, { props: { columns, rows: input, rowKey: 'id' } })
    await wrapper.findAll('th')[0]!.find('button').trigger('click')
    expect(input.map((r) => r.id)).toEqual(['p1', 'p2', 'p3'])
  })

  it('renders a custom cell slot', () => {
    const wrapper = mount(NDataTable, {
      props: { columns, rows, rowKey: 'id' },
      slots: { 'cell-payee': '<strong>{{ params.value }}</strong>' },
    })
    expect(wrapper.find('tbody strong').text()).toBe('Beta Sdn Bhd')
  })

  it('shows the empty text when there are no rows', () => {
    const wrapper = mount(NDataTable, {
      props: { columns, rows: [], rowKey: 'id', emptyText: 'No payments yet' },
    })
    expect(wrapper.find('.n-table__empty').text()).toBe('No payments yet')
  })
})
