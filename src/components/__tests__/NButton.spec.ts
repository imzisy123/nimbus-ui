import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import NButton from '../NButton.vue'

describe('NButton', () => {
  it('renders the slot and the variant and size classes', () => {
    const wrapper = mount(NButton, {
      props: { variant: 'danger', size: 'lg' },
      slots: { default: 'Reject' },
    })
    expect(wrapper.text()).toBe('Reject')
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['n-button--danger', 'n-button--lg']))
  })

  it('defaults to type="button" so it never submits a form by accident', () => {
    expect(mount(NButton).attributes('type')).toBe('button')
  })

  it('emits click', async () => {
    const wrapper = mount(NButton)
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })

  it('is disabled and busy while loading', () => {
    const wrapper = mount(NButton, { props: { loading: true } })
    expect(wrapper.attributes('disabled')).toBeDefined()
    expect(wrapper.attributes('aria-busy')).toBe('true')
    expect(wrapper.find('.n-button__spinner').exists()).toBe(true)
  })
})
