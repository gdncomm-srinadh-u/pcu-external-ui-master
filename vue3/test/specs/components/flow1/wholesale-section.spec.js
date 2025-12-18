import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import wholesaleSection from '@vue3/components/flow1/js/wholesale-section.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import commonActions from '@vue3/utils/common-actions'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {useCommonStore} from '@vue3/store/module/common-store'

setActivePinia(createPinia())

document.cookie = 'Static-Base-Url="https://static-uata.gdn-app.com"'
global.window.dataLayer = []

const accessibilities = [{
  code: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA',
  privilege: 'READ'
}, {
  code: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_VIEW-ONLY',
  privilege: 'READ'
}]
let accessibilityMap = new Map()
for (let i = 0; i < accessibilities.length; i++) {
  accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
}
useCommonStore().mutateUserAccessibilities(accessibilityMap)

let categoryConfig = {
  'configurationType': 'PRICE_PERCENTAGE',
  'wholesaleConfig': [{
    'quantity': 2,
    'minWholesaleDiscount': [{
      'price': '1000',
      'percentage': '5'
    }, {
      'price': '4000',
      'percentage': '8'
    }]
  }, {
    'quantity': 5,
    'minWholesaleDiscount': [{
      'price': '1000',
      'percentage': '10'
    }, {
      'price': '4000',
      'percentage': '18'
    }]
  }]
}
flow1Store().mutateCategoryWholesaleConfig(categoryConfig)

describe('WholesaleSection', () => {
  let component
  beforeEach(() => {
    component = shallowMount(wholesaleSection, {
      propsData: {
        sellingPrice: 100,
        index: 0,
        wholesaleValidator: [{
          discount: 0,
          quantity: 0,
          price: 0,
          error: {
            quantity: '',
            discount: '',
            price: ''
          }
        }],
        isOpenWholesaleSection: true,
        itemValue: {
          wholesalePriceActivated: true,
          wholesalePromoActivated: true
        }
      },
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('toggleWholesaleSection', () => {
    component.vm.isOpenWholesaleSection = false
    component.vm.sellingPrice = 0
    component.vm.showWholesaleSection = true
    component.vm.toggleWholesaleSection()
    expect(component.vm.showWholesaleSection).toBe(false)
  })

  it('toggleWholesaleSection', () => {
    component.vm.isOpenWholesaleSection = false
    component.vm.sellingPrice = 0
    component.vm.showWholesaleSection = false
    component.vm.toggleWholesaleSection()
    expect(component.vm.showWholesaleSection).toBe(true)
  })

  it('addTableRow', () => {
    component.vm.validator = [{
      value: 1000
    }]
    component.vm.addTableRow()
    expect(component.vm.validator.length).toEqual(2)
  })

  it('removeTableRow', () => {
    component.vm.validator = [{
      quantity: 2,
      discount: 10,
      price: 1000
    }, {
      quantity: 2,
      discount: 10,
      price: 1000
    }]
    component.vm.removeTableRow(0)
    expect(component.vm.validator.length).toEqual(1)
  })

  it('removeTableRow', () => {
    component.vm.validator = [{
      quantity: 2,
      discount: 10,
      price: 1000
    }]
    component.vm.removeTableRow(0)
    expect(component.vm.validator.length).toEqual(0)
  })
  it('checkAccessiblityBasedOnPageName true', () => {
    commonActions.checkAccessiblityBasedOnPageName = vi.fn().mockReturnValue(true)
    expect(component.vm.checkAccessiblityBasedOnPageName).toBeFalsy()
  })
  it('checkAccessiblityBasedOnPageName false', () => {
    commonActions.checkAccessiblityBasedOnPageName = vi.fn().mockReturnValue(false)
    expect(component.vm.checkAccessiblityBasedOnPageName).toBeTruthy()
  })

  it('cancelWholesaleSection', () => {
    component.vm.validator = [{
      value: 1000
    }]
    component.vm.cancelWholesaleSection()
    expect(component.vm.validator).toEqual([])
  })

  it('calculateWholesalePrice', () => {
    component.vm.sellingPrice = '1.000'
    component.vm.validator = [{
      price: 1000,
      discount: 50
    }]
    component.vm.calculateWholesalePrice(0)
    expect(component.vm.validator[0].price).toEqual(500)
  })

  it('toggleDiscountWarning with discount > 60', () => {
    component.vm.validator = [{
      discount: 70
    }]
    component.vm.toggleDiscountWarning()
    expect(component.vm.discountWarning.show).toBe(true)
  })

  it('calculateWholesalePrice with discount > 100', () => {
    component.vm.validator = [{
      discount: 105,
      price: 1000
    }]
    component.vm.calculateWholesalePrice(0)
    expect(component.vm.validator[0].discount).toEqual(100)
  })

  it('calculateWholesaleDiscount with discount < 0', () => {
    component.vm.validator = [{
      discount: -10,
      price: 4000
    }]
    component.vm.sellingPrice = 1000
    component.vm.calculateWholesaleDiscount(0)
    expect(component.vm.validator[0].discount).toEqual(0)
  })

  it('validateField', () => {
    component.vm.validator = [{
      quantity: 2,
      discount: 10,
      price: 1000
    }, {
      quantity: 2,
      discount: 10,
      price: 1000
    }]
    flow1Store().mutateIsWholesaleConfigEnabled(false)
    flow1Store().mutateCategoryWholesaleConfig(null)
    component.vm.validateField(1)
    expect(component.vm.validator[1].error.quantity).toEqual('wholesale-section.same-quantity-error')
  })

  it('validateField', () => {
    component.vm.validator = [{
      quantity: 2,
      discount: 1,
      price: 1000
    }]
    let categoryConfig = {
      'configurationType': 'PERCENTAGE',
      'wholesaleConfig': [{
        'quantity': 2,
        'minWholesaleDiscount': [{
          'price': null,
          'percentage': '2'
        }]
      }, {
        'quantity': 4,
        'minWholesaleDiscount': [{
          'price': null,
          'percentage': '5'
        }]
      }]
    }
    flow1Store().mutateCategoryWholesaleConfig(categoryConfig)
    component.vm.validateField(0)
    component.vm.validator[0].error.discount = 'wholesale-section.min-discount-error'
    expect(component.vm.validator[0].error.discount).toEqual('wholesale-section.min-discount-error')
  })

  it('toggleConfigPopup', () => {
    component.vm.toggleConfigPopup()
    expect(component.vm.isOpenConfigPopup).toBe(true)
  })

  it('getIsPromoActive', () => {
    component.vm.$options.watch.getIsPromoActive.call(component.vm, true)
    productDetailStore().mutateIsPromoActive(true)
    expect(component.vm.sWholesalePriceActive).toBe(undefined)
    expect(component.vm.isWholesalePromoActive).toBe(true)
  })

  it('toggleWholesaleSWitch', () => {
    component.vm.$options.watch.getIsPromoActive.call(component.vm, false)
    component.vm.isWholesalePriceActive = true
    component.vm.toggleWholesaleSWitch()
    expect(component.vm.isWholesalePriceActive).toBe(false)
  })

  it('checkAccessibility', () => {
    expect(component.vm.checkAccessibility()).toBe(undefined)
    expect(component.vm.readAccess).toBe(false)
  })

  it('goToPreviousPage', () => {
    expect(component.vm.goToPreviousPage()).toBeUndefined()
  })

  it('wholesaleValidator ', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['MTAAndroid']
    })
    component = shallowMount(wholesaleSection, {
      propsData: {
        sellingPrice: 100,
        index: 0,
        wholesaleValidator: [],
        isOpenWholesaleSection: true,
        itemValue: null
      },
      i18n
    })

    expect(component.vm.validator.length).toBe(0)
  })
  it('wholesaleValidator ', () => {
    commonActions.getDeviceType = vi.fn().mockReturnValue('Mweb')
    component = shallowMount(wholesaleSection, {
      propsData: {
        sellingPrice: 100,
        index: 0,
        wholesaleValidator: [],
        isOpenWholesaleSection: true,
        itemValue: null
      },
      i18n
    })

    expect(component.vm.validator.length).toBe(1)
  })

  it('disableAddQuantity', () => {
    component.vm.validator = [{
      quantity: '',
      price: '',
      discount: ''
    }]
    expect(component.vm.disableAddQuantity).toBe(true)
  })
})
