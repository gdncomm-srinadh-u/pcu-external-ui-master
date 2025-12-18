import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import SectionLoader from '@vue3/components/common/js/section-loader.js'

describe('screen-loader', () => {
  let component
  beforeEach(() => {
    component = shallowMount(SectionLoader)
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('data imagePath', () => {
    expect(typeof SectionLoader.data).toBe('function')
  })
})
