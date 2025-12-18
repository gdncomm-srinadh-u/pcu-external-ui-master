import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import addBrand from '@vue3/components/RA-Product/js/add-brand.js'
import brandObj from '@vue3/app-constants/brand-data'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import commonActions from '@vue3/utils/common-actions'
import {useCommonStore} from '@vue3/store/module/common-store'

setActivePinia(createPinia())

global.window.dataLayer = []

brandObj.value = 'samsung'
const readAsDataURL = vi.fn()
const dummyFileReader = {readAsDataURL}
window.FileReader = vi.fn(() => dummyFileReader)
vi.mock('@vue3/api/flow1-api-service', () => {
  return {
    default: {
      getBrandAvailability: vi.fn((brand, success, errorHandler) => {
        success({
          body: {
            'success': true
          }
        })
        errorHandler({body: {errorMessage: 'some Error'}})
      }),
      createBrandRequest: vi.fn((success, errorHandler) => {
        success({
          body: {
            'success': true
          }
        })
      })
    }
  }
})
const userDetails = {
  mode: {
    code: 'TOQ-15120'
  }
}
useCommonStore().mutateUserDetails(userDetails)

describe('addBrand', () => {
  let event = {
    currentTarget: {
      files: [{
        lastModified: 1562048513578,
        lastModifiedDate: {},
        name: "200px-Po_from_DreamWorks_Animation's_Kung_Fu_Panda.png",
        size: 72097,
        type: 'image/png',
        webkitRelativePath: ''
      }]
    }
  }
  event.currentTarget.files[0] = new Blob([event.currentTarget.files[0]], {type: 'text/plain'})
  let component
  beforeEach(() => {
    component = shallowMount(addBrand, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      mocks: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('showBrandListPopUp', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['MTAAndroid']
    })
    expect(component.vm.showBrandListPopUp()).toBeUndefined()
  })

  it('showBrandListPopUp', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['Web']
    })
    expect(component.vm.showBrandListPopUp()).toBeUndefined()
  })

  it('updateBrandImages', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['MTAAndroid']
    })
    const file = new Blob(['abc'], { type: 'image/png', name: 'abc' })
    expect(component.vm.updateBrandImages({file}, 'brandLogoPath', 0, 0, 1000000, 'replacedLogoImageFlag')).toBeUndefined()
  })

  it('updateBrandImages', () => {
    const file = new Blob(['abc'], { type: 'image/png', name: 'abc' })
    expect(component.vm.updateBrandImages({file}, 'profileBannerPath', 1125, 342, 1000000, 'replacedProfileBannerImageFlag')).toBeUndefined()
  })

  it('updateBrandImages', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['Web']
    })
    const file = new Blob(['abc'], { type: 'image/png', name: 'abc' })
    expect(component.vm.updateBrandImages({file}, '', 1125, 342, 1000000, 'replacedProfileBannerImageFlag')).toBeUndefined()
  })
  it('brandImageFailure', () => {
    expect(component.vm.brandImageFailure(['Min. dimension: 600x600 pixels'])).toBeUndefined()
  })
  it('deleteImages', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['MTAAndroid']
    })
    commonActions.getDeviceType = vi.fn().mockReturnValue('MTAAndroid')
    expect(component.vm.deleteImages('brandLogo')).toBeUndefined()
  })

  it('deleteImages', () => {
    expect(component.vm.deleteImages('brandBanner')).toBeUndefined()
  })

  it('deleteImages', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['Web']
    })
    commonActions.getDeviceType = vi.fn().mockReturnValue('Web')
    expect(component.vm.deleteImages('')).toBeUndefined()
  })

  it('checkBrandAvailabilty', () => {
    component.vm.addBrand.brandName = 'apple'
    expect(component.vm.checkBrandAvailabilty()).toBeUndefined()
  })

  it('checkBrandAvailabilty', () => {
    component.vm.addBrand.brandName = ''
    expect(component.vm.checkBrandAvailabilty()).toBeUndefined()
  })

  it('requestNewBrand', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['MTAAndroid']
    })
    expect(component.vm.requestNewBrand()).toBeUndefined()
  })
  it('requestNewBrand', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['Web']
    })
    expect(component.vm.requestNewBrand()).toBeUndefined()
  })
  it('requestNewBrand', () => {
    commonActions.getDeviceType = vi.fn().mockReturnValue('Mweb')
    expect(component.vm.requestNewBrand()).toBeUndefined()
  })
  it('callOnBrandRequestSuccess failure', () => {
    const response = {
      body: {
        success: false
      }
    }
    navigator.__defineGetter__('userAgent', function () {
      return ['MTAAndroid']
    })
    expect(component.vm.callOnBrandRequestSuccess(response)).toBeUndefined()
  })
  it('callOnBrandRequestSuccess failure', () => {
    const response = {
      body: {
        success: false
      }
    }
    navigator.__defineGetter__('userAgent', function () {
      return ['Web']
    })
    expect(component.vm.callOnBrandRequestSuccess(response)).toBeUndefined()
  })
  it('updateBrandName', () => {
    brandObj.value = 'samsung'
    component.vm.addBrand.brandName = 'apple'
    expect(component.vm.updateBrandName()).toBeUndefined()
  })

  it('fieldValidation', () => {
    component.vm.addBrand = {
      brandDescription: 'test'
    }
    expect(component.vm.fieldValidation('description')).toBeUndefined()
  })

  it('fieldValidation', () => {
    component.vm.addBrand = {
      brandDescription: ''
    }
    expect(component.vm.fieldValidation('description')).toBeUndefined()
  })

  it('fieldValidation', () => {
    component.vm.addBrand = {
      brandDescription: ''
    }
    expect(component.vm.fieldValidation('asfg')).toBeUndefined()
  })

  it('fieldValidation', () => {
    component.vm.addBrand = {
      brandDescription: ''
    }
    component.vm.brandBefore = 'apple'
    component.vm.addBrand.brandName = 'apple'
    expect(component.vm.fieldValidation('asfg')).toBeUndefined()
  })

  it('checkForSpecialChar', () => {
    let evt = '--Fashion'
    component.vm.checkForSpecialChar(evt)
    expect(component.vm.addBrand.brandName).toEqual('Fashion')
  })

  it('checkForSpecialChar', () => {
    let evt = '9Fashion'
    component.vm.checkForSpecialChar(evt)
    expect(component.vm.addBrand.brandName).toEqual('9Fashion')
  })

  it('checkForSpecialChar', () => {
    let evt = '-----'
    component.vm.checkForSpecialChar(evt)
    expect(component.vm.addBrand.brandName).toEqual('')
  })

  it('validateBrandName', () => {
    component.vm.addBrand = {
      brandName: 'é'
    }
    component.vm.validateBrandName()
    expect(component.vm.addBrand.brandName).toEqual('é')
  })
  it('closeDialogBox', () => {
    expect(component.vm.closeDialogBox()).toBeUndefined()
  })
  it('closeChangeDeleteImage', () => {
    component.vm.closeChangeDeleteImage()
    expect(component.vm.showChangeReplaceImage).toBeFalsy()
  })
  it('goToPreviousPage', () => {
    expect(component.vm.goToPreviousPage()).toBeUndefined()
  })
  it('toggleBrandListMobile', () => {
    expect(component.vm.toggleBrandListMobile()).toBeUndefined()
  })
  it('toggleChangeDeleteImage if', () => {
    expect(component.vm.toggleChangeDeleteImage({key: 'replaceKey', flag: 'replaceFlag'})).toBeUndefined()
  })
  it('toggleChangeDeleteImage else', () => {
    expect(component.vm.toggleChangeDeleteImage()).toBeUndefined()
  })
  it('getNameErrorMessage must be filled', () => {
    component.vm.addBrand = {brandName: ''}
    component.vm.getNameErrorMessage()
  })
  it('getNameErrorMessage brandAvailability', () => {
    component.vm.brandAvailability = false
    component.vm.getNameErrorMessage()
  })
  it('getNameErrorMessage invalid-char-found', () => {
    component.vm.addBrand = {brandName: 'apple'}
    component.vm.isInvalidBrandName = true
    component.vm.getNameErrorMessage()
  })
  it('getNameErrorMessage brandAvailability', () => {
    component.vm.brandAvailability = true
    component.vm.isInvalidBrandName = false
    component.vm.getNameErrorMessage()
  })
})
