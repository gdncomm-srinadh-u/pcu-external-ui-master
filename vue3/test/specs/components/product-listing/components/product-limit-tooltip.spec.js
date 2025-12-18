import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ProductLimitTooltip from '@vue3/components/product-listing/components/js/product-limit-tooltip.js'
import i18n from '@vue3/i18n'
import { setActivePinia, createPinia } from 'pinia'

setActivePinia(createPinia())

global.window.dataLayer = []

window.URL.createObjectURL = function () {}

describe('ProductLimitTooltip', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ProductLimitTooltip, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('openOfficialStore', () => {
    expect(component.vm.openOfficialStore('https://seller.blibli.com/pengembangan-usaha/official-store')).toBeUndefined()
  })
})
