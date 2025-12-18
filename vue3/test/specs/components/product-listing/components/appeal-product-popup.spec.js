import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import AppealProductPopup from '@vue3/components/product-listing/components/js/appeal-product-popup.js'
import i18n from '@vue3/i18n'
import { setActivePinia, createPinia } from 'pinia'

setActivePinia(createPinia())

vi.mock('@vue3/api/product-detail-service', () => {
  return {
    default: {
      submitToReview: vi.fn((data, successCB, errorCB = () => {}) => {
        successCB({
          body: {
            value: {
              productReview: true,
              reviewType: 'Post-live'
            },
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      appealInProgressProduct: vi.fn((reqBody, successCB, errorCB = () => {}) => {
        successCB({
          body: {
            "success": true,
            "requestId": "kishore.shiyam@mailinator.com-3815426c-f4f8-4055-bf18-6db874d0e194",
            "value": true
          }
        })
        errorCB({ body: { errorCode:'ERR-PBP-100108', errorMessage: 'some error' }})
      })
    }
}
})

describe('AppealProductPopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(AppealProductPopup, {
      mocks: {
        $router: [],
        $t: vi.fn(),
        click: vi.fn()
      },
      propsData: {
        appealActionData: {
          productCode: 'MTA-0517665',
          productSku: 'TOQ-15120-00623'
        }
      },
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('closeAppealPopup', () => {
    expect(component.vm.closeAppealPopup()).toBeUndefined()
  })
  it('appealProduct', () => {
    component.vm.$route = {name: 'WaitingForApproval'}
    expect(component.vm.appealProduct()).toBeUndefined()
  })
  it('appealProduct', () => {
    component.vm.$route = {name: 'NeedCorrection'}
    expect(component.vm.appealProduct()).toBeUndefined()
  })
  it('appealProductFailure', () => {
    const error = {body:{errorCode:'ERR-PBP-100108', errorMessage: 'some error'}}
    expect(component.vm.appealProductFailure(error)).toBeUndefined()
  })
  it('appealProductSuccess', () => {
    component.vm.$route = {name: 'WaitingForApproval'}
    expect(component.vm.appealProductSuccess()).toBeUndefined()
  })
  it('appealProductSuccess else', () => {
    component.vm.$route = {name: 'NeedCorrection'}
    expect(component.vm.appealProductSuccess()).toBeUndefined()
  })
})
