import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ProductLimitPopup from '@vue3/components/product-listing/components/js/product-limit-popup.js'
import i18n from '@vue3/i18n'
import { setActivePinia, createPinia } from 'pinia'

setActivePinia(createPinia())

describe('ProductLimitPopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ProductLimitPopup, {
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
  it('openListingPage', () => {
    expect(component.vm.openListingPage()).toBeUndefined()
  })
})
