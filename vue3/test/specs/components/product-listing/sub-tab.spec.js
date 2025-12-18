import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import subTab from '@vue3/components/product-listing/tabs/js/sub-tab.js'
import i18n from '@vue3/i18n'
import {useCommonStore} from '@vue3/store/module/common-store'

setActivePinia(createPinia())

global.window.dataLayer = []

vi.mock('@vue3/api/product-listing-service', () => ({
  sentMail: vi.fn((successCB, errorCB) => {
    successCB({
      body: {
        value: {}
      }
    })
    errorCB({ body: { errorMessage: 'some error' } })
  }),
  getMailVisibilityStatus: vi.fn((successCB, errorCB) => {
    successCB({
      body: {
        value: {}
      }
    })
    errorCB({ body: { errorMessage: 'some error' } })
  })
}))
describe('mainTab', () => {
  let component
  beforeEach(() => {
    component = shallowMount(subTab, {
      mocks: {
        $t: vi.fn(),
        $router: {currentRoute: {path: '/in-process/waiting-for-approval'}},
        $route: {name: 'all'}
      },
      propsData: {
        stockCounts: 10
      },
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('mounted_TabIsUnitTest_Success', () => {
    component = shallowMount(subTab, {
      mocks: {
        $t: vi.fn(),
        $router: [],
        $route: {name: 'inStockProduct'}
      },
      propsData: {
        stockCounts: 10
      },
      i18n
    })
  })

  it('convertCurrency', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.languageKey = 'id'
    expect(component.vm.convertCurrency(1234)).toMatch(/1.234|1.2345/)
  })
  it('convertCurrency', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.languageKey = 'en'
    expect(component.vm.convertCurrency(1234)).toMatch(/1.234|1.234/)
  })
  it('tabClick', () => {
    component.vm.$router = []
    expect(component.vm.tabClick('all')).toBeUndefined()
  })
})
