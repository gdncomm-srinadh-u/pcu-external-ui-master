import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { useCommonStore } from '@vue3/store/module/common-store'
import { productDetailStore } from '@vue3/store/module/product-detail-store'
import BulkActions from '@vue3/components/product-listing/filters/js/bulk-actions.js'
import productListingConstants from '@vue3/app-constants/product-listing-constants'
import CommonService from '@vue3/utils/common-service'
import { setActivePinia, createPinia } from 'pinia'
import { productListingStore } from '@vue3/store/module/product-listing-store'
import { getOriginScreen } from '@vue3/utils/tracker.js'
import { TRACKER_IDS } from '@vue3/app-constants/tracker-ids'

setActivePinia(createPinia())

vi.mock('@vue3/utils/tracker.js', () => ({
  getOriginScreen: vi.fn(),
  refreshDataLayer: vi.fn(),
  pushToDataLayer: vi.fn(),
  getComponentName: vi.fn()
}))

describe('BulkActions', () => {
  let component
  beforeEach(() => {
    component = shallowMount(BulkActions, {
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        'bulkActionOptions': productListingConstants.bulkActions
      }
    })
    component.vm.showBulkOptions = false
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('showSelect', () => {
    component.vm.showSelect()
    expect(component.vm.showBulkOptions).toEqual(true)
  })


  it('hideQrOnboarding', () => {
    expect(component.vm.hideQrOnboarding()).toBeUndefined()
  })

  it('backToPreviousOnboarding', () => {
    expect(component.vm.backToPreviousOnboarding()).toBeUndefined()
  })

  it('showOnboarding', () => {
    expect(component.vm.showOnboarding).toEqual(false)
  })

  it('showSelect with dropdown open', () => {
    component.vm.showBulkOptions = true
    component.vm.showSuboptions = ['selected', 'all']
    component.vm.showSelect()
    expect(component.vm.showBulkOptions).toEqual(false)
    expect(component.vm.showSuboptions.length).toEqual(0)
  })

  it('hideSelect', () => {
    component.vm.hideSelect()
    expect(component.vm.showBulkOptions).toEqual(false)
  })

  it('selectedOption with childNodes with index 0', () => {
    let option = {
      name: 'download',
      childNodes: [{
        name: 'all'
      }]
    }
    component.vm.showSuboptions = ['download']
    component.vm.selectedOption(option, 0)
    expect(component.vm.showSuboptions.length).toEqual(0)
  })

  it('selectedOption with childNodes with index > 0', () => {
    let option = {
      name: 'download',
      childNodes: [{
        name: 'all'
      }]
    }
    component.vm.selectedOption(option, 1)
  })

  it('selectedOption without childNodes', () => {
    let option = {
      name: 'download'
    }
    component.vm.selectedOption(option, 0)
  })
  it('selectedOption without childNodes with downloadAll', () => {
    let option = {
      name: 'download',
      value: 'downloadAll'
    }
    getOriginScreen.mockReturnValue('product-list')
    component.vm.selectedOption(option, 0)
  })
  it('checkBulkProcessInQueueSuccess bulkUpdateStatusFlag true', () => {
    let response = {
      value: {
        bulkUpdateStatusFlag: true
      }
    }
    expect(component.vm.checkBulkProcessInQueueSuccess(response, {value: 'abc'})).toBeUndefined()
  })
  it('checkBulkProcessInQueueSuccess bulkUpdateStatusFlag false', () => {
    let response = {
      value: {
        pendingRequestsCount: 1
      }
    }
    expect(component.vm.checkBulkProcessInQueueSuccess(response, {value: 'abc'})).toBeUndefined()
  })
  it('showOnboarding false', () => {
    productListingStore().listingPageOnboarding.onboardingPriorityList = [{
      showOnboarding : false,
      onBoardingName : 'userPic',
      cookie: 'userPicTickerVisitedUser'
    },{
      showOnboarding : false,
      onBoardingName : 'QrCode',
      cookie: 'QrCodeGenerationTutuorial'
    }]
    productListingStore().listingPageOnboarding.listingPageOnboardingStep = 2
    expect(component.vm.showOnboarding).toEqual(false)
  })
  it('showOnboarding true', () => {
    productListingStore().listingPageOnboarding.listingPageOnboardingStep = 2
    const onboardingPriorityList = [{
      showOnboarding : true,
      onBoardingName : 'userPic',
      cookie: 'userPicTickerVisitedUser'
    },{
      showOnboarding : true,
      onBoardingName : 'QrCode',
      cookie: 'QrCodeGenerationTutuorial'
    }]
    productListingStore().listingPageOnboarding.onboardingPriorityList = onboardingPriorityList
    expect(component.vm.showOnboarding).toEqual(true)
  })
  it('getActionNameForTracker downloadSelected', () => {
    expect(component.vm.getActionNameForTracker('downloadSelected')).toEqual('download$selected')
  })
  it('getActionNameForTracker deleteSelected', () => {
    expect(component.vm.getActionNameForTracker('deleteSelected')).toEqual('archive$selected')
  })
  it('getActionNameForTracker archiveUsingExcel', () => {
    expect(component.vm.getActionNameForTracker('archiveUsingExcel')).toEqual('archive$using_excel')
  })
  it('getActionNameForTracker updateUsingExcel', () => {
    expect(component.vm.getActionNameForTracker('updateUsingExcel')).toEqual('update_using_excel')
  })
  it('getActionNameForTracker createQr', () => {
    expect(component.vm.getActionNameForTracker('createQr')).toEqual('qr_code')
  })

  it('getActionNameForTracker massUpload', () => {
    expect(component.vm.getActionNameForTracker('massUpload')).toEqual('mass_upload')
  })

  it('getActionNameForTracker usingBlibliTemplate', () => {
    expect(component.vm.getActionNameForTracker('usingBlibliTemplate')).toEqual('mass_upload$update_using_excel')
  })

  it('getActionNameForTracker usingOtherMarketplaceTemplate', () => {
    expect(component.vm.getActionNameForTracker('usingOtherMarketplaceTemplate')).toEqual('mass_upload$update_using_other_market_place')
  })

  it('getTrmsIdForAction massUpload', () => {
    expect(component.vm.getTrmsIdForAction('massUpload')).toEqual(TRACKER_IDS.MASS_UPLOAD)
  })

  it('getTrmsIdForAction usingBlibliTemplate', () => {
    expect(component.vm.getTrmsIdForAction('usingBlibliTemplate')).toEqual(TRACKER_IDS.MASS_UPLOAD)
  })

  it('getTrmsIdForAction usingOtherMarketplaceTemplate', () => {
    expect(component.vm.getTrmsIdForAction('usingOtherMarketplaceTemplate')).toEqual(TRACKER_IDS.MASS_UPLOAD)
  })

  it('getTrmsIdForAction returns empty string for downloadAll', () => {
    expect(component.vm.getTrmsIdForAction('downloadAll')).toEqual('')
  })

  it('getTrmsIdForAction returns empty string for downloadSelected', () => {
    expect(component.vm.getTrmsIdForAction('downloadSelected')).toEqual('')
  })

  it('getTrmsIdForAction returns empty string for deleteSelected', () => {
    expect(component.vm.getTrmsIdForAction('deleteSelected')).toEqual('')
  })

  it('getTrmsIdForAction returns empty string for archiveUsingExcel', () => {
    expect(component.vm.getTrmsIdForAction('archiveUsingExcel')).toEqual('')
  })

  it('getTrmsIdForAction returns empty string for updateUsingExcel', () => {
    expect(component.vm.getTrmsIdForAction('updateUsingExcel')).toEqual('')
  })

  it('getTrmsIdForAction returns empty string for createQr', () => {
    expect(component.vm.getTrmsIdForAction('createQr')).toEqual('')
  })

  it('getTrmsIdForAction returns empty string for unknown action', () => {
    expect(component.vm.getTrmsIdForAction('unknownAction')).toEqual('')
  })

  it('should track parent option click when massUpload dropdown is clicked', async () => {
    const tracker = await import('@vue3/utils/tracker.js')
    getOriginScreen.mockReturnValue('product-list')

    const option = {
      name: 'mass_upload',
      value: 'massUpload',
      childNodes: [
        { value: 'usingBlibliTemplate', name: 'blibli_template' },
        { value: 'usingOtherMarketplaceTemplate', name: 'other_marketplace' }
      ]
    }

    component.vm.selectedOption(option)

    expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
      event: 'button_click',
      params: {
        origin_screen: 'product-list',
        component: undefined,
        cp1: 'click_mass_action',
        cp2: 'mass_upload',
        trms_id: TRACKER_IDS.MASS_UPLOAD
      }
    })
  })

  it('should track blibli template click', async () => {
    const tracker = await import('@vue3/utils/tracker.js')
    getOriginScreen.mockReturnValue('product-list')

    const option = {
      name: 'blibli_template',
      value: 'usingBlibliTemplate',
      childNodes: null
    }

    component.vm.selectedOption(option)

    expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
      event: 'button_click',
      params: {
        origin_screen: 'product-list',
        component: undefined,
        cp1: 'click_mass_action',
        cp2: 'mass_upload$update_using_excel',
        trms_id: TRACKER_IDS.MASS_UPLOAD
      }
    })
  })

  it('should track other marketplace template click', async () => {
    const tracker = await import('@vue3/utils/tracker.js')
    getOriginScreen.mockReturnValue('product-list')

    const option = {
      name: 'other_marketplace',
      value: 'usingOtherMarketplaceTemplate',
      childNodes: null
    }

    component.vm.selectedOption(option)

    expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
      event: 'button_click',
      params: {
        origin_screen: 'product-list',
        component: undefined,
        cp1: 'click_mass_action',
        cp2: 'mass_upload$update_using_other_market_place',
        trms_id: TRACKER_IDS.MASS_UPLOAD
      }
    })
  })

  it('should toggle suboptions when massUpload is clicked', () => {
    const option = {
      name: 'mass_upload',
      value: 'massUpload',
      childNodes: [
        { value: 'usingBlibliTemplate' },
        { value: 'usingOtherMarketplaceTemplate' }
      ]
    }

    component.vm.selectedOption(option)
    expect(component.vm.showSuboptions).toContain('mass_upload')

    component.vm.selectedOption(option)
    expect(component.vm.showSuboptions).not.toContain('mass_upload')
  })

  it('should emit bulkAction event when selecting child option', () => {
    const emitSpy = vi.spyOn(component.vm, '$emit')

    const option = {
      value: 'usingBlibliTemplate',
      childNodes: null
    }

    component.vm.selectedOption(option)

    expect(emitSpy).toHaveBeenCalledWith('bulkAction', 'usingBlibliTemplate')
  })

  it('should hide dropdown after selecting child option', () => {
    component.vm.showBulkOptions = true

    const option = {
      value: 'usingOtherMarketplaceTemplate',
      childNodes: null
    }

    component.vm.selectedOption(option)

    expect(component.vm.showBulkOptions).toBe(false)
  })

  it('should track downloadAll without trmsId', async () => {
    const tracker = await import('@vue3/utils/tracker.js')
    getOriginScreen.mockReturnValue('product-list')

    const option = {
      name: 'download_all',
      value: 'downloadAll',
      childNodes: null
    }

    component.vm.selectedOption(option)

    expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
      event: 'button_click',
      params: {
        origin_screen: 'product-list',
        component: undefined,
        cp1: 'click_mass_action',
        cp2: 'download$all'
      }
    })
  })

  it('should track downloadSelected without trmsId', async () => {
    const tracker = await import('@vue3/utils/tracker.js')
    getOriginScreen.mockReturnValue('product-list')

    const option = {
      name: 'download_selected',
      value: 'downloadSelected',
      childNodes: null
    }

    component.vm.selectedOption(option)

    expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
      event: 'button_click',
      params: {
        origin_screen: 'product-list',
        component: undefined,
        cp1: 'click_mass_action',
        cp2: 'download$selected'
      }
    })
  })

  it('should track deleteSelected without trmsId', async () => {
    const tracker = await import('@vue3/utils/tracker.js')
    getOriginScreen.mockReturnValue('product-list')

    const option = {
      name: 'archive_selected',
      value: 'deleteSelected',
      childNodes: null
    }

    component.vm.selectedOption(option)

    expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
      event: 'button_click',
      params: {
        origin_screen: 'product-list',
        component: undefined,
        cp1: 'click_mass_action',
        cp2: 'archive$selected'
      }
    })
  })

  it('should track archiveUsingExcel without trmsId', async () => {
    const tracker = await import('@vue3/utils/tracker.js')
    getOriginScreen.mockReturnValue('product-list')

    const option = {
      name: 'archive_using_excel',
      value: 'archiveUsingExcel',
      childNodes: null
    }

    component.vm.selectedOption(option)

    expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
      event: 'button_click',
      params: {
        origin_screen: 'product-list',
        component: undefined,
        cp1: 'click_mass_action',
        cp2: 'archive$using_excel'
      }
    })
  })

  it('should track updateUsingExcel without trmsId', async () => {
    const tracker = await import('@vue3/utils/tracker.js')
    getOriginScreen.mockReturnValue('product-list')

    const option = {
      name: 'update_using_excel',
      value: 'updateUsingExcel',
      childNodes: null
    }

    component.vm.selectedOption(option)

    expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
      event: 'button_click',
      params: {
        origin_screen: 'product-list',
        component: undefined,
        cp1: 'click_mass_action',
        cp2: 'update_using_excel'
      }
    })
  })

  it('should track createQr without trmsId', async () => {
    const tracker = await import('@vue3/utils/tracker.js')
    getOriginScreen.mockReturnValue('product-list')

    const option = {
      name: 'create_qr',
      value: 'createQr',
      childNodes: null
    }

    component.vm.selectedOption(option)

    expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
      event: 'button_click',
      params: {
        origin_screen: 'product-list',
        component: undefined,
        cp1: 'click_mass_action',
        cp2: 'qr_code'
      }
    })
  })

  it('should track download parent option without trmsId when childNodes exist', async () => {
    const tracker = await import('@vue3/utils/tracker.js')
    getOriginScreen.mockReturnValue('product-list')

    const option = {
      name: 'download',
      value: 'download',
      childNodes: [
        { value: 'downloadAll', name: 'all' },
        { value: 'downloadSelected', name: 'selected' }
      ]
    }

    component.vm.selectedOption(option)

    expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
      event: 'button_click',
      params: {
        origin_screen: 'product-list',
        component: undefined,
        cp1: 'click_mass_action',
        cp2: ''
      }
    })
  })
})
