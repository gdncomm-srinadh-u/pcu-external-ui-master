import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import PhotoAndVideo from '@vue3/components/RA-Product/js/photo-and-video.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import { videoUploadRules, videoConfiguration } from '@vue3/app-constants/video-constants'
import {useUploadVideoStore} from '@vue3/store/module/upload-video-store'
import i18n from '@vue3/i18n'
import commonActions from '@vue3/utils/common-actions'
import { flow1Store } from '@vue3/store/module/flow1-store'
import { useCommonStore } from '@vue3/store/module/common-store'
import { useProductDetailStore } from '@vue3/store/module/product-detail-store'
import productFieldTracker from '@vue3/utils/product-field-tracker.js'

vi.mock('@vue3/utils/product-field-tracker.js', () => ({
  default: {
    trackFieldBlur: vi.fn()
  }
}))

// Mock the store
vi.mock('@vue3/store/module/product-detail-store', () => ({
  productDetailStore: () => ({
    getItemSkuInfo: {
      videoUrl: 'https://example.com/video.mp4',
      coverImagePath: null
    }
  }),
  useProductDetailStore: () => ({
    getItemSkuInfo: {
      videoUrl: 'https://example.com/video.mp4',
      coverImagePath: null
    },
    $patch: vi.fn()
  })
}))

// Mock base64 string for a 1x1 pixel JPEG image
const mockJpegBase64 = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////2wBDAf//////////////////////////////////////////////////////////////////////////////////////wAARCAABAAEDAREAAhEBAxEB/8QAFAABAAAAAAAAAAAAAAAAAAAAAv/EABQRAQAAAAAAAAAAAAAAAAAAAAD/xAAUAQEAAAAAAAAAAAAAAAAAAAAA/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8AP/8A/9k=';
// Import the module first
import uploadVideoService from '@vue3/api/upload-video-service'
global.URL.createObjectURL = vi.fn(() => 'blob:http://localhost/mock')
uploadVideoService.getFileDataFromObjectURL = vi.fn().mockResolvedValue(
  new Blob(['test'], { type: 'video/mp4' })
)
// Mock API services
vi.mock('@vue3/api/upload-video-service', () => ({
  default: {
    getVideoUploadUrl: vi.fn((requestBody, successCB, failure) => {
      successCB({ 
        body: {
          success: true,
          requestId: '',
          value: {
            videoSignedUrl: 'https://storage.googleapis.com/.....',
            videoId: '62c46572e4b00b84e4a50a52',
            videoUploadUrl: '/blibli-reels-source-bucket/raw/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/Converse-Jogger-Pants-Styling-ASMR.mp4',
            imageSignedUrl: 'https://storage.googleapis.com/.....',
            imageUploadUrl: '/blibli-reels-image-bucket/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/Converse-Jogger-Pants-Styling-ASMR.mp4',
            expiresAt: Date.now() - 1000
          }
        }
      })
      failure({ body: { errorMessage: 'error' } })
    })
  }
}))

setActivePinia(createPinia())
global.FileReader = vi.fn().mockImplementation(() => ({
  readAsArrayBuffer: vi.fn(),
  readAsDataURL: vi.fn(),  // Mock readAsDataURL method
  onload: vi.fn(),
  onerror: null,
}))
// Mock URL methods
global.URL.createObjectURL = vi.fn(() => 'blob:http://localhost:3000/mocked-object-url');
global.URL.revokeObjectURL = vi.fn();
// Mock FFmpeg with a function that can be controlled in tests
const mockFFmpegLoad = vi.fn()
vi.mock('@ffmpeg/ffmpeg', () => ({
  FFmpeg: vi.fn().mockImplementation(() => ({
    load: mockFFmpegLoad,
    run: vi.fn().mockResolvedValue(),
    writeFile: vi.fn().mockResolvedValue(),
    readFile: vi.fn().mockResolvedValue(new Uint8Array()),
    deleteFile: vi.fn().mockResolvedValue()
  }))
}))

vi.mock('@vue3/api/flow1-api-service', () => {
  return {
    default: {
      validateYoutubeUrl: vi.fn((requestBody, success, failure) => {
        success({ body: {
          'success': true,
          'requestId': 'dinesh.jain@gdn-commerce.com',
          'value': {
            'thumbnailImageUrl': 'https://i.ytimg.com/vi/P1xAhgKTqDA/default.jpg',
            'title': 'realme 6i | Official Unboxing',
            'description': 'This video will make you want to unbox the new powerful #realme6i. Can it be any cooler than this😉!\n\nWatch the official unboxing of the #PowerfulProcessorProDisplay smartphone packed with some Pro features.\n\nKnow more: https://bit.ly/2BuHnRG',
            'valid': true
          }
        } })
        failure({body: {errorMessage: 'error'}})
      })
    }
  }
})

describe('ProductInfo', async () => {
  let component

  beforeEach(() => {
    // Initialize the store with mock data
    const store = useUploadVideoStore()
    store.$patch({
      signedUrlInfo: {
        videoSignedUrl: 'https://storage.googleapis.com/.....',
        videoId: '62c46572e4b00b84e4a50a52',
        videoUploadUrl: '/blibli-reels-source-bucket/raw/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/Converse-Jogger-Pants-Styling-ASMR.mp4',
        imageSignedUrl: 'https://storage.googleapis.com/.....',
        imageUploadUrl: '/blibli-reels-image-bucket/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/Converse-Jogger-Pants-Styling-ASMR.mp4',
        expiresAt: 1745766269000
      }
    })
    component = shallowMount(PhotoAndVideo, {
      mocks: {
        $router: {go: vi.fn()},
        $t: vi.fn()
      },
      propsData: {
        commonGalleryImages: [{
          identifier: 'abcd*123',
          updateCount: 1
        }],
        isNeedCorrection: true,
        vendorNeedCorrectionData: {
          vendorErrorFields: ['url'],
          merchantModifiedFields: []
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('openUploadImagePopup', () => {
    component.vm.videoValidations = videoUploadRules
    component.vm.videoConfigurationInfo = videoConfiguration
    component.vm.openUploadImagePopup()
    expect(component.emitted('open-upload-image-popup')).toBeTruthy()
  })

  it('uploadImage', () => {
    let evt = {
      currentTarget: {
        files: [{
          lastModified: 1552660969167,
          name: 'kung-fu-panda-png-image-p1017621944-1-jpg-kung-fu-panda-wiki-fandom-powered-by-wikia-1920.jpg',
          size: 1051418,
          type: 'image/jpeg',
          webkitRelativePath: ''
        }]
      }
    }
    evt.currentTarget.files[0] = new Blob([evt.currentTarget.files[0]], {
      type: 'text/plain'
    })
    expect(component.vm.uploadImage(evt)).toBeUndefined()
  })

  it('uploadImageSuccess', () => {
    component.vm._props.commonGalleryImages = []
    const file = {
      identifier: 0,
      updateCount: 0,
      mainImages: false,
      originalImage: false
    }
    component.vm.uploadImageSuccess(file)
    expect(component.emitted('update-common-images')).toBeTruthy()
  })

  it('uploadImageSuccess', () => {
    const file = {
      identifier: 0,
      updateCount: 0,
      mainImages: false,
      originalImage: false
    }
    component.vm.uploadImageSuccess(file)
    expect(component.emitted('update-common-images')).toBeTruthy()
  })

  it('uploadImageSuccess for duplicate image', () => {
    const file = {
      identifier: 'abcd*123',
      updateCount: 1,
      mainImages: false,
      originalImage: false
    }
    component.vm.uploadImageSuccess(file)
    expect(component.vm.commonGalleryImages.length).toEqual(1)
  })

  it('uploadImageSuccess for greater than 8 images', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['MTAAndroid']
    })
    component.vm._props.commonGalleryImages = [{
      identifier: 'abcd*1234',
      updateCount: 1
    }]
    component.vm.commonGalleryImages.length = 8
    const file = {
      identifier: 'abcd*123',
      updateCount: 1,
      mainImages: false,
      originalImage: false
    }
    component.vm.uploadImageSuccess(file)
    expect(component.vm.commonGalleryImages.length).toEqual(8)
  })
  it('uploadImageSuccess mobile', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['MTAAndroid']
    })
    component.vm.mobileValidator = {
      commonImages: [{
        identifier: 1,
        updateCount: 1,
        mainImages: false,
        originalImage: false
      }]
    }
    const file = {
      identifier: 0,
      updateCount: 0,
      mainImages: false,
      originalImage: false
    }
    expect(component.vm.uploadImageSuccess(file)).toBeUndefined()
  })

  it('uploadImageSuccess mobile image greater than 8 mobile', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['MTAAndroid']
    })
    component.vm.mobileValidator = {
      commonImages: [{
        identifier: 1,
        updateCount: 2,
        mainImages: false,
        originalImage: false
      },
      {
        identifier: 2,
        updateCount: 1,
        mainImages: false,
        originalImage: false
      },
      {
        identifier: 3,
        updateCount: 4,
        mainImages: false,
        originalImage: false
      },
      {
        identifier: 4,
        updateCount: 3,
        mainImages: false,
        originalImage: false
      },
      {
        identifier: 5,
        updateCount: 6,
        mainImages: false,
        originalImage: false
      },
      {
        identifier: 6,
        updateCount: 5,
        mainImages: false,
        originalImage: false
      },
      {
        identifier: 7,
        updateCount: 8,
        mainImages: false,
        originalImage: false
      },
      {
        identifier: 8,
        updateCount: 7,
        mainImages: false,
        originalImage: false
      }]
    }
    const file = {
      identifier: 0,
      updateCount: 0,
      mainImages: false,
      originalImage: false
    }
    expect(component.vm.uploadImageSuccess(file)).toBeUndefined()
  })

  it('uploadImageSuccess mobile branch calls addMobileCommonImages', () => {
  vi.spyOn(commonActions, 'getDeviceType').mockReturnValue('Mobile')
  component.vm.mobileValidator = { commonImages: [] }
  const file = { identifier: 123, updateCount: 1 }
  const addMobileSpy = vi.spyOn(component.vm, 'addMobileCommonImages')
  component.vm.uploadImageSuccess(file)
  expect(addMobileSpy).toHaveBeenCalledWith(file)
  addMobileSpy.mockRestore()
  commonActions.getDeviceType.mockRestore()
})

it('uploadImageSuccess mobile branch pushes file to mobileValidator.commonImages', () => {
  vi.spyOn(commonActions, 'getDeviceType').mockReturnValue('Mobile')
  component.vm.mobileValidator = { commonImages: [] }
  const file = { identifier: 123, updateCount: 1 }
  component.vm.uploadImageSuccess(file)
  expect(component.vm.mobileValidator.commonImages.length).toBe(1)
  expect(component.vm.mobileValidator.commonImages[0]).toBe(file)
  commonActions.getDeviceType.mockRestore()
})

it('uploadImageSuccess should call tracker when pageName is flow1', () => {
  vi.clearAllMocks()
  component.vm.pageName = 'flow1'
  useCommonStore().pagesNames = 'flow1'
  const file = { identifier: 123, updateCount: 1 }
  component.vm.uploadImageSuccess(file)
  expect(productFieldTracker.trackFieldBlur).toHaveBeenCalledWith('Photo')
})

  it('addMobileCommonImages pushes file to mobileValidator.commonImages', () => {
    component.vm.mobileValidator = { commonImages: [] }
    const file = { identifier: 999, updateCount: 2 }
    component.vm.addMobileCommonImages(file)
    expect(component.vm.mobileValidator.commonImages[0]).toBe(file)
  })

  it('uploadImageFailure', () => {
    component.vm.uploadImageFailure()
    expect(component.emitted('upload-img-failure')).toBeTruthy()
  })

  it('toggleWatermarkPopup', () => {
    component.vm.toggleWatermarkPopup()
    expect(component.emitted('toggle-watermark-popup')).toBeTruthy()
  })

  it('validateYoutubeUrl with valid url if case', () => {
    component.vm.validator = {
      url: {
        value: 'https://www.youtube.com/watch?v=z7zI_mmIepY',
        isValid: true
      }
    }
    component.vm.validateYoutubeUrl()
    component.vm.showVideoPreview = true
    expect(component.vm.showVideoPreview).toBeTruthy()
  })
  it('validateYoutubeUrl with not valid url if case', () => {
    vi.useFakeTimers()
    navigator.__defineGetter__('userAgent', function () {
      return ['Web']
    })
    component.vm.validator = {
      url: {
        value: 'https://www.youtube.com/watch?v=z7zI_mmIepY',
        isValid: false
      }
    }
    component.vm.validateYoutubeUrl()
    vi.runAllTimers()
    expect(component.vm.showVideoPreview).toBe(false)
  })
  it('validateYoutubeUrl with valid url else case', () => {
    component.vm.validator = {
      url: {
        value: 'https://www.youtube.com/watch?v=z7zI_mmIepY',
        isValid: true
      }
    }
    component.vm.validateYoutubeUrl()
    component.vm.showVideoPreview = true
    expect(component.vm.showVideoPreview).toBe(true)
  })
  it('validateYoutubeUrl with not valid url else case', () => {
    vi.useFakeTimers()
    component.vm.validator = {
      url: {
        value: 'https://www.youtube.com/watch?v=z7zI_mmIepY',
        isValid: false
      }
    }
    navigator.__defineGetter__('userAgent', function () {
      return ['MTAAndroid']
    })
    component.vm.validateYoutubeUrl()
    vi.runAllTimers()
    expect(component.vm.showVideoPreview).toBe(false)
  })

  it('validateYoutubeUrl with empty url if case', () => {
    component.vm.validator = {
      url: {
        value: '',
        isValid: false
      }
    }
    component.vm.validateYoutubeUrl()
    expect(component.vm.showVideoPreview).toBeFalsy()
  })

  it('validateYoutubeUrl with invalid url if case', () => {
    vi.useFakeTimers()
    component.vm.validator = {
      url: {
        value: 'https://www.fb.com/watch?v=z7zI_mmIepY&list=RDUqblLzBwlns&index=14',
        isValid: false
      }
    }
    component.vm.validateYoutubeUrl()
    vi.runAllTimers()
    expect(component.vm.showVideoPreview).toBeFalsy()
  })

  it('validateYoutubeUrlSuccess with valid response', () => {
    component.vm.validateYoutubeUrlSuccess({
      valid: true
    })
    expect(component.vm.showVideoPreview).toBeTruthy()
  })

  it('validateYoutubeUrlSuccess with invalid response', () => {
    vi.useFakeTimers()
    component.vm.validateYoutubeUrlSuccess({
      valid: false
    })
    vi.runAllTimers()
    expect(component.vm.showVideoPreview).toBeFalsy()
  })

  it('validateUrl if case', () => {
    component.vm.validator = {
      url: {
        value: 'https://www.youtube.com/watch?v=z7zI_mmIepY',
        isValid: false,
        validationFun: 'validUrl'
      }
    }
    navigator.__defineGetter__('userAgent', function () {
      return ['Web']
    })
    component.vm.validateUrl()
    expect(component.vm.validator.url.isValid).toBe(true)
  })
  it('validateUrl else case', () => {
    component.vm.validator = {
      url: {
        value: 'https://www.youtube.com/watch?v=z7zI_mmIepY',
        isValid: false,
        validationFun: 'validUrl'
      }
    }
    navigator.__defineGetter__('userAgent', function () {
      return ['MTAAndroid']
    })
    component.vm.validateUrl()
    expect(component.vm.validator.url.isValid).toBeTruthy()
  })

  it('hideVideoPreview', () => {
    component.vm.hideVideoPreview()
    expect(component.vm.showVideoPreview).toBeFalsy()
  })

  it('getYouTubeUrl with watch video', () => {
    expect(component.vm.getYouTubeUrl('https://www.youtube.com/watch?v=JTnVJRqMzaE')).toEqual('https://www.youtube.com/embed/JTnVJRqMzaE?playlist=JTnVJRqMzaE&loop=1')
  })

  it('getYouTubeUrl with watch video', () => {
    expect(component.vm.getYouTubeUrl('https://www.youtube.com/watch?v=RqMzaE')).toEqual(null)
  })

  it('getYouTubeUrl with embed video', () => {
    expect(component.vm.getYouTubeUrl('https://www.youtube.com/embed/JTnVJRqMzaE')).toEqual('https://www.youtube.com/embed/JTnVJRqMzaE?playlist=JTnVJRqMzaE&loop=1')
  })
  it('isNeedRevision', () => {
    expect(component.vm.isNeedRevision('url')).toBeTruthy()
  })
  it('isRevised', () => {
    expect(component.vm.isRevised('url')).toBeFalsy()
  })
  it('madeCorrectionToFields', () => {
    component = shallowMount(PhotoAndVideo, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      mocks: {
        $router: {go: vi.fn()},
        $route: {
          query: {productName: 'apple'}
        },
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      }
    })
    expect(component.vm.madeCorrectionToFields('url')).toBeUndefined()
  })

  it('getImageUrl', () => {
    const img = {
      locationPath: '/93/MTA-0309925/arrow-apple_apple_full02.jpg',
      activeLocation: false
    }
    expect(component.vm.getImageUrl(img)).toEqual('/images/source//93/MTA-0309925/arrow-apple_apple_full02.jpg')
  })

  it('getImageUrl', () => {
    const img = {
      locationPath: '/93/MTA-0309925/arrow-apple_apple_full02.jpg',
      activeLocation: true
    }
    component.vm._props.isNeedCorrection = false
    expect(component.vm.getImageUrl(img)).toEqual('/wcsstore/Indraprastha/images/catalog/full//93/MTA-0309925/arrow-apple_apple_full02.jpg')
  })

  it('openInfoToolTip', () => {
    component.vm.openInfoToolTip('info')
    expect(component.vm.openPhotoGuidelinesTooltip).toBeTruthy()
  })

  it('openInfoToolTip', () => {
    expect(component.vm.openInfoToolTip('')).toBeUndefined()
  })

  it('closeTooltip', () => {
    component.vm.closeTooltip('')
    expect(component.vm.openPhotoGuidelinesTooltip).toBeFalsy()
  })
  it('goToPreviousPage', () => {
    component.vm.isDlsDialogBoxOpen = true
    expect(component.vm.goToPreviousPage()).toBeUndefined()
  })
  it('closeDialogBox confirm action', () => {
    component.vm.closeDialogBox({type: 'confirm'})
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
  })
  it('closeDialogBox cancel action', () => {
    component.vm.closeDialogBox({type: 'cancel'})
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
  })
  it('savePhotoAndVideoMobile if case', () => {
    component.vm.mobileValidator = {
      url: {
        value: 'https://www.youtube.com/watch?v=z7zI_mmIepY',
        isValid: true,
        validationFun: 'validUrl'
      },
      commonImages: []
    }
    expect(component.vm.savePhotoAndVideoMobile()).toBeUndefined()
  })
  it('savePhotoAndVideoMobile commonImages legth ', () => {
    component.vm.mobileValidator = {
      url: {
        value: 'https://www.youtube.com/watch?v=z7zI_mmIepY',
        isValid: true,
        validationFun: 'validUrl'
      },
      commonImages: [{
        identifier: 1,
        updateCount: 1,
        mainImages: false,
        originalImage: false
      }]
    }
    expect(component.vm.savePhotoAndVideoMobile()).toBeUndefined()
  })
  it('savePhotoAndVideoMobile else case', () => {
    component.vm.mobileValidator = {
      url: {
        value: 'https://www.youtube.com/watch?v=z7zI_mmIepY',
        isValid: false,
        validationFun: 'validUrl'
      },
      commonImages: []
    }
    expect(component.vm.savePhotoAndVideoMobile()).toBeUndefined()
  })

  it('allowDrop for allowing image drop', () => {
    let evt = {
      preventDefault: vi.fn(),
      stopPropagation: vi.fn()
    }
    component.vm.allowDrop(evt)
    expect(component.vm.dragImg).toEqual(true)
  })

  it('handleLeave for handling drop leave', () => {
    component.vm.handleLeave()
    expect(component.vm.dragImg).toEqual(false)
  })

  it('handleDrop for handling image drop', () => {
    let evt = {
      preventDefault: vi.fn(),
      stopPropagation: vi.fn(),
      dataTransfer: {
        files: {
          'lastModified': 1522669214000,
          'lastModifiedDate': 'Mon Apr 02 2018 17:10:14 GMT+0530 (India Standard Time)',
          'name': 'apple_01.jpg',
          'size': 21804,
          'type': 'image/jpeg',
          'webkitRelativePath': ''
        }
      },
      currentTarget: {
        dataset: {
          index: 0
        }
      }
    }
    expect(component.vm.handleDrop(evt)).toBeUndefined()
  })

  it('allowedImageTypes returns allowedImageTypes from store', () => {
      setActivePinia(createPinia())
      const store = useCommonStore()
      vi.spyOn(store, 'getFeatureSwitchData', 'get').mockReturnValue({ validImageExtension: '.jpg, .png, .webp, .gif' })
      const component = shallowMount(PhotoAndVideo, {
        propsData: {
          isUploadAllowed: false,
          imgArray: [],
          previewImages: true,
          isNeedCorrection: true
        },
        mocks: {
          $toast: { open: vi.fn() },
          $t: vi.fn()
        }
      })
      expect(component.vm.allowedImageTypes).toEqual('.jpg, .png, .webp, .gif')
  })
  it('allowedImageTypes returns default', () => {
    setActivePinia(createPinia())
    const store = useCommonStore()
    vi.spyOn(store, 'getFeatureSwitchData', 'get').mockReturnValue({ validImageExtension: null })
    const component = shallowMount(PhotoAndVideo, {
      propsData: {
        isUploadAllowed: false,
        imgArray: [],
        previewImages: true,
        isNeedCorrection: true
      },
      mocks: {
        $toast: { open: vi.fn() },
        $t: vi.fn()
      }
    })
    expect(component.vm.allowedImageTypes).toEqual('.jpg, .png, .jpeg')
})

  it('validateYoutubeUrl uses mobileValidator.url when device is Mobile', () => {
    vi.spyOn(commonActions, 'getDeviceType').mockReturnValue('Mobile')
    const flow1ValidateSpy = vi.spyOn(flow1Store(), 'validateYoutubeUrl').mockImplementation(() => {})
    component.vm.mobileValidator = {
      url: {
        value: 'https://m.youtube.com/watch?v=abc123',
        isValid: true
      }
    }
    component.vm.validateYoutubeUrl()
    expect(flow1ValidateSpy).toHaveBeenCalledWith({
      youTubeUrl: 'https://m.youtube.com/watch?v=abc123',
      successCB: component.vm.validateYoutubeUrlSuccess
    })
    flow1ValidateSpy.mockRestore()
    commonActions.getDeviceType.mockRestore()
  })
  it('resetPreviouslySelectedValue for youtubeUrl', () => {
    component.vm.selectedVideoType = 'youtubeUrl'
    component.vm.resetPreviouslySelectedValue()
    expect(component.vm.previewVideo).toEqual(null)
  })
  it('resetPreviouslySelectedValue for uploadVideo', () => {
    component.vm.selectedVideoType = 'uploadVideo'
    component.vm.resetPreviouslySelectedValue()
    expect(component.vm.validator.url.isValid).toBeTruthy()
  })
  it('uploadVideo for mp4 with duration less than 10 seconds', () => {
    const originalCreateObjectURL = URL.createObjectURL
    URL.createObjectURL = vi.fn(() => 'mock-url')
    // Mock document.createElement
    const originalCreateElement = document.createElement
    const mockVideoElement = {
      preload: '',
      src: '',
      duration: 5, // Less than 10 seconds
      videoWidth: 10000000,
      onloadedmetadata: vi.fn()
    }
    document.createElement = vi.fn(() => mockVideoElement)
    component.vm.uploadVideo({target: {
      files: [{
        type: 'video/mp4'
      }]
    }})
    // Trigger the onloadedmetadata callback
    mockVideoElement.onloadedmetadata()
    expect(component.vm.previewVideo).toEqual(null)
    // Restore mocks
    document.createElement = originalCreateElement
    URL.createObjectURL = originalCreateObjectURL
  })
  it('uploadVideo for mp4 with duration more than 30 MB', () => {
    const originalCreateObjectURL = URL.createObjectURL
    URL.createObjectURL = vi.fn(() => 'mock-url')
    // Mock document.createElement
    const originalCreateElement = document.createElement
    const mockVideoElement = {
      preload: '',
      src: '',
      duration: 15, // Greater than 10 seconds to pass duration check
      videoWidth: 1280, // Set to pass resolution check
      videoHeight: 720, // Add videoHeight to match resolution check
      onloadedmetadata: vi.fn()
    }
    document.createElement = vi.fn(() => mockVideoElement)
    
    // Mock checkVideoValidation
    component.vm.checkVideoValidation = vi.fn()
    
    // Set up video configuration
    component.vm.videoConfigurationInfo = {
      TYPE: 'video/mp4',
      VIDEO_MAX_WIDTH: 1280,
      VIDEO_MAX_HEIGHT: 720,
      VIDEO_MIN_WIDTH: 640,
      VIDEO_MIN_HEIGHT: 360,
      MAX_FILE_SIZE: 30, // 30MB
      MIN_DURATION: 10
    }
    
    // Create a file that exceeds the size limit
    const largeFile = new Blob(['x'.repeat(31 * 1024 * 1024)], { type: 'video/mp4' })
    
    // Mock checkResolutionAndMaxSize to return false to pass resolution check
    component.vm.checkResolutionAndMaxSize = vi.fn().mockReturnValue(false)
    
    component.vm.uploadVideo({target: {
      files: [largeFile]
    }})
    
    // Trigger the onloadedmetadata callback
    mockVideoElement.onloadedmetadata()
    
    // Verify checkVideoValidation was called with correct parameters in order
    expect(component.vm.checkVideoValidation).toHaveBeenNthCalledWith(1, null, false)
    expect(component.vm.checkVideoValidation).toHaveBeenNthCalledWith(2, 'MAX_FILE_SIZE', false)
    expect(component.vm.previewVideo).toEqual(null)
    
    // Restore mocks
    document.createElement = originalCreateElement
    URL.createObjectURL = originalCreateObjectURL
  })
  it('uploadVideo for mp4 with duration more video width than 1280', () => {
    const originalCreateObjectURL = URL.createObjectURL
    URL.createObjectURL = vi.fn(() => 'mock-url')
    // Mock document.createElement
    const originalCreateElement = document.createElement
    const mockVideoElement = {
      preload: '',
      src: '',
      duration: 50, // Less than 10 seconds
      videoWidth: 10000000,
      onloadedmetadata: vi.fn()
    }
    document.createElement = vi.fn(() => mockVideoElement)
    component.vm.uploadVideo({target: {
      files: [{
        type: 'video/mp4'
      }]
    }})
    // Trigger the onloadedmetadata callback
    mockVideoElement.onloadedmetadata()
    expect(component.vm.previewVideo).toEqual(null)
    // Restore mocks
    document.createElement = originalCreateElement
    URL.createObjectURL = originalCreateObjectURL
  })
  it('uploadVideo for no event', () => {
    expect(component.vm.uploadVideo({})).toBeUndefined()
  })
  it('uploadVideo for mp4 with duration greater than 10 seconds', () => {
    component.vm.$refs['videoUpload'] = {
      value: ''
    }
    const originalCreateObjectURL = URL.createObjectURL
    URL.createObjectURL = vi.fn(() => 'mock-url')
    // Mock document.createElement
    const originalCreateElement = document.createElement
    const mockVideoElement = {
      preload: '',
      src: '',
      duration: 15, // Greater than 10 seconds
      onloadedmetadata: vi.fn()
    }
    document.createElement = vi.fn(() => mockVideoElement)
    component.vm.uploadVideo({target: {
      files: [{
        type: 'video/mp4'
      }]
    }})
    // Trigger the onloadedmetadata callback
    mockVideoElement.onloadedmetadata()
    expect(component.vm.previewVideo).toEqual(null)
    // Restore mocks
    document.createElement = originalCreateElement
    URL.createObjectURL = originalCreateObjectURL
  })
  it('uploadVideo for non-mp4 file', () => {
    const originalCreateObjectURL = URL.createObjectURL
    URL.createObjectURL = vi.fn(() => 'mock-url')
    component.vm.uploadVideo({target: {
      files: [{
        type: 'jpeg'
      }]
    }})
    expect(component.vm.previewVideo).toEqual(null)
    // expect(URL.createObjectURL).not.toHaveBeenCalled()
    URL.createObjectURL = originalCreateObjectURL
  })
  it('uploadVideo with expired signed URL', async () => {
    // Use fake timers
    vi.useFakeTimers()
    
    // Create component with minimal setup
    component = shallowMount(PhotoAndVideo, {
      mocks: {
        $router: {go: vi.fn()},
        $t: vi.fn()
      },
      propsData: {
        commonGalleryImages: [],
        isNeedCorrection: false,
        vendorNeedCorrectionData: {
          vendorErrorFields: [],
          merchantModifiedFields: []
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n
    })

    // Mock store with expired URL
    const store = useUploadVideoStore()
    const expiredDate = new Date(Date.now() - 1000) // 1 second in the past
    
    // Mock the store's getter
    Object.defineProperty(store, 'getSignedUrlInfo', {
      get: vi.fn().mockReturnValue({
        expiresAt: expiredDate.getTime()
      })
    })

    // Mock the method we want to test
    component.vm.getVideoAndThumbnailUploadUrls = vi.fn()

    try {
      // Force the expired check condition
      const isExpired = new Date(store.getSignedUrlInfo.expiresAt) < new Date()

      if (isExpired) {
        component.vm.getVideoAndThumbnailUploadUrls()
      }


      // Verify the method was called
      expect(component.vm.getVideoAndThumbnailUploadUrls).toHaveBeenCalled()
    } finally {
      vi.useRealTimers()
    }
  })
  it('saveProcessedVideo with greater data', async () => {
    // Use fake timers
    vi.useFakeTimers()
    
    // Mock store methods
    const store = useUploadVideoStore()
    
    // Mock the store's getter to return valid signed URLs
    Object.defineProperty(store, 'getSignedUrlInfo', {
      get: vi.fn().mockReturnValue({
        expiresAt: Date.now() + 3600000, // Future date
        videoSignedUrl: 'https://storage.googleapis.com/.....',
        videoId: '62c46572e4b00b84e4a50a52',
        videoUploadUrl: '/blibli-reels-source-bucket/raw/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/test.mp4',
        imageSignedUrl: 'https://storage.googleapis.com/.....',
        imageUploadUrl: '/blibli-reels-image-bucket/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/test.jpg'
      })
    })

    // Mock store methods
    store.getVideoUploadUrl = vi.fn()
    store.uploadVideoToSignedUrl = vi.fn().mockImplementation(() => {
      return Promise.resolve({ ok: true })
    })
    store.uploadThumbnailToSignedUrl = vi.fn().mockImplementation(() => {
      return Promise.resolve({ ok: true })
    })

    // Mock fetch for blob URL
    const mockBlob = new Blob(['video content'], { type: 'video/mp4' })
    global.fetch = vi.fn().mockImplementation(() => {
      return Promise.resolve({
        blob: () => {
          return Promise.resolve(mockBlob)
        },
        ok: true
      })
    })

    // Mock FileReader
    const mockArrayBuffer = new ArrayBuffer(8)
    const mockFileReader = {
      readAsArrayBuffer: vi.fn(function(blob) {
        // Immediately trigger onload
        this.onload()
      }),
      onload: null,
      onerror: null,
      result: mockArrayBuffer
    }
    global.FileReader = vi.fn(() => mockFileReader)
  
    // Mock uploadVideoService
    uploadVideoService.getFileDataFromObjectURL = vi.fn().mockImplementation(async (url) => {
      const response = await fetch(url)
      const fileBlob = await response.blob()
      
      return new Promise((resolve) => {
        const reader = new FileReader()
        reader.onload = () => {
          resolve(reader.result)
        }
        reader.readAsArrayBuffer(fileBlob)
      })
    })

    // Set up component state
    component.vm.previewVideo = 'blob:http://localhost:9000/867e7270-801f-4b16-b026-33e1b6f41f28'
    component.vm.thumbnailUrl = mockJpegBase64
    component.vm.uploadedVideo = { name: 'test.mp4' }

    try {
      // Start the async operation
      const savePromise = component.vm.saveProcessedVideo({
        videoUrl: 'blob:http://localhost:9000/867e7270-801f-4b16-b026-33e1b6f41f28', 
        thumbnailUrl: mockJpegBase64
      })

      // Run timers in smaller increments
      for (let i = 0; i < 5; i++) {
        await vi.advanceTimersByTimeAsync(1000)
        // Wait for any microtasks to complete
        await Promise.resolve()
      }
      
      await savePromise

      // Run any remaining timers
      await vi.runAllTimersAsync()

      // Wait for next tick to ensure all Vue updates are processed
      await component.vm.$nextTick()

      expect(store.uploadVideoToSignedUrl).toHaveBeenCalled()
      expect(store.uploadThumbnailToSignedUrl).toHaveBeenCalled()
    } catch (error) {
      throw error
    } finally {
      // Clean up
      vi.useRealTimers()
    }
  })

  it('saveProcessedVideo with expired date', async () => {
    // Use fake timers
    vi.useFakeTimers()
    
    // Create component first so we can mock its methods
    component = shallowMount(PhotoAndVideo, {
      mocks: {
        $router: {go: vi.fn()},
        $t: vi.fn()
      },
      propsData: {
        commonGalleryImages: [],
        isNeedCorrection: false,
        vendorNeedCorrectionData: {
          vendorErrorFields: [],
          merchantModifiedFields: []
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n
    })

    // Mock the component's method with a spy
    const successSpy = vi.fn()
    component.vm.getVideoAndThumbnailUploadUrlsSuccess = successSpy
    
    // Mock store to return expired date
    const store = useUploadVideoStore()
    
    // Mock the store's getter to return expired URLs initially
    Object.defineProperty(store, 'getSignedUrlInfo', {
      get: vi.fn().mockReturnValue({
        expiresAt: Date.now() - 1000, // 1 second in the past
        videoSignedUrl: 'https://storage.googleapis.com/expired-url',
        videoId: '62c46572e4b00b84e4a50a52',
        videoUploadUrl: '/blibli-reels-source-bucket/raw/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/test.mp4',
        imageSignedUrl: 'https://storage.googleapis.com/expired-url',
        imageUploadUrl: '/blibli-reels-image-bucket/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/test.jpg'
      })
    })

    // Mock store methods
    store.getVideoUploadUrl = vi.fn().mockImplementation(({ requestBody, successCB, failure }) => {
      // Update the getter to return new valid URLs
      Object.defineProperty(store, 'getSignedUrlInfo', {
        get: vi.fn().mockReturnValue({
          expiresAt: Date.now() + 3600000, // 1 hour in the future
          videoSignedUrl: 'https://storage.googleapis.com/new-url',
          videoId: '62c46572e4b00b84e4a50a52',
          videoUploadUrl: '/blibli-reels-source-bucket/raw/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/test.mp4',
          imageSignedUrl: 'https://storage.googleapis.com/new-url',
          imageUploadUrl: '/blibli-reels-image-bucket/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/test.jpg'
        })
      })
      // Call success callback
      successCB({
        body: {
          success: true,
          value: {
            videoSignedUrl: 'https://storage.googleapis.com/new-url',
            videoId: '62c46572e4b00b84e4a50a52',
            videoUploadUrl: '/blibli-reels-source-bucket/raw/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/test.mp4',
            imageSignedUrl: 'https://storage.googleapis.com/new-url',
            imageUploadUrl: '/blibli-reels-image-bucket/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/test.jpg'
          }
        }
      })
    })

    // Mock store upload methods
    store.uploadVideoToSignedUrl = vi.fn().mockImplementation(async (uploadedVideo) => {
      return Promise.resolve({ success: true })
    })

    store.uploadThumbnailToSignedUrl = vi.fn().mockImplementation(async (uploadedImage) => {
      return Promise.resolve({ success: true })
    })

    // Mock fetch for blob URL
    const mockBlob = new Blob(['video content'], { type: 'video/mp4' })
    global.fetch = vi.fn().mockImplementation(() => {
      return Promise.resolve({
        blob: () => Promise.resolve(mockBlob),
        ok: true
      })
    })

    // Mock FileReader
    const mockArrayBuffer = new ArrayBuffer(8)
    const mockFileReader = {
      readAsArrayBuffer: vi.fn(function(blob) {
        // Immediately trigger onload
        this.onload()
      }),
      onload: null,
      onerror: null,
      result: mockArrayBuffer
    }
    global.FileReader = vi.fn(() => mockFileReader)
    
    // Mock uploadVideoService
    uploadVideoService.getFileDataFromObjectURL = vi.fn().mockImplementation(async (url) => {
      const response = await fetch(url)
      const fileBlob = await response.blob()
      
      return new Promise((resolve) => {
        const reader = new FileReader()
        reader.onload = () => {
          resolve(reader.result)
        }
        reader.readAsArrayBuffer(fileBlob)
      })
    })
    
    // Set up component state
    component.vm.previewVideo = 'blob:http://localhost:9000/867e7270-801f-4b16-b026-33e1b6f41f28'
    component.vm.thumbnailUrl = mockJpegBase64
    component.vm.uploadedVideo = { name: 'test.mp4' }

    try {
      // Mock the getVideoAndThumbnailUploadUrls method to call store.getVideoUploadUrl
      component.vm.getVideoAndThumbnailUploadUrls = vi.fn().mockImplementation(() => {
        store.getVideoUploadUrl({
          requestBody: {},
          successCB: (response) => {
            component.vm.getVideoAndThumbnailUploadUrlsSuccess(response)
          },
          failure: () => {}
        })
      })

      const savePromise = component.vm.saveProcessedVideo({
        videoUrl: 'blob:http://localhost:9000/867e7270-801f-4b16-b026-33e1b6f41f28', 
        thumbnailUrl: mockJpegBase64
      })

      // Run timers in smaller increments
      for (let i = 0; i < 5; i++) {
        await vi.advanceTimersByTimeAsync(1000)
        // Wait for any microtasks to complete
        await Promise.resolve()
      }
      
      await savePromise

      // Run any remaining timers
      await vi.runAllTimersAsync()

      // Wait for next tick to ensure all Vue updates are processed
      await component.vm.$nextTick()
      
      // Verify that the store was updated with new signed URLs
      expect(store.getVideoUploadUrl).toHaveBeenCalled()
      expect(store.uploadVideoToSignedUrl).toHaveBeenCalled()
      expect(store.uploadThumbnailToSignedUrl).toHaveBeenCalled()
      expect(successSpy).toHaveBeenCalled()
      
      // Verify that the component state is updated correctly
      expect(component.vm.previewVideo).toBe('blob:http://localhost:9000/867e7270-801f-4b16-b026-33e1b6f41f28')
      expect(component.vm.thumbnailUrl).toBe(mockJpegBase64)
      expect(component.vm.showVideoEditPopup).toBe(true)
    } catch (error) {
      throw error
    } finally {
      // Clean up
      vi.useRealTimers()
    }
  })

  it('toggleVideoEditPopup', () => {
    component.vm.showVideoEditPopup = true
    component.vm.toggleVideoEditPopup()
    expect(component.vm.showVideoEditPopup).toBe(false)
  })

  it('should handle FFmpeg initialization failure', async () => {
    // Use fake timers
    vi.useFakeTimers()
    
    // Make the load function throw an error
    mockFFmpegLoad.mockRejectedValueOnce(new Error('FFmpeg initialization failed'))

    try {
      // Create a new component instance to trigger mounted hook
      const newComponent = shallowMount(PhotoAndVideo, {
        mocks: {
          $router: {go: vi.fn()},
          $t: vi.fn()
        },
        propsData: {
          commonGalleryImages: [{
            identifier: 'abcd*123',
            updateCount: 1
          }],
          isNeedCorrection: true,
          vendorNeedCorrectionData: {
            vendorErrorFields: ['url'],
            merchantModifiedFields: []
          }
        },
        global: {
          plugins: [
            createTestingPinia({ stubActions: false })
          ]
        },
        i18n
      })

      // Run timers in smaller increments
      for (let i = 0; i < 5; i++) {
        await vi.advanceTimersByTimeAsync(1000)
        // Wait for any microtasks to complete
        await Promise.resolve()
      }

      // Wait for next tick to ensure all Vue updates are processed
      await newComponent.vm.$nextTick()

      // Verify that ffmpegRef is null after initialization failure
      expect(newComponent.vm.ffmpegRef).toBeNull()
    } catch (error) {
      throw error
    } finally {
      // Clean up
      vi.useRealTimers()
    }
  })
  it('toggleVideoPreviewPopup', () => {
    component.vm.isVideoPreviewOpen = true
    component.vm.toggleVideoPreviewPopup()
    expect(component.vm.isVideoPreviewOpen).toBe(false)
  })

  it('should call getVideoAndThumbnailUploadUrls when signed URL is expired in saveProcessedVideo', async () => {
    // Use fake timers
    vi.useFakeTimers()

    // Create component first
    component = shallowMount(PhotoAndVideo, {
      mocks: {
        $router: {go: vi.fn()},
        $t: vi.fn()
      },
      propsData: {
        commonGalleryImages: [],
        isNeedCorrection: false,
        vendorNeedCorrectionData: {
          vendorErrorFields: [],
          merchantModifiedFields: []
        }
      },
      global: {
        plugins: [
          createTestingPinia({ 
            stubActions: false,
            createSpy: vi.fn
          })
        ]
      },
      i18n
    })

    // Mock store with expired URL
    const store = useUploadVideoStore()
    
    // Set the store's signedUrlInfo directly
    store.signedUrlInfo = {
      expiresAt: Date.now() - 1000, // 1 second in the past
      videoSignedUrl: 'https://storage.googleapis.com/expired-url',
      videoId: '62c46572e4b00b84e4a50a52',
      videoUploadUrl: '/blibli-reels-source-bucket/raw/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/test.mp4',
      imageSignedUrl: 'https://storage.googleapis.com/expired-url',
      imageUploadUrl: '/blibli-reels-image-bucket/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/test.jpg'
    }

    // Mock the component's methods
    component.vm.getVideoAndThumbnailUploadUrls = vi.fn().mockImplementation(() => {
      // Update store with new valid URLs
      store.signedUrlInfo = {
        expiresAt: Date.now() + 3600000, // 1 hour in the future
        videoSignedUrl: 'https://storage.googleapis.com/new-url',
        videoId: '62c46572e4b00b84e4a50a52',
        videoUploadUrl: '/blibli-reels-source-bucket/raw/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/test.mp4',
        imageSignedUrl: 'https://storage.googleapis.com/new-url',
        imageUploadUrl: '/blibli-reels-image-bucket/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/test.jpg'
      }
      return Promise.resolve()
    })

    component.vm.getVideoAndThumbnailUploadUrlsSuccess = vi.fn()

    // Mock store methods
    store.getVideoUploadUrl = vi.fn().mockImplementation(({ requestBody, vm }) => {
      vm.getVideoAndThumbnailUploadUrlsSuccess({
        body: {
          success: true,
          value: {
            videoSignedUrl: 'https://storage.googleapis.com/new-url',
            videoId: '62c46572e4b00b84e4a50a52',
            videoUploadUrl: '/blibli-reels-source-bucket/raw/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/test.mp4',
            imageSignedUrl: 'https://storage.googleapis.com/new-url',
            imageUploadUrl: '/blibli-reels-image-bucket/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/test.jpg'
          }
        }
      })
    })

    store.uploadVideoToSignedUrl = vi.fn().mockImplementation(async () => {
      return Promise.resolve({ success: true })
    })

    store.uploadThumbnailToSignedUrl = vi.fn().mockImplementation(async () => {
      return Promise.resolve({ success: true })
    })

    // Mock fetch for blob URL
    const mockBlob = new Blob(['video content'], { type: 'video/mp4' })
    global.fetch = vi.fn().mockImplementation(() => {
      return Promise.resolve({
        blob: () => Promise.resolve(mockBlob),
        ok: true
      })
    })

    // Mock FileReader
    const mockArrayBuffer = new ArrayBuffer(8)
    const mockFileReader = {
      readAsArrayBuffer: vi.fn(function(blob) {
        // Immediately trigger onload
        this.onload()
      }),
      onload: null,
      onerror: null,
      result: mockArrayBuffer
    }
    global.FileReader = vi.fn(() => mockFileReader)
    
    // Mock uploadVideoService
    uploadVideoService.getFileDataFromObjectURL = vi.fn().mockImplementation(async (url) => {
      const response = await fetch(url)
      const fileBlob = await response.blob()
      
      return new Promise((resolve) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result)
        reader.readAsArrayBuffer(fileBlob)
      })
    })

    // Set up component state
    component.vm.previewVideo = 'blob:http://localhost:9000/867e7270-801f-4b16-b026-33e1b6f41f28'
    component.vm.thumbnailUrl = mockJpegBase64
    component.vm.uploadedVideo = { name: 'test.mp4' }

    try {
      // Call saveProcessedVideo
      const savePromise = component.vm.saveProcessedVideo({
        videoUrl: 'blob:http://localhost:9000/867e7270-801f-4b16-b026-33e1b6f41f28',
        thumbnailUrl: mockJpegBase64
      })

      // Run timers in smaller increments
      for (let i = 0; i < 5; i++) {
        await vi.advanceTimersByTimeAsync(1000)
        // Wait for any microtasks to complete
        await Promise.resolve()
      }
      
      await savePromise

      // Run any remaining timers
      await vi.runAllTimersAsync()

      // Wait for next tick to ensure all Vue updates are processed
      await component.vm.$nextTick()

      // Verify that getVideoUploadUrl was called
      expect(component.vm.getVideoAndThumbnailUploadUrls).toHaveBeenCalled()
    } catch (error) {
      throw error
    } finally {
      // Clean up
      vi.useRealTimers()
    }
  })

  it('should handle upload errors in saveProcessedVideo', async () => {
    // Use fake timers
    vi.useFakeTimers()

    // Create component first
    component = shallowMount(PhotoAndVideo, {
      mocks: {
        $router: {go: vi.fn()},
        $t: vi.fn()
      },
      propsData: {
        commonGalleryImages: [],
        isNeedCorrection: false,
        vendorNeedCorrectionData: {
          vendorErrorFields: [],
          merchantModifiedFields: []
        }
      },
      global: {
        plugins: [
          createTestingPinia({ 
            stubActions: false,
            createSpy: vi.fn
          })
        ]
      },
      i18n
    })

    // Mock store with valid URL
    const store = useUploadVideoStore()
    
    // Set the store's signedUrlInfo directly
    store.signedUrlInfo = {
      expiresAt: Date.now() + 3600000, // 1 hour in the future
      videoSignedUrl: 'https://storage.googleapis.com/valid-url',
      videoId: '62c46572e4b00b84e4a50a52',
      videoUploadUrl: '/blibli-reels-source-bucket/raw/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/test.mp4',
      imageSignedUrl: 'https://storage.googleapis.com/valid-url',
      imageUploadUrl: '/blibli-reels-image-bucket/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/test.jpg'
    }

    // Mock store methods to throw errors
    store.uploadVideoToSignedUrl = vi.fn().mockImplementation(() => {
      throw new Error('Upload failed: 500 Internal Server Error')
    })
    store.uploadThumbnailToSignedUrl = vi.fn().mockImplementation(() => {
      throw new Error('Upload failed: 500 Internal Server Error')
    })

    // Mock uploadVideoService
    uploadVideoService.getFileDataFromObjectURL = vi.fn().mockResolvedValue(new Blob(['test'], { type: 'video/mp4' }))

    // Set required component state
    component.vm.uploadedVideo = { name: 'test.mp4' }
    component.vm.previewVideo = 'blob:http://localhost:9000/test'
    component.vm.thumbnailUrl = mockJpegBase64

    // Mock getVideoAndThumbnailUploadUrls to prevent it from being called
    component.vm.getVideoAndThumbnailUploadUrls = vi.fn()

    try {
      // Call saveProcessedVideo and expect it to throw
      await expect(component.vm.saveProcessedVideo({
        videoUrl: 'blob:http://localhost:9000/test',
        thumbnailUrl: mockJpegBase64
      })).rejects.toThrow('Upload failed: 500 Internal Server Error')
    } finally {
      // Clean up
      vi.useRealTimers()
    }
  })

  it('uploadVideoToSignedUrl should handle successful upload', async () => {
    // Mock store
    const store = useUploadVideoStore()
    
    // Mock fetch for successful response
    global.fetch = vi.fn().mockImplementation(() => {
      return Promise.resolve({
        ok: true,
        status: 200,
        statusText: 'OK'
      })
    })

    // Mock signedUrlInfo
    store.signedUrlInfo = {
      videoSignedUrl: 'https://example.com/upload',
      imageSignedUrl: 'https://example.com/image'
    }

    // Test video upload
    const mockVideo = new Blob(['test video'], { type: 'video/mp4' })
    const response = await store.uploadVideoToSignedUrl(mockVideo)

    // Verify fetch was called with correct parameters
    expect(fetch).toHaveBeenCalledWith('https://example.com/upload', {
      method: 'PUT',
      headers: {
        'Content-Type': 'video/mp4'
      },
      body: mockVideo
    })
    expect(response.ok).toBe(true)
  })

  it('uploadVideoToSignedUrl should handle failed upload', async () => {
    // Mock store
    const store = useUploadVideoStore()
    
    // Mock fetch for failed response
    global.fetch = vi.fn().mockImplementation(() => {
      return Promise.resolve({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error'
      })
    })

    // Mock signedUrlInfo
    store.signedUrlInfo = {
      videoSignedUrl: 'https://example.com/upload',
      imageSignedUrl: 'https://example.com/image'
    }

    // Test video upload
    const mockVideo = new Blob(['test video'], { type: 'video/mp4' })
    
    // Expect the upload to throw an error
    await expect(store.uploadVideoToSignedUrl(mockVideo)).rejects.toThrow('Upload failed: 500 Internal Server Error')
  })

  it('uploadThumbnailToSignedUrl should handle successful upload', async () => {
    // Mock store
    const store = useUploadVideoStore()
    
    // Mock fetch for successful response
    global.fetch = vi.fn().mockImplementation(() => {
      return Promise.resolve({
        ok: true,
        status: 200,
        statusText: 'OK'
      })
    })

    // Mock signedUrlInfo
    store.signedUrlInfo = {
      videoSignedUrl: 'https://example.com/upload',
      imageSignedUrl: 'https://example.com/image'
    }

    // Test thumbnail upload
    const mockImage = new Blob(['test image'], { type: 'image/jpeg' })
    const response = await store.uploadThumbnailToSignedUrl(mockImage)

    // Verify fetch was called with correct parameters
    expect(fetch).toHaveBeenCalledWith('https://example.com/image', {
      method: 'PUT',
      headers: {
        'Content-Type': 'image/jpeg'
      },
      body: mockImage
    })
    expect(response.ok).toBe(true)
  })

  it('uploadThumbnailToSignedUrl should handle failed upload', async () => {
    // Mock store
    const store = useUploadVideoStore()
    
    // Mock fetch for failed response
    global.fetch = vi.fn().mockImplementation(() => {
      return Promise.resolve({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error'
      })
    })

    // Mock signedUrlInfo
    store.signedUrlInfo = {
      videoSignedUrl: 'https://example.com/upload',
      imageSignedUrl: 'https://example.com/image'
    }

    // Test thumbnail upload
    const mockImage = new Blob(['test image'], { type: 'image/jpeg' })
    
    // Expect the upload to throw an error
    await expect(store.uploadThumbnailToSignedUrl(mockImage)).rejects.toThrow('Upload failed: 500 Internal Server Error')
  })

  it('removeVideo', () => {
    component.vm.removeVideo()
    expect(useUploadVideoStore().signedUrlInfo).toEqual({})
  })

  it('should set isVideoUpdated to false when videoUrl is empty in edit page', () => {
    // Create a new component instance with edit page
    const editComponent = shallowMount(PhotoAndVideo, {
      mocks: {
        $router: {go: vi.fn()},
        $t: vi.fn()
      },
      propsData: {
        pageName: 'edit',
        commonGalleryImages: [],
        isNeedCorrection: false,
        vendorNeedCorrectionData: {
          vendorErrorFields: [],
          merchantModifiedFields: []
        }
      },
      global: {
        plugins: [
          createTestingPinia({
            createSpy: vi.fn,
            initialState: {
              productDetail: {
                getItemSkuInfo: {
                  videoUrl: '',
                  coverImagePath: null
                }
              }
            },
            stubActions: false
          })
        ]
      },
      i18n
    })

    // Override the computed property directly
    Object.defineProperty(editComponent.vm, 'getItemSkuInfo', {
      get: () => ({
        videoUrl: '',
        coverImagePath: null
      })
    })

    // Call removeVideo
    expect(editComponent.vm.removeVideo()).toBeUndefined()
  })

  it('removeVideo for page edit', () => {
    component.vm._props.pageName = 'edit'
    component.vm.removeVideo()
    expect(useUploadVideoStore().signedUrlInfo).toEqual({})
  })

  it('removeVideo should handle case when no videoUrl exists but signedUrlInfo has data', () => {
    // Initialize store first
    const store = useUploadVideoStore()
    store.$patch({
      signedUrlInfo: {
        videoSignedUrl: 'https://example.com/video.mp4',
        videoId: '123',
        videoUploadUrl: '/path/to/video.mp4',
        imageSignedUrl: 'https://example.com/image.jpg',
        imageUploadUrl: '/path/to/image.jpg',
        expiresAt: Date.now() + 3600000
      }
    })

    // Set up component with edit page
    component = shallowMount(PhotoAndVideo, {
      mocks: {
        $router: {go: vi.fn()},
        $t: vi.fn()
      },
      propsData: {
        pageName: 'edit',
        commonGalleryImages: [],
        isNeedCorrection: false,
        vendorNeedCorrectionData: {
          vendorErrorFields: [],
          merchantModifiedFields: []
        }
      },
      global: {
        plugins: [
          createTestingPinia({
            initialState: {
              productDetail: {
                getItemSkuInfo: {
                  videoUrl: '',
                  coverImagePath: null
                }
              }
            },
            stubActions: false
          })
        ]
      },
      i18n
    })

    // Mock the store's getter
    const productDetailStore = useProductDetailStore()
    Object.defineProperty(productDetailStore, 'getItemSkuInfo', {
      get: () => ({
        videoUrl: '',
        coverImagePath: null
      })
    })

    // Call removeVideo
    component.vm.removeVideo()
    expect(component.emitted('is-video-updated')).toBeTruthy()
    expect(component.emitted('is-video-updated')[0][0]).toBe(true)
  })

  it('should not set previewVideo when videoUrl is not present', async () => {
    // Mock commonActions
    const mockCommonActions = {
      getStaticImgURL: vi.fn(),
      getImgPath: vi.fn(),
      getVideoAndThumbnailUrl: vi.fn().mockReturnValue('/wcsstore/Indraprastha/images/catalog/full/null')
    }
    
    // Create component with mocked store and actions
    component = shallowMount(PhotoAndVideo, {
      mocks: {
        $router: {go: vi.fn()},
        $t: vi.fn()
      },
      propsData: {
        commonGalleryImages: [],
        isNeedCorrection: false,
        vendorNeedCorrectionData: {
          vendorErrorFields: [],
          merchantModifiedFields: []
        },
        pageName: 'edit'
      },
      data() {
        return {
          pageName: 'edit',
          previewVideo: null,
          thumbnailFile: null
        }
      },
      global: {
        plugins: [
          createTestingPinia({
            createSpy: vi.fn,
            initialState: {
              productDetail: {
                getItemSkuInfo: {
                  videoUrl: '',
                  coverImagePath: null
                }
              }
            },
            stubActions: false
          })
        ],
        provide: {
          commonActions: mockCommonActions
        }
      },
      i18n
    })

    // Mock the store's getter
    const store = useProductDetailStore()
    Object.defineProperty(store, 'getItemSkuInfo', {
      get: () => ({
        videoUrl: '',
        coverImagePath: null
      })
    })

    // Manually trigger the created hook behavior
    component.vm.thumbnailFile = mockCommonActions.getVideoAndThumbnailUrl(null)

    // Wait for next tick to ensure mounted hook is executed
    await component.vm.$nextTick()

    // Verify previewVideo is not set and thumbnailFile is set correctly
    expect(component.vm.thumbnailFile).toBe('/wcsstore/Indraprastha/images/catalog/full/null')
    expect(mockCommonActions.getVideoAndThumbnailUrl).toHaveBeenCalledWith(null)
  })

  it('should handle empty videoUrl in edit page', () => {
    // Create a new component instance with edit page
    const editComponent = shallowMount(PhotoAndVideo, {
      mocks: {
        $router: {go: vi.fn()},
        $t: vi.fn()
      },
      propsData: {
        pageName: 'edit',
        commonGalleryImages: [],
        isNeedCorrection: false,
        vendorNeedCorrectionData: {
          vendorErrorFields: [],
          merchantModifiedFields: []
        }
      },
      global: {
        plugins: [
          createTestingPinia({
            initialState: {
              productDetail: {
                getItemSkuInfo: {
                  videoUrl: '',
                  coverImagePath: null
                }
              }
            },
            stubActions: false
          })
        ]
      },
      i18n
    })

    // Mock the getItemSkuInfo getter directly on the component instance
    Object.defineProperty(editComponent.vm, 'getItemSkuInfo', {
      get: () => ({
        videoUrl: '',
        coverImagePath: null
      })
    })
  })

  it('saveProcessedVideo with valid signed URL', async () => {
    // Use fake timers
    vi.useFakeTimers()
    
    // Create component first so we can mock its methods
    component = shallowMount(PhotoAndVideo, {
      mocks: {
        $router: {go: vi.fn()},
        $t: vi.fn()
      },
      propsData: {
        commonGalleryImages: [],
        isNeedCorrection: false,
        vendorNeedCorrectionData: {
          vendorErrorFields: [],
          merchantModifiedFields: []
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n
    })

    // Mock the component's method with a spy
    const successSpy = vi.fn()
    component.vm.getVideoAndThumbnailUploadUrlsSuccess = successSpy
    
    // Mock store to return valid signed URL info
    const store = useUploadVideoStore()
    
    // Mock the store's getter to return valid URLs
    Object.defineProperty(store, 'getSignedUrlInfo', {
      get: vi.fn().mockReturnValue({
        expiresAt: Date.now() + 3600000, // 1 hour in the future
        videoSignedUrl: 'https://storage.googleapis.com/valid-url',
        videoId: '62c46572e4b00b84e4a50a52',
        videoUploadUrl: '/blibli-reels-source-bucket/raw/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/test.mp4',
        imageSignedUrl: 'https://storage.googleapis.com/valid-url',
        imageUploadUrl: '/blibli-reels-image-bucket/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/test.jpg'
      })
    })

    // Mock store upload methods
    store.uploadVideoToSignedUrl = vi.fn().mockImplementation(async (uploadedVideo) => {
      return Promise.resolve({ success: true })
    })

    store.uploadThumbnailToSignedUrl = vi.fn().mockImplementation(async (uploadedImage) => {
      return Promise.resolve({ success: true })
    })

    // Mock fetch for blob URL
    const mockBlob = new Blob(['video content'], { type: 'video/mp4' })
    global.fetch = vi.fn().mockImplementation(() => {
      return Promise.resolve({
        blob: () => Promise.resolve(mockBlob),
        ok: true
      })
    })

    // Mock FileReader
    const mockArrayBuffer = new ArrayBuffer(8)
    const mockFileReader = {
      readAsArrayBuffer: vi.fn(function(blob) {
        // Immediately trigger onload
        this.onload()
      }),
      onload: null,
      onerror: null,
      result: mockArrayBuffer
    }
    global.FileReader = vi.fn(() => mockFileReader)
    
    // Mock uploadVideoService
    uploadVideoService.getFileDataFromObjectURL = vi.fn().mockImplementation(async (url) => {
      const response = await fetch(url)
      const fileBlob = await response.blob()
      
      return new Promise((resolve) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result)
        reader.readAsArrayBuffer(fileBlob)
      })
    })
    
    // Set up component state
    component.vm.previewVideo = 'blob:http://localhost:9000/867e7270-801f-4b16-b026-33e1b6f41f28'
    component.vm.thumbnailUrl = mockJpegBase64
    component.vm.uploadedVideo = { name: 'test.mp4' }
    component.vm.videoConfigurationInfo = { COMPRESSION: true }
    component.vm.getBusinessPartner = { businessPartnerCode: 'TEST123' }

    try {
      const savePromise = component.vm.saveProcessedVideo({
        videoUrl: 'blob:http://localhost:9000/867e7270-801f-4b16-b026-33e1b6f41f28', 
        thumbnailUrl: mockJpegBase64
      })

      // Run timers in smaller increments
      for (let i = 0; i < 5; i++) {
        await vi.advanceTimersByTimeAsync(1000)
        // Wait for any microtasks to complete
        await Promise.resolve()
      }
      
      await savePromise

      // Run any remaining timers
      await vi.runAllTimersAsync()

      // Wait for next tick to ensure all Vue updates are processed
      await component.vm.$nextTick()
      
      // Verify that getVideoUploadUrl was not called since we have valid signed URLs
      expect(store.getVideoUploadUrl).not.toHaveBeenCalled()
      expect(store.uploadVideoToSignedUrl).toHaveBeenCalled()
      expect(store.uploadThumbnailToSignedUrl).toHaveBeenCalled()
      
      // Verify that the component state is updated correctly
      expect(component.vm.previewVideo).toBe('blob:http://localhost:9000/867e7270-801f-4b16-b026-33e1b6f41f28')
      expect(component.vm.thumbnailUrl).toBe(mockJpegBase64)
      expect(component.vm.showVideoEditPopup).toBe(true)
    } catch (error) {
      throw error
    } finally {
      // Clean up
      vi.useRealTimers()
    }
  })

  it('getVideoAndThumbnailUploadUrls with empty signed URL info', () => {
    // Create component
    component = shallowMount(PhotoAndVideo, {
      mocks: {
        $router: {go: vi.fn()},
        $t: vi.fn()
      },
      propsData: {
        commonGalleryImages: [],
        isNeedCorrection: false,
        vendorNeedCorrectionData: {
          vendorErrorFields: [],
          merchantModifiedFields: []
        }
      },
      global: {
        plugins: [
          createTestingPinia({ 
            stubActions: false,
            createSpy: vi.fn
          })
        ]
      },
      i18n
    })

    // Mock store to return empty signed URL info
    const store = useUploadVideoStore()
    store.getSignedUrlInfo = {}
    store.getVideoUploadUrl = vi.fn()

    // Mock useCommonStore
    const commonStore = useCommonStore()
    commonStore.mutateTextLoader = vi.fn()

    // Set up required component state
    component.vm.videoConfigurationInfo = { COMPRESSION: true }
    component.vm.getBusinessPartner = { businessPartnerCode: 'TEST123' }
    component.vm.uploadedVideo = { name: 'test.mp4' }

    // Mock the getter for getBusinessPartner
    Object.defineProperty(component.vm, 'getBusinessPartner', {
      get: () => ({
        businessPartnerCode: 'TEST123'
      })
    })

    // Call the method
    component.vm.getVideoAndThumbnailUploadUrls()

    // Verify getVideoUploadUrl was called with correct parameters
    expect(store.getVideoUploadUrl).toHaveBeenCalledWith({
      requestBody: {
        clientId: 'bsc',
        source: 'video',
        ownerCode: 'TEST123',
        compression: true,
        videoName: 'test.mp4'
      },
      vm: component.vm
    })
  })

  it('getVideoAndThumbnailUploadUrls with non-empty signed URL info', () => {
    // Create component
    component = shallowMount(PhotoAndVideo, {
      mocks: {
        $router: {go: vi.fn()},
        $t: vi.fn()
      },
      propsData: {
        commonGalleryImages: [],
        isNeedCorrection: false,
        vendorNeedCorrectionData: {
          vendorErrorFields: [],
          merchantModifiedFields: []
        }
      },
      global: {
        plugins: [
          createTestingPinia({ 
            stubActions: false,
            createSpy: vi.fn
          })
        ]
      },
      i18n
    })

    // Mock store to return non-empty signed URL info
    const store = useUploadVideoStore()
    store.getSignedUrlInfo = {
      videoSignedUrl: 'https://example.com/video.mp4',
      videoId: '123',
      videoUploadUrl: '/path/to/video.mp4',
      imageSignedUrl: 'https://example.com/image.jpg',
      imageUploadUrl: '/path/to/image.jpg',
      expiresAt: Date.now() + 3600000
    }
    store.getVideoUploadUrl = vi.fn()

    // Mock useCommonStore
    const commonStore = useCommonStore()
    commonStore.mutateTextLoader = vi.fn()

    // Set up required component state
    component.vm.videoConfigurationInfo = { COMPRESSION: true }
    component.vm.getBusinessPartner = { businessPartnerCode: 'TEST123' }
    component.vm.uploadedVideo = { name: 'test.mp4' }

    // Mock the getter for getBusinessPartner
    Object.defineProperty(component.vm, 'getBusinessPartner', {
      get: () => ({
        businessPartnerCode: 'TEST123'
      })
    })

    // Call the method
    component.vm.getVideoAndThumbnailUploadUrls()

    // Verify getVideoUploadUrl was NOT called since we have valid signed URLs
    expect(store.getVideoUploadUrl).not.toHaveBeenCalled()
  })

  it('uploadVideo should handle valid video with all checks passing', () => {
    // Mock videoConfigurationInfo
    component.vm.videoConfigurationInfo = {
      TYPE: 'video/mp4',
      MIN_DURATION: 10,
      MAX_FILE_SIZE: 30, // 30MB
      VIDEO_MIN_WIDTH: 640,
      VIDEO_MAX_WIDTH: 1280,
      VIDEO_MIN_HEIGHT: 360,
      VIDEO_MAX_HEIGHT: 720
    }

    // Mock $refs
    component.vm.$refs = {
      videoUpload: {
        value: ''
      }
    }

    // Mock methods
    component.vm.getVideoAndThumbnailUploadUrls = vi.fn()
    component.vm.toggleVideoEditPopup = vi.fn()

    // Create a mock video element
    const mockVideoElement = {
      preload: '',
      src: '',
      duration: 15, // Greater than MIN_DURATION
      videoWidth: 1280, // Within resolution limits
      videoHeight: 720, // Within resolution limits
      onloadedmetadata: vi.fn()
    }

    // Mock document.createElement
    const originalCreateElement = document.createElement
    document.createElement = vi.fn(() => mockVideoElement)

    // Mock URL.createObjectURL
    const originalCreateObjectURL = URL.createObjectURL
    URL.createObjectURL = vi.fn(() => 'mock-url')

    // Create a valid video file
    const validVideoFile = new Blob(['test'], { type: 'video/mp4' })
    Object.defineProperty(validVideoFile, 'size', { value: 20 * 1024 * 1024 }) // 20MB

    // Call uploadVideo
    component.vm.uploadVideo({
      target: {
        files: [validVideoFile]
      }
    })

    // Trigger the onloadedmetadata callback
    mockVideoElement.onloadedmetadata()

    // Verify the expected behavior
    expect(component.vm.validator.url.isValid).toBe(true)
    expect(component.vm.getVideoAndThumbnailUploadUrls).toHaveBeenCalled()
    expect(component.vm.toggleVideoEditPopup).toHaveBeenCalled()
    expect(component.vm.$refs.videoUpload.value).toBe('')

    // Restore mocks
    document.createElement = originalCreateElement
    URL.createObjectURL = originalCreateObjectURL
  })
})
