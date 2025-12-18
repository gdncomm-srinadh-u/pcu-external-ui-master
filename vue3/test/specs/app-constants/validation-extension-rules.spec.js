
import { vitest, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'

import { useCommonStore } from '@vue3/store/module/common-store'

import { createTestingPinia } from '@pinia/testing'
import ValidationExtensionRules from '@vue3/app-constants/validation-extension-rules.js'

describe('ValidationExtensionRules', () => {
  beforeEach(() => {
    shallowMount(ValidationExtensionRules, {
      mocks: {
        $t: vi.fn()
      },
      global: {
        plugins: [
          createTestingPinia()
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('priceValueCheck', () => {
    let anyval = 10
    ValidationExtensionRules.priceValueCheck(anyval)
  })

  it('priceValueCheck', () => {
    let anyval = 2000
    ValidationExtensionRules.priceValueCheck(anyval)
  })

  it('measurementCheck', () => {
    let anyval = 2000
    ValidationExtensionRules.measurementCheck(anyval)
  })
  it('measurementCheck', () => {
    let anyval = 0
    ValidationExtensionRules.measurementCheck(anyval)
  })

  it('shippingWeightCheck', () => {
    let anyval = 60
    ValidationExtensionRules.shippingWeightCheck(anyval)
  })

  it('shippingWeightCheck', () => {
    let anyval = 40
    ValidationExtensionRules.shippingWeightCheck(anyval)
  })

  it('newProductNameCheck', () => {
    let anyval = '40,34,344'
    ValidationExtensionRules.newProductNameCheck(anyval)
  })

  it('newProductNameCheck', () => {
    let anyval = ''
    ValidationExtensionRules.newProductNameCheck(anyval)
  })

  it('isSelected', () => {
    ValidationExtensionRules.isSelected(true)
  })

  it('priceCheck', () => {
    let val = '122'
    ValidationExtensionRules.priceCheck(val)
  })

  it('priceCheck', () => {
    let val = 1222
    ValidationExtensionRules.priceCheck(val)
  })

  it('priceCheck', () => {
    let val = 1222
    const store = useCommonStore()
    store.minimumPrice = 1223
    expect(ValidationExtensionRules.priceCheck(val)).toBeFalsy()
  })

  it('isUploaded', () => {
    ValidationExtensionRules.isUploaded(true)
  })

  it('checkEditorLength', () => {
    let numVal = 0
    ValidationExtensionRules.checkEditorLength(numVal)
  })

  it('checkEditorLength', () => {
    let numVal = 340
    ValidationExtensionRules.checkEditorLength(numVal)
  })

  it('validUrl', () => {
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {
      'allowYoutubeShorts': true
    }
    let url = 'abc.com'
    expect(ValidationExtensionRules.validUrl(url)).toBeFalsy()
  })

  it('validUrl', () => {
    let url = ''
    expect(ValidationExtensionRules.validUrl(url)).toBeTruthy()
  })

  it('validUrl', () => {
    let url = 'abc'
    expect(ValidationExtensionRules.validUrl(url)).toBeFalsy()
  })
  it('isGreaterThanValue', () => {
    expect(ValidationExtensionRules.isGreaterThanValue(2, 3)).toBeTruthy()
  })
  it('isEmptyArray', () => {
    expect(ValidationExtensionRules.isEmptyArray([])).toBeFalsy()
    expect(ValidationExtensionRules.isEmptyArray(['1'])).toBeTruthy()
  })
})
