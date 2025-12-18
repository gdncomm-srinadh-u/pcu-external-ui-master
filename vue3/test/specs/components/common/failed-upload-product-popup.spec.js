import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import FailedUploadProductPopup from '@vue3/components/common/js/failed-upload-product-popup.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'

setActivePinia(createPinia())


describe('failed-upload-product-popup.js', () => {
  let component
  global.open = vi.fn()
  beforeEach(() => {
    component = shallowMount(FailedUploadProductPopup, {
      mocks: {
        $router: []
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('redirectOnAction as goToDashboard', () => {
    component.vm.isOnListingPage = true
    expect(component.vm.redirectOnAction('later')).toBeUndefined()
  })

  it('redirectOnAction as goToDashboard on search page', () => {
    component.vm.isOnListingPage = false
    expect(component.vm.redirectOnAction('later')).toBeUndefined()
  })

  it('redirectOnAction as goToDashboard on search page', () => {
    component.vm.isOnListingPage = false
    expect(component.vm.redirectOnAction('dashBoard')).toBeUndefined()
  })

  it('redirectOnAction as completePickupPoint', () => {
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }]
    }

    useCommonStore().mutateUserDetails(userDetails)
    expect(component.vm.redirectOnAction('completePickupPoint')).toBeUndefined()
  })

  it('redirectOnAction as completePickupPoint', () => {
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PICKUP-POINT']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }]
    }

    useCommonStore().mutateUserDetails(userDetails)
    expect(component.vm.redirectOnAction('completePickupPoint')).toBeUndefined()
  })
})
