import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import productSpecifications from '@vue3/components/RA-Product/js/product-specification.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import validationObj from '@vue3/app-constants/validation-object'
import addNewProdMock from '@vue3/api-mock/add-new-product-mock'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'

setActivePinia(createPinia())

global.window.dataLayer = []

flow1Store().mutateCategoryChangeFlag(true)
flow1Store().mutateValidationObj(validationObj)
const prodScoreRules = global.matchApiMockPath('/backend/product-external/api/products/product-score-rules', addNewProdMock).value
useCommonStore().mutateProductScoringRules( prodScoreRules)
productScoringRules.productScoringConsideredRules = JSON.parse(JSON.stringify((productScoringRules.globalProductScoringObj)))

describe('productSpecifications', () => {
  let component
  beforeEach(() => {
    component = shallowMount(productSpecifications, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n,
      propsData: {
        isNeedCorrection: true,
        vendorNeedCorrectionData: {
          vendorErrorFields: ['TI-M000163', 'BR-M036969'],
          merchantModifiedFields: []
        },
        pageName: 'edit'
      },
      mocks: {
        $route: {query: {productSKU: 'AN-1245'}},
        $t: vi.fn(),
        $i18n: {
          locale: 'en'
        }
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  const attr = [{
    attributeCode: 'BR-M036969',
    attributeType: 'PREDEFINED_ATTRIBUTE',
    basicView: true,
    description: 'QnJhbmQgKFByZWRlZmluZWQp',
    descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
    id: '176cff65-5e57-4458-920d-2d120d471d22',
    mainAttributeFlag: false,
    mainDefiningAttribute: false,
    name: 'Brand',
    nameEnglish: 'Brand ENGLISH',
    screeningMandatory: false,
    searchAble: true,
    sequence: 0,
    skuValue: false,
    usp: true,
    variantCreatingUI: false,
    mandatory: true
  }, {
    attributeCode: 'JE-2000004',
    attributeType: 'DESCRIPTIVE_ATTRIBUTE',
    basicView: false,
    description: 'SmVuaXMgUmVtIG9uaW9u',
    descriptionEnglish: null,
    id: '56e6fe24-8bb3-4161-a1dc-46d678368a7c',
    mainAttributeFlag: false,
    mainDefiningAttribute: false,
    name: 'Jenis Rem',
    nameEnglish: null,
    screeningMandatory: false,
    searchAble: false,
    sequence: 0,
    skuValue: false,
    usp: true,
    variantCreatingUI: false,
    mandatory: true
  }, {
    attributeCode: 'JE-2000008',
    attributeType: 'DESCRIPTIVE_ATTRIBUTE',
    basicView: true,
    description: 'SmVuaXMgUmVtIG9uaW9u',
    descriptionEnglish: null,
    id: '56e6fe24-8bb3-4161-a1dc-46d678128382183a7c',
    mainAttributeFlag: false,
    mainDefiningAttribute: false,
    name: 'Jenis Rem235',
    nameEnglish: null,
    screeningMandatory: false,
    searchAble: false,
    sequence: 0,
    skuValue: false,
    usp: true,
    variantCreatingUI: false,
    mandatory: true
  }, {
    attributeCode: 'JE-2000000',
    attributeType: 'DESCRIPTIVE_ATTRIBUTE',
    basicView: false,
    description: 'SmVuaXMgUmVtIG9uaW9u',
    descriptionEnglish: null,
    id: '56e6fe24-8bb3-4161-a1dc-46d678128382183324354',
    mainAttributeFlag: false,
    mainDefiningAttribute: false,
    name: 'Jenis Rem235235345',
    nameEnglish: null,
    screeningMandatory: false,
    searchAble: false,
    sequence: 0,
    skuValue: true,
    usp: true,
    variantCreatingUI: false,
    mandatory: true
  }, {
    attributeCode: 'TI-M000163',
    attributeType: 'PREDEFINED_ATTRIBUTE',
    basicView: true,
    description: 'VGlwZSBPdXR3ZWFyIFdhbml0YQ==',
    descriptionEnglish: null,
    id: 'f85a85e7-61a0-49ea-b828-247af437445c',
    mainAttributeFlag: false,
    mainDefiningAttribute: false,
    name: 'Tipe Outwear',
    nameEnglish: null,
    screeningMandatory: false,
    searchAble: false,
    sequence: 0,
    skuValue: false,
    usp: true,
    variantCreatingUI: false,
    mandatory: true
  }]

  flow1Store().mutateProductSpecificationAttrData(attr)

  it('displayOtherSpecifications', () => {
    productScoringRules.productScoringConsideredRules = [{'MANDATORY_INFO_RULE': {
      fields: {'productName': '', 'brand': '', 'description': '', 'category': ''},
      functionName: 'calculateMandatoryAttrScoring',
      scoreValue: 0
    }}]
    component.vm.showOtherSpecifications = false
    component.vm.displayOtherSpecifications()
    expect(component.vm.showOtherSpecifications).toEqual(true)
  })
  it('displayOtherSpecifications', () => {
    component.vm.showOtherSpecifications = true
    component.vm.displayOtherSpecifications()
    expect(component.vm.showOtherSpecifications).toEqual(false)
  })

  it('updateWarrentyFlag with warranty flag true', () => {
    component.vm.garansiAttributes = []
    component.vm.basicViewAttributes = [{name: 'Lama Garansi'}, {name: 'Detail Garansi'}, {name: 'RAM'}, {name: 'Battery'}]
    component.vm.updateWarrentyFlag(true)
    expect(component.vm.garansiAttributes.length).toEqual(2)
  })

  it('updateWarrentyFlag with warranty flag false', () => {
    component.vm.garansiAttributes = [{name: 'Lama Garansi'}, {name: 'Detail Garansi'}]
    component.vm.basicViewAttributes = [{name: 'Tipe Garansi'}]
    component.vm.updateWarrentyFlag(false)
    expect(component.vm.basicViewAttributes.length).toEqual(3)
  })

  it('updateWarrentyFlag with garansiAttributes length', () => {
    flow1Store().mutateCategoryChangeFlag(false)
    component = shallowMount(productSpecifications, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n,
      mocks: {
        $route: {query: {productSKU: 'AN-1245'}},
        $t: vi.fn()
      }
    })
    component.vm.garansiAttributes = [{name: 'Lama Garansi'}, {name: 'Detail Garansi'}]
    component.vm.updateWarrentyFlag(true)
    expect(component.vm.garansiAttributes.length).toEqual(2)
  })

  it('isNeedRevision', () => {
    expect(component.vm.isNeedRevision('TI-M000163')).toBeTruthy()
  })
  it('isRevised', () => {
    expect(component.vm.isRevised('TI-M000163')).toBeFalsy()
  })
  it('madeCorrectionToFields with isNeedCorrection as false', () => {
    component = shallowMount(productSpecifications, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n,
      mocks: {
        $route: {query: {productSKU: 'AN-1245'}},
        $t: vi.fn()
      },
      propsData: {
        isNeedCorrection: false,
        vendorNeedCorrectionData: {
          vendorErrorFields: ['TI-M000163'],
          merchantModifiedFields: []
        }
      }
    })
    expect(component.vm.madeCorrectionToFields('TI-M000163')).toBeUndefined()
  })
  it('madeCorrectionToFields with isNeedCorrection as true', () => {
    expect(component.vm.madeCorrectionToFields('TI-M000163')).toBeUndefined()
    component.vm.needCorrection('TI-M000163')
    expect(component.vm.showOtherSpecifications).toEqual(true)
  })

  it('madeCorrectionToFields with isNeedCorrection as true', () => {
    component = shallowMount(productSpecifications, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n,
      mocks: {
        $route: {query: {productSKU: ''}},
        $t: vi.fn()
      }
    })
    component.vm.showOtherSpecifications = false
    expect(component.vm.madeCorrectionToFields('TI-M000163')).toBeUndefined()
    component.vm.needCorrection('TI-M000163')
    expect(component.vm.showOtherSpecifications).toBeFalsy()
  })

  it('madeCorrectionToFields for product optimisation', () => {
    component = shallowMount(productSpecifications, {
      i18n,
      mocks: {
        $route: {query: {productSKU: '', productOptimisation: true}},
        $t: vi.fn()
      }
    })
    component.vm.showOtherSpecifications = false
    expect(component.vm.madeCorrectionToFields('TI-M000163')).toBeUndefined()
    component.vm.needCorrection('TI-M000163')
    expect(component.vm.showOtherSpecifications).toBeFalsy()
  })
  it('setOtherSpecificationsDisplayForAdvancedAttr', () => {
    component.vm.showOtherSpecifications = false
    component.vm.advancedViewAttributes = [{mandatory: false}]
    component.vm.setOtherSpecificationsDisplayForAdvancedAttr()
    expect(component.vm.showOtherSpecifications).toBeFalsy()
  })

  it('setOtherSpecificationsDisplayForAdvancedAttr', () => {
    component.vm.showOtherSpecifications = false
    component.vm.advancedViewAttributes = [{mandatory: true}]
    component.vm.setOtherSpecificationsDisplayForAdvancedAttr()
    expect(component.vm.showOtherSpecifications).toBeTruthy()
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
  it('saveSpecificationData mandatory true', () => {
    component.vm.specificationDataMap['name'] = {
      'name': 'c9f68321-37bd-4ad6-af4e-f93327412b1a',
      'value': {
        'name': 'c9f68321-37bd-4ad6-af4e-f93327412b1a',
        'validationFun': 'isEmpty',
        'value': 'One',
        'isValid': true
      },
      'mandatory': true
    }
    expect(component.vm.saveSpecificationData()).toBeUndefined()
  })
  it('saveSpecificationData mandatory false', () => {
    validationObj['nonMandatoryFieldObj']['productSpecification'] = {
      'c9f68321-37bd-4ad6-af4e-f93327412b1a': {
        'name': 'c9f68321-37bd-4ad6-af4e-f93327412b1a',
        'validationFun': 'isEmpty',
        'value': 'Two',
        'isValid': true
      },
      'd9b0be2b-7b4f-48d1-b305-a12f15b1ff12': {
        'name': 'd9b0be2b-7b4f-48d1-b305-a12f15b1ff12',
        'validationFun': 'isEmpty',
        'value': '',
        'isValid': true
      }
    }
    component.vm.specificationDataMap['name'] = {
      'name': 'c9f68321-37bd-4ad6-af4e-f93327412b1a',
      'value': {
        'name': 'c9f68321-37bd-4ad6-af4e-f93327412b1a',
        'validationFun': 'isEmpty',
        'value': 'One',
        'isValid': true
      },
      'mandatory': false
    }
    expect(component.vm.saveSpecificationData()).toBeUndefined()
  })
  it('saveSpecificationData validationResult else case', () => {
    component.vm.specificationSectionKey = 0
    validationObj['productSpecification'] = {
      'c9f68321-37bd-4ad6-af4e-f93327412b1a': {
        'name': 'c9f68321-37bd-4ad6-af4e-f93327412b1a',
        'validationFun': 'isEmpty',
        'value': '',
        'isValid': false
      },
      'd9b0be2b-7b4f-48d1-b305-a12f15b1ff12': {
        'name': 'd9b0be2b-7b4f-48d1-b305-a12f15b1ff12',
        'validationFun': 'isEmpty',
        'value': '',
        'isValid': false
      }
    }
    component.vm.specificationDataMap['name'] = {
      'name': 'c9f68321-37bd-4ad6-af4e-f93327412b1a',
      'value': {
        'name': 'c9f68321-37bd-4ad6-af4e-f93327412b1a',
        'validationFun': 'isEmpty',
        'value': '',
        'isValid': false
      },
      'mandatory': false
    }
    expect(component.vm.saveSpecificationData()).toBeUndefined()
  })
  it('saveSpecificationData basicView if case', () => {
    component.vm.specificationDataMap['name'] = {
      'name': 'c9f68321-37bd-4ad6-af4e-f93327412b1a',
      'value': {
        'name': 'c9f68321-37bd-4ad6-af4e-f93327412b1a',
        'validationFun': 'isEmpty',
        'value': '',
        'isValid': false
      },
      'mandatory': false,
      'basicView': true
    }
    expect(component.vm.saveSpecificationData()).toBeUndefined()
  })
  it('updateSpecificationData', () => {
    expect(component.vm.updateSpecificationData()).toBeUndefined()
  })
})
