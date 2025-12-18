import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import PriceStockB2bInfoView from '@vue3/components/RA-Product/js/price-stock-b2b-info-view.js'
import {useCommonStore} from '@vue3/store/module/common-store'
setActivePinia(createPinia())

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

describe('PriceStockB2bInfoView', () => {
  let component
  beforeEach(() => {
    component = shallowMount(PriceStockB2bInfoView, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n,
      propsData: {
        variantListItems: [{
          pickupPoints: [{
            normalPrice: {
              value: ''
            },
            sellingPrice: {
              value: ''
            },
            discount: 400
          }],
          upcCode: {
            value: '12345',
            isValid: true,
            isReused: false
          },
          generatedItemName: 'test'
        }]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('checkMultiPickupEnabled', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.checkMultiPickupEnabled).toBeTruthy()
  })

  it('getFormattedPrice', () => {
    expect(component.vm.getFormattedPrice(1234)).toMatch(/1,234|1.234/)
  })

  it('isFbbSeller', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.isFbbSeller).toBeTruthy()
  })

  it('getStatusValue online', () => {
    let viewConfigs = [
      {
        'id': null,
        'channelId': 'DEFAULT',
        'display': false,
        'buyable': true
      },
      {
        'id': null,
        'channelId': 'B2B',
        'display': true,
        'buyable': true
      }
    ]
    expect(component.vm.getStatusValue(viewConfigs)).toEqual('Online')
  })
  it('getStatusValue offline', () => {
    let viewConfigs = [
      {
        'id': null,
        'channelId': 'DEFAULT',
        'display': false,
        'buyable': true
      },
      {
        'id': null,
        'channelId': 'B2B',
        'display': false,
        'buyable': false
      }
    ]
    expect(component.vm.getStatusValue(viewConfigs)).toEqual('Offline')
  })
  it('getStatusValue buyableLink', () => {
    let viewConfigs = [
      {
        'id': null,
        'channelId': 'DEFAULT',
        'display': false,
        'buyable': true
      },
      {
        'id': null,
        'channelId': 'B2B',
        'display': false,
        'buyable': true
      }
    ]
    expect(component.vm.getStatusValue(viewConfigs)).toEqual('Buyable link')
  })
  it('getStatusValue upcoming', () => {
    let viewConfigs = [
      {
        'id': null,
        'channelId': 'DEFAULT',
        'display': false,
        'buyable': true
      },
      {
        'id': null,
        'channelId': 'B2B',
        'display': true,
        'buyable': false
      }
    ]
    expect(component.vm.getStatusValue(viewConfigs)).toEqual('Upcoming')
  })
  it('getStatusValue upcoming', () => {
    let viewConfigs = []
    expect(component.vm.getStatusValue(viewConfigs)).toBeUndefined()
  })
  it('getStatusValue upcoming', () => {
    let viewConfigs = [{
      'id': null,
      'channelId': 'DEFAULT',
      'display': false,
      'buyable': true
    },
    {
      'id': null,
      'channelId': '',
      'display': true,
      'buyable': false
    }]
    expect(component.vm.getStatusValue(viewConfigs)).toBeUndefined()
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
})
