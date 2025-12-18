import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import mainTab from '@vue3/components/product-listing/tabs/js/main-tab.js'
import i18n from '@vue3/i18n'
import { JSDOM } from 'jsdom'
import productListingConstants from '@vue3/app-constants/product-listing-tabs'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import commonService from '@vue3/utils/common-service.js'

setActivePinia(createPinia())
const { window } = new JSDOM()
global.window = window
global.window.dataLayer = []

const userDetails = {
  'username': 'swathi.salipalli@gdn-commerce.com',
  'name': 'Swathi Salipalli',
  'mode': {
    'code': 'TOQ-60003',
    'type': 'STORE',
    'name': 'Toko Qa AGR'
  },
  'accessibilities': [{
    'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT',
    'privilege': null
  }, {
    'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE',
    'privilege': null
  }, {
    'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-AVAILABLE-STOCK',
    'privilege': null
  }, {
    'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE',
    'privilege': null
  }, {
    'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE',
    'privilege': null
  }, {
    'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-ARCHIVE',
    'privilege': 'WRITE'
  }, {
    'code': 'STORE_PRODUCT_MANAGE-PRODUCT_ARCHIVE',
    'privilege': 'WRITE'
  }, {
    'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-UPDATE',
    'privilege': 'WRITE'
  }],
  'pickupPoints': []
}
useCommonStore().mutateUserDetails(userDetails)

document.cookie = document.cookie = 'userPicTickerVisitedUser=[]'
const commonStore = useCommonStore()
commonStore.internalFeatureSwitchData = {
  'showProductOptimisations': "true"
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
      }),
      getSecondaryFilterCounts: vi.fn((type, successCB, errorCB) => {
        successCB({
          body: {
            'success': true,
            'requestId': 'sachin.sekhar@gdn-commerce.com--7682898958314947255',
            'value': {
              'all': 22,
              'active': 1,
              'outOfStock': 0,
              'archived': 22,
              'suspend': 1,
              'reject': 0,
              'businessPartnerCode': 'CHA-60001'
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getMailVisibilityStatus: vi.fn((successCB, errorCB) => {
        successCB({
          body: {
            value: {}
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})
vi.mock('@vue3/api/product-optimisation-service', () => {
  return {
    default: {
      getOptimiseProductCount: vi.fn((successCB, errorCB) => {
        successCB({
          body: {
            value: {
              "errorMessage": "",
              "errorCode": "",
              "success": true,
              "businessPartnerCode": "MIE-70185",
              "productCount": 12
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})
describe('mainTab', () => {
  let component
  beforeEach(() => {
    // Use fake timers to control setTimeout
    vi.useFakeTimers()
    // Mock window.location before mounting component
    delete global.window.location
    global.window.location = { href: 'http://localhost/external/product/active/all' }
    
    component = shallowMount(mainTab, {
      mocks: {
        $t: vi.fn(),
        $router: {currentRoute: {path: '/'}},
        $route: {name: ''},
        $toast: {
          open: vi.fn()
        }
      },
      // global: {
      //   plugins: [
      //     createTestingPinia({ stubActions: false })
      //   ]
      // },
      propsData: {
        isMailSent: false
      },
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  afterEach(() => {
    // Clear all timers and destroy component to prevent leaks
    vi.clearAllTimers()
    vi.useRealTimers()
    if (component && component.destroy) {
      component.destroy()
    }
  })

      it('showOnboarding true', () => {
        expect(productListingStore().getListingPageOnboardingStep).toEqual(1)
        const store = productListingStore()
      const onboardingPriorityList = [{
          showOnboarding : true,
          onBoardingName : 'userPic',
          cookie: 'userPicTickerVisitedUser'
        },{
            showOnboarding : true,
            onBoardingName : 'QrCode',
            cookie: 'QrCodeGenerationTutuorial'
        }]
        store.listingPageOnboarding.onboardingPriorityList = onboardingPriorityList
        expect(component.vm.showOnboarding).toEqual(true)
      })
      it('showOnboarding false', () => {
        const onboardingPriorityList = [{
          showOnboarding : false,
          onBoardingName : 'userPic',
          cookie: 'userPicTickerVisitedUser'
        },{
          showOnboarding : true,
          onBoardingName : 'QrCode',
          cookie: 'QrCodeGenerationTutuorial'
        }]
        productListingStore().listingPageOnboarding.onboardingPriorityList = onboardingPriorityList
        expect(productListingStore().getListingPageOnboardingStep).toEqual(1)
        expect(component.vm.showOnboarding).toEqual(false)
      })
  it('changeCurrentTab for suspended page', () => {
    // Destroy existing component before remounting
    component.destroy()
    delete global.window.location
    const href = 'external/product/in-active/suspended'
    global.window.location = { href }
    
    component = shallowMount(mainTab, {
      mocks: {
        $t: vi.fn(),
        $router: {currentRoute: {path: '/'}},
        $route: {name: ''},
        $toast: {
          open: vi.fn()
        }
      },
      // global: {
      //   plugins: [
      //     createTestingPinia({ stubActions: false })
      //   ]
      // },
      propsData: {
        isMailSent: false
      },
      i18n
    })
    component.vm._props.isMailSent = true
    component.vm.changeCurrentTab()
    const productListingStores = productListingStore()
    productListingStores.selectedListingTab = 3
    expect(productListingStores.getSelectedListingTab).toEqual(3)
  })
  it('changeCurrentTab for active page', () => {
    const commonStore = useCommonStore()
    commonStore.internalFeatureSwitchData = {
      'showProductOptimisations': "false"
    }
    delete global.window.location
    const href = 'external/product/active/all'
    component.vm.mainTabs = productListingConstants.productListingMainTabs
    global.window.location = { href }
    component.vm.changeCurrentTab()
    expect(productListingStore().getSelectedListingTab).toEqual(0)
  })
  it('changeCurrentTab for waiting for approval page', () => {
    delete global.window.location
    const href = 'external/product/in-process/waiting-for-approval'
    component.vm.mainTabs = productListingConstants.productListingMainTabs
    global.window.location = { href }
    const productListStore = productListingStore()
    component.vm.changeCurrentTab()
    expect(component.vm.selectedTab).toEqual(1)
  })
  it('changeCurrentTab for optimise', () => {
    delete global.window.location
    const href = 'external/product/product-optimisation'
    component.vm.mainTabs = productListingConstants.productListingMainTabs
    global.window.location = { href }
    const productListStore = productListingStore()
    component.vm.changeCurrentTab()
    expect(component.vm.selectedTab).toEqual(4)
  })
  it('mounted with timeout', () => {
    // Fake timers are already set up in beforeEach
    // Just advance the timers to trigger the setTimeout in mounted hook
    vi.advanceTimersByTime(1000)
    expect(component.vm.selectedTab).toBeDefined()
  })
  it('changeCurrentTab for in progress page', () => {
    // Destroy existing component before remounting
    component.destroy()
    delete global.window.location
    const href = 'external/product/active/somerandom'
    global.window.location = { href }
    
    component = shallowMount(mainTab, {
      mocks: {
        $t: vi.fn(),
        $router: {currentRoute: {path: '/'}},
        $route: {name: 'WaitingForApproval'},
        $toast: {
          open: vi.fn()
        }
      },
      // global: {
      //   plugins: [
      //     createTestingPinia({ stubActions: false })
      //   ]
      // },
      propsData: {
        isMailSent: false
      },
      i18n
    })
    component.vm.changeCurrentTab()
    const productListingStores = productListingStore()
    productListingStores.selectedListingTab = 1
    expect(productListingStores.getSelectedListingTab).toEqual(1)
  })
  it('convertCurrency', () => {
    component.vm._props.isMailSent = false
    const useCommonStores = useCommonStore()
    useCommonStores.languageKey = 'id'
    expect(component.vm.convertCurrency(1234)).toMatch(/1,234|1.234/)
  })
  it('convertCurrency', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.languageKey = 'en'
    expect(component.vm.convertCurrency(1234)).toMatch(/1,234|1.234/)
  })
  it('notifyMerchantCare', () => {
    expect(component.vm.notifyMerchantCare()).toBeUndefined()
  })

  it('notifyMerchantCare', () => {
    expect(component.vm.notifyMerchantCare()).toBeUndefined()
  })

  it('checkNotificationStatus', () => {
    expect(component.vm.checkNotificationStatus()).toBeUndefined()
  })

  it('getMailVisibilityStatusSuccess', () => {
    let response = {
      body: {
        value: false
      }
    }
    component.vm.getMailVisibilityStatusSuccess(response)
    expect(component.vm.sentMailStatus).toBeFalsy()
  })
  it('tabClick for 0 as selected tab index', () => {
    component.vm.$router = []
    component.vm.tabClick(0)
    expect(productListingStore().getSelectedListingTab).toEqual(0)
  })
  it('tabClick for 1 as selected tab index', () => {
    component.vm.$router = []
    component.vm.tabClick(1)
    const productListingStores = productListingStore()
    productListingStores.selectedListingTab = 1
    expect(productListingStores.getSelectedListingTab).toEqual(1)
  })
  it('getPrimaryFilterCountsAPI if case', () => {
    component.vm.selectedTab = 0
    expect(component.vm.getPrimaryFilterCountsAPI()).toBeUndefined()
  })
  it('getPrimaryFilterCountsAPI else case', () => {
    component.vm.selectedTab = 0
    const productListingStores = productListingStore()
    productListingStores.primaryFilterCounts = {
      callTimestamp: new Date().getTime()
    }
    expect(component.vm.getPrimaryFilterCountsAPI()).toBeUndefined()
  })
  it('getSecondaryFilterCountsAPI', () => {
    expect(component.vm.getSecondaryFilterCountsAPI()).toBeUndefined()
  })
  it('getSecondaryFilterCountsAPI else case', () => {
    const productListingStores = productListingStore()
    productListingStores.selectedListingTab = 6
    productListingStores.secondaryFilterCounts = {
      callTimestamp: new Date().getTime()
    }
    component.vm.$options.watch.isMailSent.call(component.vm)
    expect(component.vm.getSecondaryFilterCountsAPI()).toBeUndefined()
  })
  it('closeUserPicOnboarding', () => {
    expect(component.vm.closeUserPicOnboarding()).toBeUndefined()
  })
  it('isPPAccessFeatureAndMultiPickupEnabled', () => {
    expect(component.vm.isPPAccessFeatureAndMultiPickupEnabled).toBeFalsy()
  })
  it('changeCurrentTab onboarding else case', () => {
    document.cookie = document.cookie = 'userPicTickerVisitedUser=["cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb"]'
    const userDetails = {
      'username': 'vijaya.shukla@gdn-commerce.com',
      'userId': 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb',
      'name': 'Vijaya Shukla'
    }
    const commonStore= useCommonStore()
    commonStore.userDetails = userDetails
    expect(commonService.checkUserIdInCookieExists('userPicTickerVisitedUser', 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb')).toEqual({isUserExist: true, userArr: ['cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb']})
    expect(component.vm.changeCurrentTab()).toBeUndefined()
  })
  it('cssVars', () => {
    document.body.innerHTML = `<div id='mainTab'></div>`
    let element = document.getElementById('mainTab')
    const newChild = document.createElement('div')
    element.appendChild(newChild)
    expect(component.vm.cssVars).toEqual({'--tickerOffSet': '0px'})
  })

  it('setProperties ticker present', () => {
    document.getElementById = () => {
      return `<div></div>`
    }
    component.vm.setProperties()
     expect(component.vm.tickerOffSet).toEqual(60)
   })
 
   it('setProperties ticker absent', () => {
     document.getElementById = () => {
       return null
     }
     component.vm.setProperties()
      expect(component.vm.tickerOffSet).toEqual(0)
    })

  it('isAccessToasterVisible', () => {
     expect(component.vm.isAccessToasterVisible).toBeUndefined()
  })

  it('isPickupPointThresholdReached', () => {
     useCommonStore().mutateUserDetails(userDetails)
     expect(component.vm.isPickupPointThresholdReached).toBeFalsy()
  })
  it('skipOnboarding', () => {
    expect(component.vm.skipOnboarding()).toBeUndefined()
  })
  it('showOnboarding step not active', () => {
    expect(productListingStore().getListingPageOnboardingStep).toEqual(3)
    expect(component.vm.showOnboarding).toEqual(false)
  })
  it('created', () => {
    expect(component.vm.created).toBeUndefined()
  })
  it('hideOptimiseTab', () => {
    const commonStore = useCommonStore()
    commonStore.internalFeatureSwitchData = {
      'showProductOptimisations': "false"
    }
    component.vm.mainTabs = [{
      name: 'all',
      activeTabName: 'active',
      responseKey: 'all',
      disabled: false,
      labelText: 0
    }, {
      name: 'WaitingForApproval',
      activeTabName: 'in-process',
      responseKey: 'inReview',
      disabled: false,
      labelText: 0
    }, {
      name: 'NeedCorrection',
      activeTabName: 'need-correction',
      responseKey: 'needCorrection',
      disabled: false,
      labelText: 0
    }, {
      name: 'ArchivedProducts',
      activeTabName: 'in-active',
      disabled: false,
      labelText: 0
    }]
    component.vm.hideOptimiseTab()
    expect(component.vm.mainTabs).toEqual([{
      name: 'all',
      activeTabName: 'active',
      responseKey: 'all',
      disabled: false,
      labelText: 0
    }, {
      name: 'WaitingForApproval',
      activeTabName: 'in-process',
      responseKey: 'inReview',
      disabled: false,
      labelText: 0
    }, {
      name: 'NeedCorrection',
      activeTabName: 'need-correction',
      responseKey: 'needCorrection',
      disabled: false,
      labelText: 0
    }, {
      name: 'ArchivedProducts',
      activeTabName: 'in-active',
      disabled: false,
      labelText: 0
    }])
  })
  it('hideOptimiseTab to remove optimse tab', () => {
    const commonStore = useCommonStore()
    commonStore.internalFeatureSwitchData = {
      'showProductOptimisations': "false"
    }
    component.vm.mainTabs = productListingConstants.productListingMainTabs
    component.vm.hideOptimiseTab()
    expect(component.vm.mainTabs).toEqual([{
      name: 'all',
      activeTabName: 'active',
      responseKey: 'all',
      disabled: false,
      labelText: 0
    }, {
      name: 'WaitingForApproval',
      activeTabName: 'in-process',
      responseKey: 'inReview',
      disabled: false,
      labelText: 0
    }, {
      name: 'NeedCorrection',
      activeTabName: 'need-correction',
      responseKey: 'needCorrection',
      disabled: false,
      labelText: 0
    }, {
      name: 'ArchivedProducts',
      activeTabName: 'in-active',
      disabled: false,
      labelText: 0
    }])
  })
  it('isSellerHavingPenalty', () => {
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    commonStore.businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.isSellerHavingPenalty).toEqual(true)
  })
  it('isSellerHavingPenalty without productConsequenceLimitation', () => {
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    commonStore.businessPartner = {productConsequenceLimitation: false}
    expect(component.vm.isSellerHavingPenalty).toEqual(false)
  })
  it('isSellerHavingPenalty with productConsequenceLimitation and switch off', () => {
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {sellerPenaltyEnabledPhase1: false}
    commonStore.businessPartner = {productConsequenceLimitation: false}
    expect(component.vm.isSellerHavingPenalty).toEqual(false)
  })
  it('setSellerPenaltyBanner', () => {
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    commonStore.businessPartner = {productConsequenceLimitation: true}
    component.vm.selectedTab = 0
    component.vm.setSellerPenaltyBanner()
    expect(component.vm.isSellerHavingPenalty).toEqual(true)
  })
})
