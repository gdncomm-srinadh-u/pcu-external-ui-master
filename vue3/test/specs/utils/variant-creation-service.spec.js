import { vitest, expect } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'

import { useCommonStore } from '@vue3/store/module/common-store'
import { flow1Store } from '@vue3/store/module/flow1-store'
import { productDetailStore } from '@vue3/store/module/product-detail-store'

import store from '@vue3/store'
import { createTestingPinia } from '@pinia/testing'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import variantCreationService from '@vue3/utils/RA-Utils/variant-creation-service.js'
import validationObj from '@vue3/app-constants/validation-object'
import addNewProdMock from '@vue3/api-mock/add-new-product-mock'

const prodScoreRules = global.matchApiMockPath('/backend/product-external/api/products/product-score-rules', addNewProdMock).value
// useCommonStore().mutateProductScoringRules(prodScoreRules)
productScoringRules.productScoringConsideredRules = productScoringRules.globalProductScoringObj
productScoringRules.totalProductScore = 100

global.window.dataLayer = []
// flow1Store().mutateValidationObj(validationObj)
let attrObj = [{
  attributeCode: 'WA-0000002',
  attributeType: 'DESCRIPTIVE_ATTRIBUTE',
  basicView: true,
  description: 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEpIGVu',
  descriptionEnglish: 'Q29sb3IgZGVmaW5pbmcgb2xkbg==',
  id: 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
  mainAttributeFlag: true,
  mainDefiningAttribute: false,
  name: 'Warna',
  nameEnglish: 'Warna english english',
  screeningMandatory: false,
  searchAble: false,
  sequence: 2,
  skuValue: false,
  usp: false,
  variantCreatingUI: false,
  mandatory: false
}, {
  attributeCode: 'UL-M000064',
  attributeType: 'DEFINING_ATTRIBUTE',
  basicView: true,
  description: 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
  descriptionEnglish: 'c2l6ZSBsb25nIGRyZXNz',
  id: '2d4451a5-9e68-4949-bbba-d9f608e826b6',
  mainAttributeFlag: false,
  mainDefiningAttribute: false,
  name: 'Ukuran',
  nameEnglish: 'Ukuran ENGLISH',
  screeningMandatory: false,
  searchAble: true,
  sequence: 3,
  skuValue: false,
  usp: false,
  variantCreatingUI: false,
  mandatory: true
}, {
  attributeCode: 'FA-2000033',
  attributeType: 'PREDEFINED_ATTRIBUTE',
  basicView: false,
  description: 'Rm9yIGFkZGluZyBjb2xvdXItZmFtaWx5IGNvcnJlc3BvbmRpbmcgdG8gdGhlIGNvbG91ciBhdHRyaWJ1',
  descriptionEnglish: 'Rm9yIGFkZGluZyBjb2xvdXItZmFtaWx5IGNvcnJlc3BvbmRpbmcgdG8gdGhlIGNvbG91ciBhdHRyaWJ1',
  id: '7b026b61-6421-4d79-95a9-914fc59fcd05',
  mainAttributeFlag: false,
  mainDefiningAttribute: true,
  name: 'Family Colour',
  nameEnglish: 'Family Colour',
  screeningMandatory: true,
  searchAble: false,
  sequence: 1,
  skuValue: false,
  usp: false,
  variantCreatingUI: true,
  mandatory: true
}]
const userData = {
  mode: {
    code: 'TOQ-15120'
  }
}

describe('variantCreationService', () => {
  beforeEach(() => {
    shallowMount(variantCreationService, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('variantCreationService init', () => {
    const commonStore = useCommonStore()
    const flowStore = flow1Store()
    const prodScoreRules = global.matchApiMockPath('/backend/product-external/api/products/product-score-rules', addNewProdMock).value
    commonStore.productScoringRules = prodScoreRules
    flowStore.definingObj = {'UL-M000064': {isValid: true, value: ['1-2'], name: 'UL-M000064'}}
    const userData = {
      mode: {
        code: 'TOQ-15120'
      }
    }
    commonStore.userDetails = userData
    flowStore.createNewProduct.productItemAttributes = attrObj
    flowStore.createNewProduct.seletedAttrValues = {
      'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam'], name: 'Warna'},
      'UA-0000002': {attrCode: 'UA-0000002', values: [], name: 'Ukuran'},
      'FA-0000002': {attrCode: 'FA-0000002', values: [], name: 'Family Colour'}
    }
    expect(variantCreationService.init()).toBeUndefined()
  })

  it('init with product items attribute data', () => {
    const store = flow1Store()
    store.definingObj = {'UL-M000064': {isValid: true, value: ['1-2'], name: 'UL-M000064'}}
    store.createNewProduct.productItemAttributes = [{name: 'Family Colour', attributeType: 'PREDEFINED_ATTRIBUTE', attributeCode: 'ATT_101'}, {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'AB-1234'}]
    store.createNewProduct.seletedAttrValues = {}
    expect(variantCreationService.init()).toBeUndefined()
  })

  it('createColorValidationObj', () => {
    const store = flow1Store()
    store.definingObj = {'UL-M000064': {isValid: true, value: ['1-2'], name: 'UL-M000064'}}
    store.colorObj = {}
    store.createNewProduct.productItemAttributes = [{attributeType: 'DESCRIPTIVE_ATTRIBUTE', attributeCode: 'ATT_101'}, {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'AB-1234'}]
    expect(variantCreationService.init()).toBeUndefined()
  })

  it('setDefiningValidationObj', () => {
    const store = flow1Store()
    const commonStore = useCommonStore()
    store.definingObj = {'UL-M000064': {isValid: true, value: ['1-2'], name: 'UL-M000064'}}
    productScoringRules.productScoringConsideredRules['VARIANT_CREATING_RULE'] = null
    commonStore.productScoringRules = productScoringRules
    expect(variantCreationService.init()).toBeUndefined()
  })
  it('setDefiningValidationObj else', () => {
    const store = flow1Store()
    const commonStore = useCommonStore()
    store.definingObj = {}
    productScoringRules.productScoringConsideredRules['VARIANT_CREATING_RULE'] = null
    commonStore.productScoringRules = productScoringRules
    expect(variantCreationService.init()).toBeUndefined()
  })

  it('createVariant', () => {
    const store = flow1Store()
    store.definingObj = {'UL-M000064': {isValid: true, value: [], name: 'UL-M000064'}}
    expect(variantCreationService.init('tyuuyy 1   ', 'Warna', 'WA-0000002')).toBeUndefined()
  })

  it('createVariant without any data', () => {
    const store = flow1Store()
    store.definingObj = {'UL-M000064': {isValid: true, value: ['1-2'], name: 'UL-M000064'}}
    expect(variantCreationService.init()).toBeUndefined()
  })

  it('createVariant without any data', () => {
    const store = flow1Store()
    store.definingObj = {'UA-0000002': {isValid: true, value: ['1-2'], name: 'UA-0000002'}}
    store.createNewProduct.seletedAttrValues = {
      'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam'], name: 'Warna'},
      'UA-0000002': {attrCode: 'UA-0000002', values: [], name: 'Ukuran'},
      'FA-0000002': {attrCode: 'FA-0000002', values: [], name: 'Family Colour'}
    }
    expect(variantCreationService.init()).toBeUndefined()
  })

  it('calculateProductScore', () => {
    const store = flow1Store()
    store.createNewProduct.productItemAttributes = []
    store.definingObj = {}
    store.createNewProduct.seletedAttrValues = {}
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    variantCreationService.init()
    expect(store.getProductItemAttributes.length).toEqual(0)
  })
  it('createVariant without any data', () => {
    const store = flow1Store()
    store.definingObj = {}
    store.createNewProduct.seletedAttrValues = {
      'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam'], name: 'Warna'},
      'UL-M000064': {attrCode: 'UL-M000064', values: ['12'], name: 'Ukuran'},
      'FA-0000002': {attrCode: 'FA-0000002', values: [], name: 'Family Colour'}
    }
    const productDetails = {
      body: {
        'success': true,
        'requestId': 'sachin.chippalkatti@gdn-commerce.com--8217893505892013674',
        'value': {
          'id': '6038f58de4b0d186aeee444c',
          bundleProduct: true,
          'productName': 'testUSP22212'
        },
        'version': 0
      }
    }
    const detailStore = productDetailStore()
    store.isDuplicateProduct = true
    detailStore.itemSkuDetail = productDetails.body.value
    detailStore.itemSkuDetail.bundleProduct = productDetails.body.value.bundleProduct
    detailStore.itemBasicDetailsByProductSku = [
      {
        'itemName': 'ABC',
        'itemSku': 'ABC',
        'productName': 'ABC',
        'productSku': 'ABC',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'abc',
        'itemAttributes': [
          {
            'attributeCode': 'UL-M000064',
            'value': '10',
            'attributeType': 'string',
            'attributeName': 'string',
            'attributeNameEnglish': 'string',
            'variantCreation': true
          }
        ],
        variantCreationAttributeMap: {
          'UL-M000064': '10'
        },
        'bundleRecipe': [
          {
            "itemSku": "DR6-44662-51573-00005",
            "itemCode": "MTA-49305807-00005",
            "itemName": "check product kmqskwsw Green red ",
            "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
            "quantity": 9,
            "productStatus" : "SUSPENDED"
          }
        ]
      },
      {
        'itemName': 'TestQA Mar16 HK 1',
        'itemSku': 'TEB-24219-00114',
        'productName': 'TestQA Mar16 HK 1',
        'productSku': 'TestQA Mar16 HK 1',
        'merchantCode': 'string',
        'itemCode': 'string',
        'itemAttributes': [
          {
            'attributeCode': 'UL-M000064',
            'value': '12',
            'attributeType': 'string',
            'attributeName': 'string',
            'attributeNameEnglish': 'string',
            'variantCreation': true
          }
        ],
        variantCreationAttributeMap: {
          'UL-M000064': '12'
        },
        'bundleRecipe': [
          {
            "itemSku": "DR6-44662-51573-00006",
            "itemCode": "MTA-49305807-00006",
            "itemName": "check product kmqskwsw 12",
            "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
            "quantity": 9,
            "productStatus" : "ACTIVE"
          }
        ]
      }
    ]
    expect(variantCreationService.init()).toBeUndefined()
  })
})
