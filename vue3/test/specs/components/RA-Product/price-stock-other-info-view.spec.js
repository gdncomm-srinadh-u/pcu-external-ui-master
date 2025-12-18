import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import PriceStockOtherInfoView from '@vue3/components/RA-Product/js/price-stock-other-info-view.js'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import commonActions from '@vue3/utils/common-actions'

setActivePinia(createPinia())

describe('PriceStockOtherInfoView', () => {
  let component
  beforeEach(() => {
    component = shallowMount(PriceStockOtherInfoView, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n,
      mocks: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  vi.mock('@vue3/api/product-detail-service', () => {
    return {
      default: {
        getCogsValue: vi.fn((skuCode, successCB, errorCB) => {
          successCB({
            body: {
              success: true,
              value: {
                cogsValue: 123444
              }
            }
          })
          errorCB({ body: { errorMessage: 'some error' } })
        })
      }
    }
  })

  it('seeMoreDetails', () => {
    let variant = [{'skuCode': 'MTA-0879013-00002'}]
    expect(component.vm.seeMoreDetails(variant)).toBeUndefined()
  })
  it('getCogsValue', () => {
    productDetailStore().mutateItemSkuDetail({cogsViewable: true})
    let variant = [{'skuCode': 'MTA-0879013-00002'}]
    component.vm.getCogsValue(variant)
    expect(component.vm.cogsValue).toEqual(123444)
  })

  it('getCogsValueSuccess for no response', () => {
    component.vm.getCogsValueSuccess({})
    expect(component.vm.cogsValue).toEqual('')
  })
  it('checkMultiPickupEnabled', () => {
    expect(component.vm.checkMultiPickupEnabled()).toBeUndefined()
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
  it('eanUpcAllowedCharactersLimit', () => {
    const mockInfoMsg = '8, 12, 13, 14, 15'
    commonActions.getEanUpcAllowedCharactersLimitInfoMsg = vi.fn().mockReturnValue(mockInfoMsg)
    expect(component.vm.eanUpcAllowedCharactersLimit).toBe(mockInfoMsg)
    expect(commonActions.getEanUpcAllowedCharactersLimitInfoMsg).toHaveBeenCalled()
  })
})
