import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import CropPhotoPopup from '@vue3/components/RA-Product/js/crop-photo-popup.js'

const src = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gIoSUNDX1BST0ZJTEUAAQEAAAIYAAAAAAQwAABtbnRyUkdCIFhZWiAAAAAAAAAAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAAHRyWFlaAAABZAAAABRnWFlaAAABeAAAABRiWFlaAAABjAAAABRyVFJDAAABoAAAAChnVFJDAAABoAAAAChiVFJDAAABoAAAACh3dHB0AAAByAAAABRjcHJ0AAAB3AAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAFgAAAAcAHMAUgBHAEI'
global.btoa = (str) => Buffer.from(str, 'binary').toString('base64');

describe('CropPhotoPopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(CropPhotoPopup, {
      mocks: {
        $t: vi.fn(),
        $router: {go: vi.fn()}
      },
      propsData: {
        imgArrDetails: [{
          name: 'abc,apple.jpg'
        }],
        previewImgIndex: 0
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('croppedImgResult if', () => {
    component.vm.$refs = {
      cropper: {
        getResult: () => {
          return {
            canvas: {
              toDataURL: () => {
                return 'cropImg'
              }
            }
          }
        }
      }
    }
    component.vm._props.previewImgIndex = 0
    component.vm._props.imgArrDetails = [{file: {type: 'webp'}}]
    component.vm.croppedImgResult({coordinates: {}, canvas: {toDataURL: ()=>{return 'cropImg'}}})
    expect(component.vm.cropImg).toEqual('cropImg')
  })

  it('croppedImgResult else', () => {
    component.vm.$refs = {
      cropper: {
        getResult: () => {
          return {
            canvas: {
              toDataURL: () => {
                return 'cropImg'
              }
            }
          }
        }
      }
    }
    component.vm._props.previewImgIndex = 0
    component.vm._props.imgArrDetails = [{src: 'abc.webp'}]
    component.vm.croppedImgResult({coordinates: {}, canvas: {toDataURL: ()=>{return 'cropImg'}}})
    expect(component.vm.cropImg).toEqual('cropImg')
  })

  it('croppedImgResult preserves original MIME type', () => {
    const mockType = 'image/webp'
    component.vm.imgArrDetails = [{src: 'data:image/webp;base64,UklGRiIAAABXRUJQVlA4ICwAAAAQAgCdASoEAAQAAVAfFiwA'}]
    component.vm.previewImgIndex = 0
    const toDataURL = vi.fn().mockReturnValue('data:image/webp;base64,...')
    component.vm.croppedImgResult({ canvas: { toDataURL } })
    expect(toDataURL).toHaveBeenCalledWith(mockType)
    expect(component.vm.cropImg.startsWith('data:image/webp')).toBe(true)
  })

  it('closeCropPopup', () => {
    component.vm.closeCropPopup()
    expect(component.emitted('close-crop-popup')).toBeTruthy()
  })
  it('saveImages if', () => {
    component.vm.$refs = {
      cropper: {
        getResult: () => {
          return {
            canvas: {
              toDataURL: () => {
                return src
              }
            }
          }
        }
      }
    }
    component.vm.cropImg = src
    component.vm.imgArrDetails = [{file: {type: 'webp'}, name: 'abc.webp', updateCount: 2}]
    component.vm.previewImgIndex = 0
    component.vm.saveImages()
    expect(component.emitted('close-crop-popup')).toBeTruthy()
  })

  it('saveImages else', () => {
    component.vm.$refs = {
      cropper: {
        getResult: () => {
          return {
            canvas: {
              toDataURL: () => {
                return src
              }
            }
          }
        }
      }
    }
    component.vm.cropImg = src
    component.vm.imgArrDetails = [{src: 'data:image/webp;base64,UklGRiIAAABXRUJQVlA4ICwAAAAQAgCdASoEAAQAAVAfFiwA', locationPath: 'hii'}]
    component.vm.previewImgIndex = 0
    component.vm.saveImages()
    expect(component.emitted('close-crop-popup')).toBeTruthy()
  })

  it('saveImages for locationPath', () => {
    component.vm.$refs = {
      cropper: {
        getResult: () => {
          return {
            canvas: {
              toDataURL: () => {
                return src
              }
            }
          }
        }
      }
    }
    component.vm._props.imgArrDetails = [{
      name: null,
      locationPath: 'file/abcd.jpg',
      updateCount: 1
    }]
    component.vm.cropImg = src
    component.vm.imgArrDetails = [{src: 'data:image/webp;base64,UklGRiIAAABXRUJQVlA4ICwAAAAQAgCdASoEAAQAAVAfFiwA'}]
    component.vm.previewImgIndex = 0
    component.vm.saveImages()
    expect(component.emitted('close-crop-popup')).toBeTruthy()
  })

  it('saveImages for locationPath with 0 update count', () => {
    component.vm.$refs = {
      cropper: {
        getResult: () => {
          return {
            canvas: {
              toDataURL: () => {
                return src
              }
            }
          }
        }
      }
    }
    component.vm._props.imgArrDetails = [{
      name: null,
      locationPath: 'file/abcd.jpg',
      updateCount: 0
    }]
    component.vm._props.previewImgIndex = 0
    component.vm.cropImg = src
    component.vm.imgArrDetails = [{src: 'data:image/webp;base64,UklGRiIAAABXRUJQVlA4ICwAAAAQAgCdASoEAAQAAVAfFiwA'}]
    component.vm.previewImgIndex = 0
    component.vm.saveImages()
    expect(component.emitted('close-crop-popup')).toBeTruthy()
  })

  it('saveImages for empty filename', () => {
    component.vm.$refs = {
      cropper: {
        getResult: () => {
          return {
            canvas: {
              toDataURL: () => {
                return src
              }
            }
          }
        }
      }
    }
    component.vm._props.imgArrDetails = [{
      name: null,
      locationPath: '',
      updateCount: 1
    }]
    component.vm.cropImg = src
    component.vm.imgArrDetails = [{src: 'data:image/webp;base64,UklGRiIAAABXRUJQVlA4ICwAAAAQAgCdASoEAAQAAVAfFiwA'}]
    component.vm.previewImgIndex = 0
    component.vm.saveImages()
    expect(component.emitted('close-crop-popup')).toBeTruthy()
  })

  it('saveImages for locationPath', () => {
    component.vm.$refs = {
      cropper: {
        getCroppedCanvas: () => {
          return {
            toDataURL: () => {
              return src
            }
          }
        }
      }
    }
    component.vm._props.imgArrDetails = [{
      name: null,
      locationPath: null,
      updateCount: 1
    }]
    component.vm.removeOriginalImageAfterCrop(0)
    expect(component.emitted('close-crop-popup')).toBeUndefined()
  })
})
