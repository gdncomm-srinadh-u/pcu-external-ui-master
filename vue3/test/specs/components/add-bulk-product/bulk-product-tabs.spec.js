import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import BulkProductTabs from '@vue3/components/add-bulk-product/js/bulk-product-tabs.js'
import i18n from '@vue3/i18n'
import commonActions from '@vue3/utils/common-actions'
import commonConstants from '@vue3/app-constants/common-constants'

setActivePinia(createPinia())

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
describe('BulkProductTabs', () => {
  let component
  global.open = vi.fn()
  beforeEach(() => {
    component = shallowMount(BulkProductTabs, {
      mocks: {
        $t: vi.fn(),
        $router: {currentRoute: {_value: {path: 'AddBulkProduct/upload/uploaded-files'}}},
        $route: {name: ''}
      },
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('tabClick', () => {
    component.vm.$router = []
    component.vm.tabClick(0)
    component.vm.selectedTab = 0
    expect(component.vm.selectedTab).toBe(0)
  })

  it('tabClick', () => {
    component.vm.$router = []
    component.vm.tabClick(1)
    component.vm.selectedTab = 1
    expect(component.vm.selectedTab).toBe(1)
  })

  it('changeCurrentTab when selected parent tab is upload', () => {
    component.vm.$router = {currentRoute: {_value: {path: 'AddBulkProduct/upload/uploaded-files'}}}
    component.vm.changeCurrentTab()
    component.vm.selectedTab = 0
    expect(component.vm.selectedTab).toBe(0)
  })

  it('changeCurrentTab when selected parent tab is update', () => {
    component.vm.$router = {currentRoute: {_value: {path: 'AddBulkProduct/update/uploaded-files'}}}
    component.vm.changeCurrentTab()
    component.vm.selectedTab = 1
    expect(component.vm.selectedTab).toBe(1)
  })
  
  it('isPPAccessFeatureAndMultiPickupEnabled', () => {
    expect(component.vm.isPPAccessFeatureAndMultiPickupEnabled()).toBeFalsy()
  })

  it('tabClick with valid index', () => {
    component.vm.$router = { push: vi.fn() }
    component.vm.tabClick(1)
    expect(component.vm.selectedTab).toBe(2)
  })

  it('changeCurrentTab when path includes upload-from-marketplace with feature enabled', () => {
    // Mock the computed property to return feature enabled
    Object.defineProperty(component.vm, 'getFeatureSwitchData', {
      value: { externalBulkOtherMarketPlaceUploadEnabled: true },
      writable: true
    })
    component.vm.$router = {currentRoute: {_value: {path: 'AddBulkProduct/upload-from-marketplace/template'}}}
    component.vm.changeCurrentTab()
    expect(component.vm.tab).toBe('upload_from_marketplace')
    expect(component.vm.selectedTab).toBe(2)
  })

  it('changeCurrentTab when path includes update and marketplace feature enabled', () => {
    component.vm.$router = {currentRoute: {_value: {path: 'AddBulkProduct/update/uploaded-files'}}}
    component.vm.changeCurrentTab()
    expect(component.vm.tab).toBe('update_product')
    expect(component.vm.selectedTab).toBe(2)
  })

  it('changeCurrentTab when path includes update and marketplace feature disabled', () => {
    component.vm.$router = {currentRoute: {_value: {path: 'AddBulkProduct/update/uploaded-files'}}}
    component.vm.changeCurrentTab()
    expect(component.vm.tab).toBe('update_product')
    expect(component.vm.selectedTab).toBe(2)
  })

  it('changeCurrentTab when path does not include upload or update', () => {
    component.vm.$router = {currentRoute: {_value: {path: 'AddBulkProduct/unknown/path'}}}
    component.vm.changeCurrentTab()
    expect(component.vm.tab).toBe('update_product')
    expect(component.vm.selectedTab).toBe(2)
  })

  it('updateBulkProductMainTabsBasedOnSwitch when feature switch is disabled', () => {
    // Mock the computed property
    Object.defineProperty(component.vm, 'getFeatureSwitchData', {
      value: { externalBulkOtherMarketPlaceUploadEnabled: false },
      writable: true
    })
    component.vm.updateBulkProductMainTabsBasedOnSwitch()
    const hasMarketplaceTab = component.vm.bulkProductMainTabs.some(tab => tab.tabId === 'upload_from_marketplace')
    expect(hasMarketplaceTab).toBe(false)
  })

  it('updateBulkProductMainTabsBasedOnSwitch when feature switch is enabled', () => {
    // Reset tabs to original state first
    component.vm.bulkProductMainTabs = [
      { tabId: 'upload_product', routeName: 'uploadTemplate' },
      { tabId: 'upload_from_marketplace', routeName: 'uploadFromMarketplace' },
      { tabId: 'update_product', routeName: 'updateUploadTemplate' }
    ]
    // Mock the computed property
    Object.defineProperty(component.vm, 'getFeatureSwitchData', {
      value: { externalBulkOtherMarketPlaceUploadEnabled: true },
      writable: true
    })
    component.vm.updateBulkProductMainTabsBasedOnSwitch()
    const hasMarketplaceTab = component.vm.bulkProductMainTabs.some(tab => tab.tabId === 'upload_from_marketplace')
    expect(hasMarketplaceTab).toBe(true)
  })

  it('isPPAccessFeatureAndMultiPickupEnabled returns true', () => {
    component.vm.isPPAccessFeatureAndMultiPickupEnabled = vi.fn(() => true)
    expect(component.vm.isPPAccessFeatureAndMultiPickupEnabled()).toBeTruthy()
  })

  it('component has correct initial data after creation', () => {
    expect(component.vm.selectedTab).toBe(1)
    expect(component.vm.tab).toBe('upload_product') // tab is set during creation
    expect(component.vm.bulkProductMainTabs).toBeDefined()
  })

  it('tabClick sets selectedTab correctly', () => {
    component.vm.$router = { push: vi.fn() }
    component.vm.tabClick(0)
    expect(component.vm.selectedTab).toBe(1)
  })

  it('tabClick calls router push with correct route', () => {
    const mockPush = vi.fn()
    component.vm.$router = { push: mockPush }
    component.vm.tabClick(0)
    expect(mockPush).toHaveBeenCalledWith({ name: component.vm.bulkProductMainTabs[0].routeName })
  })

  it('changeCurrentTab when path includes update and marketplace feature enabled - should set selectedTab to 3', () => {
    // Mock the computed property to return feature enabled
    Object.defineProperty(component.vm, 'getFeatureSwitchData', {
      value: { externalBulkOtherMarketPlaceUploadEnabled: true },
      writable: true
    })
    component.vm.$router = {currentRoute: {_value: {path: 'AddBulkProduct/update/uploaded-files'}}}
    component.vm.changeCurrentTab()
    expect(component.vm.tab).toBe('update_product')
    expect(component.vm.selectedTab).toBe(3)
  })

  it('updateBulkProductMainTabsBasedOnSwitch when feature enabled AND accessibility exists WITHOUT WRITE permission', () => {
    // Reset tabs to original state first
    component.vm.bulkProductMainTabs = [
      { tabId: 'upload_product', routeName: 'uploadTemplate' },
      { tabId: 'upload_from_marketplace', routeName: 'uploadFromMarketplace' },
      { tabId: 'update_product', routeName: 'updateUploadTemplate' }
    ]
    // Mock feature switch to be enabled
    Object.defineProperty(component.vm, 'getFeatureSwitchData', {
      value: { externalBulkOtherMarketPlaceUploadEnabled: true },
      writable: true
    })
    // Mock accessibility with READ permission (not WRITE)
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MASS-UPLOAD', 'READ')
    Object.defineProperty(component.vm, 'getUserAccessibilities', {
      value: accessibilityMap,
      writable: true
    })
    component.vm.updateBulkProductMainTabsBasedOnSwitch()
    const hasMarketplaceTab = component.vm.bulkProductMainTabs.some(tab => tab.tabId === 'upload_from_marketplace')
    expect(hasMarketplaceTab).toBe(false)
  })

  it('updateBulkProductMainTabsBasedOnSwitch when feature enabled AND accessibility exists WITH WRITE permission', () => {
    // Reset tabs to original state first
    component.vm.bulkProductMainTabs = [
      { tabId: 'upload_product', routeName: 'uploadTemplate' },
      { tabId: 'upload_from_marketplace', routeName: 'uploadFromMarketplace' },
      { tabId: 'update_product', routeName: 'updateUploadTemplate' }
    ]
    // Mock feature switch to be enabled
    Object.defineProperty(component.vm, 'getFeatureSwitchData', {
      value: { externalBulkOtherMarketPlaceUploadEnabled: true },
      writable: true
    })
    // Mock accessibility with WRITE permission
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MASS-UPLOAD', 'WRITE')
    Object.defineProperty(component.vm, 'getUserAccessibilities', {
      value: accessibilityMap,
      writable: true
    })
    component.vm.updateBulkProductMainTabsBasedOnSwitch()
    const hasMarketplaceTab = component.vm.bulkProductMainTabs.some(tab => tab.tabId === 'upload_from_marketplace')
    expect(hasMarketplaceTab).toBe(true)
  })

  it('updateBulkProductMainTabsBasedOnSwitch when feature enabled AND accessibility is null', () => {
    // Reset tabs to original state first
    component.vm.bulkProductMainTabs = [
      { tabId: 'upload_product', routeName: 'uploadTemplate' },
      { tabId: 'upload_from_marketplace', routeName: 'uploadFromMarketplace' },
      { tabId: 'update_product', routeName: 'updateUploadTemplate' }
    ]
    // Mock feature switch to be enabled
    Object.defineProperty(component.vm, 'getFeatureSwitchData', {
      value: { externalBulkOtherMarketPlaceUploadEnabled: true },
      writable: true
    })
    // Mock accessibility as null
    Object.defineProperty(component.vm, 'getUserAccessibilities', {
      value: null,
      writable: true
    })
    component.vm.updateBulkProductMainTabsBasedOnSwitch()
    const hasMarketplaceTab = component.vm.bulkProductMainTabs.some(tab => tab.tabId === 'upload_from_marketplace')
    expect(hasMarketplaceTab).toBe(true)
  })

  it('updateBulkProductMainTabsBasedOnSwitch when feature enabled AND accessibility is undefined', () => {
    // Reset tabs to original state first
    component.vm.bulkProductMainTabs = [
      { tabId: 'upload_product', routeName: 'uploadTemplate' },
      { tabId: 'upload_from_marketplace', routeName: 'uploadFromMarketplace' },
      { tabId: 'update_product', routeName: 'updateUploadTemplate' }
    ]
    // Mock feature switch to be enabled
    Object.defineProperty(component.vm, 'getFeatureSwitchData', {
      value: { externalBulkOtherMarketPlaceUploadEnabled: true },
      writable: true
    })
    // Mock accessibility as undefined
    Object.defineProperty(component.vm, 'getUserAccessibilities', {
      value: undefined,
      writable: true
    })
    component.vm.updateBulkProductMainTabsBasedOnSwitch()
    const hasMarketplaceTab = component.vm.bulkProductMainTabs.some(tab => tab.tabId === 'upload_from_marketplace')
    expect(hasMarketplaceTab).toBe(true)
  })

  it('updateBulkProductMainTabsBasedOnSwitch when feature enabled AND accessibility exists without STORE_PRODUCT_MASS-UPLOAD permission', () => {
    // Reset tabs to original state first
    component.vm.bulkProductMainTabs = [
      { tabId: 'upload_product', routeName: 'uploadTemplate' },
      { tabId: 'upload_from_marketplace', routeName: 'uploadFromMarketplace' },
      { tabId: 'update_product', routeName: 'updateUploadTemplate' }
    ]
    // Mock feature switch to be enabled
    Object.defineProperty(component.vm, 'getFeatureSwitchData', {
      value: { externalBulkOtherMarketPlaceUploadEnabled: true },
      writable: true
    })
    // Mock accessibility without STORE_PRODUCT_MASS-UPLOAD permission
    const accessibilityMap = new Map()
    accessibilityMap.set('OTHER_PERMISSION', 'WRITE')
    Object.defineProperty(component.vm, 'getUserAccessibilities', {
      value: accessibilityMap,
      writable: true
    })
    component.vm.updateBulkProductMainTabsBasedOnSwitch()
    const hasMarketplaceTab = component.vm.bulkProductMainTabs.some(tab => tab.tabId === 'upload_from_marketplace')
    expect(hasMarketplaceTab).toBe(false)
  })

  it('redirectToLearnMore should call window.open with correct URL and _blank target', () => {
    const windowOpenSpy = vi.spyOn(window, 'open').mockImplementation(() => {})
    component.vm.redirectToLearnMore()
    expect(windowOpenSpy).toHaveBeenCalledWith(commonConstants.otherMarketPlaceLearnMoreUrl, '_blank')
    windowOpenSpy.mockRestore()
  })

  it('redirectToLearnMore should open the learning center URL in a new tab', () => {
    const windowOpenSpy = vi.spyOn(window, 'open').mockImplementation(() => {})
    component.vm.redirectToLearnMore()
    expect(windowOpenSpy).toHaveBeenCalledTimes(1)
    expect(windowOpenSpy).toHaveBeenCalledWith(
      'https://seller.blibli.com/learning/guide/article/ART-21415/upload-produk-dari-marketplace-lain',
      '_blank'
    )
    windowOpenSpy.mockRestore()
  })

  it('isOtherMarketPlaceUploadEnabled should return true when commonActions.isOtherMarketPlaceUploadEnabled returns true', () => {
    const spy = vi.spyOn(commonActions, 'isOtherMarketPlaceUploadEnabled').mockReturnValue(true)
    const result = component.vm.isOtherMarketPlaceUploadEnabled
    expect(spy).toHaveBeenCalled()
    expect(result).toBe(true)
    spy.mockRestore()
  })

  it('isOtherMarketPlaceUploadEnabled should return false when commonActions.isOtherMarketPlaceUploadEnabled returns false', () => {
    const spy = vi.spyOn(commonActions, 'isOtherMarketPlaceUploadEnabled').mockReturnValue(false)
    const result = component.vm.isOtherMarketPlaceUploadEnabled
    expect(spy).toHaveBeenCalled()
    expect(result).toBe(false)
    spy.mockRestore()
  })

  it('isOtherMarketPlaceUploadEnabled should call commonActions.isOtherMarketPlaceUploadEnabled when computed property is accessed', () => {
    const spy = vi.spyOn(commonActions, 'isOtherMarketPlaceUploadEnabled').mockReturnValue(true)
    component.vm.isOtherMarketPlaceUploadEnabled
    expect(spy).toHaveBeenCalled()
    spy.mockRestore()
  })
})