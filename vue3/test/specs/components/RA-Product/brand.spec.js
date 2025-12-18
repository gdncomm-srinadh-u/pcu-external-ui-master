import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import brand from '@vue3/components/RA-Product/js/brand.js'
import brandObj from '@vue3/app-constants/brand-data'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import validationObj from '@vue3/app-constants/validation-object'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import addNewProdMock from '@vue3/api-mock/add-new-product-mock'
import commonActions from '@vue3/utils/common-actions.js'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import productFieldTracker from '@vue3/utils/product-field-tracker.js'
import validationService from '@vue3/utils/validation-service'
import calculateProductScoring from '@vue3/utils/product-scoring/calculate-product-score-service'

vi.mock('@vue3/utils/product-field-tracker.js', () => ({
  default: {
    trackFieldBlur: vi.fn()
  }
}))

setActivePinia(createPinia())

const prodScoreRules = global.matchApiMockPath('/backend/product-external/api/products/product-score-rules', addNewProdMock).value
useCommonStore().mutateProductScoringRules( prodScoreRules)
productScoringRules.productScoringConsideredRules = productScoringRules.globalProductScoringObj
productScoringRules.totalProductScore = 100

global.window.dataLayer = []
flow1Store().mutateProductInfoValidation(validationObj.productInfo)
flow1Store().mutateUndoOption({show: false, clicked: true})

vi.mock('@vue3/api/flow1-api-service', () => {
  return {
    default: {
      getBrandsuggestions: vi.fn((params, success, errorHandler) => {
        success({
          body: {
            content: [{
              'brandApprovalStatus': 'APPROVED',
              'id': '2c910a8e59a57d4d0159a683f2590005',
              'predefinedAllowedAttributeCode': 'BRD-00036',
              'sequence': null,
              'value': 'apple',
              'protectedBrand': true
            }, {
              'brandApprovalStatus': 'APPROVED',
              'id': '2c910a8e59a57d4d0159a683f2590005',
              'predefinedAllowedAttributeCode': 'BRD-00038',
              'sequence': null,
              'value': 'samsung',
              'protectedBrand': false
            }],
            metadata: {
              totalItems: 2
            },
            success: true
          }
        })
      }),
      getBrandStatus: vi.fn((brandCode, success, errorHandler) => {
        success({
          body: {
            success: true,
            value: {
              authorised: true
            }
          }
        })
        errorHandler({body: {'success': false}})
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

describe('brand', () => {
  let component
  const createComponent = (propsData = {}) => {
    return shallowMount(brand, {
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {section: 'request-brand'}
        }
      },
      propsData: {
        selectedBrandFromMobile: 'Apple',
        ...propsData
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n
    })
  }
  beforeEach(() => {
    component = createComponent()
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('getBrandSuggestions', () => {
    let event = {
      keyCode: 219
    }
    expect(component.vm.getBrandSuggestions(event)).toBeUndefined()
  })

  it('getBrandSuggestions', () => {
    let event = {
      keyCode: 16
    }
    component.vm.validator.value = 'apple'
    expect(component.vm.getBrandSuggestions(event)).toBeUndefined()
  })

  it('hideAddBrandPopUp mobileWeb', () => {
    expect(component.vm.hideAddBrandPopUp()).toBeUndefined()
  })
  it('hideAddBrandPopUp', () => {
    brandObj.newBrandRequest = true
    expect(component.vm.hideAddBrandPopUp()).toBeUndefined()
  })

  it('showBrandComponent MTAAndroid', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['MTAAndroid']
    })
    expect(component.vm.showBrandComponent()).toBeUndefined()
  })
  it('showBrandComponent MTAAndroid', () => {
    commonActions.getDeviceType = vi.fn().mockReturnValue('Mweb')
    expect(component.vm.showBrandComponent()).toBeUndefined()
  })
  it('showBrandComponent Web', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['Web']
    })
    expect(component.vm.showBrandComponent()).toBeUndefined()
  })
  it('selectBrand', () => {
    productScoringRules.productScoringConsideredRules['PRODUCT_TITLE_RULE'].fields = {
      productName: 'Long Dress',
      Brand: 'Long Dress'
    }
    expect(component.vm.selectBrand({name: 'apple', protectedBrand: false, isValidBrand: false})).toBeUndefined()
  })

  it('selectBrand', () => {
    component.vm._props.pageName = 'edit'
    expect(component.vm.selectBrand('')).toBeUndefined()
  })

  it('selectBrand should call tracker when pageName is flow1', () => {
    vi.clearAllMocks()
    component.vm._props.pageName = 'flow1'
    useCommonStore().pagesNames = 'flow1'
    component.vm.selectBrand({name: 'Apple', value: 'Apple Brand', protectedBrand: false, isValidBrand: true})
    expect(productFieldTracker.trackFieldBlur).toHaveBeenCalledWith('brand', 'Apple Brand')
  })

  it('selectBrand', () => {
    productScoringRules.productScoringConsideredRules['PRODUCT_TITLE_RULE'].fields = {
      productName: 'Long Dress',
      Brand: 'Long Dress'
    }
    const component = shallowMount(brand, {
      mocks: {
        $router: {go: vi.fn(), resolve: vi.fn()},
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {productName: 'apple'},
          params: {
            productSku: ''
          }
        }
      },
      propsData: {
        selectedBrandFromMobile: ''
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
    expect(component.vm.selectBrand({name: 'apple', protectedBrand: true, isValidBrand: false})).toBeUndefined()
  })
  it('getSuggestedBrandValue', () => {
    component.vm.getSuggestedBrandValue('app', 'apple')
  })

  it('getSuggestedBrandValue', () => {
    component.vm.getSuggestedBrandValue('app', '')
  })

  it('generateBrandValidator', () => {
    flow1Store().mutateProductInfoValidation(JSON.parse(JSON.stringify(validationObj['productInfo'])))
    expect(component.vm.generateBrandValidator()).toBeUndefined()
  })

  it('hideBrandSuggestions', () => {
    expect(component.vm.hideBrandSuggestions()).toBeUndefined()
  })

  it('on keyboard Arrow Up', () => {
    component.vm.$refs = {
      containerOptions: [{
        $refs: {
          listItem: {
            clientHeight: 0
          }
        }
      }],
      scrollContainer: {
        $refs: {
          blulist: {
            scrollTop: 0
          }
        }
      }
    }
    component.vm.currentItem = 1
    expect(component.vm.onArrowUp()).toBeUndefined()
  })
  it('on keyboard Arrow Up', () => {
    component.vm.$refs = {
      containerOptions: [{
        $refs: {
          listItem: {
            clientHeight: 0
          }
        }
      }],
      scrollContainer: {
        $refs: {
          blulist: {
            scrollTop: 0
          }
        }
      }
    }
    component.vm.currentItem = -1
    expect(component.vm.onArrowUp()).toBeUndefined()
  })
  it('on keyboard Arrow Down', () => {
    component.vm.$refs = {
      containerOptions: [{
        $refs: {
          listItem: {
            clientHeight: 100
          }
        }
      }, {
        $refs: {
          listItem: {
            clientHeight: 200
          }
        }
      }, {
        $refs: {
          listItem: {
            clientHeight: 300
          }
        }
      }],
      scrollContainer: {
        $refs: {
          blulist: {
            scrollTop: 0
          }
        }
      }
    }
    component.vm.brandSuggestions = ['brandA', 'brandB', 'brandC']
    component.vm.currentItem = 1
    expect(component.vm.onArrowDown()).toBeUndefined()
  })
  it('on keyboard Arrow Down', () => {
    component.vm.$refs = {
      containerOptions: [{
        $refs: {
          listItem: {
            clientHeight: 100
          }
        }
      }, {
        $refs: {
          listItem: {
            clientHeight: 200
          }
        }
      }, {
        $refs: {
          listItem: {
            clientHeight: 300
          }
        }
      }],
      scrollContainer: {
        $refs: {
          blulist: {
            scrollTop: 0
          }
        }
      }
    }
    component.vm.brandSuggestions = ['brandA', 'brandB', 'brandC']
    component.vm.currentItem = 3
    expect(component.vm.onArrowDown()).toBeUndefined()
  })

  it('on keyboard enter', () => {
    component.vm.brandSuggestions = ['brandA', 'brandB', 'brandC']
    component.vm.currentItem = 1
    expect(component.vm.onEnter()).toBeUndefined()
  })

  it('on keyboard enter without suggesstions', () => {
    component.vm.brandSuggestions = []
    component.vm.currentItem = 1
    expect(component.vm.onEnter()).toBeUndefined()
  })

  it('on clear selection', () => {
    expect(component.vm.clearSelection()).toBeUndefined()
  })

  it('brandValidation with out brand value', () => {
    component.vm.brandValidation(null)
    expect(component.vm.validator.isSelected).toBe(false)
  })

  it('brandValidation with brand value', () => {
    component.vm.brandValidation('apple')
    expect(component.vm.validator.isSelected).toBe(false)
  })
  it('notAllowedKeys if', () => {
    let event = {
      keyCode: 219
    }
    expect(component.vm.notAllowedKeys(event)).toBeUndefined()
  })
  it('notAllowedKeys else', () => {
    let event = {
      keyCode: 13
    }
    expect(component.vm.notAllowedKeys(event)).toBeUndefined()
  })
  it('getUndoOptionState false', () => {
    flow1Store().mutateUndoOption({show: false, clicked: false})
  })
  it('getUndoOptionState true', () => {
    flow1Store().mutateUndoOption({show: true, clicked: true})
  })
  it('callAfterCreatingNewBrand MTAAndroid', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['MTAAndroid']
    })
    vi.useFakeTimers()
    component.vm.callAfterCreatingNewBrand()
    vi.runAllTimers()
    useCommonStore().showTextLoader = false
    expect(useCommonStore().showTextLoader).toBe(false)
  })
  it('callAfterCreatingNewBrand Web', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['Web']
    })
    vi.useFakeTimers()
    component.vm.callAfterCreatingNewBrand()
    vi.runAllTimers()
    useCommonStore().showTextLoader = false
    expect(useCommonStore().showTextLoader).toBe(false)
  })
  it('showAddBrandButton', () => {
    component.vm.brandSuggestions = [{
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00036',
      'sequence': null,
      'value': 'apple'
    }, {
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00038',
      'sequence': null,
      'value': 'samsung'
    }, {
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00036',
      'sequence': null,
      'value': 'apple'
    }, {
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00038',
      'sequence': null,
      'value': 'samsung'
    }, {
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00036',
      'sequence': null,
      'value': 'apple'
    }, {
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00038',
      'sequence': null,
      'value': 'samsung'
    }]
    expect(component.vm.showAddBrandButton('samsung')).toBe(true)
  })

  it('showAddBrandButton', () => {
    component.vm.brandSuggestions = [{
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00036',
      'sequence': null,
      'value': 'apple'
    }]
    expect(component.vm.showAddBrandButton('samsung')).toBe(false)
  })
  it('showAddBrandButton', () => {
    component.vm.brandSuggestions = [{
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00036',
      'sequence': null,
      'value': 'Motorola'
    }]
    expect(component.vm.showAddBrandButton('apple')).toBe(false)
  })
  it('showAddBrandButton', () => {
    component.vm.brandSuggestions = []
    expect(component.vm.showAddBrandButton('samsung')).toBe(false)
  })

  it('getCurrentLang', () => {
    expect(component.vm.getCurrentLang).toEqual('id')
  })
  it('getBrandStatusSuccess for flase brand', () => {
    component.vm.brandSuggestions = [{
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00036',
      'sequence': null,
      'value': 'apple',
      'protectedBrand': false
    }, {
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00038',
      'sequence': null,
      'value': 'samsung',
      'protectedBrand': false
    }]
    component.vm.getBrandStatusSuccess({value: {authorised: false}}, 'AP-12344')
    expect(component.vm.brandSuggestions[0]['isValidBrand']).toBeUndefined()
  })
  it('getBrandStatusSuccess without response', () => {
    component.vm.brandSuggestions = [{
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00036',
      'sequence': null,
      'value': 'apple',
      'protectedBrand': true
    }, {
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00038',
      'sequence': null,
      'value': 'samsung',
      'protectedBrand': false
    }]
    component.vm.getBrandStatusSuccess(null, 'BRD-00036')
    expect(component.vm.brandSuggestions[0]['isValidBrand']).toBeUndefined()
  })
  it('getBrandStatusSuccess without value', () => {
    component.vm.brandSuggestions = [{
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00036',
      'sequence': null,
      'value': 'apple',
      'protectedBrand': false
    }, {
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00038',
      'sequence': null,
      'value': 'samsung',
      'protectedBrand': false
    }]
    component.vm.getBrandStatusSuccess({value: {}}, 'AP-12344')
    expect(component.vm.brandSuggestions[0]['isValidBrand']).toBeUndefined()
  })
  it('getBrandStatusSuccess for true brand', () => {
    component.vm.brandSuggestions = [{
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00036',
      'sequence': null,
      'value': 'apple',
      'protectedBrand': false
    }, {
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00038',
      'sequence': null,
      'value': 'samsung',
      'protectedBrand': false
    }]
    component.vm.getBrandStatusSuccess({value: {authorised: true}}, 'AP-12344')
    expect(component.vm.brandSuggestions[0]['isValidBrand']).toBeFalsy()
  })
  it('getBrandStatusSuccess for true brand and authorised brand', () => {
    component.vm.brandSuggestions = [{
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00036',
      'sequence': null,
      'value': 'apple',
      'protectedBrand': true
    }, {
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00038',
      'sequence': null,
      'value': 'samsung',
      'protectedBrand': false
    }]
    component.vm.getBrandStatusSuccess({value: {authorised: true}}, 'BRD-00036')
    expect(component.vm.brandSuggestions[0]['isValidBrand']).toBeTruthy()
  })
  it('getBrandStatusSuccess for true brand and authorised brand for false', () => {
    component.vm.brandSuggestions = [{
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00036',
      'sequence': null,
      'value': 'apple',
      'protectedBrand': true
    }, {
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00038',
      'sequence': null,
      'value': 'samsung',
      'protectedBrand': false
    }]
    component.vm.getBrandStatusSuccess({value: {authorised: false}}, 'BRD-00036')
    expect(component.vm.brandSuggestions[0]['isValidBrand']).toBeFalsy()
  })
  it('callOnBrandSuggestionsSuccess', () => {
    component.vm.callOnBrandSuggestionsSuccess({content: [{
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00036',
      'sequence': null,
      'value': 'apple',
      'protectedBrand': false
    }, {
      'brandApprovalStatus': 'APPROVED',
      'id': '2c910a8e59a57d4d0159a683f2590005',
      'predefinedAllowedAttributeCode': 'BRD-00038',
      'sequence': null,
      'value': 'samsung',
      'protectedBrand': false
    }],
    metadata: {
      totalItems: 1
    }}, 'BRD-00036')
    expect(component.vm.currentItem).toBe(-1)
  })
  it('requestBrandSuccess', () => {
    expect(component.vm.requestBrandSuccess()).toBeUndefined()
  })
  it('closeRequestBrandMobile', () => {
    const component = shallowMount(brand, {
      mocks: {
        $router: {go: vi.fn(), resolve: vi.fn()},
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {productName: 'apple'},
          params: {
            productSku: ''
          }
        }
      },
      propsData: {
        selectedBrandFromMobile: ''
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n
    })
    expect(component.vm.closeRequestBrandMobile()).toBeUndefined()
  })
  it('reDirectToBrandAuthDetail', () => {
    const component = shallowMount(brand, {
      mocks: {
        $router: { go: vi.fn(),
          resolve: function () {
          return { href: 'someurl' }
          }
        },
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: { productName: 'apple' },
          params: {
            productSku: ''
          }
        }
      },
      propsData: {
        selectedBrandFromMobile: ''
      },
      i18n
    })
    expect(component.vm.reDirectToBrandAuthDetail()).toBeUndefined()
  })
  it('isBrandDisable', () => {
    component.vm._props.pageName = 'flow1'
    expect(component.vm.isBrandDisable).toBeFalsy()
  })
  it('isBrandDisable', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.orderStatus = true
    expect(component.vm.isBrandDisable).toBeTruthy()
  })
  it('isBrandDisable', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.orderStatus = false
    const featureSwitchData = {
      brandAndCategoryEditFromExternalEnabled: false
    }
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    expect(component.vm.isBrandDisable).toBeTruthy()
  })
  it('isBrandValid should return true when all conditions are true', () => {
    const pinia = createTestingPinia({ stubActions: false })
    setActivePinia(pinia)
    useCommonStore().mutateFeatureSwitchData({ brandAndCategoryEditFromExternalEnabled: true })
    const component = shallowMount(brand, {
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {section: 'request-brand'}
        }
      },
      propsData: {
        selectedBrandFromMobile: 'Apple',
        isBrandNeedRevision: true,
        isBrandRevised: false
      },
      global: {
        plugins: [pinia]
      },
      i18n
    })
    expect(component.vm.isBrandValid).toBe(true)
  })
  it('isBrandValid should return false when isBrandNeedRevision is false', () => {
    const pinia = createTestingPinia({ stubActions: false })
    setActivePinia(pinia)
    useCommonStore().mutateFeatureSwitchData({ brandAndCategoryEditFromExternalEnabled: true })
    const component = shallowMount(brand, {
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {section: 'request-brand'}
        }
      },
      propsData: {
        selectedBrandFromMobile: 'Apple',
        isBrandNeedRevision: false,
        isBrandRevised: false
      },
      global: {
        plugins: [pinia]
      },
      i18n
    })
    expect(component.vm.isBrandValid).toBeFalsy()
  })
  it('isBrandValid should return false when isBrandRevised is true', () => {
    const pinia = createTestingPinia({ stubActions: false })
    setActivePinia(pinia)
    useCommonStore().mutateFeatureSwitchData({ brandAndCategoryEditFromExternalEnabled: true })
    const component = shallowMount(brand, {
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {section: 'request-brand'}
        }
      },
      propsData: {
        selectedBrandFromMobile: 'Apple',
        isBrandNeedRevision: true,
        isBrandRevised: true
      },
      global: {
        plugins: [pinia]
      },
      i18n
    })
    expect(component.vm.isBrandValid).toBeFalsy()
  })
  it('isBrandValid should return false when brandAndCategoryEditFromExternalEnabled is false', () => {
    const pinia = createTestingPinia({ stubActions: false })
    setActivePinia(pinia)
    useCommonStore().mutateFeatureSwitchData({ brandAndCategoryEditFromExternalEnabled: false })
    const component = shallowMount(brand, {
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {section: 'request-brand'}
        }
      },
      propsData: {
        selectedBrandFromMobile: 'Apple',
        isBrandNeedRevision: true,
        isBrandRevised: false
      },
      global: {
        plugins: [pinia]
      },
      i18n
    })
    expect(component.vm.isBrandValid).toBeFalsy()
  })
  it('isBrandValid should return false when getFeatureSwitchData is undefined', () => {
    const pinia = createTestingPinia({ stubActions: false })
    setActivePinia(pinia)
    useCommonStore().mutateFeatureSwitchData({})
    const component = shallowMount(brand, {
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {section: 'request-brand'}
        }
      },
      propsData: {
        selectedBrandFromMobile: 'Apple',
        isBrandNeedRevision: true,
        isBrandRevised: false
      },
      global: {
        plugins: [pinia]
      },
      i18n
    })
    expect(component.vm.isBrandValid).toBeFalsy()
  })
  it('isBrandValid should return false when all conditions are false', () => {
    const pinia = createTestingPinia({ stubActions: false })
    setActivePinia(pinia)
    useCommonStore().mutateFeatureSwitchData({ brandAndCategoryEditFromExternalEnabled: false })
    const component = shallowMount(brand, {
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {section: 'request-brand'}
        }
      },
      propsData: {
        selectedBrandFromMobile: 'Apple',
        isBrandNeedRevision: false,
        isBrandRevised: true
      },
      global: {
        plugins: [pinia]
      },
      i18n
    })
    expect(component.vm.isBrandValid).toBeFalsy()
  })
  it('validateData should emit brand-updated when isBrandNeedRevision is true', () => {
    const pinia = createTestingPinia({ stubActions: false })
    setActivePinia(pinia)
    useCommonStore().mutateFeatureSwitchData({ brandAndCategoryEditFromExternalEnabled: true })
    const component = shallowMount(brand, {
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {section: 'request-brand'}
        }
      },
      propsData: {
        selectedBrandFromMobile: 'Apple',
        isBrandNeedRevision: true
      },
      global: {
        plugins: [pinia]
      },
      i18n
    })
    const emitSpy = vi.spyOn(component.vm, '$emit')
    component.vm.validator = {
      value: 'Apple',
      isSelected: true,
      isValid: true
    }
    validationService.validateFieldData = vi.fn().mockReturnValue({ isValid: true })
    calculateProductScoring.generateProductScore = vi.fn()
    component.vm.validateData()
    expect(emitSpy).toHaveBeenCalledWith('brand-updated')
    expect(validationService.validateFieldData).toHaveBeenCalledWith('brand', 'Apple', 'isEmpty')
    expect(calculateProductScoring.generateProductScore).toHaveBeenCalledWith('brand', 'Apple')
  })
  it('validateData should not emit brand-updated when isBrandNeedRevision is false', () => {
    const pinia = createTestingPinia({ stubActions: false })
    setActivePinia(pinia)
    useCommonStore().mutateFeatureSwitchData({ brandAndCategoryEditFromExternalEnabled: true })
    const component = shallowMount(brand, {
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {section: 'request-brand'}
        }
      },
      propsData: {
        selectedBrandFromMobile: 'Apple',
        isBrandNeedRevision: false
      },
      global: {
        plugins: [pinia]
      },
      i18n
    })
    const emitSpy = vi.spyOn(component.vm, '$emit')
    component.vm.validator = {
      value: 'Apple',
      isSelected: true,
      isValid: true
    }
    validationService.validateFieldData = vi.fn().mockReturnValue({ isValid: true })
    calculateProductScoring.generateProductScore = vi.fn()
    component.vm.validateData()
    expect(emitSpy).not.toHaveBeenCalledWith('brand-updated')
    expect(validationService.validateFieldData).toHaveBeenCalledWith('brand', 'Apple', 'isEmpty')
    expect(calculateProductScoring.generateProductScore).toHaveBeenCalledWith('brand', 'Apple')
  })
  it('validateData should not emit brand-updated when brandAndCategoryEditFromExternalEnabled is false', () => {
    const pinia = createTestingPinia({ stubActions: false })
    setActivePinia(pinia)
    useCommonStore().mutateFeatureSwitchData({ brandAndCategoryEditFromExternalEnabled: false })
    const component = shallowMount(brand, {
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {section: 'request-brand'}
        }
      },
      propsData: {
        selectedBrandFromMobile: 'Apple',
        isBrandNeedRevision: true
      },
      global: {
        plugins: [pinia]
      },
      i18n
    })
    const emitSpy = vi.spyOn(component.vm, '$emit')
    component.vm.validator = {
      value: 'Apple',
      isSelected: true,
      isValid: true
    }
    validationService.validateFieldData = vi.fn().mockReturnValue({ isValid: true })
    calculateProductScoring.generateProductScore = vi.fn()
    component.vm.validateData()
    expect(emitSpy).not.toHaveBeenCalledWith('brand-updated')
    expect(validationService.validateFieldData).toHaveBeenCalledWith('brand', 'Apple', 'isEmpty')
    expect(calculateProductScoring.generateProductScore).toHaveBeenCalledWith('brand', 'Apple')
  })
  it('validateData should not emit brand-updated when getFeatureSwitchData is undefined', () => {
    const pinia = createTestingPinia({ stubActions: false })
    setActivePinia(pinia)
    useCommonStore().mutateFeatureSwitchData({})
    const component = shallowMount(brand, {
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {section: 'request-brand'}
        }
      },
      propsData: {
        selectedBrandFromMobile: 'Apple',
        isBrandNeedRevision: true
      },
      global: {
        plugins: [pinia]
      },
      i18n
    })
    const emitSpy = vi.spyOn(component.vm, '$emit')
    component.vm.validator = {
      value: 'Apple',
      isSelected: true,
      isValid: true
    }
    validationService.validateFieldData = vi.fn().mockReturnValue({ isValid: true })
    calculateProductScoring.generateProductScore = vi.fn()
    component.vm.validateData()
    expect(emitSpy).not.toHaveBeenCalledWith('brand-updated')
    expect(validationService.validateFieldData).toHaveBeenCalledWith('brand', 'Apple', 'isEmpty')
    expect(calculateProductScoring.generateProductScore).toHaveBeenCalledWith('brand', 'Apple')
  })
  it('validateData should not emit brand-updated when both conditions are false', () => {
    const pinia = createTestingPinia({ stubActions: false })
    setActivePinia(pinia)
    useCommonStore().mutateFeatureSwitchData({ brandAndCategoryEditFromExternalEnabled: false })
    const component = shallowMount(brand, {
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {section: 'request-brand'}
        }
      },
      propsData: {
        selectedBrandFromMobile: 'Apple',
        isBrandNeedRevision: false
      },
      global: {
        plugins: [pinia]
      },
      i18n
    })
    const emitSpy = vi.spyOn(component.vm, '$emit')
    component.vm.validator = {
      value: 'Apple',
      isSelected: true,
      isValid: true
    }
    validationService.validateFieldData = vi.fn().mockReturnValue({ isValid: true })
    calculateProductScoring.generateProductScore = vi.fn()
    component.vm.validateData()
    expect(emitSpy).not.toHaveBeenCalledWith('brand-updated')
    expect(validationService.validateFieldData).toHaveBeenCalledWith('brand', 'Apple', 'isEmpty')
    expect(calculateProductScoring.generateProductScore).toHaveBeenCalledWith('brand', 'Apple')
  })
  it('validateData should emit brand-updated when isBrandNeedRevision is true and validator.isSelected is false', () => {
    const pinia = createTestingPinia({ stubActions: false })
    setActivePinia(pinia)
    useCommonStore().mutateFeatureSwitchData({ brandAndCategoryEditFromExternalEnabled: true })
    const component = shallowMount(brand, {
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {section: 'request-brand'}
        }
      },
      propsData: {
        selectedBrandFromMobile: 'Apple',
        isBrandNeedRevision: true
      },
      global: {
        plugins: [pinia]
      },
      i18n
    })
    const emitSpy = vi.spyOn(component.vm, '$emit')
    component.vm.validator = {
      value: '',
      isSelected: false,
      isValid: false
    }
    validationService.validateFieldData = vi.fn().mockReturnValue({ isValid: false })
    calculateProductScoring.generateProductScore = vi.fn()
    component.vm.validateData()
    expect(emitSpy).toHaveBeenCalledWith('brand-updated')
    expect(validationService.validateFieldData).toHaveBeenCalledWith('brand', '', 'isEmpty')
    expect(calculateProductScoring.generateProductScore).toHaveBeenCalledWith('brand', '')
  })
})
