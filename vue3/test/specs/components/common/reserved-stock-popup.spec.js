import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ReservedStockPopUp from '@vue3/components/common/js/reserved-stock-popup.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
setActivePinia(createPinia())


vi.mock('@vue3/api/product-detail-service', () => {
  return {
    default: {
      getReservedStockData: vi.fn((itemSku, pickupPointCode, params, success, errorHandler) => {
        success({body: {
          'success': true,
          'requestId': 'sachin.sekhar@gdn-commerce.com--5198802471340058993',
          'value': {
            'waitingForPayment': 80,
            'orderInProgress': 20
          }
        }})
        errorHandler({ body: { errorMessage: 'some error' } })
      })
    }
  }
})
describe('ReservedStockPopUp', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ReservedStockPopUp, {
      mocks: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      propsData: {
        reservedStockObj: {
          isWareHouse: true
        }
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('showReservedStockInfo true', () => {
    component.vm.titles = ['Type Reserved', 'Total Reserved']
    expect(component.vm.showReservedStockInfo(true)).toBeUndefined()
  })
  it('closeDialogBox', () => {
    const component = shallowMount(ReservedStockPopUp, {
      mocks: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      propsData: {
        reservedStockObj: {
          isWareHouse: false
        }
      }
    })
    component.vm.visibleModal = false
    expect(component.vm.closeDialogBox()).toBeUndefined()
  })
})
