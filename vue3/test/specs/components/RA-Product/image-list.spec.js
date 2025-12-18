import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ImageList from '@vue3/components/RA-Product/js/image-list.js'
import { setActivePinia, createPinia } from 'pinia'
import { useCommonStore } from '@vue3/store/module/common-store'

describe('ImageList', () => {
  let component
  beforeEach(() => {
    setActivePinia(createPinia())
    component = shallowMount(ImageList, {
      propsData: {
        isUploadAllowed: false,
        imgArray: [],
        previewImages: true,
        isNeedCorrection: true
      },
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('data of ImageList object', () => {
    expect(typeof ImageList.data).toBe('function')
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
    const file = {
      identifier: 0,
      updateCount: 0,
      mainImages: false,
      originalImage: false
    }
    component.vm.uploadImageSuccess(file)
    expect(component.emitted('updload-img-success')).toBeTruthy()
  })

  it('uploadImageSuccess', () => {
    component.vm._props.imgArray = [{
      identifier: 'abcd*123',
      updateCount: 1
    }]
    const file = {
      identifier: 0,
      updateCount: 0,
      mainImages: false,
      originalImage: false
    }
    component.vm.uploadImageSuccess(file)
    expect(component.emitted('updload-img-success')).toBeTruthy()
  })

  it('uploadImageSuccess for duplicate image', () => {
    component.vm._props.imgArray = [{
      identifier: 'abcd*123',
      updateCount: 1
    }]
    const file = {
      identifier: 'abcd*123',
      updateCount: 1,
      mainImages: false,
      originalImage: false
    }
    component.vm.uploadImageSuccess(file)
    expect(component.emitted('updload-img-success')).toBeFalsy()
  })

  it('uploadImageSuccess for greater than 8 images', () => {
    component.vm._props.imgArray = [{
      identifier: 'abcd*1234',
      updateCount: 1
    }]
    component.vm._props.imgArray.length = 8
    const file = {
      identifier: 'abcd*123',
      updateCount: 1,
      mainImages: false,
      originalImage: false
    }
    component.vm.uploadImageSuccess(file)
    expect(component.emitted('updload-img-success')).toBeFalsy()
  })

  it('uploadImageFailure', () => {
    component.vm.uploadImageFailure(['error'])
    expect(component.emitted('upload-img-failure')).toBeTruthy()
  })

  it('updatePreviewImg for upload allowed', () => {
    component.vm._props.isUploadAllowed = true
    component.vm.updatePreviewImg(1)
    expect(component.emitted('update-preview-img')).toBeTruthy()
  })

  it('checkIsImageActive', () => {
    component.vm.selectedImgIndex = 0
    expect(component.vm.checkIsImageActive(1)).toBeTruthy()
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
    const component = shallowMount(ImageList, {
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
})
