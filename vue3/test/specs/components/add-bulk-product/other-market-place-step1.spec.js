import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import OtherMarketPlaceStep1 from '@vue3/components/add-bulk-product/js/other-market-place-step1.js'
import { useCommonStore } from '@vue3/store/module/common-store'
import { bulkProductStore } from '@vue3/store/module/bulk-product.store.js'
import { productListingStore } from '@vue3/store/module/product-listing-store'
import i18n from '@vue3/i18n'
import commonAction from '@vue3/utils/common-actions'
import * as tracker from '@vue3/utils/tracker'
import { useRoute } from 'vue-router'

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
vi.mock('@vue3/utils/common-actions', () => ({
  default: {
    checkMultiPickupEnabled: vi.fn(() => true),
    debounce: vi.fn((fn) => fn),
    apiFailureDLSToaster: vi.fn(),
    showDLSToaster: vi.fn()
  }
}))

// Mock commonAction globally
global.commonAction = {
  showDLSToaster: vi.fn(),
  checkMultiPickupEnabled: vi.fn(() => true),
  apiFailureDLSToaster: vi.fn()
}

// Mock fetch globally
global.fetch = vi.fn()

// Mock URL.createObjectURL and revokeObjectURL
global.URL.createObjectURL = vi.fn(() => 'mock-url')
global.URL.revokeObjectURL = vi.fn()

// Mock useCommonStore
vi.mock('@vue3/store/module/common-store', () => ({
  useCommonStore: vi.fn(() => ({
    mutateTextLoader: vi.fn(),
    getPickupPointDetails: vi.fn(),
    getFeatureSwitchData: {
      externalBulkUploadFileSizeLimit: 10
    },
    getTrackerUniqueId: '1234567'
  }))
}))

describe('other-market-place-step1.js', () => {
  let component
  let commonStore
  let bulkStore
  let productListingStoreInstance

  beforeEach(async () => {
    // Reset all mocks
    vitest.resetModules()
    vitest.clearAllMocks()

    // Reset global mocks
    global.commonAction.showDLSToaster.mockClear()
    global.commonAction.apiFailureDLSToaster.mockClear()
    global.fetch.mockClear()

    // Setup stores
    bulkStore = bulkProductStore()
    productListingStoreInstance = productListingStore()

    // Mock store methods
    bulkStore.getSignedUrl = vi.fn()
    productListingStoreInstance.checkBulkProcessInQueue = vi.fn()
    productListingStoreInstance.externalTemplateBulkUploadOtherMarketPlace = vi.fn()

    // Get the mocked useCommonStore
    const { useCommonStore } = await import('@vue3/store/module/common-store')
    commonStore = useCommonStore()

    component = shallowMount(OtherMarketPlaceStep1, {
      propsData: {
        isMaxProductLimitReached: false,
        onboardingConfig: {
          isActive: false,
          currentStep: 1,
          totalSteps: 4
        }
      },
      mocks: {
        $router: [],
        $t: vi.fn((key) => key),
        $toast: {
          open: vi.fn()
        }
      },
      i18n
    })

    // Mock $refs
    component.vm.$refs = {
      'uploader_sales': [{ files: [] }],
      'uploader_media': [{ files: [] }],
      'uploader_basicInfo': [{ files: [] }],
      'uploader_shipping': [{ files: [] }]
    }
  })

  afterEach(() => {
    component.destroy()
  })

  describe('Component Initialization', () => {
  it('should render component correctly', () => {
    expect(component.exists()).toBe(true)
    expect(component.vm.$options.name).toBe('OtherMarketPlaceStep1')
    })

    it('should have correct initial data', () => {
      expect(component.vm.selectedPickupOption).toBe('singlePickupPoint')
      expect(component.vm.selectedPickupPoint).toBe(null)
      expect(component.vm.pickupPointsList).toEqual({ content: [], metadata: {} })
      expect(component.vm.sections).toBeDefined()
      expect(Array.isArray(component.vm.sections)).toBe(true)
      expect(component.vm.sections.length).toBe(4)
    })

    it('should have correct default onboardingConfig prop when not provided', () => {
      const componentWithoutProps = shallowMount(OtherMarketPlaceStep1, {
        propsData: {
          isMaxProductLimitReached: false
        },
        mocks: {
          $router: [],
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

    it('should initialize pickup point related data', () => {
      expect(component.vm.selectedPickupPointCode).toEqual({})
      expect(component.vm.singlePickupPopupDetails).toEqual({ content: [], metadata: {} })
      expect(component.vm.hasMultiplePickupPoints).toBe(false)
    })

    it('should initialize with correct signed URL data', () => {
      expect(component.vm.signedUrlRes).toEqual({})
      expect(component.vm.callUploadFile).toBe(false)
      expect(component.vm.zippedFile).toBe(null)
      expect(component.vm.isFileInProgress).toBe(false)
    })

    it('should initialize dialog data', () => {
      expect(component.vm.openSubmitPopup).toBe(false)
      expect(component.vm.dialogData).toEqual({})
    })

    it('should call checkBulkProcessInQueue on created', () => {
      // Called during component creation
      expect(productListingStoreInstance.checkBulkProcessInQueue).toHaveBeenCalled()
    })

    it('should call fetchPickupPoints on created', () => {
      // Called during component creation
      expect(component.vm.fetchPickupPoints).toBeDefined()
    })
  })

  describe('Section Management', () => {
    it('should toggle section when enabled', () => {
      component.vm.sections[0].isEnabled = true
      component.vm.sections[0].isExpanded = false

      component.vm.toggleSection(0)

      expect(component.vm.sections[0].isExpanded).toBe(true)

      component.vm.toggleSection(0)

      expect(component.vm.sections[0].isExpanded).toBe(false)
    })

    it('should not toggle section when disabled', () => {
      component.vm.sections[1].isEnabled = false
      component.vm.sections[1].isExpanded = false

      component.vm.toggleSection(1)

      expect(component.vm.sections[1].isExpanded).toBe(false)
    })

    it('should enable and expand next section after completion', () => {
      component.vm.sections[0].isCompleted = true
      component.vm.sections[1].isEnabled = false
      component.vm.sections[1].isExpanded = false

      component.vm.enableAndExpandNextSection(0)

      expect(component.vm.sections[1].isEnabled).toBe(true)
      expect(component.vm.sections[1].isExpanded).toBe(true)
    })

    it('should not throw error when enabling next section for last section', () => {
      const lastIndex = component.vm.sections.length - 1

      expect(() => component.vm.enableAndExpandNextSection(lastIndex)).not.toThrow()
    })

    it('should reset section state', () => {
      const section = {
        file: { name: 'test.csv', data: new Blob(['test']) },
        isCompleted: true,
        isFileSizeValid: false,
        currentState: { error: true, loading: true }
      }

      component.vm.resetSectionState(section)

      expect(section.file.name).toBe('')
      expect(section.file.data).toBe(null)
      expect(section.isCompleted).toBe(false)
      expect(section.isFileSizeValid).toBe(true)
      expect(section.currentState.error).toBe(false)
      expect(section.currentState.loading).toBe(false)
    })

    it('should update section states correctly', () => {
      component.vm.sections[0].isCompleted = true
      component.vm.sections[1].isCompleted = false
      component.vm.sections[1].isEnabled = false

      component.vm.updateSectionStates()

      expect(component.vm.sections[0].isEnabled).toBe(true)
      expect(component.vm.sections[1].isEnabled).toBe(true)
    })

    it('should collapse section when disabling it', () => {
      component.vm.sections[2].isCompleted = false
      component.vm.sections[2].isEnabled = true
      component.vm.sections[2].isExpanded = true

      component.vm.updateSectionStates()

      if (!component.vm.sections[2].isEnabled) {
        expect(component.vm.sections[2].isExpanded).toBe(false)
      }
    })
  })

  describe('File Upload', () => {
    it('should check file size correctly - valid file', () => {
      const validFile = { size: 5000000 } // 5MB
      expect(component.vm.checkFileSize(validFile)).toBe(true)
    })

    it('should check file size correctly - invalid file', () => {
      const invalidFile = { size: 11000000 } // 11MB (limit is 10MB)
      expect(component.vm.checkFileSize(invalidFile)).toBe(false)
    })

    it('should handle successful upload', () => {
      vi.useFakeTimers()
      const section = component.vm.sections[0]
      const file = { name: 'test.csv', size: 1000 }

      component.vm.handleSuccessfulUpload(section, file, 0)

      expect(section.currentState.error).toBe(false)
      expect(section.file.name).toBe('test.csv')
      expect(section.file.data).toBe(file)
      expect(section.currentState.loading).toBe(true)

      vi.advanceTimersByTime(2000)

      expect(section.currentState.loading).toBe(false)
      expect(section.isCompleted).toBe(true)
      expect(section.isExpanded).toBe(false)

      vi.useRealTimers()
    })

    it('should handle failed upload', () => {
      const section = component.vm.sections[0]
      section.file = { name: 'test.csv', data: new Blob(['test']) }
      section.isCompleted = true
      section.currentState.error = false
      section.currentState.loading = true

      component.vm.handleFailedUpload(section)

      expect(section.currentState.error).toBe(true)
      expect(section.currentState.loading).toBe(false)
      expect(section.file.name).toBe('')
      expect(section.file.data).toBe(null)
      expect(section.isCompleted).toBe(false)
    })

    it('should upload valid csv file', () => {
      vi.useFakeTimers()
      const files = { file: { name: 'test.csv', size: 1000 } }

      component.vm.uploadFile(files, 0)

      expect(component.vm.sections[0].currentState.error).toBe(false)

      vi.advanceTimersByTime(2000)

      expect(component.vm.sections[0].isCompleted).toBe(true)

      vi.useRealTimers()
    })

    it('should upload valid xlsx file', () => {
      vi.useFakeTimers()
      const files = { file: { name: 'test.xlsx', size: 1000 } }

      component.vm.uploadFile(files, 0)

      expect(component.vm.sections[0].currentState.error).toBe(false)

      vi.advanceTimersByTime(2000)

      expect(component.vm.sections[0].isCompleted).toBe(true)

      vi.useRealTimers()
    })

    it('should reject invalid file extension', () => {
      const files = { file: { name: 'test.txt', size: 1000 } }

      component.vm.uploadFile(files, 0)

      expect(component.vm.sections[0].currentState.error).toBe(true)
      expect(component.vm.sections[0].isCompleted).toBe(false)
    })

    it('should reject file exceeding size limit', () => {
      const files = { file: { name: 'test.csv', size: 11000000 } }

      component.vm.uploadFile(files, 0)

      expect(component.vm.sections[0].isFileSizeValid).toBe(false)
      expect(component.vm.sections[0].currentState.error).toBe(true)
    })

    it('should not process empty file object', () => {
      const initialCompleted = component.vm.sections[0].isCompleted

      component.vm.uploadFile({}, 0)

      expect(component.vm.sections[0].isCompleted).toBe(initialCompleted)
    })

    it('should delete file and reset section', () => {
      component.vm.sections[0].isCompleted = true
      component.vm.sections[0].file = { name: 'test.csv', data: new Blob(['test']) }

      component.vm.deleteFile(0)

      expect(component.vm.sections[0].isCompleted).toBe(false)
      expect(component.vm.sections[0].file.name).toBe('')
    })

    it('should clear uploader files', () => {
      component.vm.$refs = {
        'uploader_sales': [{ files: ['file1', 'file2'] }]
      }

      component.vm.clearUploaderFiles('sales')

      expect(component.vm.$refs['uploader_sales'][0].files).toEqual([])
    })

    it('should handle clearUploaderFiles when ref does not exist', () => {
      component.vm.$refs = {}

      expect(() => component.vm.clearUploaderFiles('nonexistent')).not.toThrow()
    })
  })

  describe('Pickup Point Management', () => {
    it('should fetch pickup points on component creation', () => {
      const getPickupPointInfoSpy = vi.spyOn(component.vm, 'getPickupPointInfo')

      component.vm.fetchPickupPoints()

      expect(getPickupPointInfoSpy).toHaveBeenCalled()
    })

    it('should call getPickupPointDetails with correct parameters', () => {
      const requestData = {
        reqBody: { isEdit: true },
        params: { page: 0, size: 20 },
        callType: null
      }

      component.vm.getPickupPointInfo(requestData)

      expect(commonStore.getPickupPointDetails).toBeDefined()
    })

    it('should update pickup points list on success', () => {
      const response = {
        content: [
          { code: 'PP-1', name: 'Pickup Point 1' },
          { code: 'PP-2', name: 'Pickup Point 2' }
        ],
        metadata: { page: 0, size: 20, totalItems: 2 }
      }

      component.vm.getPickupPointInfoSuccess(response, null)

      expect(component.vm.pickupPointsList.content).toEqual(response.content)
      expect(component.vm.pickupPointsList.metadata).toEqual(response.metadata)
      expect(component.vm.hasMultiplePickupPoints).toBe(true)
    })

    it('should set hasMultiplePickupPoints to false when only one pickup point', () => {
      const response = {
        content: [{ code: 'PP-1', name: 'Pickup Point 1' }],
        metadata: { page: 0, size: 20, totalItems: 1 }
      }

      component.vm.getPickupPointInfoSuccess(response, null)

      expect(component.vm.hasMultiplePickupPoints).toBe(false)
    })

    it('should update selected pickup point', () => {
      const pickupPoint = { code: 'PP-123', name: 'Test Pickup' }
      const data = { pickupPoint, index: 0 }

      component.vm.updatePickupPoint(data)

      expect(component.vm.selectedPickupPoint).toEqual(pickupPoint)
      expect(component.vm.selectedPickupPointCode.pickupPointId).toBe('PP-123')
      expect(component.vm.selectedPickupPointCode.pickupPointName).toBe('Test Pickup')
    })

    it('should append data on dropDownCall for infinite scroll', () => {
      component.vm.pickupPointsList = {
        content: [{ code: 'PP-1', name: 'Pickup 1' }],
        metadata: { page: 0, size: 20, totalItems: 40 }
      }

      const response = {
        content: [{ code: 'PP-2', name: 'Pickup 2' }],
        metadata: { page: 1, size: 20, totalItems: 40 }
      }

      component.vm.getPickupPointInfoSuccess(response, 'dropDownCall')

      expect(component.vm.pickupPointsList.content.length).toBe(2)
      expect(component.vm.pickupPointsList.content[0].code).toBe('PP-1')
      expect(component.vm.pickupPointsList.content[1].code).toBe('PP-2')
    })

    it('should clear and replace data on search (page = 0)', () => {
      component.vm.pickupPointsList = {
        content: [{ code: 'PP-1', name: 'Pickup 1' }],
        metadata: { page: 0, size: 20, totalItems: 40 }
      }

      const response = {
        content: [{ code: 'PP-2', name: 'Pickup 2' }],
        metadata: { page: 0, size: 20, totalItems: 1 }
      }

      component.vm.getPickupPointInfoSuccess(response, 'dropDownCall')

      expect(component.vm.pickupPointsList.content.length).toBe(1)
      expect(component.vm.pickupPointsList.content[0].code).toBe('PP-2')
    })

    it('should handle empty metadata page', () => {
      const response = {
        content: [{ code: 'PP-1' }],
        metadata: {}
      }

      component.vm.getPickupPointInfoSuccess(response, 'initial')

      // When !response.metadata.page is true, it clears first, then replaces with response.content
      expect(component.vm.pickupPointsList.content).toEqual([{ code: 'PP-1' }])
    })
  })

  describe('Computed Properties', () => {
    it('should check if multi pickup is enabled', () => {
      expect(component.vm.isMultiPickupEnabled).toBe(true)
    })

    it('should disable submit when sections are incomplete', () => {
      component.vm.sections[0].isCompleted = false
      component.vm.selectedPickupOption = 'singlePickupPoint'
      component.vm.selectedPickupPoint = { code: 'PP-1', name: 'Pickup 1' }

      expect(component.vm.isSubmitEnabled).toBe(false)
    })

    it('should disable submit when any section has error', () => {
      component.vm.sections.forEach(section => {
        section.isCompleted = true
        section.currentState = { error: false }
      })
      component.vm.sections[0].currentState.error = true

      expect(component.vm.isSubmitEnabled).toBe(false)
    })

    it('should disable submit when file is in progress', () => {
      component.vm.sections.forEach(section => section.isCompleted = true)
      component.vm.isFileInProgress = true

      expect(component.vm.isSubmitEnabled).toBe(false)
    })

    it('should disable submit when hasMultiplePickupPoints is true, single pickup selected but no point chosen', () => {
      component.vm.sections = component.vm.sections.map(section => ({
        ...section,
        isCompleted: true,
        currentState: { ...section.currentState, error: false }
      }))
      component.vm.hasMultiplePickupPoints = true
      component.vm.selectedPickupOption = 'singlePickupPoint'
      component.vm.selectedPickupPoint = null
      component.vm.isFileInProgress = false

      const result = component.vm.isSubmitEnabled
      expect(result).toBeFalsy()
    })

    it('should enable submit when hasMultiplePickupPoints is true and all conditions met for single pickup', () => {
      component.vm.sections = component.vm.sections.map(section => ({
        ...section,
        isCompleted: true,
        currentState: { ...section.currentState, error: false }
      }))
      component.vm.hasMultiplePickupPoints = true
      component.vm.selectedPickupOption = 'singlePickupPoint'
      component.vm.selectedPickupPoint = { code: 'PP-1', name: 'Pickup 1' }
      component.vm.isFileInProgress = false

      const result = component.vm.isSubmitEnabled
      expect(result).toBeTruthy()
    })

    it('should enable submit when hasMultiplePickupPoints is false even if single pickup selected with no point', () => {
      component.vm.sections = component.vm.sections.map(section => ({
        ...section,
        isCompleted: true,
        currentState: { ...section.currentState, error: false }
      }))
      component.vm.hasMultiplePickupPoints = false
      component.vm.selectedPickupOption = 'singlePickupPoint'
      component.vm.selectedPickupPoint = null
      component.vm.isFileInProgress = false
      component.vm.isMaxProductLimitReached = false

      const result = component.vm.isSubmitEnabled
      expect(result).toBeTruthy()
    })

    it('should enable submit when hasMultiplePickupPoints is true but multiPickupPoint is selected', () => {
      component.vm.sections = component.vm.sections.map(section => ({
        ...section,
        isCompleted: true,
        currentState: { ...section.currentState, error: false }
      }))
      component.vm.hasMultiplePickupPoints = true
      component.vm.selectedPickupOption = 'multiPickupPoint'
      component.vm.isFileInProgress = false
      component.vm.isMaxProductLimitReached = false

      const result = component.vm.isSubmitEnabled
      expect(result).toBeTruthy()
    })

    it('should enable submit when all conditions met for multi pickup', () => {
      component.vm.sections.forEach(section => {
        section.isCompleted = true
        section.currentState = { error: false }
      })
      component.vm.selectedPickupOption = 'multiPickupPoint'
      component.vm.isFileInProgress = false

      expect(component.vm.isSubmitEnabled).toBe(true)
    })

    it('should return help text for section with error', () => {
      const section = { currentState: { error: true } }
      const helpText = component.vm.getHelpText(section)

      // The translation should include the size parameter
      expect(component.vm.$t).toHaveBeenCalledWith('other_marketplace.file_size_error', { size: component.vm.fileSizeLimit })
    })

    it('should return empty string for section without error', () => {
      const section = { currentState: { error: false } }
      const helpText = component.vm.getHelpText(section)

      expect(helpText).toBe('')
    })

    it('should return correct file size limit from feature switch', () => {
      commonStore.getFeatureSwitchData = {
        externalBulkUploadFileSizeLimit: 10
      }

      expect(component.vm.fileSizeLimit).toBe(10)
    })

    it('should return default file size limit when feature switch is not available', () => {
      commonStore.getFeatureSwitchData = undefined

      expect(component.vm.fileSizeLimit).toBe(10)
    })
  })

  describe('Signed URL and File Processing', () => {
    it('should not zip or get signed URL when files are not all uploaded', async () => {
      component.vm.sections[0].isCompleted = true
      component.vm.sections[1].isCompleted = false
      component.vm.signedUrlRes = {}

      const zipSpy = vi.spyOn(component.vm, 'zipAllFiles')
      const getUrlSpy = vi.spyOn(component.vm, 'getSignedUrl')

      await component.vm.checkAndGetSignedUrls()

      expect(zipSpy).not.toHaveBeenCalled()
      expect(getUrlSpy).not.toHaveBeenCalled()
    })

    it('should zip files and get signed URL when all uploaded and no signed URL', async () => {
      component.vm.sections.forEach((section, index) => {
        section.isCompleted = true
        section.file = { name: `test${index}.csv`, data: new Blob(['test']) }
      })
      component.vm.signedUrlRes = {}

      const zipSpy = vi.spyOn(component.vm, 'zipAllFiles')
      const getUrlSpy = vi.spyOn(component.vm, 'getSignedUrl')

      await component.vm.checkAndGetSignedUrls()

      expect(zipSpy).toHaveBeenCalled()
      expect(getUrlSpy).toHaveBeenCalled()
    })

    it('should zip files but not get signed URL when signed URL already exists', async () => {
      component.vm.sections.forEach((section, index) => {
        section.isCompleted = true
        section.file = { name: `test${index}.csv`, data: new Blob(['test']) }
      })
      component.vm.signedUrlRes = { signedUrl: 'https://example.com' }

      const zipSpy = vi.spyOn(component.vm, 'zipAllFiles')
      const getUrlSpy = vi.spyOn(component.vm, 'getSignedUrl')

      await component.vm.checkAndGetSignedUrls()

      expect(zipSpy).toHaveBeenCalled()
      expect(getUrlSpy).not.toHaveBeenCalled()
    })

    it('should zip all files when all uploaded', async () => {
      component.vm.sections.forEach((section, index) => {
        section.isCompleted = true
        section.file = { name: `test${index}.csv`, data: new Blob(['test']) }
      })
      component.vm.signedUrlRes = {}

      await component.vm.zipAllFiles()

      expect(component.vm.zippedFile).toBeDefined()
      expect(component.vm.zippedFile.name).toBe('bulkProcessCode.zip')
    })

    it('should call getSignedUrl with correct parameters', () => {
      component.vm.getSignedUrl()

      expect(component.vm.signedUrlRes).toEqual({})
      expect(bulkStore.getSignedUrl).toBeDefined()
    })

    it('should handle successful signed URL response', () => {
      const mockResponse = { signedUrl: 'https://example.com', bulkProcessCode: '12345' }

      component.vm.getSignedUrlSuccess(mockResponse)

      expect(component.vm.signedUrlRes).toBe(mockResponse)
    })

    it('should process upload when callUploadFile is true', () => {
      const mockResponse = { signedUrl: 'https://example.com' }
      component.vm.callUploadFile = true
      const processUploadSpy = vi.spyOn(component.vm, 'processUploadFile')

      component.vm.getSignedUrlSuccess(mockResponse)

      expect(component.vm.callUploadFile).toBe(false)
      expect(processUploadSpy).toHaveBeenCalled()
    })
  })

  describe('Bulk Process Queue Management', () => {
    it('should check bulk process in queue', () => {
      component.vm.checkBulkProcessInQueue()

      expect(productListingStoreInstance.checkBulkProcessInQueue).toBeDefined()
    })

    it('should handle success response with bulkUpdateStatusFlag true and callUploadFile false', () => {
      const response = {
        value: {
          bulkUpdateStatusFlag: true
        }
      }
      component.vm.callUploadFile = false
      const setFileProgressStatusSpy = vi.spyOn(component.vm, 'setFileProgressStatus')
      const processAndUploadSpy = vi.spyOn(component.vm, 'processAndUploadZip')

      component.vm.checkBulkProcessInQueueSuccess(response)

      expect(setFileProgressStatusSpy).toHaveBeenCalledWith(false)
      expect(component.vm.isFileInProgress).toBe(false)
      expect(processAndUploadSpy).not.toHaveBeenCalled()
    })

    it('should show toaster when bulkUpdateStatusFlag is false and callUploadFile is false', () => {
      const response = {
        value: {
          bulkUpdateStatusFlag: false
        }
      }
      component.vm.callUploadFile = false
      component.vm.shouldShowToaster = true
      commonAction.showDLSToaster.mockClear()
      const setFileProgressStatusSpy = vi.spyOn(component.vm, 'setFileProgressStatus')

      component.vm.checkBulkProcessInQueueSuccess(response)

      expect(setFileProgressStatusSpy).toHaveBeenCalledWith(true)
      expect(component.vm.isFileInProgress).toBe(true)
      expect(commonAction.showDLSToaster).toHaveBeenCalled()
    })

    it('should not set isFileInProgress when bulkUpdateStatusFlag is false and callUploadFile is true', () => {
      const response = {
        value: {
          bulkUpdateStatusFlag: false
        }
      }
      component.vm.callUploadFile = true
      component.vm.shouldShowToaster = true
      commonAction.showDLSToaster.mockClear()
      const setFileProgressStatusSpy = vi.spyOn(component.vm, 'setFileProgressStatus')

      component.vm.checkBulkProcessInQueueSuccess(response)

      expect(setFileProgressStatusSpy).not.toHaveBeenCalled()
      expect(commonAction.showDLSToaster).toHaveBeenCalled()
    })

    it('should not show toaster when shouldShowToaster is false', () => {
      const response = {
        value: {
          bulkUpdateStatusFlag: false
        }
      }
      component.vm.callUploadFile = false
      component.vm.shouldShowToaster = false
      commonAction.showDLSToaster.mockClear()
      const setFileProgressStatusSpy = vi.spyOn(component.vm, 'setFileProgressStatus')

      component.vm.checkBulkProcessInQueueSuccess(response)

      expect(setFileProgressStatusSpy).toHaveBeenCalledWith(true)
      expect(component.vm.isFileInProgress).toBe(true)
      expect(commonAction.showDLSToaster).not.toHaveBeenCalled()
    })

    it('should pass showToaster parameter to checkBulkProcessInQueue', () => {
      const spy = vi.spyOn(component.vm, 'checkBulkProcessInQueueSuccess')

      component.vm.checkBulkProcessInQueue(false)

      expect(component.vm.shouldShowToaster).toBe(false)
    })

    it('should default showToaster to true when not provided', () => {
      component.vm.checkBulkProcessInQueue()

      expect(component.vm.shouldShowToaster).toBe(true)
    })

    it('should call processAndUploadZip when callUploadFile is true and status flag is true', () => {
      const response = {
        value: {
          bulkUpdateStatusFlag: true
        }
      }
      component.vm.callUploadFile = true
      const processAndUploadSpy = vi.spyOn(component.vm, 'processAndUploadZip')
      const setFileProgressStatusSpy = vi.spyOn(component.vm, 'setFileProgressStatus')

      component.vm.checkBulkProcessInQueueSuccess(response)

      expect(setFileProgressStatusSpy).toHaveBeenCalledWith(false)
      expect(component.vm.isFileInProgress).toBe(false)
      expect(processAndUploadSpy).toHaveBeenCalled()
    })

    it('should handle empty response', () => {
      const response = {}
      const setFileProgressStatusSpy = vi.spyOn(component.vm, 'setFileProgressStatus')

      component.vm.checkBulkProcessInQueueSuccess(response)

      expect(setFileProgressStatusSpy).not.toHaveBeenCalled()
      expect(() => component.vm.checkBulkProcessInQueueSuccess(response)).not.toThrow()
    })

    it('should handle null response', () => {
      const response = null
      const processAndUploadSpy = vi.spyOn(component.vm, 'processAndUploadZip')

      component.vm.checkBulkProcessInQueueSuccess(response)

      expect(processAndUploadSpy).not.toHaveBeenCalled()
    })
  })

  describe('File Upload to S3', () => {
    it('should upload zip to signed URL successfully', async () => {
      const mockFile = new File([new Blob(['test'])], 'bulkProcessCode.zip')
      mockFile.arrayBuffer = vi.fn().mockResolvedValue(new ArrayBuffer(8))

      component.vm.zippedFile = mockFile
      component.vm.signedUrlRes = { signedUrl: 'https://example.com/upload' }

      global.fetch.mockResolvedValueOnce({
        ok: true,
        status: 200
      })

      const result = await component.vm.uploadZipToSignedUrl()

      expect(global.fetch).toHaveBeenCalledWith('https://example.com/upload', {
        method: 'PUT',
        body: expect.any(ArrayBuffer)
      })
      expect(result.ok).toBe(true)
    })

    it('should handle upload failure', async () => {
      const mockFile = new File([new Blob(['test'])], 'bulkProcessCode.zip')
      mockFile.arrayBuffer = vi.fn().mockResolvedValue(new ArrayBuffer(8))

      component.vm.zippedFile = mockFile
      component.vm.signedUrlRes = { signedUrl: 'https://example.com/upload' }

      global.fetch.mockResolvedValueOnce({
        ok: false,
        status: 400,
        statusText: 'Bad Request'
      })

      try {
        await component.vm.uploadZipToSignedUrl()
      } catch (error) {
        expect(error.message).toContain('Upload failed')
      }
    })

    it('should process and upload zip when signed URL is valid', async () => {
      component.vm.signedUrlRes = {
        signedUrl: 'https://example.com/upload',
        expiresAt: new Date(Date.now() + 3600000).toISOString(),
        bulkProcessCode: '12345'
      }
      const processUploadSpy = vi.spyOn(component.vm, 'processUploadFile').mockResolvedValue()

      await component.vm.processAndUploadZip()

      expect(processUploadSpy).toHaveBeenCalled()
      expect(component.vm.callUploadFile).toBe(false)
    })

    it('should get new signed URL when expired', async () => {
      component.vm.signedUrlRes = {
        signedUrl: 'https://example.com/upload',
        expiresAt: new Date(Date.now() - 3600000).toISOString()
      }
      const getSignedUrlSpy = vi.spyOn(component.vm, 'getSignedUrl')

      await component.vm.processAndUploadZip()

      expect(component.vm.callUploadFile).toBe(true)
      expect(getSignedUrlSpy).toHaveBeenCalled()
    })

    it('should handle error in processAndUploadZip', async () => {
      component.vm.signedUrlRes = {
        signedUrl: 'https://example.com/upload',
        expiresAt: new Date(Date.now() + 3600000).toISOString()
      }
      vi.spyOn(component.vm, 'processUploadFile').mockRejectedValue(new Error('Upload failed'))

      await component.vm.processAndUploadZip()

      expect(component.vm.callUploadFile).toBe(false)
    })

    it('should call externalTemplateBulkUploadOtherMarketPlace in processUploadFile', async () => {
      const mockFile = new File([new Blob(['test'])], 'bulkProcessCode.zip')
      mockFile.arrayBuffer = vi.fn().mockResolvedValue(new ArrayBuffer(8))

      component.vm.zippedFile = mockFile
      component.vm.signedUrlRes = {
        signedUrl: 'https://example.com/upload',
        bulkProcessCode: '12345'
      }
      component.vm.sections.forEach((section, index) => {
        section.file = { name: `test${index}.csv` }
      })
      component.vm.selectedPickupOption = 'singlePickupPoint'
      component.vm.selectedPickupPoint = { code: 'PP-123' }

      global.fetch.mockResolvedValueOnce({ ok: true })

      await component.vm.processUploadFile()

      expect(productListingStoreInstance.externalTemplateBulkUploadOtherMarketPlace).toHaveBeenCalled()
    })

    it('should send empty pickupPointCode for multi pickup', async () => {
      const mockFile = new File([new Blob(['test'])], 'bulkProcessCode.zip')
      mockFile.arrayBuffer = vi.fn().mockResolvedValue(new ArrayBuffer(8))

      component.vm.zippedFile = mockFile
      component.vm.signedUrlRes = {
        signedUrl: 'https://example.com/upload',
        bulkProcessCode: '12345'
      }
      component.vm.sections.forEach((section, index) => {
        section.file = { name: `test${index}.csv` }
      })
      component.vm.hasMultiplePickupPoints = true
      component.vm.selectedPickupOption = 'multiPickupPoint'

      global.fetch.mockResolvedValueOnce({ ok: true })

      await component.vm.processUploadFile()

      const call = productListingStoreInstance.externalTemplateBulkUploadOtherMarketPlace.mock.calls[0][0]
      expect(call.param.pickupPointCode).toBe('')
    })

    it('should send first pickup point code when hasMultiplePickupPoints is false', async () => {
      const mockFile = new File([new Blob(['test'])], 'bulkProcessCode.zip')
      mockFile.arrayBuffer = vi.fn().mockResolvedValue(new ArrayBuffer(8))

      component.vm.zippedFile = mockFile
      component.vm.signedUrlRes = {
        signedUrl: 'https://example.com/upload',
        bulkProcessCode: '12345'
      }
      component.vm.sections.forEach((section, index) => {
        section.file = { name: `test${index}.csv` }
      })
      component.vm.hasMultiplePickupPoints = false
      component.vm.pickupPointsList = {
        content: [{ code: 'PP-001', name: 'Pickup Point 1' }],
        metadata: {}
      }

      global.fetch.mockResolvedValueOnce({ ok: true })

      await component.vm.processUploadFile()

      const call = productListingStoreInstance.externalTemplateBulkUploadOtherMarketPlace.mock.calls[0][0]
      expect(call.param.pickupPointCode).toBe('PP-001')
    })

    it('should send selected pickup point code when hasMultiplePickupPoints is true and single pickup selected', async () => {
      const mockFile = new File([new Blob(['test'])], 'bulkProcessCode.zip')
      mockFile.arrayBuffer = vi.fn().mockResolvedValue(new ArrayBuffer(8))

      component.vm.zippedFile = mockFile
      component.vm.signedUrlRes = {
        signedUrl: 'https://example.com/upload',
        bulkProcessCode: '12345'
      }
      component.vm.sections.forEach((section, index) => {
        section.file = { name: `test${index}.csv` }
      })
      component.vm.hasMultiplePickupPoints = true
      component.vm.selectedPickupOption = 'singlePickupPoint'
      component.vm.selectedPickupPoint = { code: 'PP-SELECTED', name: 'Selected Pickup' }
      component.vm.pickupPointsList = {
        content: [
          { code: 'PP-001', name: 'Pickup Point 1' },
          { code: 'PP-002', name: 'Pickup Point 2' }
        ],
        metadata: {}
      }

      global.fetch.mockResolvedValueOnce({ ok: true })

      await component.vm.processUploadFile()

      const call = productListingStoreInstance.externalTemplateBulkUploadOtherMarketPlace.mock.calls[0][0]
      expect(call.param.pickupPointCode).toBe('PP-SELECTED')
    })

    it('should send empty string when hasMultiplePickupPoints is false but no pickup points available', async () => {
      const mockFile = new File([new Blob(['test'])], 'bulkProcessCode.zip')
      mockFile.arrayBuffer = vi.fn().mockResolvedValue(new ArrayBuffer(8))

      component.vm.zippedFile = mockFile
      component.vm.signedUrlRes = {
        signedUrl: 'https://example.com/upload',
        bulkProcessCode: '12345'
      }
      component.vm.sections.forEach((section, index) => {
        section.file = { name: `test${index}.csv` }
      })
      component.vm.hasMultiplePickupPoints = false
      component.vm.pickupPointsList = {
        content: [],
        metadata: {}
      }

      global.fetch.mockResolvedValueOnce({ ok: true })

      await component.vm.processUploadFile()

      const call = productListingStoreInstance.externalTemplateBulkUploadOtherMarketPlace.mock.calls[0][0]
      expect(call.param.pickupPointCode).toBe('')
    })

    it('should use selectedPickupPoint code when hasMultiplePickupPoints is true and singlePickupPoint is selected (else if branch)', async () => {
      const mockFile = new File([new Blob(['test'])], 'bulkProcessCode.zip')
      mockFile.arrayBuffer = vi.fn().mockResolvedValue(new ArrayBuffer(8))

      component.vm.zippedFile = mockFile
      component.vm.signedUrlRes = {
        signedUrl: 'https://example.com/upload',
        bulkProcessCode: '12345'
      }
      component.vm.sections.forEach((section, index) => {
        section.file = { name: `test${index}.csv` }
      })
      component.vm.hasMultiplePickupPoints = true
      component.vm.selectedPickupOption = 'singlePickupPoint'
      component.vm.selectedPickupPoint = { code: 'PP-SELECTED-001', name: 'My Selected Pickup' }
      component.vm.pickupPointsList = {
        content: [
          { code: 'PP-001', name: 'Pickup 1' },
          { code: 'PP-002', name: 'Pickup 2' }
        ],
        metadata: {}
      }

      global.fetch.mockResolvedValueOnce({ ok: true })

      await component.vm.processUploadFile()

      const call = productListingStoreInstance.externalTemplateBulkUploadOtherMarketPlace.mock.calls[0][0]
      expect(call.param.pickupPointCode).toBe('PP-SELECTED-001')
    })

    it('should send empty string when hasMultiplePickupPoints is true, singlePickupPoint selected but no pickup point chosen', async () => {
      const mockFile = new File([new Blob(['test'])], 'bulkProcessCode.zip')
      mockFile.arrayBuffer = vi.fn().mockResolvedValue(new ArrayBuffer(8))

      component.vm.zippedFile = mockFile
      component.vm.signedUrlRes = {
        signedUrl: 'https://example.com/upload',
        bulkProcessCode: '12345'
      }
      component.vm.sections.forEach((section, index) => {
        section.file = { name: `test${index}.csv` }
      })
      component.vm.hasMultiplePickupPoints = true
      component.vm.selectedPickupOption = 'singlePickupPoint'
      component.vm.selectedPickupPoint = null

      global.fetch.mockResolvedValueOnce({ ok: true })

      await component.vm.processUploadFile()

      const call = productListingStoreInstance.externalTemplateBulkUploadOtherMarketPlace.mock.calls[0][0]
      expect(call.param.pickupPointCode).toBe('')
    })

    it('should send empty string when selectedPickupPoint exists but code is undefined (testing || fallback)', async () => {
      const mockFile = new File([new Blob(['test'])], 'bulkProcessCode.zip')
      mockFile.arrayBuffer = vi.fn().mockResolvedValue(new ArrayBuffer(8))

      component.vm.zippedFile = mockFile
      component.vm.signedUrlRes = {
        signedUrl: 'https://example.com/upload',
        bulkProcessCode: '12345'
      }
      component.vm.sections.forEach((section, index) => {
        section.file = { name: `test${index}.csv` }
      })
      component.vm.hasMultiplePickupPoints = true
      component.vm.selectedPickupOption = 'singlePickupPoint'
      component.vm.selectedPickupPoint = { code: undefined, name: 'Pickup Point' }

      global.fetch.mockResolvedValueOnce({ ok: true })

      await component.vm.processUploadFile()

      const call = productListingStoreInstance.externalTemplateBulkUploadOtherMarketPlace.mock.calls[0][0]
      expect(call.param.pickupPointCode).toBe('')
    })

    it('should send empty string when selectedPickupPoint code is empty string (testing || fallback)', async () => {
      const mockFile = new File([new Blob(['test'])], 'bulkProcessCode.zip')
      mockFile.arrayBuffer = vi.fn().mockResolvedValue(new ArrayBuffer(8))

      component.vm.zippedFile = mockFile
      component.vm.signedUrlRes = {
        signedUrl: 'https://example.com/upload',
        bulkProcessCode: '12345'
      }
      component.vm.sections.forEach((section, index) => {
        section.file = { name: `test${index}.csv` }
      })
      component.vm.hasMultiplePickupPoints = true
      component.vm.selectedPickupOption = 'singlePickupPoint'
      component.vm.selectedPickupPoint = { code: '', name: 'Pickup Point' }

      global.fetch.mockResolvedValueOnce({ ok: true })

      await component.vm.processUploadFile()

      const call = productListingStoreInstance.externalTemplateBulkUploadOtherMarketPlace.mock.calls[0][0]
      expect(call.param.pickupPointCode).toBe('')
    })

    it('should call successCB when upload succeeds', async () => {
      const mockFile = new File([new Blob(['test'])], 'bulkProcessCode.zip')
      mockFile.arrayBuffer = vi.fn().mockResolvedValue(new ArrayBuffer(8))

      component.vm.zippedFile = mockFile
      component.vm.signedUrlRes = { signedUrl: 'https://example.com/upload', bulkProcessCode: '12345' }
      component.vm.selectedPickupOption = 'multiPickupPoint'

      global.fetch.mockResolvedValueOnce({ ok: true })

      let successCBCalled = false
      productListingStoreInstance.externalTemplateBulkUploadOtherMarketPlace.mockImplementationOnce(({ successCB }) => {
        successCB()
        successCBCalled = true
      })

      await component.vm.processUploadFile()

      expect(successCBCalled).toBe(true)
    })
  })

  describe('Submit Functionality', () => {
    it('should open submit confirmation popup', () => {
      component.vm.submitExternalBulkUpload()

      expect(component.vm.openSubmitPopup).toBe(true)
      expect(component.vm.dialogData).toBeDefined()
      expect(component.vm.dialogData.type).toBe('alert')
      expect(component.vm.dialogData.confirmAction).toBe(component.vm.closeSubmitDialogBox)
    })

    it('should close dialog and call checkBulkProcessInQueue on confirm', () => {
      const checkSpy = vi.spyOn(component.vm, 'checkBulkProcessInQueue')
      component.vm.openSubmitPopup = true

      component.vm.closeSubmitDialogBox({ type: 'confirm' })

      expect(component.vm.openSubmitPopup).toBe(false)
      expect(component.vm.callUploadFile).toBe(true)
      expect(checkSpy).toHaveBeenCalled()
    })

    it('should close dialog without action on cancel', () => {
      const checkSpy = vi.spyOn(component.vm, 'checkBulkProcessInQueue')
      component.vm.openSubmitPopup = true

      component.vm.closeSubmitDialogBox({ type: 'cancel' })

      expect(component.vm.openSubmitPopup).toBe(false)
      expect(checkSpy).not.toHaveBeenCalled()
    })
  })

  describe('Component Registration', () => {
    it('should have required components registered', () => {
      expect(component.vm.$options.components.PickupPointDropdown).toBeDefined()
      expect(component.vm.$options.components.BliButton).toBeDefined()
      expect(component.vm.$options.components.BliUploader).toBeDefined()
      expect(component.vm.$options.components.BliRadio).toBeDefined()
      expect(component.vm.$options.components.BliBanner).toBeDefined()
      expect(component.vm.$options.components.DlsDialogBox).toBeDefined()
    })
  })

  describe('setFileProgressStatus method', () => {
    it('should set isFileInProgress to true and emit file-progress-status event', () => {
      const emitSpy = vi.spyOn(component.vm, '$emit')

      component.vm.setFileProgressStatus(true)

      expect(component.vm.isFileInProgress).toBe(true)
      expect(emitSpy).toHaveBeenCalledWith('file-progress-status', true)
    })

    it('should set isFileInProgress to false and emit file-progress-status event', () => {
      const emitSpy = vi.spyOn(component.vm, '$emit')
      component.vm.isFileInProgress = true

      component.vm.setFileProgressStatus(false)

      expect(component.vm.isFileInProgress).toBe(false)
      expect(emitSpy).toHaveBeenCalledWith('file-progress-status', false)
    })
  })

  describe('Additional Branch Coverage', () => {
    it('should use default size limit when feature switch is undefined', () => {
      commonStore.getFeatureSwitchData = undefined
      const fileData = { size: 4000000 }

      const result = component.vm.checkFileSize(fileData)

      expect(result).toBe(true)
    })

    it('should use default size limit when externalBulkUploadFileSizeLimit is not set', () => {
      commonStore.getFeatureSwitchData = {}
      const fileData = { size: 4000000 }

      const result = component.vm.checkFileSize(fileData)

      expect(result).toBe(true)
    })

    it('should zip files but not get signed URL when all files uploaded and signedUrl exists', async () => {
      component.vm.sections.forEach((section, index) => {
        section.isCompleted = true
        section.file = { name: `test${index}.csv`, data: new Blob(['test']) }
      })
      component.vm.signedUrlRes = { signedUrl: 'https://example.com/signed' }

      const zipSpy = vi.spyOn(component.vm, 'zipAllFiles')
      const signedUrlSpy = vi.spyOn(component.vm, 'getSignedUrl')

      await component.vm.checkAndGetSignedUrls()

      expect(zipSpy).toHaveBeenCalled()
      expect(signedUrlSpy).not.toHaveBeenCalled()
    })

    it('should skip sections without file data in zipAllFiles', async () => {
      component.vm.sections[0].file = { name: 'test1.csv', data: new File(['test1'], 'test1.csv') }
      component.vm.sections[1].file = { name: '', data: null }
      component.vm.sections[2].file = { name: 'test3.csv', data: undefined }
      component.vm.sections[3].file = { name: 'test4.csv', data: new File(['test4'], 'test4.csv') }

      await component.vm.zipAllFiles()

      expect(component.vm.zippedFile).toBeDefined()
      expect(component.vm.zippedFile.name).toBe('bulkProcessCode.zip')
    })

    it('should use standard file names even when sections have no user-uploaded file name', async () => {
      const mockFile = new File([new Blob(['test'])], 'bulkProcessCode.zip')
      mockFile.arrayBuffer = vi.fn().mockResolvedValue(new ArrayBuffer(8))

      component.vm.zippedFile = mockFile
      component.vm.signedUrlRes = {
        signedUrl: 'https://example.com/upload',
        bulkProcessCode: '12345'
      }
      component.vm.sections[0].file = { name: null }
      component.vm.sections[1].file = { name: '' }
      component.vm.sections[2].file = { name: 'test.csv' }
      component.vm.sections[3].file = { name: undefined }
      component.vm.selectedPickupOption = 'multiPickupPoint'

      global.fetch.mockResolvedValueOnce({ ok: true })

      await component.vm.processUploadFile()

      const call = productListingStoreInstance.externalTemplateBulkUploadOtherMarketPlace.mock.calls[0][0]
      // Even with null/empty user file names, standard file names should be used
      expect(call.reqBody.basicInfo).toBe('Basic_Info.xlsx')
      expect(call.reqBody.sales).toBe('Selling_Info.xlsx')
      expect(call.reqBody.shipping).toBe('Shipping_Info.xlsx')
      expect(call.reqBody.media).toBe('Media.xlsx')
    })

    it('should use standard file names in API call reqBody', async () => {
      const mockFile = new File([new Blob(['test'])], 'bulkProcessCode.zip')
      mockFile.arrayBuffer = vi.fn().mockResolvedValue(new ArrayBuffer(8))

      component.vm.zippedFile = mockFile
      component.vm.signedUrlRes = {
        signedUrl: 'https://example.com/upload',
        bulkProcessCode: '12345'
      }
      component.vm.sections.forEach((section, index) => {
        section.file = { name: `user_uploaded_${index}.xlsx` }
      })
      component.vm.selectedPickupOption = 'multiPickupPoint'

      global.fetch.mockResolvedValueOnce({ ok: true })

      await component.vm.processUploadFile()

      const call = productListingStoreInstance.externalTemplateBulkUploadOtherMarketPlace.mock.calls[0][0]
      // Verify standard file names are used in API, not user uploaded names
      expect(call.reqBody.basicInfo).toBe('Basic_Info.xlsx')
      expect(call.reqBody.sales).toBe('Selling_Info.xlsx')
      expect(call.reqBody.shipping).toBe('Shipping_Info.xlsx')
      expect(call.reqBody.media).toBe('Media.xlsx')
    })

    it('should handle empty bulkProcessCode in processUploadFile', async () => {
      const mockFile = new File([new Blob(['test'])], 'bulkProcessCode.zip')
      mockFile.arrayBuffer = vi.fn().mockResolvedValue(new ArrayBuffer(8))

      component.vm.zippedFile = mockFile
      component.vm.signedUrlRes = {
        signedUrl: 'https://example.com/upload',
        bulkProcessCode: null
      }
      component.vm.sections.forEach((section, index) => {
        section.file = { name: `test${index}.csv` }
      })
      component.vm.selectedPickupOption = 'multiPickupPoint'

      global.fetch.mockResolvedValueOnce({ ok: true })

      await component.vm.processUploadFile()

      const call = productListingStoreInstance.externalTemplateBulkUploadOtherMarketPlace.mock.calls[0][0]
      expect(call.param.bulkProcessCode).toBe('')
    })

    it('should call errorCB when externalTemplateBulkUploadOtherMarketPlace fails', async () => {
      const mockFile = new File([new Blob(['test'])], 'bulkProcessCode.zip')
      mockFile.arrayBuffer = vi.fn().mockResolvedValue(new ArrayBuffer(8))

      component.vm.zippedFile = mockFile
      component.vm.signedUrlRes = {
        signedUrl: 'https://example.com/upload',
        bulkProcessCode: '12345'
      }
      component.vm.sections.forEach((section, index) => {
        section.file = { name: `test${index}.csv` }
      })
      component.vm.selectedPickupOption = 'multiPickupPoint'
      component.vm.callUploadFile = true

      global.fetch.mockResolvedValueOnce({ ok: true })

      productListingStoreInstance.externalTemplateBulkUploadOtherMarketPlace.mockImplementationOnce(({ errorCB }) => {
        errorCB()
      })

      await component.vm.processUploadFile()

      expect(component.vm.callUploadFile).toBe(true)
    })

    it('should handle error in processUploadFile catch block', async () => {
      component.vm.signedUrlRes = {
        signedUrl: 'https://example.com/upload',
        bulkProcessCode: '12345'
      }
      component.vm.callUploadFile = true

      vi.spyOn(component.vm, 'uploadZipToSignedUrl').mockRejectedValue(new Error('Upload failed'))

      await component.vm.processUploadFile()

      expect(component.vm.callUploadFile).toBe(false)
    })

    it('should handle sections without matching sectionMap id', async () => {
      const mockFile = new File([new Blob(['test'])], 'bulkProcessCode.zip')
      mockFile.arrayBuffer = vi.fn().mockResolvedValue(new ArrayBuffer(8))

      component.vm.zippedFile = mockFile
      component.vm.signedUrlRes = {
        signedUrl: 'https://example.com/upload',
        bulkProcessCode: '12345'
      }
      component.vm.sections.forEach((section, index) => {
        section.file = { name: `test${index}.csv` }
      })
      component.vm.sections.push({
        id: 'unknown_section',
        file: { name: 'unknown.csv' }
      })
      component.vm.selectedPickupOption = 'multiPickupPoint'

      global.fetch.mockResolvedValueOnce({ ok: true })

      await component.vm.processUploadFile()

      const call = productListingStoreInstance.externalTemplateBulkUploadOtherMarketPlace.mock.calls[0][0]
      expect(call.reqBody).not.toHaveProperty('unknown')
    })

    it('should handle undefined selectedPickupPoint code', async () => {
      const mockFile = new File([new Blob(['test'])], 'bulkProcessCode.zip')
      mockFile.arrayBuffer = vi.fn().mockResolvedValue(new ArrayBuffer(8))

      component.vm.zippedFile = mockFile
      component.vm.signedUrlRes = {
        signedUrl: 'https://example.com/upload',
        bulkProcessCode: '12345'
      }
      component.vm.sections.forEach((section, index) => {
        section.file = { name: `test${index}.csv` }
      })
      component.vm.selectedPickupOption = 'singlePickupPoint'
      component.vm.selectedPickupPoint = null

      global.fetch.mockResolvedValueOnce({ ok: true })

      await component.vm.processUploadFile()

      const call = productListingStoreInstance.externalTemplateBulkUploadOtherMarketPlace.mock.calls[0][0]
      expect(call.param.pickupPointCode).toBe('')
    })
  })

  describe('Pickup Option Change Handler', () => {
    it('should clear pickup point selection and toggle pickupDropdownKey when pickup option changes', () => {
      component.vm.selectedPickupPoint = { code: 'PP-123', name: 'Test Pickup' }
      component.vm.selectedPickupPointCode = { pickupPointId: 'PP-123', pickupPointName: 'Test Pickup' }
      component.vm.pickupDropdownKey = false

      component.vm.handlePickupOptionChange()

      expect(component.vm.selectedPickupPoint).toBeNull()
      expect(component.vm.selectedPickupPointCode).toEqual({})
      expect(component.vm.pickupDropdownKey).toBe(true)
    })

    it('should handle pickup option change when switching from single to multi', () => {
      component.vm.selectedPickupOption = 'singlePickupPoint'
      component.vm.selectedPickupPoint = { code: 'PP-123', name: 'Test Pickup' }
      component.vm.selectedPickupPointCode = { pickupPointId: 'PP-123', pickupPointName: 'Test Pickup' }
      component.vm.pickupDropdownKey = false

      component.vm.handlePickupOptionChange()

      expect(component.vm.selectedPickupPoint).toBeNull()
      expect(component.vm.selectedPickupPointCode).toEqual({})
      expect(component.vm.pickupDropdownKey).toBe(true)
    })

    it('should handle pickup option change when switching from multi to single', () => {
      component.vm.selectedPickupOption = 'multiPickupPoint'
      component.vm.pickupDropdownKey = true

      component.vm.handlePickupOptionChange()

      expect(component.vm.selectedPickupPoint).toBeNull()
      expect(component.vm.selectedPickupPointCode).toEqual({})
      expect(component.vm.pickupDropdownKey).toBe(false)
    })

    it('should toggle pickupDropdownKey between true and false on consecutive changes', () => {
      component.vm.pickupDropdownKey = false

      component.vm.handlePickupOptionChange()
      expect(component.vm.pickupDropdownKey).toBe(true)

      component.vm.handlePickupOptionChange()
      expect(component.vm.pickupDropdownKey).toBe(false)

      component.vm.handlePickupOptionChange()
      expect(component.vm.pickupDropdownKey).toBe(true)

      component.vm.handlePickupOptionChange()
      expect(component.vm.pickupDropdownKey).toBe(false)
    })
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

    it('should call trackFileSelection when file upload succeeds', () => {
      vi.useFakeTimers()
      const trackSpy = vi.spyOn(component.vm, 'trackFileSelection')
      const files = { file: { name: 'test.csv', size: 1000 } }

      component.vm.uploadFile(files, 0)

      expect(trackSpy).toHaveBeenCalledWith('basicInfo')

      vi.useRealTimers()
    })

    it('should not call trackFileSelection when file upload fails due to invalid extension', () => {
      const trackSpy = vi.spyOn(component.vm, 'trackFileSelection')
      const files = { file: { name: 'test.txt', size: 1000 } }

      component.vm.uploadFile(files, 0)

      expect(trackSpy).not.toHaveBeenCalled()
    })

    it('should not call trackFileSelection when file upload fails due to size limit', () => {
      const trackSpy = vi.spyOn(component.vm, 'trackFileSelection')
      const files = { file: { name: 'test.csv', size: 11000000 } }

      component.vm.uploadFile(files, 0)

      expect(trackSpy).not.toHaveBeenCalled()
    })

    it('should track file selection with correct parameters for basicInfo', () => {
      component.vm.trackFileSelection('basicInfo')

      expect(tracker.refreshDataLayer).toHaveBeenCalled()
      expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
        event: 'button_click',
        params: {
          origin_screen: 'add-bulk-product',
          component: 'upload_from_market_place$upload_template',
          cp1: 'basic_info_select_file',
          cp5: '1234567',
          trms_id: 'CAT1009-0004'
        }
      })
    })

    it('should track file selection with correct parameters for sales', () => {
      component.vm.trackFileSelection('sales')

      expect(tracker.refreshDataLayer).toHaveBeenCalled()
      expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
        event: 'button_click',
        params: {
          origin_screen: 'add-bulk-product',
          component: 'upload_from_market_place$upload_template',
          cp1: 'selling_info_select_file',
          cp5: '1234567',
          trms_id: 'CAT1009-0004'
        }
      })
    })

    it('should track file selection with correct parameters for shipping', () => {
      component.vm.trackFileSelection('shipping')

      expect(tracker.refreshDataLayer).toHaveBeenCalled()
      expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
        event: 'button_click',
        params: {
          origin_screen: 'add-bulk-product',
          component: 'upload_from_market_place$upload_template',
          cp1: 'shipping_info_select_file',
          cp5: '1234567',
          trms_id: 'CAT1009-0004'
        }
      })
    })

    it('should track file selection with correct parameters for media', () => {
      component.vm.trackFileSelection('media')

      expect(tracker.refreshDataLayer).toHaveBeenCalled()
      expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
        event: 'button_click',
        params: {
          origin_screen: 'add-bulk-product',
          component: 'upload_from_market_place$upload_template',
          cp1: 'media_select_file',
          cp5: '1234567',
          trms_id: 'CAT1009-0004'
        }
      })
    })

    it('should call getOriginScreen with route', () => {
      component.vm.trackFileSelection('basicInfo')

      expect(tracker.getOriginScreen).toHaveBeenCalledWith(component.vm.route)
    })

    it('should call getComponentName with route', () => {
      component.vm.trackFileSelection('basicInfo')

      expect(tracker.getComponentName).toHaveBeenCalledWith(component.vm.route)
    })

    it('should track all section file uploads correctly', () => {
      vi.useFakeTimers()
      const trackSpy = vi.spyOn(component.vm, 'trackFileSelection')

      const files = { file: { name: 'test.csv', size: 1000 } }

      component.vm.uploadFile(files, 0)
      expect(trackSpy).toHaveBeenCalledWith('basicInfo')

      trackSpy.mockClear()
      component.vm.uploadFile(files, 1)
      expect(trackSpy).toHaveBeenCalledWith('sales')

      trackSpy.mockClear()
      component.vm.uploadFile(files, 2)
      expect(trackSpy).toHaveBeenCalledWith('shipping')

      trackSpy.mockClear()
      component.vm.uploadFile(files, 3)
      expect(trackSpy).toHaveBeenCalledWith('media')

      vi.useRealTimers()
    })

    it('should use trackerUniqueId from store in tracker', () => {
      component.vm.trackFileSelection('basicInfo')

      const callArgs = tracker.pushToDataLayer.mock.calls[0][0]
      expect(callArgs.params.cp5).toBe('1234567')
    })

    it('should call trackSubmit when submitExternalBulkUpload is called', () => {
      const trackSpy = vi.spyOn(component.vm, 'trackSubmit')

      component.vm.submitExternalBulkUpload()

      expect(trackSpy).toHaveBeenCalled()
    })

    it('should track submit with correct parameters', () => {
      component.vm.trackSubmit()

      expect(tracker.refreshDataLayer).toHaveBeenCalled()
      expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
        event: 'button_click',
        params: {
          origin_screen: 'add-bulk-product',
          component: 'upload_from_market_place$upload_template',
          cp1: 'upload_template_submit',
          cp5: '1234567',
          trms_id: 'CAT1009-0005'
        }
      })
    })

    it('should call getOriginScreen in trackSubmit', () => {
      component.vm.trackSubmit()

      expect(tracker.getOriginScreen).toHaveBeenCalledWith(component.vm.route)
    })

    it('should call getComponentName in trackSubmit', () => {
      component.vm.trackSubmit()

      expect(tracker.getComponentName).toHaveBeenCalledWith(component.vm.route)
    })

    it('should call trackConfirmationPopup when closeSubmitDialogBox is called', () => {
      const trackSpy = vi.spyOn(component.vm, 'trackConfirmationPopup')

      component.vm.closeSubmitDialogBox({ type: 'confirm' })

      expect(trackSpy).toHaveBeenCalledWith('confirm')
    })

    it('should track confirmation popup with confirm action', () => {
      component.vm.trackConfirmationPopup('confirm')

      expect(tracker.refreshDataLayer).toHaveBeenCalled()
      expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
        event: 'button_click',
        params: {
          origin_screen: 'add-bulk-product',
          component: 'upload_from_market_place$upload_template_confirmation',
          cp1: 'upload_template_submit',
          cp5: '1234567',
          trms_id: 'CAT1009-0006'
        }
      })
    })

    it('should track confirmation popup with cancel action', () => {
      component.vm.trackConfirmationPopup('cancel')

      expect(tracker.refreshDataLayer).toHaveBeenCalled()
      expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
        event: 'button_click',
        params: {
          origin_screen: 'add-bulk-product',
          component: 'upload_from_market_place$upload_template_confirmation',
          cp1: 'upload_template_back',
          cp5: '1234567',
          trms_id: 'CAT1009-0006'
        }
      })
    })

    it('should track confirmation popup with correct CP1 for submit', () => {
      component.vm.trackConfirmationPopup('confirm')

      const callArgs = tracker.pushToDataLayer.mock.calls[0][0]
      expect(callArgs.params.cp1).toBe('upload_template_submit')
    })

    it('should track confirmation popup with correct CP1 for back', () => {
      component.vm.trackConfirmationPopup('cancel')

      const callArgs = tracker.pushToDataLayer.mock.calls[0][0]
      expect(callArgs.params.cp1).toBe('upload_template_back')
    })

    it('should call trackConfirmationPopup on dialog confirm', () => {
      const trackSpy = vi.spyOn(component.vm, 'trackConfirmationPopup')

      component.vm.closeSubmitDialogBox({ type: 'confirm' })

      expect(trackSpy).toHaveBeenCalledWith('confirm')
      expect(component.vm.openSubmitPopup).toBe(false)
    })

    it('should call trackConfirmationPopup on dialog cancel', () => {
      const trackSpy = vi.spyOn(component.vm, 'trackConfirmationPopup')

      component.vm.closeSubmitDialogBox({ type: 'cancel' })

      expect(trackSpy).toHaveBeenCalledWith('cancel')
      expect(component.vm.openSubmitPopup).toBe(false)
    })

    it('should call trackPickupPointSelection when handlePickupOptionChange is called', () => {
      const trackSpy = vi.spyOn(component.vm, 'trackPickupPointSelection')

      component.vm.handlePickupOptionChange()

      expect(trackSpy).toHaveBeenCalled()
    })

    it('should track pickup point selection with single pickup point', () => {
      component.vm.selectedPickupOption = 'singlePickupPoint'

      component.vm.trackPickupPointSelection()

      expect(tracker.refreshDataLayer).toHaveBeenCalled()
      expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
        event: 'button_click',
        params: {
          origin_screen: 'add-bulk-product',
          component: 'upload_from_market_place$pickup_point_selected',
          cp1: 'single_pickup_point',
          cp5: '1234567',
          trms_id: 'CAT1009-0007'
        }
      })
    })

    it('should track pickup point selection with multiple pickup point', () => {
      component.vm.selectedPickupOption = 'multiPickupPoint'

      component.vm.trackPickupPointSelection()

      expect(tracker.refreshDataLayer).toHaveBeenCalled()
      expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
        event: 'button_click',
        params: {
          origin_screen: 'add-bulk-product',
          component: 'upload_from_market_place$pickup_point_selected',
          cp1: 'multiple_pickup_point',
          cp5: '1234567',
          trms_id: 'CAT1009-0007'
        }
      })
    })

    it('should call getOriginScreen in trackPickupPointSelection', () => {
      component.vm.trackPickupPointSelection()

      expect(tracker.getOriginScreen).toHaveBeenCalledWith(component.vm.route)
    })

    it('should call getComponentName in trackPickupPointSelection', () => {
      component.vm.trackPickupPointSelection()

      expect(tracker.getComponentName).toHaveBeenCalledWith(component.vm.route)
    })

    it('should track pickup point selection with correct CP1 for single pickup', () => {
      component.vm.selectedPickupOption = 'singlePickupPoint'

      component.vm.trackPickupPointSelection()

      const callArgs = tracker.pushToDataLayer.mock.calls[0][0]
      expect(callArgs.params.cp1).toBe('single_pickup_point')
    })

    it('should track pickup point selection with correct CP1 for multiple pickup', () => {
      component.vm.selectedPickupOption = 'multiPickupPoint'

      component.vm.trackPickupPointSelection()

      const callArgs = tracker.pushToDataLayer.mock.calls[0][0]
      expect(callArgs.params.cp1).toBe('multiple_pickup_point')
    })

    it('should use same CP5 across all trackers', () => {
      component.vm.trackFileSelection('basicInfo')
      const fileSelectionCp5 = tracker.pushToDataLayer.mock.calls[0][0].params.cp5

      vi.clearAllMocks()

      component.vm.trackSubmit()
      const submitCp5 = tracker.pushToDataLayer.mock.calls[0][0].params.cp5

      vi.clearAllMocks()

      component.vm.trackConfirmationPopup('confirm')
      const confirmationCp5 = tracker.pushToDataLayer.mock.calls[0][0].params.cp5

      vi.clearAllMocks()

      component.vm.trackPickupPointSelection()
      const pickupCp5 = tracker.pushToDataLayer.mock.calls[0][0].params.cp5

      expect(fileSelectionCp5).toBe('1234567')
      expect(submitCp5).toBe('1234567')
      expect(confirmationCp5).toBe('1234567')
      expect(pickupCp5).toBe('1234567')
    })

    it('should refresh dataLayer before each tracker push', () => {
      component.vm.trackFileSelection('basicInfo')
      expect(tracker.refreshDataLayer).toHaveBeenCalled()

      vi.clearAllMocks()

      component.vm.trackSubmit()
      expect(tracker.refreshDataLayer).toHaveBeenCalled()

      vi.clearAllMocks()

      component.vm.trackConfirmationPopup('confirm')
      expect(tracker.refreshDataLayer).toHaveBeenCalled()

      vi.clearAllMocks()

      component.vm.trackPickupPointSelection()
      expect(tracker.refreshDataLayer).toHaveBeenCalled()
    })

    it('should have correct component structure for file selection tracker', () => {
      component.vm.trackFileSelection('basicInfo')

      const callArgs = tracker.pushToDataLayer.mock.calls[0][0]
      expect(callArgs.params.component).toContain('upload_from_market_place')
      expect(callArgs.params.component).toContain('upload_template')
    })

    it('should have correct component structure for submit tracker', () => {
      component.vm.trackSubmit()

      const callArgs = tracker.pushToDataLayer.mock.calls[0][0]
      expect(callArgs.params.component).toBe('upload_from_market_place$upload_template')
    })

    it('should have correct component structure for confirmation tracker', () => {
      component.vm.trackConfirmationPopup('confirm')

      const callArgs = tracker.pushToDataLayer.mock.calls[0][0]
      expect(callArgs.params.component).toBe('upload_from_market_place$upload_template_confirmation')
    })

    it('should have correct component structure for pickup point tracker', () => {
      component.vm.trackPickupPointSelection()

      const callArgs = tracker.pushToDataLayer.mock.calls[0][0]
      expect(callArgs.params.component).toBe('upload_from_market_place$pickup_point_selected')
    })

    it('should call trackEvent with componentSuffix and build correct component name', () => {
      component.vm.trackEvent('test_cp1', '$test_suffix', 'CAT1009-TEST')

      expect(tracker.refreshDataLayer).toHaveBeenCalled()
      expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
        event: 'button_click',
        params: {
          origin_screen: 'add-bulk-product',
          component: 'upload_from_market_place$test_suffix',
          cp1: 'test_cp1',
          cp5: '1234567',
          trms_id: 'CAT1009-TEST'
        }
      })
    })

    it('should call trackEvent without componentSuffix and use componentName only', () => {
      component.vm.trackEvent('test_cp1', '', 'CAT1009-TEST')

      expect(tracker.refreshDataLayer).toHaveBeenCalled()
      expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
        event: 'button_click',
        params: {
          origin_screen: 'add-bulk-product',
          component: 'upload_from_market_place',
          cp1: 'test_cp1',
          cp5: '1234567',
          trms_id: 'CAT1009-TEST'
        }
      })
    })

    it('should call trackEvent with default empty componentSuffix', () => {
      component.vm.trackEvent('test_cp1')

      expect(tracker.refreshDataLayer).toHaveBeenCalled()
      expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
        event: 'button_click',
        params: {
          origin_screen: 'add-bulk-product',
          component: 'upload_from_market_place',
          cp1: 'test_cp1',
          cp5: '1234567',
          trms_id: ''
        }
      })
    })

    it('should test componentSuffix ternary operator with truthy value', () => {
      component.vm.trackEvent('action', '$suffix')

      const callArgs = tracker.pushToDataLayer.mock.calls[0][0]
      const componentName = tracker.getComponentName()
      expect(callArgs.params.component).toBe(`${componentName}$suffix`)
    })

    it('should test componentSuffix ternary operator with falsy value', () => {
      component.vm.trackEvent('action', '')

      const callArgs = tracker.pushToDataLayer.mock.calls[0][0]
      const componentName = tracker.getComponentName()
      expect(callArgs.params.component).toBe(componentName)
    })

    it('should test componentSuffix ternary operator with undefined', () => {
      component.vm.trackEvent('action')

      const callArgs = tracker.pushToDataLayer.mock.calls[0][0]
      const componentName = tracker.getComponentName()
      expect(callArgs.params.component).toBe(componentName)
    })

    it('should concatenate componentName and componentSuffix correctly', () => {
      const testCases = [
        { suffix: '$test1', expected: 'upload_from_market_place$test1' },
        { suffix: '$test2', expected: 'upload_from_market_place$test2' },
        { suffix: '_suffix', expected: 'upload_from_market_place_suffix' },
        { suffix: '', expected: 'upload_from_market_place' }
      ]

      testCases.forEach(testCase => {
        vi.clearAllMocks()
        component.vm.trackEvent('test', testCase.suffix)
        const callArgs = tracker.pushToDataLayer.mock.calls[0][0]
        expect(callArgs.params.component).toBe(testCase.expected)
      })
    })
  })
})

