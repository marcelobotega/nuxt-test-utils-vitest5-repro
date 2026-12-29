// @vitest-environment nuxt
import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import App from '~/app.vue'

describe('App', () => {
  it('renders Hello', async () => {
    const wrapper = await mountSuspended(App)
    expect(wrapper.text()).toContain('Hello')
  })
})
