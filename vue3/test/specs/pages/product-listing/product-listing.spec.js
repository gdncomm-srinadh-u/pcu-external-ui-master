import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import { createTestingPinia } from '@pinia/testing'
import productListing from '@vue3/pages/product-listing/js/product-listing.js'
import i18n from '@vue3/i18n'
global.window.dataLayer = []

vi.mock('@vue3/api/product-listing-service', () => ({
  getSyncStockAndProductPermission: vi.fn((successCB, errorCB) => {
    successCB({
      body: {
        value: {}
      }
    })
    errorCB({ body: { errorMessage: 'some error' } })
  }),
  sentMail: vi.fn((successCB, errorCB) => {
    successCB({
      body: {
        value: {}
      }
    })
    errorCB({ body: { errorMessage: 'some error' } })
  })
}))


describe('productListing', () => {
  let component
  beforeEach(() => {
    component = shallowMount(productListing, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      mocks: {
        $t: vi.fn(),
        $router: {currentRoute: {path: '/'}},
        $toast: {
          open: vi.fn()
        }
      },

      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('defaultCall', () => {
    component.vm.mounted
  })
  it('notifyMerchantCare', () => {
    component.vm.notifyMerchantCare(true)
    expect(component.vm.openDialog).toBeTruthy()
  })

  it('notifyMerchantCare', () => {
    component.vm.notifyMerchantCare(false)
    expect(component.vm.openDialog).toBeTruthy()
  })
  it('closeNotification', () => {
    component.vm.closeNotification()
    expect(component.vm.openDialog).toBeFalsy()
  })
  it('callOnMailSentSuccess', () => {
    component.vm.callOnMailSentSuccess()
    expect(component.vm.sentMailStatus).toBeTruthy()
  })
  it('NotificationMerchantCare', () => {
    let data = {
      type: 'cancel'
    }
    component.vm.notificationMerchantCare(data)
    expect(component.vm.openDialog).toBeFalsy()
  })

  it('NotificationMerchantCare', () => {
    let data = {
      type: 'canceled'
    }
    component.vm.notificationMerchantCare(data)
    expect(component.vm.openDialog).toBeFalsy()
  })
  afterEach(() => {
    component.destroy()
  })
})
