import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import CancelPopup from '@vue3/components/RA-Product/js/cancel-popup.js'
import { useRoute } from 'vue-router'
import { setActivePinia, createPinia } from 'pinia'
import { getOriginScreen, refreshDataLayer, pushToDataLayer } from '@vue3/utils/tracker.js'

setActivePinia(createPinia())

vi.mock('@vue3/utils/tracker.js', () => ({
  getOriginScreen: vi.fn(),
  refreshDataLayer: vi.fn(),
  pushToDataLayer: vi.fn()
}))

beforeEach(() => {
  // Mocking window.dataLayer
  global.window.dataLayer = { push: vi.fn() }

  // Mocking `useRoute` to return default route object
  vi.mock('vue-router', () => ({
    useRoute: vi.fn()
  }))
})

describe('CancelPopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(CancelPopup, {
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('check data to be function', () => {
    expect(typeof CancelPopup.components).toBe('object')
  })

  it('trackUserAction', () => {
    getOriginScreen.mockReturnValue('add-product')
    useRoute.mockReturnValueOnce({ name: 'CreateNewProduct', matched: [] })
    component.vm.route = useRoute()
    component.vm.trackUserAction('cancel')
    expect(refreshDataLayer).toHaveBeenCalled()
    expect(pushToDataLayer).toHaveBeenCalledWith({
      event: 'button_click',
      params: {
        origin_screen: 'add-product',
        component: 'add_product_cancel',
        cp1: 'cancel',
        cp5: ''
      }
    })
  })

  it('trackUserAction unknown route', () => {
    getOriginScreen.mockReturnValue(undefined)
    useRoute.mockReturnValueOnce({ name: 'unknownRoute', matched: [] })
    component.vm.route = useRoute()
    component.vm.trackUserAction('cancel')
    expect(refreshDataLayer).not.toHaveBeenCalled()
    expect(pushToDataLayer).not.toHaveBeenCalled()
  })
})
