import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import PhotoGalleryPopup from '@vue3/components/RA-Product/js/photo-gallery-popup.js'
import validationObj from '@vue3/app-constants/validation-object'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import { useCommonStore } from '@vue3/store/module/common-store'
import commonActions from '@vue3/utils/common-actions'
import productFieldTracker from '@vue3/utils/product-field-tracker.js'

vi.mock('@vue3/utils/product-field-tracker.js', () => ({
  default: {
    trackFieldBlur: vi.fn()
  }
}))

setActivePinia(createPinia())

describe('ImageList', () => {
  let component
  beforeEach(() => {
    component = shallowMount(PhotoGalleryPopup, {
      propsData: {
        pageName: 'edit',
        galleryPopupData: {
          isCommonGallery: true,
          commonImages: [{src: 'img-1', mainImages: false, locationPath: 'abc1.jpg'}],
          variantImages: [{images: [{src: 'img-2', identifier: 'abc', mainImages: true}], common: [{src: 'img-3', identifier: 'abe', mainImages: false, locationPath: 'abc3.jpg'}], variantItemSku: 'ABC-1234-1234'}],
          index: 0
        },
        isNeedCorrection: true,
        vendorNeedCorrectionData: {
          vendorErrorFields: ['commonImage'],
          merchantModifiedFields: []
        },
        isWatermarkPopupOpen: false,
        originalMainImage: {mainImages: false, locationPath: 'newimg/new.jpg'}
      },
      mocks: {
        $router: [],
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {subSection: 'crop-photo'}
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('closeGalleryPopup', () => {
    component.vm._props.isWatermarkPopupOpen = true
    component.vm.closeGalleryPopup()
    expect(component.vm.visibleModal).toBe(false)
    expect(component.emitted('close-gallery-popup')).toBeTruthy()
  })

  it('uploadImgSuccess for isCommonGallery true', () => {
    component.vm.uploadImgSuccess({name: 'image-1'})
    expect(component.vm.imgArrDetails.commonImages.length).toEqual(2)
  })

  it('uploadImgSuccess for isCommonGallery false', () => {
    component.vm._props.galleryPopupData.isCommonGallery = false
    component.vm.uploadImgSuccess({name: 'image-1'})
    expect(component.vm.imgArrDetails.variantImages[0].images.length).toEqual(2)
  })

  it('uploadImgSuccess for isCommonGallery false & empty variant images', () => {
    component.vm.imgArrDetails.variantImages = []
    component.vm._props.galleryPopupData.isCommonGallery = false
    component.vm.uploadImgSuccess({name: 'image-1'})
    expect(component.vm.imgArrDetails.variantImages[0].images.length).toEqual(1)
  })

  it('uploadImgSuccess should call tracker when pageName is flow1', () => {
    vi.clearAllMocks()
    component.vm._props.pageName = 'flow1'
    useCommonStore().pagesNames = 'flow1'
    component.vm.uploadImgSuccess({name: 'image-1'})
    expect(productFieldTracker.trackFieldBlur).toHaveBeenCalledWith('Photo')
  })

  it('uploadImgFailure', () => {
    component.vm.uploadImgFailure()
    expect(component.emitted('upload-img-failure')).toBeTruthy()
  })

  it('updatePreviewImg', () => {
    component.vm.updatePreviewImg({index: 1})
    expect(component.vm.previewImgIndex).toEqual(1)
  })

  it('getSelectedImgList for variant images', () => {
    component.vm.previewVariantImages = true
    component.vm._props.galleryPopupData.isCommonGallery = false
    expect(component.vm.getSelectedImgList()).toEqual([{'identifier': 'abc', 'mainImages': true, 'src': 'img-2'}])
  })

  it('updateMainImage with mainImages true', () => {
    component = shallowMount(PhotoGalleryPopup, {
      propsData: {
        pageName: 'flow1',
        galleryPopupData: {
          isCommonGallery: false,
          variantImages: [{images: [{src: 'img-2', mainImages: true, locationPath: 'abc4.jpg'}, {src: 'img-3', mainImages: false, locationPath: 'abc5.jpg'}],
            common: [{src: 'img-1', mainImages: true, locationPath: 'abc6.jpg'}, {src: 'img-4', mainImages: false, locationPath: 'abc7.jpg'}],
            variantItemSku: 'ABC-1234-1234'}],
          commonImages: [{src: 'img-1', mainImages: true, locationPath: 'abc8.jpg'}, {src: 'img-4', mainImages: false, locationPath: 'abc9.jpg'}],
          index: 0
        }
      },
      mocks: {
        $t: vi.fn(),
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {subSection: 'crop-photo'}
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    component.vm.previewImgIndex = 0
    expect(component.vm.updateMainImage()).toBeUndefined()
  })

  it('updateMainImage with mainImages false', () => {
    component = shallowMount(PhotoGalleryPopup, {
      propsData: {
        pageName: 'flow1',
        galleryPopupData: {
          isCommonGallery: false,
          variantImages: [
            {images: [{src: 'img-2', mainImages: false, locationPath: 'abc0.jpg'}, {src: 'img-3', mainImages: false, locationPath: 'abc11.jpg'}],
              common: [{src: 'img-1', mainImages: true, locationPath: 'abc12.jpg'}, {src: 'img-4', mainImages: false, locationPath: 'abc13.jpg'}],
              variantItemSku: 'ABC-1234-1234'},
            {images: [{src: 'img-2', mainImages: false, locationPath: 'abc14.jpg'}, {src: 'img-3', mainImages: false, locationPath: 'abc15.jpg'}],
              common: [{src: 'img-1', mainImages: true, locationPath: 'abc18.jpg'}, {src: 'img-4', mainImages: false, locationPath: 'abc16.jpg'}],
              variantItemSku: 'ABC-1234-1234'}],
          commonImages: [{src: 'img-1', mainImages: true, locationPath: 'abc19.jpg'}, {src: 'img-4', mainImages: false, locationPath: 'abc17.jpg'}],
          index: 0
        }
      },
      mocks: {
        $t: vi.fn(),
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {subSection: 'crop-photo'}
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    validationObj.productItems = [{mainImageChanged: false}]
    component.vm.previewImgIndex = 1
    component.vm.previewVariantImages = true
    component.vm.validator = [{mainImageChanged: false}]
    expect(component.vm.updateMainImage()).toBeUndefined()
  })

  it('updateMainImage with mainImages false edit', () => {
    component = shallowMount(PhotoGalleryPopup, {
      propsData: {
        pageName: 'edit',
        originalMainImage: {mainImages: false, locationPath: 'newimg/new.jpg', src: 'img-2'},
        galleryPopupData: {
          isCommonGallery: false,
          variantImages: [
            {images: [{src: 'img-2', mainImages: false}, {src: 'img-3', mainImages: false}],
              common: [{src: 'img-1', mainImages: true}, {src: 'img-4', mainImages: false}],
              variantItemSku: 'ABC-1234-1234'},
            {images: [{src: 'img-2', mainImages: false}, {src: 'img-3', mainImages: false}],
              common: [{src: 'img-1', mainImages: true}, {src: 'img-4', mainImages: false}],
              variantItemSku: 'ABC-1234-1234'}],
          commonImages: [{src: 'img-1', mainImages: true}, {src: 'img-4', mainImages: false}],
          index: 0
        }
      },
      mocks: {
        $t: vi.fn(),
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {subSection: 'crop-photo'}
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    validationObj.productItems = [{mainImageChanged: false}]
    component.vm.previewImgIndex = 1
    component.vm.previewVariantImages = true
    component.vm.validator = [{mainImageChanged: false}]
    expect(component.vm.updateMainImage()).toBeUndefined()
  })

  it('updateMainImage with mainImages false edit', () => {
    component = shallowMount(PhotoGalleryPopup, {
      propsData: {
        pageName: 'edit',
        galleryPopupData: {
          isCommonGallery: false,
          variantImages: [
            {images: [{src: 'img-2', mainImages: true}, {src: 'img-3', mainImages: false}],
              common: [{src: 'img-1', mainImages: false}, {src: 'img-4', mainImages: false}],
              variantItemSku: 'ABC-1234-1234'},
            {images: [{src: 'img-2', mainImages: true}, {src: 'img-3', mainImages: false}],
              common: [{src: 'img-1', mainImages: false}, {src: 'img-4', mainImages: false}],
              variantItemSku: 'ABC-1234-1234'}],
          commonImages: [{src: 'img-1', mainImages: true}, {src: 'img-4', mainImages: false}],
          index: 0
        }
      },
      mocks: {
        $t: vi.fn(),
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {subSection: 'crop-photo'}
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    component.vm.previewImgIndex = 1
    component.vm.previewVariantImages = true
    expect(component.vm.updateMainImage()).toBeUndefined()
  })

  it('updateMainImage with mainImages false edit', () => {
    component = shallowMount(PhotoGalleryPopup, {
      propsData: {
        pageName: 'edit',
        originalMainImage: {mainImages: false, locationPath: 'newimg/new.jpg', src: 'img-2'},
        galleryPopupData: {
          isCommonGallery: false,
          variantImages: [
            {images: [{src: 'img-2', mainImages: true, locationPath: 'abc41.jpg'}, {src: 'img-3', mainImages: false, locationPath: 'abc46.jpg'}],
              common: [{src: 'img-1', mainImages: false, locationPath: 'abc42.jpg'}, {src: 'img-4', mainImages: false, locationPath: 'abc47.jpg'}],
              variantItemSku: 'ABC-1234-1234'},
            {images: [{src: 'img-2', mainImages: false, locationPath: 'abc43.jpg'}, {src: 'img-3', mainImages: true, locationPath: 'abc48.jpg'}],
              common: [{src: 'img-1', mainImages: false, locationPath: 'abc44.jpg'}, {src: 'img-4', mainImages: false, locationPath: 'abc49.jpg'}],
              variantItemSku: 'ABC-1234-1234'}],
          commonImages: [{src: 'img-1', mainImages: true, locationPath: 'abc45.jpg'}, {src: 'img-4', mainImages: false, locationPath: 'abc50.jpg'}],
          index: 0
        }
      },
      mocks: {
        $t: vi.fn(),
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {subSection: 'crop-photo'}
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    component.vm.previewImgIndex = 1
    component.vm.previewVariantImages = true
    expect(component.vm.updateMainImage()).toBeUndefined()
  })

  it('updateMainImage with mainImages false edit', () => {
    component = shallowMount(PhotoGalleryPopup, {
      propsData: {
        pageName: 'edit',
        originalMainImage: {mainImages: false, locationPath: 'newimg/new.jpg', src: 'img-2'},
        galleryPopupData: {
          isCommonGallery: false,
          variantImages: [
            {images: [{src: 'img-2', mainImages: true, locationPath: 'newimg/new.jpg'}, {src: 'img-3', mainImages: false, locationPath: 'newimg/new.jpg'}],
              common: [{src: 'img-1', mainImages: false, locationPath: 'abc51.jpg'}, {src: 'img-4', mainImages: false, locationPath: 'abc52.jpg'}],
              variantItemSku: 'ABC-1234-1234'},
            {images: [{src: 'img-2', mainImages: false, locationPath: 'newimg/new.jpg'}, {src: 'img-3', mainImages: true, locationPath: 'newimg/new.jpg'}],
              common: [{src: 'img-1', mainImages: false, locationPath: 'newimg/new.jpg'}, {src: 'img-4', mainImages: false, locationPath: 'newimg/new.jpg'}],
              variantItemSku: 'ABC-1234-1234'}],
          commonImages: [{src: 'img-1', mainImages: true, locationPath: 'abc53.jpg'}, {src: 'img-4', mainImages: false, locationPath: 'abc54.jpg'}],
          index: 0
        }
      },
      mocks: {
        $t: vi.fn(),
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {subSection: 'crop-photo'}
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    component.vm.previewImgIndex = 1
    component.vm.previewVariantImages = true
    expect(component.vm.updateMainImage()).toBeUndefined()
  })

  it('updateMainImage with mainImages false & isCommonGallery as true', () => {
    component = shallowMount(PhotoGalleryPopup, {
      propsData: {
        galleryPopupData: {
          isCommonGallery: true,
          variantImages: [
            {images: [{src: 'img-2', mainImages: false, locationPath: 'abc55.jpg'}, {src: 'img-3', mainImages: false, locationPath: 'abc60.jpg'}],
              common: [{src: 'img-1', mainImages: false, locationPath: 'abc56.jpg'}, {src: 'img-4', mainImages: true, locationPath: 'abc61.jpg'}],
              variantItemSku: 'ABC-1234-1234'},
            {images: [{src: 'img-2', mainImages: false, locationPath: 'abc57.jpg'}, {src: 'img-3', mainImages: false, locationPath: 'abc62.jpg'}],
              common: [{src: 'img-1', mainImages: true, locationPath: 'abc58.jpg'}, {src: 'img-4', mainImages: false, locationPath: 'abc63.jpg'}],
              variantItemSku: 'ABC-1234-1234'}],
          commonImages: [{src: 'img-1', mainImages: true, locationPath: 'abc59.jpg'}, {src: 'img-4', mainImages: false, locationPath: 'abc64.jpg'}],
          index: 0
        }
      },
      mocks: {
        $t: vi.fn(),
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {subSection: 'crop-photo'}
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    component.vm.previewImgIndex = 1
    component.vm.previewVariantImages = false
    component.vm.validator = [{mainImageChanged: true}]
    expect(component.vm.updateMainImage()).toBeUndefined()
  })
  it('toggleCropPhotoPopup', () => {
    commonActions.getDeviceType = vi.fn().mockReturnValue('Mweb')
    component.vm.isCropPhotoOpen = false
    component.vm.toggleCropPhotoPopup()
    expect(component.vm.isCropPhotoOpen).toBe(true)
  })

  it('toggleCropPhotoPopup', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['Mobileweb']
    })
    component.vm.isCropPhotoOpen = false
    component.vm.toggleCropPhotoPopup()
    expect(component.vm.isCropPhotoOpen).toBe(true)
  })

  it('toggleCropPhotoPopup', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['Mobileweb']
    })
    component.vm.isCropPhotoOpen = true
    const deletedImageObj = {
      name: 'img.jpg',
      mainImages: false,
      commonImage: true,
      reviewType: 'update',
      markForDelete: true, locationPath: 'abc66.jpg', src: 'asas'
    }
    component.vm.toggleCropPhotoPopup(deletedImageObj)
    expect(component.vm.isCropPhotoOpen).toBe(false)
  })

  it('toggleCropPhotoPopup', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['Web']
    })
    component.vm.isCropPhotoOpen = true
    component.vm.galleryPopupData.isCommonGallery = false
    const deletedImageObj = {
      name: 'img.jpg',
      mainImages: false,
      commonImage: true,
      reviewType: 'update',
      markForDelete: true, locationPath: 'abc67.jpg', src: 'abc'
    }
    component.vm.toggleCropPhotoPopup(deletedImageObj)
    expect(component.vm.isCropPhotoOpen).toBe(false)
  })

  it('toggleCropPhotoPopup', () => {
    component.vm.isCropPhotoOpen = true
    const deletedImageObj = {
      name: 'img.jpg',
      mainImages: false,
      commonImage: true,
      reviewType: 'update',
      markForDelete: true, locationPath: 'abc68.jpg', src: 'abc'
    }
    component.vm.previewImg = {
      src: ''
    }
    component.vm.toggleCropPhotoPopup(deletedImageObj, 'abc')
    expect(component.vm.isCropPhotoOpen).toBe(false)
  })

  it('deleteImage for mainImage true', () => {
    component = shallowMount(PhotoGalleryPopup, {
      propsData: {
        galleryPopupData: {
          isCommonGallery: false,
          variantImages: [{images: [{src: 'img-2', mainImages: true, locationPath: 'abc69.jpg'}, {src: 'img-3', mainImages: false, locationPath: 'abc73.jpg'}],
            common: [{src: 'img-1', mainImages: true, locationPath: 'abc70.jpg'}, {src: 'img-4', mainImages: false, locationPath: 'abc72.jpg'}]}],
          commonImages: [{src: 'img-1', mainImages: true, locationPath: 'abc71.jpg'}, {src: 'img-4', mainImages: false, locationPath: 'abc74.jpg'}],
          index: 0
        }
      },
      mocks: {
        $t: vi.fn(),
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {subSection: 'crop-photo'}
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    component.vm.previewImgIndex = 0
    component.vm.previewVariantImages = true
    component.vm.deleteImage()
    expect(component.vm.previewImgIndex).toEqual(0)
  })

  it('deleteImage for mainImage false', () => {
    component = shallowMount(PhotoGalleryPopup, {
      propsData: {
        galleryPopupData: {
          isCommonGallery: false,
          variantImages: [{images: [{src: 'img-2', mainImages: true, locationPath: 'abc81.jpg'}, {src: 'img-3', mainImages: false, locationPath: 'abc86.jpg'}],
            common: [{src: 'img-1', mainImages: true, locationPath: 'abc82.jpg'}, {src: 'img-4', mainImages: false, locationPath: 'abc84.jpg'}],
            variantItemSku: 'ABC-1234-1234'}],
          commonImages: [{src: 'img-1', mainImages: true, locationPath: 'abc83.jpg'}, {src: 'img-4', mainImages: false, locationPath: 'abc85.jpg'}],
          index: 0,
          variantItemSku: 'ABC-1234-1234'
        }
      },
      mocks: {
        $t: vi.fn(),
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {subSection: 'crop-photo'}
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    component.vm.previewImgIndex = 1
    component.vm.previewVariantImages = true
    component.vm.deleteImage()
    expect(component.vm.previewImgIndex).toEqual(0)
  })

  it('deleteImage for mainImage false and first img', () => {
    component = shallowMount(PhotoGalleryPopup, {
      propsData: {
        galleryPopupData: {
          isCommonGallery: false,
          variantImages: [{images: [{src: 'img-2', mainImages: false, locationPath: 'abc87.jpg'}, {src: 'img-3', mainImages: true, locationPath: 'abc89.jpg'}],
            common: [{src: 'img123', mainImages: true, locationPath: 'img123.jpg'}],
            variantItemSku: 'ABC-1234-1234'}],
          commonImages: [{src: 'img-1', mainImages: true, locationPath: 'abc88.jpg'}, {src: 'img-4', mainImages: false, locationPath: 'abc90.jpg'}],
          index: 0,
          variantItemSku: 'ABC-1234-1234'
        }
      },
      mocks: {
        $t: vi.fn(),
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {subSection: 'crop-photo'}
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    component.vm.previewImgIndex = 0
    component.vm.previewVariantImages = true
    component.vm.deleteImage()
    expect(component.vm.getCommonImages).toEqual([{src: 'img123', mainImages: false, locationPath: 'img123.jpg'}])
    expect(component.vm.previewImgIndex).toEqual(0)
  })

  it('getCommonImages flow2', () => {
    component = shallowMount(PhotoGalleryPopup, {
      propsData: {
        pageName: 'flow2',
        galleryPopupData: {
          isCommonGallery: true,
          variantImages: [{images: [{src: 'img-2', mainImages: false, locationPath: 'abc101.jpg'}, {src: 'img-3', mainImages: true, locationPath: 'abc102.jpg'}],
            common: '',
            variantItemSku: 'ABC-1234-1234'}],
          commonImages: [{mainImages: true, locationPath: 'abc103.jpg', src: 'abc'}, {mainImages: false, locationPath: 'abc104.jpg', src: 'abc'}],
          index: 0,
          variantItemSku: 'ABC-1234-1234'
        }
      },
      mocks: {
        $t: vi.fn(),
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {subSection: 'crop-photo'}
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    component.vm.previewImgIndex = 0
    component.vm.previewVariantImages = true
    expect(component.vm.getCommonImages).toEqual([{'mainImages': true, locationPath: 'abc103.jpg', src: 'abc'}, {'mainImages': false, locationPath: 'abc104.jpg', src: 'abc'}])
    expect(component.vm.previewImgIndex).toEqual(0)
  })

  it('toggleWatermarkPopup', () => {
    component.vm.toggleWatermarkPopup()
    expect(component.emitted('toggle-watermark-popup')).toBeTruthy()
  })

  it('init for imgArrDetails.variantImages empty', () => {
    component.vm.imgArrDetails.variantImages = []
    component.vm._props.galleryPopupData.isCommonGallery = false
    component.vm._props.pageName = 'edit'
    component.vm.init()
    expect(component.vm.imgArrDetails.variantImages).toEqual([{images: [], common: []}])
  })

  it('init for imgArrDetails.variantImages empty', () => {
    component.vm.imgArrDetails.variantImages = []
    component.vm._props.galleryPopupData.isCommonGallery = true
    component.vm._props.pageName = 'edit'
    component.vm.init()
    expect(component.vm.imgArrDetails.variantImages).toEqual([])
  })

  it('init else', () => {
    component.vm._props.pageName = 'flow1'
    component.vm._props.galleryPopupData.isCommonGallery = false
    component.vm.imgArrDetails = {
      variantImages: [{images: [], common: [{mainImages: false, locationPath: 'abe', src: 'abc'}, {mainImages: true, locationPath: 'bcd', src: 'abc'}], variantItemSku: 'ABC-1234-1234'}],
      index: 0,
      variantItemSku: 'ABC-1234-1234'
    }
    component.vm.previewImgIndex = 0
    expect(component.vm.separateImages()).toBeUndefined()
  })

  it('separateImages', () => {
    component.vm._props.pageName = 'flow1'
    component.vm.isL4Image = true
    component.vm.imgArrDetails = {
      variantImages: [{images: [{mainImages: false, locationPath: 'abc4', src: 'abc'}, {mainImages: true, locationPath: 'abcd3', src: 'abc'}], common: []}],
      index: 0,
      variantItemSku: 'ABC-1234-1234'
    }
    component.vm.previewImgIndex = 0
    expect(component.vm.separateImages()).toBeUndefined()
  })

  it('separateImages flow2', () => {
    component.vm._props.pageName = 'flow2'
    component.vm._props.galleryPopupData.isCommonGallery = false
    component.vm.imgArrDetails = {
      commonImages: [{mainImages: false, locationPath: 'abc5', src: 'abc'}, {mainImages: true, locationPath: 'abcd4', src: 'abc'}],
      variantImages: [{images: [], common: [], variantItemSku: 'ABC-1234-1234'}],
      index: 0
    }
    expect(component.vm.separateImages()).toBeUndefined()
  })

  it('getImageSrc else', () => {
    component.vm.pageName = 'flow1'
    component.vm._props.galleryPopupData.isCommonGallery = false
    component.vm.imgArrDetails = {
      variantImages: [{images: [{mainImages: false, src: 'abc7', locationPath: 'efv'}, {mainImages: true, src: 'abc8', locationPath: 'efi'}], common: [{mainImages: false, src: 'abc9', locationPath: 'efh'}, {mainImages: true, src: 'abc0', locationPath: 'efg'}], variantItemSku: 'ABC-1234-1234'}],
      index: 0
    }
    expect(component.vm.separateImages()).toBeUndefined()
  })

  it('saveImages', () => {
    component.vm.saveImages()
    expect(component.emitted('save-images')).toBeTruthy()
  })

  it('getVariantImages for empty', () => {
    component.vm.imgArrDetails.variantImages = [{images: ''}]
    expect(component.vm.getVariantImages).toEqual([])
  })

  it('removeOldMainImage for previewVariantImages false', () => {
    component.vm.previewVariantImages = false
    expect(component.vm.removeOldMainImage()).toBeUndefined()
  })

  it('removeOldMainImage for previewVariantImages false', () => {
    component.vm.previewVariantImages = false
    component.vm._props.pageName = 'edit'
    expect(component.vm.removeOldMainImage()).toBeUndefined()
  })

  it('isNeedRevision', () => {
    expect(component.vm.isNeedRevision('commonImage')).toBeTruthy()
  })

  it('deleteImage for mainImage false and pagaName is edit if', () => {
    component = shallowMount(PhotoGalleryPopup, {
      propsData: {
        pageName: 'edit',
        galleryPopupData: {
          isCommonGallery: true,
          variantImages: [{images: [{src: 'img-2', mainImages: true, locationPath: 'efv'}, {src: 'img-3', mainImages: false, locationPath: 'efv'}],
            common: [{src: 'img-1', mainImages: false, locationPath: 'efv'}, {src: 'img-4', mainImages: false, locationPath: 'efv'}],
            variantItemSku: 'ABC-1234-1234'}],
          commonImages: [{src: 'img-1', mainImages: false, locationPath: 'efv'}, {src: 'img-4', mainImages: false, locationPath: 'efv'}],
          index: 0
        }
      },
      mocks: {
        $t: vi.fn(),
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {subSection: 'crop-photo'}
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    component.vm._props.pageName = 'edit'
    component.vm.previewImgIndex = 0
    component.vm.previewVariantImages = false
    validationObj.commonImages.images = [{src: 'img-1', mainImages: false, locationPath: 'efv'}, {src: 'img-4', mainImages: false, locationPath: 'efv'}]
    component.vm.deleteImage()
    expect(component.vm.previewImgIndex).toEqual(0)
  })

  it('separateImages', () => {
    component = shallowMount(PhotoGalleryPopup, {
      propsData: {
        pageName: 'flow1',
        galleryPopupData: {
          isCommonGallery: false,
          variantImages: [{images: [],
            common: [{src: 'img-1', mainImages: false, locationPath: 'efv'}, {src: 'img-4', mainImages: false, locationPath: 'efv'}],
            variantItemSku: 'ABC-1234-1234'}],
          commonImages: [{src: 'img-1', mainImages: false, locationPath: 'efv'}, {src: 'img-4', mainImages: false, locationPath: 'efv'}],
          index: 0,
          variantItemSku: 'ABC-1234-1234'
        }
      },
      mocks: {
        $t: vi.fn(),
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {subSection: 'crop-photo'}
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    component.vm.isL4Image = true
    component.vm.imgArrDetails = {
      variantImages: [{images: [], common: [{mainImages: false, locationPath: 'abc11', src: 'img-2'}, {mainImages: true, locationPath: 'abcd1', src: 'img-2'}]}],
      index: 0
    }
    component.vm.previewImgIndex = 0
    expect(component.vm.separateImages()).toBeUndefined()
  })
  it('deleteImage for mainImage false and pagaName is edit if', () => {
    component = shallowMount(PhotoGalleryPopup, {
      propsData: {
        pageName: 'edit',
        galleryPopupData: {
          isCommonGallery: false,
          variantImages: [{images: [{src: 'img-2', mainImages: true, locationPath: 'abc11'}, {src: 'img-3', mainImages: false, locationPath: 'abc11'}],
            common: [{src: 'img-1', mainImages: false, locationPath: 'abc11'}, {src: 'img-4', mainImages: false, locationPath: 'abc11'}],
            variantItemSku: 'ABC-1234-1234'}],
          commonImages: [{src: 'img-1', mainImages: false, locationPath: 'abc11'}, {src: 'img-4', mainImages: false, locationPath: 'abc11'}],
          index: 0,
          variantItemSku: 'ABC-1234-1234'
        }
      },
      mocks: {
        $t: vi.fn(),
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {subSection: 'crop-photo'}
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    component.vm._props.pageName = 'edit'
    component.vm.previewImgIndex = 0
    component.vm.previewVariantImages = false
    validationObj['commonImages'] = [{
      images: [{src: 'img-1', mainImages: false, locationPath: 'abc11'}, {src: 'img-4', mainImages: false, locationPath: 'abc11'}]
    }]
    validationObj['productItems'] = [{
      Images: [{src: 'img-1', mainImages: false, locationPath: 'abc11'}, {src: 'img-4', mainImages: false, locationPath: 'abc11'}]
    }]
    component.vm.deleteImage()
    expect(component.vm.previewImgIndex).toEqual(0)
    component.vm.triggerAction('info')
    expect(component.vm.openPhotoGuidelinesTooltip).toBeTruthy()
    component.vm.triggerAction('back')
    expect(component.vm.isDlsDialogBoxOpen).toBeTruthy()
    component.vm.triggerAction('')
    expect(component.vm.triggerAction('')).toBeUndefined()
    component.vm.closeTooltip('')
    expect(component.vm.openPhotoGuidelinesTooltip).toBeFalsy()
    component.vm.closeDialogBox({type: 'confirm'})
    expect(component.emitted('close-photo-gallery-popup')).toBeTruthy()
    component.vm.closeDialogBox({type: 'cancel'})
    expect(component.vm.isDlsDialogBoxOpen).toBeFalsy()
  })
})
