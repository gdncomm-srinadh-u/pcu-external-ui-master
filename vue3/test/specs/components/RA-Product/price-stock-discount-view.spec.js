import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import PriceStockDiscountView from '@vue3/components/RA-Product/js/price-stock-discount-view.js'
import {useCommonStore} from '@vue3/store/module/common-store'
setActivePinia(createPinia())

describe('PriceStockDiscountView', () => {
  let component
  beforeEach(() => {
    component = shallowMount(PriceStockDiscountView, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('toggleWholesaleSection', () => {
    expect(component.vm.toggleWholesaleSection()).toBeUndefined()
  })
  it('convertCurrency', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.languageKey = 'id'
    expect(component.vm.convertCurrency(1000)).toMatch(/1,000|1.000/)
  })

  it('convertCurrency', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.languageKey = 'en'
    expect(component.vm.convertCurrency(1000)).toBe('1,000')
  })
  it('wholesalePrice', () => {
    expect(component.vm.getWholesalePrice(100, 10)).toBe(90)
  })
  it('checkMultiPickupEnabled', () => {
    expect(component.vm.checkMultiPickupEnabled()).toBeUndefined()
  })
  it('togglePromoPopup', () => {
    component.vm.isPromoPoupOpen = false
    component.vm.togglePromoPopup([{
      itemSku: '123-BAC',
      itemName: 'asdf',
      promoTypes: ['CAMPAIGN'],
      pickupPointCode: 'PP-12345'
    }], 0)
    expect(component.vm.isPromoPoupOpen).toBeTruthy()
  })

  it('togglePromoPopup', () => {
    component.vm.isPromoPoupOpen = true
    component.vm.togglePromoPopup([{
      itemSku: '123-BAC',
      itemName: 'asdf',
      promoTypes: ['PROMO'],
      pickupPointCode: 'PP-12345'
    }], 0)
    expect(component.vm.isPromoPoupOpen).toBeFalsy()
  })
  it('getFormattedPrice', () => {
    expect(component.vm.getFormattedPrice(1234)).toMatch(/1,234|1.234/)
  })

  it('isFbbSeller', () => {
    const businessPartner = {
      company: {
        merchantType: 'CC',
        cncActivated: true
      },
      multiDefaultAddressFlag: true
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.isFbbSeller).toBe(true)
  })
  it('isL5Disabled', () => {
    const businessPartner = {
      company: {
        merchantType: 'CC',
        cncActivated: true
      },
      multiDefaultAddressFlag: true,
    }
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
      }],
      'modes': ['STORE', 'INTERNAL'],
      'pickupPoints': ['ABC-123']
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, userPicFeatureSwitch: true}
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().mutateUserDetails(userDetails)
    expect(component.vm.isL5Disabled('ABC-124')).toBeTruthy()
  })
  it('isRanchMarketEnabled true', () => {
    let userDetail = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    useCommonStore().userDetails = userDetail
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = {ranchMarketEnabled: true}
    useCommonStore().mutateBusinessPartner({
      distributionSeller: true
    })
    expect(component.vm.isRanchMarketEnabled).toBe(true)
  })
  it('isRanchMarketEnabled false', () => {
    let userDetail = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    useCommonStore().userDetails = userDetail
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = {ranchMarketEnabled: false}
    expect(component.vm.isRanchMarketEnabled).toBe(false)
  })
})
