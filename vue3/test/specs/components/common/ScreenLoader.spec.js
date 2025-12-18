import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ScreenLoader from '@vue3/components/common/js/screen-loader.js'

describe('screen-loader', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ScreenLoader)
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('data imagePath', () => {
    expect(typeof ScreenLoader.data).toBe('function')
  })
})
