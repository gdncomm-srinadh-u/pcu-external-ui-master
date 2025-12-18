import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, vi } from 'vitest'
import StoreQRPopupStep1 from '@vue3/components/qr-code/js/store-qr-popup-step1.js'
import { createTestingPinia } from '@pinia/testing'
import i18n from '@vue3/i18n'

document.cookie = document.cookie = 'Static-Base-Url="https://static-uatb.gdn-app.com"'

describe('store-qr-popup-step1.js', () => {
  let component
  global.open = vi.fn()
  beforeEach(() => {
    component = shallowMount(StoreQRPopupStep1, {
      mocks: {
        $router: [],
        i18n,
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        selectedPickupPointsObj: {}
      },
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('selectPickupPointType', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.selectPickupPointType('ALL')
    expect(spy).toHaveBeenCalledWith('selectPickupPointType', 'ALL')
  })

  it('getPickupPointDetails', () => {
    expect(component.vm.getPickupPointDetails()).toBeUndefined()
  })
})
