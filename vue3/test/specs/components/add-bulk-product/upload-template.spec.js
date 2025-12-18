import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import UploadTemplate from '@vue3/components/add-bulk-product/js/upload-template.js'
import i18n from '@vue3/i18n'
import { setActivePinia, createPinia } from 'pinia'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import commonActions from '@vue3/utils/common-actions.js'
import { getOriginScreen } from '@vue3/utils/tracker.js'


setActivePinia(createPinia())

vi.mock('@vue3/utils/tracker.js', () => ({
  getOriginScreen: vi.fn(),
  refreshDataLayer: vi.fn(),
  pushToDataLayer: vi.fn(),
  getComponentName: vi.fn()
}))

vi.mock('@vue3/api/product-listing-service', () => {
  return {
    default: {
      getPrimaryFilterCounts: vi.fn((successCB, errorCB) => {
        successCB({
          body: {
            'success': true,
            'requestId': 'sachin.sekhar@gdn-commerce.com--7682898958314947255',
            'value': {
              'all': 22,
              'inReview': 1,
              'needCorrection': 0,
              'businessPartnerCode': 'CHA-60001'
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})
describe('UploadTemplate', () => {
  let component
  beforeEach(() => {
    component = shallowMount(UploadTemplate, {
      mocks: {
        $router: [],
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        },
      },
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('isMaximumLimitReached', () => {
    commonActions.isMaximumLimitReached = vi.fn().mockReturnValue(true)
    const listingStore = productListingStore()
    listingStore.primaryFilterCounts = {}
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {
      'productLimitThreshold': '1000'
    }
    commonStore.businessPartner = {
      'productLimitEnabled': true
    }
    expect(component.vm.isMaximumLimitReached).toEqual(false)
  })
  it('isMaximumLimitReached is false', () => {
    commonActions.isMaximumLimitReached = vi.fn().mockReturnValue(true)
    const listingStore = productListingStore()
    listingStore.primaryFilterCounts = {
      'all': 999,
      'inReview': 1,
      'needCorrection': 0}
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {
      'productLimitThreshold': '10000'
    }
    commonStore.businessPartner = {
      'productLimitEnabled': true
    }
    expect(component.vm.isMaximumLimitReached).toEqual(false)
  })
  it('openListingPage', () => {
    expect(component.vm.openListingPage()).toBeUndefined()
  })
  it('openOfficialStore', () => {
    expect(component.vm.openOfficialStore('https://seller.blibli.com/pengembangan-usaha/official-store')).toBeUndefined()
  })
  it('trackUserAction', () => {
    getOriginScreen.mockReturnValue('add-bulk-product')
    expect(component.vm.trackUserAction('bulk_add_product')).toBeUndefined()
  })
  it('trackUserAction', () => {
    getOriginScreen.mockReturnValue('')
    expect(component.vm.trackUserAction('bulk_add_product')).toBeUndefined()
  })
})
