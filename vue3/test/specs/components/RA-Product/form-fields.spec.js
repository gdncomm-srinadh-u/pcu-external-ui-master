import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import formFields from '@vue3/components/RA-Product/js/form-fields.js'
import validationObj from '@vue3/app-constants/validation-object'
import commonService from '@vue3/utils/common-service.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import commonActions from '@vue3/utils/common-actions'
import {flow1Store} from '@vue3/store/module/flow1-store'

setActivePinia(createPinia())

const attr = [{
  attributeCode: 'BR-M036969',
  attributeType: 'PREDEFINED_ATTRIBUTE',
  basicView: true,
  description: 'QnJhbmQgKFByZWRlZmluZWQp',
  descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
  id: '176cff65-5e57-4458-920d-2d120d471d22',
  mainAttributeFlag: false,
  mainDefiningAttribute: false,
  name: 'Lama Garansi',
  nameEnglish: 'Lama Garansi',
  screeningMandatory: true,
  searchAble: true,
  sequence: 0,
  skuValue: false,
  usp: true,
  variantCreatingUI: false,
  mandatory: false
}, {
  attributeCode: 'BR-M036969',
  attributeType: 'PREDEFINED_ATTRIBUTE',
  basicView: true,
  description: 'QnJhbmQgKFByZWRlZmluZWQp',
  descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
  id: '176cff65-5e57-4458-920d-2d120d471d25',
  mainAttributeFlag: false,
  mainDefiningAttribute: false,
  name: 'Detail Garansi',
  nameEnglish: 'Detail Garansi',
  screeningMandatory: true,
  searchAble: true,
  sequence: 0,
  skuValue: true,
  usp: true,
  variantCreatingUI: false,
  mandatory: false
}, {
  attributeCode: 'TI-M000163',
  attributeType: 'PREDEFINED_ATTRIBUTE',
  basicView: true,
  description: 'VGlwZSBPdXR3ZWFyIFdhbml0YQ==',
  descriptionEnglish: null,
  id: 'f85a85e7-61a0-49ea-b828-247af437445c',
  mainAttributeFlag: false,
  mainDefiningAttribute: false,
  name: 'Tipe Garansi',
  nameEnglish: 'Tipe Garansi',
  screeningMandatory: false,
  searchAble: false,
  sequence: 0,
  skuValue: false,
  usp: true,
  variantCreatingUI: false,
  mandatory: true
}, {
  attributeCode: 'TI-M000163',
  attributeType: 'DESCRIPTIVE_ATTRIBUTE',
  basicView: true,
  description: 'VGlwZSBPdXR3ZWFyIFdhbml0YQ==',
  descriptionEnglish: null,
  id: 'f85a85e7-61a0-49ea-b828-247af437445e',
  mainAttributeFlag: false,
  mainDefiningAttribute: false,
  name: 'ABC',
  nameEnglish: 'ABC',
  screeningMandatory: false,
  searchAble: false,
  sequence: 0,
  skuValue: false,
  usp: true,
  variantCreatingUI: false,
  mandatory: true
}]
flow1Store().mutateValidationObj(validationObj)
flow1Store().mutateProductSpecificationAttrData(attr)
commonService.updateProductSpecificationValidationObj(attr)

describe('formFields', () => {
  let component
  beforeEach(() => {
    component = shallowMount(formFields, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n,
      propsData: {
        step: 'productInfo',
        name: 'productName',
        mandatory: true,
        validationFun: 'isEmpty',
        nonMandatoryValidations: false,
        basicView: true,
        label: 'Tipe Garansi'
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('validateByName', () => {
    component.vm.validator = {
      isValid: true,
      name: '"43785e22-377a-429f-acbe-1e006c73a019"',
      validationFun: 'isEmpty',
      value: ''
    }
    let selectedOption = [
      'LL'
    ]
    expect(component.vm.validateByName(selectedOption)).toBeUndefined()
  })
  it('validateByName mobile', () => {
    commonActions.getDeviceType = vi.fn().mockReturnValue('Mweb')
    component.vm.mobileValidator = {
      isValid: true,
      name: '"43785e22-377a-429f-acbe-1e006c73a019"',
      validationFun: 'isEmpty',
      value: ''
    }
    let selectedOption = [
      'LL'
    ]
    expect(component.vm.validateByName(selectedOption)).toBeUndefined()
  })
  it('validateByName mobile', () => {
    commonActions.getDeviceType = vi.fn().mockReturnValue('Mweb')
    component.vm.mobileValidator = {
      isValid: true,
      name: '"43785e22-377a-429f-acbe-1e006c73a019"',
      validationFun: 'isEmpty',
      value: ''
    }
    let selectedOption = {
      text: 'LL',
      value: {
        attributeCode: 'ST-2000065',
        id: 'b2b9de5b-65ab-4371-9b6f-1cb4f5ba8b1f',
        predefinedAllowedAttributeCode: 'ST-2000065-00002',
        sequence: 1,
        value: 'LL'
      }
    }
    expect(component.vm.validateByName(selectedOption)).toBeUndefined()
  })

  it('validateByName', () => {
    component.vm.validator = {
      isValid: true,
      name: '"43785e22-377a-429f-acbe-1e006c73a019"',
      validationFun: 'isEmpty',
      value: ''
    }
    let selectedOption = {
      text: 'LL',
      value: {
        attributeCode: 'ST-2000065',
        id: 'b2b9de5b-65ab-4371-9b6f-1cb4f5ba8b1f',
        predefinedAllowedAttributeCode: 'ST-2000065-00002',
        sequence: 1,
        value: 'LL'
      }
    }
    component.vm._props.basicView = false
    expect(component.vm.validateByName(selectedOption)).toBeUndefined()
  })
  it('validateByName mobile', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['MTAAndroid']
    })
    component.vm.mobileValidator = {
      isValid: true,
      name: '"43785e22-377a-429f-acbe-1e006c73a019"',
      validationFun: 'isEmpty',
      value: ''
    }
    let selectedOption = {
      text: 'LL',
      value: {
        attributeCode: 'ST-2000065',
        id: 'b2b9de5b-65ab-4371-9b6f-1cb4f5ba8b1f',
        predefinedAllowedAttributeCode: 'ST-2000065-00002',
        sequence: 1,
        value: 'LL'
      }
    }
    component.vm._props.basicView = false
    expect(component.vm.validateByName(selectedOption)).toBeUndefined()
  })

  it('checkForNoWarrenty if if case', () => {
    component.vm._props.step = 'productSpecification'
    let selectedOption = 'No Warranty'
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
      screeningMandatory: true,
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
      name: 'Lama Garansi',
      nameEnglish: null,
      screeningMandatory: false,
      searchAble: false,
      sequence: 0,
      skuValue: false,
      usp: true,
      variantCreatingUI: false,
      mandatory: true
    }]
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.productSpecificationAttributes = attr
    expect(component.vm.checkForNoWarrenty(selectedOption, 'Tipe Garansi')).toBeUndefined()
  })
  it('checkForNoWarrenty if else case (no attr Data)', () => {
    component.vm._props.step = 'productSpecification'
    let selectedOption = 'No Warranty'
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
      screeningMandatory: true,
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
      id: 'abc',
      attributeCode: 'TI-M000163',
      attributeType: 'PREDEFINED_ATTRIBUTE',
      basicView: true,
      description: 'VGlwZSBPdXR3ZWFyIFdhbml0YQ==',
      descriptionEnglish: null,
      id: 'f85a85e7-61a0-49ea-b828-247af437445c',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Lama Garansii',
      nameEnglish: null,
      screeningMandatory: false,
      searchAble: false,
      sequence: 0,
      skuValue: false,
      usp: true,
      variantCreatingUI: false,
      mandatory: true
    }]
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.productSpecificationAttributes = attr
    expect(component.vm.checkForNoWarrenty(selectedOption, 'Tipe Garansi')).toBeUndefined()
  })

  it('checkForNoWarrenty', () => {
    component.vm._props.step = 'productSpecification'
    let selectedOption = {
      text: '-',
      value: '-'
    }
    expect(component.vm.checkForNoWarrenty(selectedOption, 'Tipe Garansi')).toBeUndefined()
  })

  it('checkForNoWarrenty', () => {
    component.vm._props.step = 'productSpecification'
    let selectedOption = {
      text: 'No Warranty',
      value: 'No Warranty'
    }
    expect(component.vm.checkForNoWarrenty(selectedOption, 'Tip Garansi')).toBeUndefined()
  })

  it('checkForNoWarrenty', () => {
    const attrNew = [{
      attributeCode: 'TI-M000163',
      attributeType: 'PREDEFINED_ATTRIBUTE',
      basicView: true,
      description: 'VGlwZSBPdXR3ZWFyIFdhbml0YQ==',
      descriptionEnglish: null,
      id: 'f85a85e7-61a0-49ea-b828-247af437445c',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Tipe Garansi',
      nameEnglish: 'Tipe Garansi',
      screeningMandatory: false,
      searchAble: false,
      sequence: 0,
      skuValue: false,
      usp: true,
      variantCreatingUI: false,
      mandatory: true
    }, {
      attributeCode: 'TI-M000163',
      attributeType: 'DESCRIPTIVE_ATTRIBUTE',
      basicView: true,
      description: 'VGlwZSBPdXR3ZWFyIFdhbml0YQ==',
      descriptionEnglish: null,
      id: 'f85a85e7-61a0-49ea-b828-247af437445e',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'ABC',
      nameEnglish: 'ABC',
      screeningMandatory: false,
      searchAble: false,
      sequence: 0,
      skuValue: false,
      usp: true,
      variantCreatingUI: false,
      mandatory: true
    }, {
      attributeCode: 'TI-M000163',
      attributeType: 'DESCRIPTIVE_ATTRIBUTE',
      basicView: true,
      description: 'VGlwZSBPdXR3ZWFyIFdhbml0YQ==',
      descriptionEnglish: null,
      id: 'f85a85e7-61a0-49ea-b828-247af437445',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'ABC',
      nameEnglish: 'ABC',
      screeningMandatory: false,
      searchAble: false,
      sequence: 0,
      skuValue: false,
      usp: true,
      variantCreatingUI: false,
      mandatory: false
    }]
    flow1Store().mutateProductSpecificationAttrData(attrNew)
    commonService.updateProductSpecificationValidationObj(attrNew)
    component.vm._props.step = 'productSpecification'
    let selectedOption = {
      text: '1 year',
      value: 'No Warranty'
    }
    expect(component.vm.checkForNoWarrenty(selectedOption, 'Tipe Garansi')).toBeUndefined()
  })

  it('checkForNoWarrenty', () => {
    const attrNew = [{
      attributeCode: 'BR-M036969',
      attributeType: 'PREDEFINED_ATTRIBUTE',
      basicView: true,
      description: 'QnJhbmQgKFByZWRlZmluZWQp',
      descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
      id: '176cff65-5e57-4458-920d-2d120d471d22',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Lama Garansi',
      nameEnglish: 'Lama Garansi',
      screeningMandatory: true,
      searchAble: true,
      sequence: 0,
      skuValue: false,
      usp: true,
      variantCreatingUI: false,
      mandatory: true
    }, {
      attributeCode: 'BR-M036969',
      attributeType: 'PREDEFINED_ATTRIBUTE',
      basicView: true,
      description: 'QnJhbmQgKFByZWRlZmluZWQp',
      descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
      id: '176cff65-5e57-4458-920d-2d120d471d25',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Detail Garansi',
      nameEnglish: 'Detail Garansi',
      screeningMandatory: true,
      searchAble: true,
      sequence: 0,
      skuValue: true,
      usp: true,
      variantCreatingUI: false,
      mandatory: true
    }, {
      attributeCode: 'TI-M000163',
      attributeType: 'DESCRIPTIVE_ATTRIBUTE',
      basicView: true,
      description: 'VGlwZSBPdXR3ZWFyIFdhbml0YQ==',
      descriptionEnglish: null,
      id: 'f85a85e7-61a0-49ea-b828-247af437445',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'ABC',
      nameEnglish: 'ABC',
      screeningMandatory: false,
      searchAble: false,
      sequence: 0,
      skuValue: false,
      usp: true,
      variantCreatingUI: false,
      mandatory: false
    }]
    flow1Store().mutateProductSpecificationAttrData(attrNew)
    commonService.updateProductSpecificationValidationObj(attrNew)
    component.vm._props.step = 'productSpecification'
    let selectedOption = {
      text: '1 year',
      value: 'No Warranty'
    }
    expect(component.vm.checkForNoWarrenty(selectedOption, 'Tipe Garansi')).toBeUndefined()
  })

  it('generateValidator', () => {
    component.vm._props.mandatory = false
    component.vm._props.step = 'productSpecification'
    component.vm._props.name = 'f85a85e7-61a0-49ea-b828-247af437445'
    expect(component.vm.generateValidator()).toBeUndefined()
  })

  it('validateByName', () => {
    expect(component.vm.validateByName(null, null)).toBeUndefined()
  })

  it('validateByName', () => {
    component.vm._props.nonMandatoryValidations = true
    expect(component.vm.validateByName(null, null)).toBeUndefined()
  })

  it('validateByName', () => {
    component.vm._props.mandatory = false
    component.vm._props.nonMandatoryValidations = false
    expect(component.vm.validateByName(null, null)).toBeUndefined()
  })

  it('init', () => {
    component.vm._props.label = 'Tipe Garansi'
    component.vm.validator = {
      value: 'No Warranty'
    }
    expect(component.vm.init()).toBeUndefined()
  })

  it('getUndoOptionState', () => {
    component.vm.$options.watch.getUndoOptionState.call(component.vm, {clicked: false}, {clicked: true})
    flow1Store().mutateUndoOption({show: false, clicked: false})
  })
  it('getUndoOptionState', () => {
    component.vm.$options.watch.getUndoOptionState.call(component.vm, {clicked: false}, {clicked: false})
    flow1Store().mutateUndoOption({show: false, clicked: false})
  })

  it('setSelectedAttributeValueDetails', () => {
    expect(component.vm.setSelectedAttributeValueDetails('abc')).toBeUndefined()
  })

  it('setSelectedAttributeValueDetails', () => {
    component.vm._props.options = [{value: '-'}]
    component.vm.setSelectedAttributeValueDetails('-')
    expect(component.vm._props.options.length).toEqual(1)
  })

  it('setSelectedAttributeValueDetails', () => {
    component.vm._props.options = [{value: '-'}]
    component.vm.setSelectedAttributeValueDetails('abc')
    expect(component.vm._props.options.length).toEqual(1)
  })
  it('calculateProductScore else case', () => {
    component.vm._props.basicView = false
    expect(component.vm.calculateProductScore()).toBeUndefined()
  })
})
