import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import NTextField from '../NTextField.vue'

describe('NTextField', () => {
  it('links the label to the input', () => {
    const wrapper = mount(NTextField, { props: { label: 'Reference' } })
    const id = wrapper.find('input').attributes('id')
    expect(id).toBeTruthy()
    expect(wrapper.find('label').attributes('for')).toBe(id)
  })

  it('supports v-model', async () => {
    const wrapper = mount(NTextField, {
      props: {
        label: 'Reference',
        modelValue: '',
        'onUpdate:modelValue': (value: string) => wrapper.setProps({ modelValue: value }),
      },
    })
    await wrapper.find('input').setValue('INV-2041')
    expect(wrapper.props('modelValue')).toBe('INV-2041')
  })

  it('describes the input with the hint', () => {
    const wrapper = mount(NTextField, { props: { label: 'Amount', hint: 'In MYR' } })
    const hint = wrapper.find('.n-field__message')
    expect(wrapper.find('input').attributes('aria-describedby')).toBe(hint.attributes('id'))
  })

  it('marks the input invalid and announces the error instead of the hint', () => {
    const wrapper = mount(NTextField, {
      props: { label: 'Amount', hint: 'In MYR', error: 'Enter a valid amount' },
    })
    const input = wrapper.find('input')
    const error = wrapper.find('[role="alert"]')
    expect(input.attributes('aria-invalid')).toBe('true')
    expect(error.text()).toBe('Enter a valid amount')
    expect(input.attributes('aria-describedby')).toBe(error.attributes('id'))
    expect(wrapper.text()).not.toContain('In MYR')
  })
})
