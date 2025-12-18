import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import PriceStockSchedulerView from '@vue3/components/RA-Product/js/price-stock-scheduler-view.js'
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

describe('PriceStockSchedulerView', () => {
  let component
  beforeEach(() => {
    component = shallowMount(PriceStockSchedulerView, {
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

  it('formateDate', () => {
    component.vm.formateDate(34657585)
  })
  it('getScheduleInfo if case', () => {
    expect(component.vm.getScheduleInfo([{channelId: 'DEFAULT', buyableSchedule: {startDateTime: 3798620520000, endDateTime: 3798966120000}, discoverableSchedule: {startDateTime: 3798620520000, endDateTime: 3798966120000}}], 'buyableSchedule', 'startDateTime')).toMatch(/16 May 2090, 17:52|16 May 2090, 19:22/)
  })
  it('getScheduleInfo else case', () => {
    expect(component.vm.getScheduleInfo([{channelId: 'DEFAULT', buyableSchedule: {startDateTime: '', endDateTime: 3798966120000}, discoverableSchedule: {startDateTime: 3798620520000, endDateTime: 3798966120000}}], 'buyableSchedule', 'startDateTime')).toBe('-')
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
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true , userPicFeatureSwitch: true}
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().mutateUserDetails(userDetails)
    expect(component.vm.isL5Disabled('ABC-124')).toBeTruthy()
  })
})
