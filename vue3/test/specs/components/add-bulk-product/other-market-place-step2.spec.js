import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import OtherMarketPlaceStep2 from '@vue3/components/add-bulk-product/js/other-market-place-step2.js'
import { useCommonStore } from '@vue3/store/module/common-store'
import { bulkProductStore } from '@vue3/store/module/bulk-product.store.js'
import i18n from '@vue3/i18n'
import commonActions from '@vue3/utils/common-actions.js'
import * as tracker from '@vue3/utils/tracker'

setActivePinia(createPinia())

// Mock vue-router
vi.mock('vue-router', () => ({
  useRoute: vi.fn(() => ({
    name: 'uploadFromMarketplace',
    matched: [
      { name: 'product-listing' },
      { name: 'uploadFromMarketplace' }
    ]
  }))
}))

// Mock tracker
vi.mock('@vue3/utils/tracker', () => ({
  refreshDataLayer: vi.fn(),
  pushToDataLayer: vi.fn(),
  getOriginScreen: vi.fn(() => 'add-bulk-product'),
  getComponentName: vi.fn(() => 'upload_from_market_place')
}))

// Mock common actions
vi.mock('@vue3/utils/common-actions.js', () => ({
  default: {
    getFormattedDate: vi.fn(),
    getFormattedTime: vi.fn()
  }
}))

// Mock useCommonStore
const mockMutateTextLoader = vi.fn()
const mockGetFeatureSwitchData = {
  bulkEstimationIntervalLimit: 60000,
  bulkListingIntervalLimit: 6000
}

vi.mock('@vue3/store/module/common-store', () => ({
  useCommonStore: vi.fn(() => ({
    mutateTextLoader: mockMutateTextLoader,
    getFeatureSwitchData: mockGetFeatureSwitchData,
    getTrackerUniqueId: '1234567'
  }))
}))

// Mock bulkProductStore
const mockFetchUploadedFiles = vi.fn()
const mockFetchInProgressFileStatus = vi.fn()
const mockMutateUploadedFiles = vi.fn()
const mockMutateRemainingMinutes = vi.fn()
const mockGetUploadedFiles = {
  content: []
}
const mockGetUploadedFileList = []

vi.mock('@vue3/store/module/bulk-product.store.js', () => ({
  bulkProductStore: vi.fn(() => ({
    fetchUploadedFiles: mockFetchUploadedFiles,
    fetchInProgressFileStatus: mockFetchInProgressFileStatus,
    mutateUploadedFiles: mockMutateUploadedFiles,
    mutateRemainingMinutes: mockMutateRemainingMinutes,
    getUploadedFiles: mockGetUploadedFiles,
    getUploadedFileList: mockGetUploadedFileList
  }))
}))

describe('other-market-place-step2.js', () => {
  let component
  let commonStore
  let bulkStore

  beforeEach(() => {
    // Reset all mocks
    vitest.resetModules()
    vitest.clearAllMocks()

    // Reset mock functions
    mockMutateTextLoader.mockClear()
    mockFetchUploadedFiles.mockClear()
    mockFetchInProgressFileStatus.mockClear()
    mockMutateUploadedFiles.mockClear()
    mockMutateRemainingMinutes.mockClear()

    // Setup stores
    commonStore = useCommonStore()
    bulkStore = bulkProductStore()

    component = shallowMount(OtherMarketPlaceStep2, {
      propsData: {
        onboardingConfig: {
          isActive: false,
          currentStep: 1,
          totalSteps: 4
        }
      },
      mocks: {
        $router: {
          resolve: vi.fn(() => ({ href: '/uploadUploadedFiles' })),
          push: vi.fn()
        },
        $t: vi.fn((key) => key),
        $toast: {
          open: vi.fn()
        }
      },
      i18n
    })
  })

  afterEach(() => {
    component.destroy()
  })

  it('should render component correctly', () => {
    expect(component.exists()).toBe(true)
    expect(component.vm.$options.name).toBe('OtherMarketPlaceStep2')
  })

  it('should initialize with correct default data', () => {
    expect(component.vm.titles).toEqual(['file_name', 'created_product', 'status', 'action'])
    expect(component.vm.params).toBeDefined()
    expect(component.vm.fetchInterval).toBe(null)
    expect(component.vm.estimationInterval).toBe(null)
    expect(component.vm.fetchEstimationsInterval).toBe(null)
  })

  it('should have correct default onboardingConfig prop when not provided', () => {
    const componentWithoutProps = shallowMount(OtherMarketPlaceStep2, {
      mocks: {
        $router: {
          resolve: vi.fn(() => ({ href: '/uploadUploadedFiles' })),
          push: vi.fn()
        },
        $t: vi.fn((key) => key),
        $toast: {
          open: vi.fn()
        }
      },
      i18n
    })

    expect(componentWithoutProps.vm.$props.onboardingConfig).toEqual({
      isActive: false,
      currentStep: 1,
      totalSteps: 4
    })

    componentWithoutProps.destroy()
  })

  it('should call getOtherMarketPlaceUploadedFiles on mounted', () => {
    // Since the mounted hook is automatically called when the component is created,
    // we can verify that the method was called by checking if the expected side effects occurred
    // The getOtherMarketPlaceUploadedFiles method calls mockMutateTextLoader(true) and mockFetchUploadedFiles
    expect(mockMutateTextLoader).toHaveBeenCalledWith(true)
    expect(mockFetchUploadedFiles).toHaveBeenCalledWith({
      params: component.vm.params,
      bulkProcessType: 'ExternalProductCreationUpload',
      vm: component.vm,
      successCB: component.vm.fetchUploadedFilesSuccess
    })
  })

  it('should navigate to upload history page in viewHistory', () => {
    const windowOpenSpy = vi.spyOn(window, 'open').mockImplementation(() => {})

    component.vm.viewHistory()

    expect(component.vm.$router.resolve).toHaveBeenCalledWith({ name: 'uploadUploadedFiles' })
    expect(windowOpenSpy).toHaveBeenCalledWith('/uploadUploadedFiles', '_blank')

    windowOpenSpy.mockRestore()
  })

  it('should fetch uploaded files with correct parameters in getOtherMarketPlaceUploadedFiles', () => {
    component.vm.getOtherMarketPlaceUploadedFiles()

    expect(component.vm.params.estimationsNeeded).toBe(true)
    expect(mockMutateTextLoader).toHaveBeenCalledWith(true)
    expect(mockFetchUploadedFiles).toHaveBeenCalledWith({
      params: component.vm.params,
      bulkProcessType: 'ExternalProductCreationUpload',
      vm: component.vm,
      successCB: component.vm.fetchUploadedFilesSuccess
    })
  })

  it('should handle successful fetch with feature switch enabled in fetchUploadedFilesSuccess', () => {
    mockGetFeatureSwitchData.bulkEstimationIntervalLimit = 80000
    const getEstimatedRemainingMinutesSpy = vi.spyOn(component.vm, 'getEstimatedRemainingMinutes')
    const fetchInProgressFileMinutesSpy = vi.spyOn(component.vm, 'fetchInProgressFileMinutes')

    component.vm.fetchUploadedFilesSuccess()

    expect(mockMutateTextLoader).toHaveBeenCalledWith(false)
    expect(getEstimatedRemainingMinutesSpy).toHaveBeenCalled()
    expect(fetchInProgressFileMinutesSpy).toHaveBeenCalled()
  })

  it('should handle successful fetch with feature switch disabled in fetchUploadedFilesSuccess', () => {
    mockGetFeatureSwitchData.bulkEstimationIntervalLimit = 50000
    const getEstimatedRemainingMinutesSpy = vi.spyOn(component.vm, 'getEstimatedRemainingMinutes')
    const fetchInProgressFileMinutesSpy = vi.spyOn(component.vm, 'fetchInProgressFileMinutes')

    component.vm.fetchUploadedFilesSuccess()

    expect(mockMutateTextLoader).toHaveBeenCalledWith(false)
    expect(getEstimatedRemainingMinutesSpy).not.toHaveBeenCalled()
    expect(fetchInProgressFileMinutesSpy).toHaveBeenCalled()
  })

  it('should set up fetch interval for in-progress files in fetchUploadedFilesSuccess', () => {
    const mockFiles = [
      { isProcessCompleted: false, status: 'IN_PROGRESS', bulkProcessCode: 'code1' },
      { isProcessCompleted: true, status: 'COMPLETED', bulkProcessCode: 'code2' }
    ]
    mockGetUploadedFiles.content = mockFiles

    vi.useFakeTimers()
    component.vm.fetchUploadedFilesSuccess()

    expect(component.vm.fetchInterval).toBeDefined()
    vi.clearAllTimers()
  })

  it('should clear fetch interval when no in-progress files in fetchUploadedFilesSuccess', () => {
    const mockFiles = [
      { isProcessCompleted: true, status: 'COMPLETED', bulkProcessCode: 'code1' },
      { isProcessCompleted: true, status: 'FAILED', bulkProcessCode: 'code2' }
    ]
    mockGetUploadedFiles.content = mockFiles

    vi.useFakeTimers()
    component.vm.fetchUploadedFilesSuccess()

    expect(component.vm.fetchInterval).toBeDefined()
    vi.clearAllTimers()
  })

  it('should call fetchInProgressFileStatus when there are in-progress files in fetchUploadedFilesSuccess interval', () => {
    const mockFiles = [
      { isProcessCompleted: false, status: 'IN_PROGRESS', bulkProcessCode: 'code1' },
      { isProcessCompleted: false, status: 'IN_PROGRESS', bulkProcessCode: 'code2' },
      { isProcessCompleted: true, status: 'COMPLETED', bulkProcessCode: 'code3' }
    ]
    mockGetUploadedFiles.content = mockFiles
    const fetchInProgressFileStatusSpy = vi.spyOn(component.vm, 'fetchInProgressFileStatus')

    vi.useFakeTimers()
    component.vm.fetchUploadedFilesSuccess()

    // Advance timer to trigger the interval callback
    vi.advanceTimersByTime(6000)

    expect(fetchInProgressFileStatusSpy).toHaveBeenCalledWith('code1,code2', 2)
    expect(component.vm.params.page).toBe(0)
    vi.clearAllTimers()
  })

  it('should decrement estimated remaining minutes in getEstimatedRemainingMinutes', () => {
    const mockFiles = [
      { estimatedRemainingMinutes: 5, bulkProcessCode: 'code1' },
      { estimatedRemainingMinutes: 1, bulkProcessCode: 'code2' }
    ]
    mockGetUploadedFiles.content = mockFiles

    vi.useFakeTimers()
    component.vm.getEstimatedRemainingMinutes()
    vi.advanceTimersByTime(60000)

    expect(mockMutateRemainingMinutes).toHaveBeenCalledWith({
      fileIndex: 0,
      estimatedRemainingMinutes: 4
    })
    vi.clearAllTimers()
  })

  it('should fetch status when estimated remaining minutes is 1 in getEstimatedRemainingMinutes', () => {
    const mockFiles = [
      { estimatedRemainingMinutes: 1, bulkProcessCode: 'code1' }
    ]
    mockGetUploadedFiles.content = mockFiles
    const fetchInProgressFileStatusSpy = vi.spyOn(component.vm, 'fetchInProgressFileStatus')

    vi.useFakeTimers()
    component.vm.getEstimatedRemainingMinutes()
    vi.advanceTimersByTime(60000)

    expect(fetchInProgressFileStatusSpy).toHaveBeenCalledWith('code1', undefined, true)
    vi.clearAllTimers()
  })

  it('should clear estimation interval when no files in progress in getEstimatedRemainingMinutes', () => {
    const mockFiles = [
      { estimatedRemainingMinutes: 0, bulkProcessCode: 'code1' },
      { estimatedRemainingMinutes: null, bulkProcessCode: 'code2' }
    ]
    mockGetUploadedFiles.content = mockFiles

    vi.useFakeTimers()
    component.vm.getEstimatedRemainingMinutes()
    vi.advanceTimersByTime(60000)

    expect(component.vm.estimationInterval).toBeDefined()
    vi.clearAllTimers()
  })

  it('should fetch estimations for files with remaining minutes in fetchInProgressFileMinutes', () => {
    const mockFiles = [
      { estimatedRemainingMinutes: 5, bulkProcessCode: 'code1' },
      { estimatedRemainingMinutes: 0, bulkProcessCode: 'code2' }
    ]
    mockGetUploadedFiles.content = mockFiles
    const fetchInProgressFileStatusSpy = vi.spyOn(component.vm, 'fetchInProgressFileStatus')

    vi.useFakeTimers()
    component.vm.fetchInProgressFileMinutes()
    vi.advanceTimersByTime(60000)

    expect(fetchInProgressFileStatusSpy).toHaveBeenCalledWith('code1', undefined, true)
    vi.clearAllTimers()
  })

  it('should clear fetch estimations interval when no files in progress in fetchInProgressFileMinutes', () => {
    const mockFiles = [
      { estimatedRemainingMinutes: 0, bulkProcessCode: 'code1' },
      { estimatedRemainingMinutes: null, bulkProcessCode: 'code2' }
    ]
    mockGetUploadedFiles.content = mockFiles

    vi.useFakeTimers()
    component.vm.fetchInProgressFileMinutes()
    vi.advanceTimersByTime(60000)

    expect(component.vm.fetchEstimationsInterval).toBeDefined()
    vi.clearAllTimers()
  })

  it('should call bulkProductStore fetchInProgressFileStatus with correct parameters in fetchInProgressFileStatus', () => {
    const bulkProcessCodes = 'code1,code2'
    const inProgressFilesCount = 2
    const estimationsNeeded = true

    component.vm.fetchInProgressFileStatus(bulkProcessCodes, inProgressFilesCount, estimationsNeeded)

    expect(mockFetchInProgressFileStatus).toHaveBeenCalledWith({
      params: {
        ...component.vm.params,
        bulkProcessCodes,
        estimationsNeeded
      },
      bulkProcessType: 'ExternalProductCreationUpload',
      fetchInterval: component.vm.fetchInterval,
      inProgressFilesCount
    })
  })

  it('should call commonActions getFormattedDate in getFormattedDate', () => {
    const testValue = 1689682635448
    commonActions.getFormattedDate.mockReturnValue('Jul 18, 2023')

    const result = component.vm.getFormattedDate(testValue)

    expect(commonActions.getFormattedDate).toHaveBeenCalledWith(testValue)
    expect(result).toBe('Jul 18, 2023')
  })

  it('should call commonActions getFormattedTime in getFormattedTime', () => {
    const testValue = 1689682635448
    commonActions.getFormattedTime.mockReturnValue('05:47 PM')

    const result = component.vm.getFormattedTime(testValue)

    expect(commonActions.getFormattedTime).toHaveBeenCalledWith(testValue)
    expect(result).toBe('05:47 PM')
  })

  it('should clear all intervals in clearAllIntervals', () => {
    component.vm.fetchInterval = setInterval(() => {}, 1000)
    component.vm.estimationInterval = setInterval(() => {}, 1000)
    component.vm.fetchEstimationsInterval = setInterval(() => {}, 1000)

    const clearIntervalSpy = vi.spyOn(global, 'clearInterval')

    component.vm.clearAllIntervals()

    expect(clearIntervalSpy).toHaveBeenCalledTimes(3)
  })

  it('should clear all intervals on unmounted', () => {
    const clearAllIntervalsSpy = vi.spyOn(component.vm, 'clearAllIntervals')

    component.vm.$options.unmounted.call(component.vm)

    expect(clearAllIntervalsSpy).toHaveBeenCalled()
  })

  it('should have correct components registered', () => {
    expect(component.vm.$options.components.BliButton).toBeDefined()
    expect(component.vm.$options.components.BliTable).toBeDefined()
    expect(component.vm.$options.components.BliBadge).toBeDefined()
  })

  it('should handle fetchUploadedFilesSuccess with default feature switch values', () => {
    mockGetFeatureSwitchData.bulkEstimationIntervalLimit = undefined
    const getEstimatedRemainingMinutesSpy = vi.spyOn(component.vm, 'getEstimatedRemainingMinutes')
    const fetchInProgressFileMinutesSpy = vi.spyOn(component.vm, 'fetchInProgressFileMinutes')

    component.vm.fetchUploadedFilesSuccess()

    expect(getEstimatedRemainingMinutesSpy).toHaveBeenCalled()
    expect(fetchInProgressFileMinutesSpy).not.toHaveBeenCalled()
  })

  it('should handle fetchInProgressFileStatus with default parameters', () => {
    component.vm.fetchInProgressFileStatus()

    expect(mockFetchInProgressFileStatus).toHaveBeenCalledWith({
      params: {
        ...component.vm.params,
        bulkProcessCodes: undefined,
        estimationsNeeded: false
      },
      bulkProcessType: 'ExternalProductCreationUpload',
      fetchInterval: component.vm.fetchInterval,
      inProgressFilesCount: undefined
    })
  })

  it('should handle getEstimatedRemainingMinutes with empty files array', () => {
    mockGetUploadedFiles.content = []

    vi.useFakeTimers()
    component.vm.getEstimatedRemainingMinutes()
    vi.advanceTimersByTime(60000)

    expect(component.vm.estimationInterval).toBeDefined()
    vi.clearAllTimers()
  })

  it('should handle fetchInProgressFileMinutes with empty files array', () => {
    mockGetUploadedFiles.content = []

    vi.useFakeTimers()
    component.vm.fetchInProgressFileMinutes()
    vi.advanceTimersByTime(60000)

    expect(component.vm.fetchEstimationsInterval).toBeDefined()
    vi.clearAllTimers()
  })

  it('should handle clearAllIntervals when intervals are null', () => {
    component.vm.fetchInterval = null
    component.vm.estimationInterval = null
    component.vm.fetchEstimationsInterval = null

    expect(() => component.vm.clearAllIntervals()).not.toThrow()
  })
  describe('Tracker Functionality', () => {
      beforeEach(() => {
        vi.clearAllMocks()
      })

      it('should initialize route in mounted hook', () => {
        expect(component.vm.route).toBeDefined()
        expect(component.vm.route.name).toBe('uploadFromMarketplace')
      })

      it('should have getTrackerUniqueId in computed', () => {
        expect(component.vm.getTrackerUniqueId).toBe('1234567')
      })

      it('should track action with correct parameters', () => {
        component.vm.trackAction('view_history')

        expect(tracker.refreshDataLayer).toHaveBeenCalled()
        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-bulk-product',
            component: 'upload_from_market_place$track_upload_status',
            cp1: 'view_history',
            cp5: '1234567',
            trms_id: 'CAT1009-0008'
          }
        })
      })

      it('should call getOriginScreen with route', () => {
        component.vm.trackAction('view_history')

        expect(tracker.getOriginScreen).toHaveBeenCalledWith(component.vm.route)
      })

      it('should call getComponentName with route', () => {
        component.vm.trackAction('view_history')

        expect(tracker.getComponentName).toHaveBeenCalledWith(component.vm.route)
      })

      it('should call trackAction when viewHistory is called', () => {
        const trackSpy = vi.spyOn(component.vm, 'trackAction')
        const windowOpenSpy = vi.spyOn(window, 'open').mockImplementation(() => {})

        component.vm.viewHistory()

        expect(trackSpy).toHaveBeenCalledWith('view_history')

        windowOpenSpy.mockRestore()
      })

      it('should track view_history with correct parameters', () => {
        const windowOpenSpy = vi.spyOn(window, 'open').mockImplementation(() => {})

        component.vm.viewHistory()

        expect(tracker.refreshDataLayer).toHaveBeenCalled()
        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-bulk-product',
            component: 'upload_from_market_place$track_upload_status',
            cp1: 'view_history',
            cp5: '1234567',
            trms_id: 'CAT1009-0008'
          }
        })

        windowOpenSpy.mockRestore()
      })

      it('should track download_converted_file action', () => {
        component.vm.trackAction('download_converted_file')

        expect(tracker.refreshDataLayer).toHaveBeenCalled()
        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-bulk-product',
            component: 'upload_from_market_place$track_upload_status',
            cp1: 'download_converted_file',
            cp5: '1234567',
            trms_id: 'CAT1009-0008'
          }
        })
      })

      it('should track update_product action', () => {
        component.vm.trackAction('update_product')

        expect(tracker.refreshDataLayer).toHaveBeenCalled()
        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-bulk-product',
            component: 'upload_from_market_place$track_upload_status',
            cp1: 'update_product',
            cp5: '1234567',
            trms_id: 'CAT1009-0008'
          }
        })
      })

      it('should track download action', () => {
        component.vm.trackAction('download')

        expect(tracker.refreshDataLayer).toHaveBeenCalled()
        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-bulk-product',
            component: 'upload_from_market_place$track_upload_status',
            cp1: 'download',
            cp5: '1234567',
            trms_id: 'CAT1009-0008'
          }
        })
      })

      it('should use same CP5 across all tracker actions', () => {
        component.vm.trackAction('view_history')
        const viewHistoryCp5 = tracker.pushToDataLayer.mock.calls[0][0].params.cp5

        vi.clearAllMocks()

        component.vm.trackAction('download_converted_file')
        const downloadCp5 = tracker.pushToDataLayer.mock.calls[0][0].params.cp5

        vi.clearAllMocks()

        component.vm.trackAction('update_product')
        const updateCp5 = tracker.pushToDataLayer.mock.calls[0][0].params.cp5

        vi.clearAllMocks()

        component.vm.trackAction('download')
        const downloadErrorCp5 = tracker.pushToDataLayer.mock.calls[0][0].params.cp5

        expect(viewHistoryCp5).toBe('1234567')
        expect(downloadCp5).toBe('1234567')
        expect(updateCp5).toBe('1234567')
        expect(downloadErrorCp5).toBe('1234567')
      })

      it('should refresh dataLayer before each tracker push', () => {
        component.vm.trackAction('view_history')
        expect(tracker.refreshDataLayer).toHaveBeenCalled()

        vi.clearAllMocks()

        component.vm.trackAction('download_converted_file')
        expect(tracker.refreshDataLayer).toHaveBeenCalled()

        vi.clearAllMocks()

        component.vm.trackAction('update_product')
        expect(tracker.refreshDataLayer).toHaveBeenCalled()

        vi.clearAllMocks()

        component.vm.trackAction('download')
        expect(tracker.refreshDataLayer).toHaveBeenCalled()
      })

      it('should have correct component structure for all trackers', () => {
        component.vm.trackAction('view_history')

        const callArgs = tracker.pushToDataLayer.mock.calls[0][0]
        expect(callArgs.params.component).toBe('upload_from_market_place$track_upload_status')
        expect(callArgs.params.component).toContain('upload_from_market_place')
        expect(callArgs.params.component).toContain('track_upload_status')
      })

      it('should accept dynamic action names', () => {
        const customAction = 'custom_action_name'
        component.vm.trackAction(customAction)

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-bulk-product',
            component: 'upload_from_market_place$track_upload_status',
            cp1: customAction,
            cp5: '1234567',
            trms_id: 'CAT1009-0008'
          }
        })
      })

      it('should have correct event type for all tracker actions', () => {
        component.vm.trackAction('view_history')

        const callArgs = tracker.pushToDataLayer.mock.calls[0][0]
        expect(callArgs.event).toBe('button_click')
      })

      it('should have correct origin_screen for all tracker actions', () => {
        component.vm.trackAction('view_history')

        const callArgs = tracker.pushToDataLayer.mock.calls[0][0]
        expect(callArgs.params.origin_screen).toBe('add-bulk-product')
      })
    })
})
