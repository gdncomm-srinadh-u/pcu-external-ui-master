import i18n from '@vue3/i18n'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import BulkProductSubTabs from '@vue3/components/add-bulk-product/js/bulk-product-sub-tabs.js'
import {getBulkProductSubTabs} from '@vue3/app-constants/bulk-product.constants'
import { setActivePinia, createPinia } from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'

setActivePinia(createPinia())
describe('BulkProductSubTabs', () => {
  let component
  global.open = vi.fn()
  beforeEach(() => {
    component = shallowMount(BulkProductSubTabs, {
      propsData: {
        mainTabId: 'upload_product'
      },
      mocks: {
        $t: vi.fn(),
        $router: [],
        $route: {name: 'uploadTemplate'}
      },
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('pageSelected', () => {
    component.vm.pageSelected('uploadDownloadTemplate')
    expect(component.vm.$router.length).toBe(1)
  })

  it('getBulkProductSubTabs', () => {
    expect(getBulkProductSubTabs('update_product')).toHaveLength(3)
  })
  
  it('checkMultiPickupEnabled', () => {
    const userData = {
      'username': 'swati_s_qa2@mailinator.com',
      'userId': 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD'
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
    const commonStore = useCommonStore()
    commonStore.userDetails = userData
    const businessPartners = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'TD',
        salesChannel: ['BLIBLI FOR BUSINESS'],
        cncActivated: true
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    commonStore.businessPartner = businessPartners
    commonStore.featureSwitchData = {multiPickupPointEnabled: true, mppForWhEnabled: true}
    expect(component.vm.checkMultiPickupEnabled()).toBeTruthy()
  })
})
