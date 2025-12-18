import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ProductCreation from '@vue3/components/product-listing/filters/js/product-creation.js'
import { setActivePinia, createPinia } from 'pinia'
import { useRoute } from 'vue-router'
import commonActions from '@vue3/utils/common-actions.js'
import commonMock from '@vue3/api-mock/common-mock.js'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'

setActivePinia(createPinia())
if (!window.crypto) {
  window.crypto = {};
}
// Mock getRandomValues using vi.spyOn or define it if it doesn't exist
if (!window.crypto.getRandomValues) {
  window.crypto.getRandomValues = vi.fn((arr) => {
    arr[0] = Math.floor(Math.random() * 16); // Provide a mock random value
  });
} else {
  vi.spyOn(window.crypto, 'getRandomValues').mockImplementation((arr) => {
    arr[0] = Math.floor(Math.random() * 16); // Provide a mock random value
  });
}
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

global.window.dataLayer = []

var businessPartnerDetail = global.matchApiMockPath('/backend/product-external/api/productBusinessPartners/getBusinessPartnerProfileById', commonMock).value
useCommonStore().mutateBusinessPartner(businessPartnerDetail)

const accessibilities = global.matchApiMockPath('/backend/session/api/session', commonMock).value.accessibilities
let accessibilityMap = new Map()
for (let i = 0; i < accessibilities.length; i++) {
  accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
}
useCommonStore().mutateUserAccessibilities(accessibilityMap)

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

describe('ProductCreation', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ProductCreation, {
      mocks: {
        $router: []
      }
    })
    component.vm.openList = false
    component.vm.isBulkProduct = false
    // Mocking `useRoute` to return default route object
    vi.mock('vue-router', () => ({
      useRoute: vi.fn()
    }))
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('openDropDown', () => {
    component.vm.openDropDown()
    expect(component.vm.openList).toEqual(true)
  })

  it('closeDropDOwn', () => {
    component.vm.closeDropDOwn()
    expect(component.vm.openList).toEqual(false)
  })

  it('redirectToSingleProductCreation', () => {
    component.vm.redirectToSingleProductCreation()
  })

  it('redirectToBundleProductCreation', () => {
    component.vm.redirectToBundleProductCreation()
  })

  it('redirectToManageProduct', () => {
    component.vm.redirectToManageProduct()
  })

  it('closePopUp', () => {
    component.vm.closePopUp()
    expect(component.vm.isBulkProduct).toEqual(false)
  })

  it('redirectToSingleProductCreation as payment is not filled', () => {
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
    businessPartnerDetail.pickupPoints = []
    useCommonStore().mutateBusinessPartner(businessPartnerDetail)
    component.vm.showManageProduct = false
    component.vm.clickOnAddProduct()
    component.vm.openFailedUploadProductPopup = true
    expect(component.vm.openFailedUploadProductPopup).toEqual(true)
  })

  it('redirectToSingleProductCreation', () => {
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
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
    useCommonStore().mutateUserDetails(userDetails)
    component.vm.redirectToSingleProductCreation()
    expect(component.vm.openFailedUploadProductPopup).toEqual(false)
  })
  it('closeFailedUploadProductPopUp', () => {
    component.vm.closeFailedUploadProductPopUp()
    expect(component.vm.openFailedUploadProductPopup).toEqual(false)
  })

  it('clickOnAddProduct with showManageProduct true', () => {
    const spy = vi.spyOn(component.vm, 'redirectToSingleProductCreation')
    component.vm.showManageProduct = true
    component.vm.openList = false
    component.vm.clickOnAddProduct()
    expect(component.vm.openList).toBe(true)
    expect(spy).toHaveBeenCalledTimes(0)
  })
  it('trackUserAction', () => {
    useRoute.mockReturnValueOnce({ name: 'someRoute', matched: [{ name: 'product-listing' }] })
    component.vm.route = useRoute()
    component.vm.trackUserAction('button_impressionnn')
  })
  it('clickOnAddProduct with showManageProduct false', () => {
    const accessibilities = [{
      code: 'STORE_PRODUCT_PRODUCT-CREATION_BULK-CREATION',
      privilege: 'WRITE'
    }]
    let accessibilityMap = new Map()
    for (let i = 0; i < accessibilities.length; i++) {
      accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
    }
    useCommonStore().mutateUserAccessibilities(accessibilityMap)
    const spy = vi.spyOn(component.vm, 'redirectToSingleProductCreation')
    component.vm.showManageProduct = false
    component.vm.openList = false
    component.vm.clickOnAddProduct()
    expect(spy).toHaveBeenCalledTimes(1)
  })

  it('clickOnAddProduct for else', () => {
    let accessibilityMap = new Map()
    useCommonStore().mutateUserAccessibilities(accessibilityMap)
    const spy = vi.spyOn(component.vm, 'redirectToSingleProductCreation')
    component.vm.showManageProduct = false
    component.vm.openList = false
    commonActions.checkBundlingEligible = vi.fn().mockReturnValue(false)
    component.vm.clickOnAddProduct()
    expect(component.vm.openList).toBe(false)
    expect(spy).toHaveBeenCalledTimes(1)
  })
  it('checkBundlingEligible', () => {
    expect(component.vm.checkBundlingEligible).toBeFalsy()
  })
  it('checkManageProductOption', () => {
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
    expect(component.vm.checkManageProductOption()).toBeFalsy()
  })
  it('isMaximumProductLimitReached', () => {
    const listingStore = productListingStore()
    listingStore.primaryFilterCounts = {}
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {
      'productLimitThreshold': '1000'
    }
    commonStore.businessPartner = {
      'productLimitEnabled': true
    }
    expect(component.vm.isMaximumProductLimitReached).toEqual(false)
  })
  it('isMaximumProductLimitReached is false', () => {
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
    expect(component.vm.isMaximumProductLimitReached).toEqual(false)
  })
  it('isSellerHavingPenalty with productConsequenceLimitation', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.isSellerHavingPenalty).toEqual(true)
  })
  it('isSellerHavingPenalty without productConsequenceLimitation', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: false}
    expect(component.vm.isSellerHavingPenalty).toEqual(false)
  })
  it('isSellerHavingPenalty with productConsequenceLimitation and switch off', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase1: false}
    useCommonStore().businessPartner = {productConsequenceLimitation: false}
    expect(component.vm.isSellerHavingPenalty).toEqual(false)
  })
  it('navigateToPenaltyPage', () => {
    window.open = vi.fn()
    useCommonStore().sellerPenaltyInfo = {tickerAction: {url: 'https://www.google.com'}}
    commonActions.navigateToPenaltyPage()
    expect(window.open).toHaveBeenCalledWith('https://www.google.com', '_blank')
  })
  it('navigateToPenaltyPage without tickerAction', () => {  
    window.open = vi.fn()
    useCommonStore().sellerPenaltyInfo = {tickerAction: null}
    commonActions.navigateToPenaltyPage()
    expect(window.open).not.toHaveBeenCalled()
  })
})
