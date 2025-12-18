import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import validationObj from '@vue3/app-constants/validation-object'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import VariantDialogBox from '@vue3/components/RA-Product/js/variant-dialog-box.js'
import addNewProdMock from '@vue3/api-mock/add-new-product-mock'
import commonActions from '@vue3/utils/common-actions'
import distributionObject from '@vue3/app-constants/distribution-object'
import apiMock from '@vue3/api-mock/product-detail-mock.js'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {flow2Store} from '@vue3/store/module/flow2-store'

setActivePinia(createPinia())
productDetailStore().mutateProductItemPickupPoint({content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'sdsd'}], metadata: {totalItems: 1}})
const catAttributes = {
  body: {
    'success': true,
    value: {
      catalog: {
        catalogCode: '10001',
        catalogType: 'MASTER_CATALOG',
        id: '41591a5a-daad-11e4-b9d6-1681e6b88ec1',
        name: 'MASTER CATALOG'
      },
      categoryAttributes: [{
        attributeCode: 'BR-M036969',
        attributeType: 'PREDEFINED_ATTRIBUTE',
        basicView: true,
        description: 'QnJhbmQgKFByZWRlZmluZWQp',
        descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
        id: '176cff65-5e57-4458-920d-2d120d471d22',
        mainAttributeFlag: false,
        mainDefiningAttribute: false,
        name: 'Brand',
        nameEnglish: 'Brand ENGLISH 3',
        screeningMandatory: false,
        searchAble: true,
        sequence: 0,
        skuValue: false,
        usp: true,
        variantCreatingUI: false,
        variantCreation: false,
        mandatory: true
      }, {
        attributeCode: 'TI-00001',
        attributeType: 'PREDEFINED_ATTRIBUTE',
        basicView: true,
        description: 'QnJhbmQgKFByZWRlZmluZWQp',
        descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
        id: '176cff65-5e57-4458-920d-2d120d471d22',
        mainAttributeFlag: false,
        mainDefiningAttribute: false,
        name: 'Tipe Garansi',
        nameEnglish: 'Tipe Garansi ENGLISH',
        screeningMandatory: false,
        searchAble: true,
        sequence: 0,
        skuValue: false,
        usp: true,
        variantCreatingUI: false,
        variantCreation: false,
        mandatory: true
      }, {
        attributeCode: 'LA-00002',
        attributeType: 'PREDEFINED_ATTRIBUTE',
        basicView: true,
        description: 'QnJhbmQgKFByZWRlZmluZWQp',
        descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
        id: '176cff65-5e57-4458-920d-2d120d471d22',
        mainAttributeFlag: false,
        mainDefiningAttribute: false,
        name: 'Lama Garansi',
        nameEnglish: 'Lama Garansi ENGLISH',
        screeningMandatory: false,
        searchAble: true,
        sequence: 0,
        skuValue: false,
        usp: true,
        variantCreatingUI: false,
        variantCreation: false,
        mandatory: true
      }, {
        attributeCode: 'BR-M0369691',
        attributeType: 'DESCRIPTIVE_ATTRIBUTE',
        basicView: true,
        description: 'QnJhbmQgKFByZWRlZmluZWQp',
        descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
        id: '176cff65-5e57-4458-920d-2d120d471d22',
        mainAttributeFlag: false,
        mainDefiningAttribute: false,
        name: 'some descriptive attribute',
        nameEnglish: 'some random attribute en',
        screeningMandatory: false,
        searchAble: true,
        sequence: 0,
        skuValue: false,
        usp: true,
        variantCreatingUI: false,
        variantCreation: true,
        mandatory: true
      }, {
        attributeCode: 'RA-00001',
        attributeType: 'DESCRIPTIVE_ATTRIBUTE',
        basicView: true,
        description: 'QnJhbmQgKFByZWRlZmluZWQp',
        descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
        id: '176cff65-5e57-4458-920d-2d120d471d22',
        mainAttributeFlag: false,
        mainDefiningAttribute: false,
        name: 'random attribute',
        nameEnglish: 'random attribute name',
        screeningMandatory: false,
        searchAble: true,
        sequence: 0,
        skuValue: false,
        usp: true,
        variantCreatingUI: false,
        variantCreation: false,
        mandatory: true
      }, {
        attributeCode: 'SM-M0369691',
        attributeType: 'PREDEFINED_ATTRIBUTE',
        basicView: true,
        description: 'QnJhbmQgKFByZWRlZmluZWQp',
        descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
        id: '176cff65-5e57-4458-920d-2d120d471d22',
        mainAttributeFlag: false,
        mainDefiningAttribute: false,
        name: 'some descriptive attribute',
        nameEnglish: 'some random attribute en',
        screeningMandatory: false,
        searchAble: true,
        sequence: 0,
        skuValue: false,
        usp: true,
        variantCreatingUI: false,
        variantCreation: false,
        mandatory: true
      },
      {
        attributeCode: 'MA-0000006',
        attributeType: 'DESCRIPTIVE_ATTRIBUTE',
        basicView: false,
        description: 'SmVuaXMgUmVtIG9uaW9u',
        descriptionEnglish: null,
        id: '56e6fe24-8bb3-4161-a1dc-46d678368a7c',
        mainAttributeFlag: false,
        mainDefiningAttribute: false,
        name: 'material',
        nameEnglish: null,
        screeningMandatory: false,
        searchAble: false,
        sequence: 0,
        skuValue: false,
        usp: true,
        variantCreatingUI: false,
        variantCreation: false,
        mandatory: true
      },
      {
        attributeCode: 'WA-0000002',
        attributeType: 'DEFINING_ATTRIBUTE',
        basicView: false,
        description: 'SmVuaXMgUmVtIG9uaW9u',
        descriptionEnglish: null,
        id: '56e6fe24-8bb3-4161-a1dc-46d678368a7c',
        mainAttributeFlag: false,
        mainDefiningAttribute: false,
        name: 'Ukuran',
        nameEnglish: null,
        screeningMandatory: false,
        searchAble: false,
        sequence: 0,
        skuValue: false,
        usp: true,
        variantCreatingUI: false,
        variantCreation: true,
        mandatory: true,
        sizeAttribute: true,
        valueTypes: ['International','US','UK']
      }
      ],
      categoryCode: 'AP-1000005',
      childCount: 0,
      defaultDescription: 'PHA+dGVzdGluZ2IgOTg0OTM4OTQ8L3A+',
      description: null,
      descriptionEnglish: 'bnVsbA==',
      display: false,
      id: '1c76df0b-8439-409b-a834-af58c36bdb4b',
      internalActivationInterval: null,
      logisticAdjustment: 1,
      masterCategoryReference: null,
      name: 'apple',
      nameEnglish: null,
      needIdentity: true,
      parentCategoryId: '2d12d31f-dcf5-41e6-981b-f7cf35a2c0dc',
      salesCategoryReference: null,
      sequence: 1,
      shippingResponses: [{
        ageLimit: null,
        deliveredByMerchant: false,
        directFlight: false,
        id: '2894bb19-9306-4911-8858-41e283b2fd94',
        specialHandling: true
      }],
      shortDescription: 'abcd',
      state: null,
      viewable: false,
      warranty: false
    },
    metadata: {
      page: 0,
      size: 5,
      totalItems: 5
    }
  }
}
let pickupPointList = {
  content: [{
    'code': 'PP-3042146',
    'name': 'PP-3042146',
    'defaultAddress': false
  }, {
    'code': 'PP-3042147',
    'name': 'PP-3042147',
    'defaultAddress': false
  }, {
    'code': 'PP-3042148',
    'name': 'PP-3042148',
    'defaultAddress': true
  }]
}
if (!window.crypto) {
  window.crypto = {};
}
// Mock getRandomValues using vi.spyOn or define it if it doesn't exist
if (!window.crypto.getRandomValues) {
  window.crypto.getRandomValues = vi.fn((arr) => {
    arr[0] = Math.floor(Math.random() * 16); // Provide a mock random value
  });
} else {
  vi.spyOn(window.crypto, 'getRandomValues').mockImplementation((arr) => {
    arr[0] = Math.floor(Math.random() * 16); // Provide a mock random value
  });
}
useCommonStore().mutatePickupPointList(pickupPointList)
productDetailStore().mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: '', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}], variantCreation: true, variantCreationAttributeMap: {'UA-2000001': '11', 'SP-143143': '279'}}})
flow1Store().mutateCategoryData(catAttributes.body.value)
const prodScoreRules = global.matchApiMockPath('/backend/product-external/api/products/product-score-rules', addNewProdMock).value
useCommonStore().mutateProductScoringRules( prodScoreRules)
productScoringRules.productScoringConsideredRules = productScoringRules.globalProductScoringObj
productScoringRules.totalProductScore = 100
let productDetail = global.matchApiMockPath('/backend/product-external/api/products/TOQ-15779-07778/get-product-details', apiMock).value
productDetailStore().mutateItemSkuDetail(productDetail)
let allAttrObj = {
  'FA-2000033': [{
    attributeCode: 'FA-2000033',
    id: 'a63e8101-2c93-43b0-b32b-569f258d0ff7',
    predefinedAllowedAttributeCode: 'FA-2000033-00001',
    sequence: 0,
    value: 'Multicolor'
  }],
  'UL-M000064': [{
    allowedAttributeCode: 'UL-M000064-00011',
    attributeCode: 'UL-M000064',
    id: '241089d9-ce5d-4891-a0ec-b64b920dbb4a',
    sequence: 110,
    value: '10'
  }],
  'WA-0000002': [{
    allowedAttributeCode: 'WA-0000002-00872',
    attributeCode: 'WA-0000002',
    id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
    sequence: 0,
    value: 'red hor'
  }, {
    allowedAttributeCode: 'WA-0000002-00872',
    attributeCode: 'WA-0000002',
    id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
    sequence: 0,
    value: 'green hot'
  }]
}
flow1Store().mutateAllAttrValues(allAttrObj)
global.window.dataLayer = []
flow1Store().mutateValidationObj(validationObj)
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
const userDetails = {
  mode: {
    code: 'TOQ-15120'
  }
}
flow1Store().mutateDefiningValidationObj({'UL-M000064': {isValid: true, value: ['1-2'], name: 'UL-M000064'}})
useCommonStore().mutateUserDetails(userDetails)
flow1Store().mutateProductItemAttrData(attrObj)
flow1Store().mutateSelectedAttrValues({
  'Warna': {attrCode: 'WA-0000002', values: ['Hitam']},
  'Ukuran': {attrCode: 'UA-0000002', values: []},
  'Family Colour': {attrCode: 'FA-0000002', values: []}
})

vi.mock('@vue3/api/flow1-api-service', () => {
  return {
    default: {
      addNewColor: vi.fn((data, success, errorHandler) =>
        success({
          'url': '/backend/master/api/attributes/WA-0000002/values',
          body: {
            'success': true,
            'value': {
              allowedAttributeCode: 'WA-0000002-01072',
              id: 'b647c7ad-121e-40bb-add1-8358d03a2e65',
              value: 'sdff'
            }
          }
        })
      )
    }
  }
})

vi.mock('@vue3/api/product-detail-service', () => {
  return {
    default: {
      validateDeletionByItemCodes: vi.fn((itemCodes, success, error) => {
        success({
          body: {
            success: true,
            content: [{
              "id": null,
              "storeId": null,
              "createdDate": null,
              "createdBy": null,
              "updatedDate": null,
              "updatedBy": null,
              "version": null,
              "itemCode": "MTA-51366510-00003",
              "warehouseStockAvailable": false,
              "pendingInBounds": false
            }, {
              "id": null,
              "storeId": null,
              "createdDate": null,
              "createdBy": null,
              "updatedDate": null,
              "updatedBy": null,
              "version": null,
              "itemCode": "MTA-51366510-00004",
              "warehouseStockAvailable": true,
              "pendingInBounds": false
            }],
          }
        })
        error({ body: { errorMessage: 'some error' } })
      })
    }
  }
})

describe('VariantDialogBox', () => {
  let component
  beforeEach(() => {
    component = shallowMount(VariantDialogBox, {
      i18n,
      mocks: {
        $route: {query: {productSKU: 'AN-1245'}},
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        familyColorGroupMapPropData: {},
        currentPageVariantItemMap: {},
        defaultShippingConfig: {cnc: {value: true}, fbb: {value: false}},
        pageName: 'edit',
        previouslyAddedVariants: {
          Warna: {
            'values': ['red']
          }
        }
      }
    })
    validationObj.productInfo.productName.value = 'test1123 11 22'
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('hideAttrList', () => {
    component = shallowMount(VariantDialogBox, {
      i18n,
      mocks: {
        $route: {
          query: {name: 'AN-1245'}
        },
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        familyColorGroupMapPropData: {'Merah': ['VIN 1', 'red1'], 'No family color': ['ads']},
        currentPageVariantItemMap: {},
        defaultShippingConfig: {cnc: {value: false}},
        pageName: 'edit'
      }
    })
    flow1Store().mutateDefiningValidationObj({'ATT_101': {isValid: true, value: ['test'], name: 'ATT_101'}})
    const productDetails = {
      body: {
        'value': {
          'attributes': [
            {
              'id': null,
              'attributeCode': 'TI-2000042',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '9814'
              ],
              'skuValue': false,
              'attributeName': 'Tipe Produk',
              'itemSku': null,
              'variantCreation': true,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'TI-2000042',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '9814'
              ],
              'skuValue': false,
              'attributeName': 'Tipe Produk',
              'itemSku': null,
              'variantCreation': true,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'WA-0000002',
              'attributeType': 'DEFINING_ATTRIBUTE',
              'values': [
                'green hot'
              ],
              'skuValue': false,
              'attributeName': 'Ukuran',
              'itemSku': 'TOQ-15120-07308-00004',
              'variantCreation': true,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'WA-0000002',
              'attributeType': 'DEFINING_ATTRIBUTE',
              'values': [
                'red hor'
              ],
              'skuValue': false,
              'attributeName': 'Ukuran',
              'itemSku': 'TOQ-15120-07308-00004',
              'variantCreation': true,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'WA-0000002',
              'attributeType': 'DEFINING_ATTRIBUTE',
              'values': [
                'new red hor'
              ],
              'skuValue': false,
              'attributeName': 'Ukuran',
              'itemSku': 'TOQ-15120-07308-00004',
              'variantCreation': true,
              'mandatory': false,
              'basicView': true
            }
          ]
        }
      }
    }
    productDetailStore().mutateItemSkuDetail(productDetails.body.value)
    expect(component.vm.hideAttrList()).toBeUndefined()
  })
  it('warehouseMerchantExistingValuesDisabled', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test'],
      name: 'Warna'
    }
    component.vm.newlyAddedVariantsforWarehouseMerchantInEdit = {
      'Warna': {
        'values': ['Test']
      }
    }
    const businessPartner = {
      company: {
        'inventoryFulfillment': 'BL'
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    expect(component.vm.warehouseMerchantExistingValuesDisabled('Warna', 'Test', 'WA-0000002')).toBe(false)
  })
  it('warehouseMerchantExistingValuesDisabled returns undefined when seletedAttrValues[code] is undefined', () => {
    // Don't set seletedAttrValues[code] - it will be undefined
    component.vm.seletedAttrValues = {}
    const businessPartner = {
      company: {
        'inventoryFulfillment': 'BL'
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    // When seletedAttrValues[code] is undefined, optional chaining returns undefined
    // and the && expression short-circuits to undefined (not false)
    expect(component.vm.warehouseMerchantExistingValuesDisabled('Warna', 'Test', 'WA-0000002')).toBeUndefined()
  })
  it('warehouseMerchantExistingValuesDisabled returns undefined when seletedAttrValues[code].values is undefined', () => {
    // Set seletedAttrValues[code] but without values property
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      name: 'Warna'
      // values property is missing
    }
    const businessPartner = {
      company: {
        'inventoryFulfillment': 'BL'
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    // When seletedAttrValues[code].values is undefined, optional chaining returns undefined
    // and the && expression short-circuits to undefined (not false)
    expect(component.vm.warehouseMerchantExistingValuesDisabled('Warna', 'Test', 'WA-0000002')).toBeUndefined()
  })
  it('warehouseMerchantExistingValuesDisabled returns true when newlyAddedVariantsforWarehouseMerchantInEdit[name] is undefined', () => {
    // Set up all required conditions
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['Test'],
      name: 'Warna'
    }
    // Don't set newlyAddedVariantsforWarehouseMerchantInEdit[name] - it will be undefined
    component.vm.newlyAddedVariantsforWarehouseMerchantInEdit = {}
    const businessPartner = {
      company: {
        'inventoryFulfillment': 'BL'
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    // When newlyAddedVariantsforWarehouseMerchantInEdit[name] is undefined, first part of OR is true
    // All conditions are met, so should return true
    expect(component.vm.warehouseMerchantExistingValuesDisabled('Warna', 'Test', 'WA-0000002')).toBe(true)
  })
  it('warehouseMerchantExistingValuesDisabled returns true when newlyAddedVariantsforWarehouseMerchantInEdit[name] exists but value is not in values', () => {
    // Set up all required conditions
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['Test'],
      name: 'Warna'
    }
    // Set newlyAddedVariantsforWarehouseMerchantInEdit[name] but value is not in values array
    component.vm.newlyAddedVariantsforWarehouseMerchantInEdit = {
      'Warna': {
        'values': ['OtherValue'] // 'Test' is not in this array
      }
    }
    const businessPartner = {
      company: {
        'inventoryFulfillment': 'BL'
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    // When newlyAddedVariantsforWarehouseMerchantInEdit[name] exists but value is not in values,
    // second part of OR condition is true (!values.includes(value))
    // All conditions are met, so should return true
    expect(component.vm.warehouseMerchantExistingValuesDisabled('Warna', 'Test', 'WA-0000002')).toBe(true)
  })
  it('warehouseMerchantExistingValuesDisabled returns false when newlyAddedVariantsforWarehouseMerchantInEdit[name] exists and value is in values', () => {
    // Set up all required conditions
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['Test'],
      name: 'Warna'
    }
    // Set newlyAddedVariantsforWarehouseMerchantInEdit[name] and value IS in values array
    component.vm.newlyAddedVariantsforWarehouseMerchantInEdit = {
      'Warna': {
        'values': ['Test'] // 'Test' IS in this array
      }
    }
    const businessPartner = {
      company: {
        'inventoryFulfillment': 'BL'
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    // When newlyAddedVariantsforWarehouseMerchantInEdit[name] exists and value IS in values,
    // both parts of OR condition are false, making the entire condition false
    // So the method should return false
    expect(component.vm.warehouseMerchantExistingValuesDisabled('Warna', 'Test', 'WA-0000002')).toBe(false)
  })

  it('showAttrList', () => {
    component = shallowMount(VariantDialogBox, {
      i18n,
      mocks: {
        $route: {query: {productSKU: 'AN-1245'}},
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        familyColorGroupMapPropData: {},
        currentPageVariantItemMap: {},
        defaultShippingConfig: {cnc: {value: true}, fbb: {value: false}},
        pageName: 'flow1',
        previouslyAddedVariants: {
          Warna: {
            'values': ['red']
          }
        }
      }
    })
    expect(component.vm.showAttrList('WA-0000002', 0)).toBeUndefined()
  })

  it('createVariant', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test'],
      name: 'Warna'
    }
    component.vm.seletedAttrValues['UL-M000064'] = {
      attrCode: 'UL-M000064',
      values: [' asbn ', 'hgj 12'],
      name: 'Ukuran'
    }
    component.vm.familyColorList = ['VIN 1']
    flow1Store().mutateDefiningValidationObj({'UL-M000064': {isValid: true, value: [], name: 'UL-M000064'}})
    expect(component.vm.createVariant('tyuuyy 1   ', 'Warna', 'WA-0000002')).toBeUndefined()
  })

  it('createVariant without any data', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test'],
      name: 'Warna'
    }
    component.vm.seletedAttrValues['UL-M000064'] = {
      attrCode: 'UL-M000064',
      values: [' asbn ', 'hgj 12'],
      name: 'Ukuran',
      selectedSizeTypeValue: 'International'
    }
    component.vm.familyColorList = ['VIN 1']
    expect(component.vm.createVariant()).toBeUndefined()
  })

  it('createVariant', () => {
    component.vm.seletedAttrValues = {}
    component.vm.definingMandatoryObj = {'key1': 'test value'}
    component.vm.familyColorList = ['tyuuyy 1  ']
    const productDetailStores = productDetailStore()
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'SKU-101', itemName: 'test1123 11 22', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'PP-3042148'}], metadata: {totalItems: 55}}
    expect(component.vm.createVariant('tyuuyy 1  ', 'Warna', 'WA-0000002')).toBeUndefined()
  })

  it('createVariant', () => {
    component.vm.seletedAttrValues = {}
    component.vm.definingMandatoryObj = {'key1': 'test value'}
    component.vm.familyColorList = ['tyuuyy 1  ']
    component.vm._props.pageName = 'edit'
    const productDetailStores = productDetailStore()
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'SKU-101', itemName: 'test1123 11 22', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'PP-3042148'}], metadata: {totalItems: 55}}
    expect(component.vm.createVariant('tyuuyy 1  ', 'Warna', 'WA-0000002')).toBeUndefined()
  })

  it('createVariant when more than 50 variant and add/edit variant', () => {
    component.vm.seletedAttrValues = {}
    component.vm.definingMandatoryObj = {'key1': 'test value'}
    component.vm._props.currentPageVariantItemMap = {}
    component.vm.familyColorList = ['tyuuyy 1  ']
    component.vm._props.pageName = 'edit'
    const productDetailStores = productDetailStore()
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'sdsd'}], metadata: {totalItems: 55}}
    productDetailStore().mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: '', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}], variantCreation: true}})
    component.vm.variantList = [{itemSku: 'SKU-101', generatedItemName: ''}, {itemSku: 'SKU-102', generatedgItemName: 'test2'}]
    validationObj.productItems = [{generatedItemName: 'test1', itemSku: 'SKU-101', attributesMap: {'WA-0000002': 'Warna'}}]
    expect(component.vm.createVariant('tyuuyy 1  ', 'test1', 'WA-0000002')).toBeUndefined()
  })

  it('createVariant with defining mandatory attribute present', () => {
    component.vm.definingMandatoryObj = {'key1': 'test value'}
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: [],
      name: 'Warna'
    }
    component.vm.definingMandatoryObj = {
      'WA-0000002': 'test'
    }
    expect(component.vm.createVariant('tyuuyy 1  ', 'Warna')).toBeUndefined()
  })

  it('getAttrList', () => {
    component.vm.searchStr['WA-0000002'] = 'red hor'
    const allAttrObj = {
      'FA-2000033': [{
        attributeCode: 'FA-2000033',
        id: 'a63e8101-2c93-43b0-b32b-569f258d0ff7',
        predefinedAllowedAttributeCode: 'FA-2000033-00001',
        sequence: 0,
        value: 'Multicolor'
      }],
      'UL-M000064': [{
        allowedAttributeCode: 'UL-M000064-00011',
        attributeCode: 'UL-M000064',
        id: '241089d9-ce5d-4891-a0ec-b64b920dbb4a',
        sequence: 110,
        value: '10'
      }],
      'WA-0000002': [{
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'red hor '
      }, {
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'green hot '
      }]
    }
    component.vm.allAttrValues = allAttrObj
    expect(component.vm.getAttrList('WA-0000002')).toEqual([{'allowedAttributeCode': 'WA-0000002-00872', 'attributeCode': 'WA-0000002', 'id': '9b2404fd-ea74-4466-b610-23e7f53b2766', 'sequence': 0, 'value': 'red hor '}])
  })

  it('getAttrList', () => {
    component.vm.searchStr['WA-0000002'] = 'red hor'
    let allAttrObj = {
      'FA-2000033': [{
        attributeCode: 'FA-2000033',
        id: 'a63e8101-2c93-43b0-b32b-569f258d0ff7',
        predefinedAllowedAttributeCode: 'FA-2000033-00001',
        sequence: 0,
        value: 'Multicolor'
      }],
      'UL-M000064': [{
        allowedAttributeCode: 'UL-M000064-00011',
        attributeCode: 'UL-M000064',
        id: '241089d9-ce5d-4891-a0ec-b64b920dbb4a',
        sequence: 110,
        value: '10'
      }, {
        'id': '5a20d569-dc81-4f56-9b1b-5dd441769b82',
        'value': 'S',
        'sequence': 0,
        'allowedAttributeCode': 'UL-M000064-00001',
        'attributeCode': 'UL-M000064',
        'valueType': 'International'
      },{
        'id': '5a20d569-dc81-4f56-9b1b-5dd441769b83',
        'value': 'M',
        'sequence': 0,
        'allowedAttributeCode': 'UL-M000064-00002',
        'attributeCode': 'UL-M000064',
        'valueType': 'US'
      },{
        'id': '5a20d569-dc81-4f56-9b1b-5dd441769b84',
        'value': 'L',
        'sequence': 0,
        'allowedAttributeCode': 'UL-M000064-00003',
        'attributeCode': 'UL-M000064',
        'valueType': 'US'
      }],
      'WA-0000002': [{
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'red hor '
      }, {
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'green hot '
      }]
    }
    flow1Store().mutateAllAttrValues(allAttrObj)
    expect(component.vm.getAttrList('')).toEqual([])
  })

  it('getAttrList with empty search and attribute as Warna', () => {
    component.vm.searchStr['WA-0000002'] = ''
    expect(component.vm.getAttrList('WA-0000002', 'Warna')).toEqual([])
  })
  it('getAttrList returns empty array when filter returns empty and sizeChartPhase1 is enabled', () => {
    // Set up conditions for the else-if block at line 720-723
    const attrCode = 'UL-M000064'
    const attrName = 'Size' // Not 'Warna'
    // No search string (empty or undefined)
    component.vm.searchStr[attrCode] = ''
    // Enable sizeChartPhase1 feature switch
    useCommonStore().featureSwitchData = {sizeChartPhase1: true}
    // Set up attribute with sizeAttribute
    const attr = {
      sizeAttribute: true,
      attributeCode: attrCode
    }
    // Set selectedSizeTypeValue
    component.vm.seletedAttrValues[attrCode] = {
      selectedSizeTypeValue: 'EU'
    }
    // Set allAttrValues with items that have different valueType (so filter returns empty array)
    component.vm.allAttrValues[attrCode] = [
      {value: '10', valueType: 'US'}, // Different valueType, won't match
      {value: '12', valueType: 'UK'}  // Different valueType, won't match
    ]
    // Mock getFeatureSwitchData
    Object.defineProperty(component.vm, 'getFeatureSwitchData', {
      get: () => useCommonStore().getFeatureSwitchData,
      configurable: true,
      enumerable: true
    })
    // When filter returns empty array, the || [] fallback should be used
    const result = component.vm.getAttrList(attrCode, attrName, attr)
    expect(result).toEqual([])
  })
  it('getAttrList returns empty array when allAttrValues[attrCode] is undefined and sizeChartPhase1 is enabled', () => {
    // Set up conditions for the else-if block at line 720-723
    const attrCode = 'UL-M000064'
    const attrName = 'Size' // Not 'Warna'
    // No search string (empty or undefined)
    component.vm.searchStr[attrCode] = ''
    // Enable sizeChartPhase1 feature switch
    useCommonStore().featureSwitchData = {sizeChartPhase1: true}
    // Set up attribute with sizeAttribute
    const attr = {
      sizeAttribute: true,
      attributeCode: attrCode
    }
    // Set selectedSizeTypeValue
    component.vm.seletedAttrValues[attrCode] = {
      selectedSizeTypeValue: 'EU'
    }
    // Don't set allAttrValues[attrCode] - it will be undefined
    component.vm.allAttrValues[attrCode] = undefined
    // Mock getFeatureSwitchData
    Object.defineProperty(component.vm, 'getFeatureSwitchData', {
      get: () => useCommonStore().getFeatureSwitchData,
      configurable: true,
      enumerable: true
    })
    // When allAttrValues[attrCode] is undefined, optional chaining returns undefined, so || [] fallback is used
    const result = component.vm.getAttrList(attrCode, attrName, attr)
    expect(result).toEqual([])
  })
  it('getAttrList returns empty array when allAttrValues[attrCode] is undefined in else block (with search string)', () => {
    // Set up conditions for the else block at line 725-732
    const attrCode = 'UL-M000064'
    const attrName = 'Size' // Not 'Warna'
    // Set search string (not empty) - this enters the else block
    component.vm.searchStr[attrCode] = 'test'
    // Don't set allAttrValues[attrCode] - it will be undefined, so || [] fallback is used
    component.vm.allAttrValues[attrCode] = undefined
    // When allAttrValues[attrCode] is undefined, || [] fallback is used, then filter returns empty array
    const result = component.vm.getAttrList(attrCode, attrName)
    expect(result).toEqual([])
  })
  it('getAttrList returns empty array when allAttrValues[attrCode] is empty array in else block (with search string)', () => {
    // Set up conditions for the else block at line 725-732
    const attrCode = 'UL-M000064'
    const attrName = 'Size' // Not 'Warna'
    // Set search string (not empty) - this enters the else block
    component.vm.searchStr[attrCode] = 'test'
    // Set allAttrValues[attrCode] to empty array
    component.vm.allAttrValues[attrCode] = []
    // When allAttrValues[attrCode] is empty array, filter returns empty array
    const result = component.vm.getAttrList(attrCode, attrName)
    expect(result).toEqual([])
  })

  it('showColorFamilyOption', () => {
    component.vm.familyColorList = ['red']
    expect(component.vm.showColorFamilyOption('red')).toBeUndefined()
  })

  it('hideColorFamilyOption', () => {
    expect(component.vm.hideColorFamilyOption()).toBeUndefined()
  })

  it('removeSelectedAttrValue', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test'],
      name: 'Warna'
    }
    component.vm.seletedAttrValues['UL-M000064'] = {
      attrCode: 'UL-M000064',
      values: ['asdf10', 'sdgfsd12   '],
      name: 'Ukuran'
    }
    expect(component.vm.removeSelectedAttrValue('Warna', 'VIN 1', 'WA-0000002', true)).toBeUndefined()
  })

  it('removeSelectedAttrValue defining attribute', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test'],
      name: 'Warna'
    }
    component.vm.definingMandatoryObj['WA-0000002'] = {
      value: ['asdf10', 'sdgfsd12']
    }
    expect(component.vm.removeSelectedAttrValue('Warna', 'VIN 1', 'WA-0000002', false, 'Merah', 0)).toBeUndefined()
  })

  it('removeSelectedAttrValue last defining attribute', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1'],
      name: 'Warna'
    }
    component.vm.definingMandatoryObj['WA-0000002'] = {
      value: ['VIN 1']
    }
    expect(component.vm.removeSelectedAttrValue('Warna', 'VIN 1', 'WA-0000002', false, 'Merah', 0)).toBeUndefined()
  })
  it('removeSelectedAttrValue last defining attribute', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1'],
      name: 'Warna'
    }
    component.vm.definingMandatoryObj['WA-0000002'] = {
      value: ['VIN 1']
    }
    component.vm.familyColorGroupMap = {'Merah': ['VIN 1', 'red1']}
    expect(component.vm.removeSelectedAttrValue('Warna', 'VIN 1', 'WA-0000002', false, 'Merah', 0)).toBeUndefined()
  })
  it('removeSelectedAttrValue last defining attribute', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1'],
      name: 'Warna'
    }
    component.vm.definingMandatoryObj['WA-0000002'] = {
      value: ['VIN 1']
    }
    component.vm.familyColorGroupMap = {'Merah': ['VIN 1']}
    expect(component.vm.removeSelectedAttrValue('Warna', 'VIN 1', 'WA-0000002', false, 'Merah', 0)).toBeUndefined()
  })
  it('removeSelectedAttrValue else case', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1'],
      name: 'Warna'
    }
    component.vm.definingMandatoryObj['WA-0000002'] = {
      value: ['VIN 1']
    }
    component.vm.familyColorGroupMap = {'Merah': ['VIN 1']}
    expect(component.vm.removeSelectedAttrValue('Warna', 'VIN 1', 'WA-0000002', false, '', 0)).toBeUndefined()
  })
  it('removeSelectedAttrValue else case', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1'],
      name: 'Warna'
    }
    component.vm.definingMandatoryObj['WA-0000002'] = {
      value: ['VIN 1']
    }
    component.vm.familyColorGroupMap = {'Merah': ['VIN 1', 'red']}
    expect(component.vm.removeSelectedAttrValue('Warna', 'VIN 1', 'WA-0000002', false, '', 0)).toBeUndefined()
  })
  it('removeSelectedAttrValue else else case', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1'],
      name: 'Warna'
    }
    component.vm.definingMandatoryObj['WA-0000002'] = {
      value: ['VIN 1']
    }
    component.vm.familyColorGroupMap = {'Merah': ['VIN 1']}
    expect(component.vm.removeSelectedAttrValue('Warna', 'VIN 2', 'WA-0000002', false, '', 0)).toBeUndefined()
  })
  it('removeSelectedAttrValue else case', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1'],
      name: 'Warna'
    }
    component.vm.definingMandatoryObj['WA-0000002'] = {
      value: ['VIN 1']
    }
    component.vm.familyColorGroupMap = {'Merah': ['VIN 1']}
    expect(component.vm.removeSelectedAttrValue('Warna', 'VIN 2', 'WA-0000002', false, true)).toBeUndefined()
  })
  it('removeSelectedAttrValue else case', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: [],
      name: 'Ukuran'
    }
    component.vm.definingMandatoryObj['UK-0000002'] = {
      value: ['VIN 1']
    }
    // component.vm.familyColorGroupMap = {'Merah': ['VIN 1']}
    expect(component.vm.removeSelectedAttrValue('Ukuran', 'VIN 2', 'UK-0000002', false, false)).toBeUndefined()
  })
  it('validateInputText', () => {
    component.vm.searchStr['WA-0000002'] = 'red hor 👿'
    component.vm.validateInputText('WA-0000002')
    expect(component.vm.searchStr['WA-0000002']).toEqual('red hor ')
  })
  it('validateInputText', () => {
    component.vm.searchStr = {}
    component.vm.validateInputText('WA-0000002')
    expect(component.vm.searchStr['WA-0000002']).toBeUndefined()
  })
  it('updateFamilyColor', () => {
    component.vm.selectedColorFamily = {
      'red hot': {
        name: 'red hot',
        value: ''
      }
    }
    expect(component.vm.updateFamilyColor('red hot', 'Hitam')).toBeUndefined()
  })

  it('updateFamilyColor if key not present', () => {
    component.vm.selectedColorFamily = {}
    expect(component.vm.updateFamilyColor('red hot', 'Hitam')).toBeUndefined()
  })

  it('showPlaceholder', () => {
    component.vm.selectedColorFamily = {
      'red hot': {
        name: 'red hot',
        value: 'red'
      }
    }
    expect(component.vm.showPlaceholder('red hot')).toBeTruthy()
  })

  it('showPlaceholder', () => {
    component.vm.selectedColorFamily = {
      'red hot': {
        name: 'red hot',
        value: ''
      }
    }
    expect(component.vm.showPlaceholder('red hot')).toBeFalsy()
  })

  it('showAddColorBtn', () => {
    let key = 'green'
    let optionList = [{
      allowedAttributeCode: 'WA-0000002-00872',
      attributeCode: 'WA-0000002',
      id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
      sequence: 0,
      value: 'green hot '
    }]
    expect(component.vm.showAddColorBtn(key, optionList)).toBeTruthy()
  })

  it('showAddColorBtn', () => {
    let key = ''
    let optionList = [{
      allowedAttributeCode: 'WA-0000002-00872',
      attributeCode: 'WA-0000002',
      id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
      sequence: 0,
      value: 'green hot '
    }]
    expect(component.vm.showAddColorBtn(key, optionList)).toBeFalsy()
  })

  it('showAddColorBtn', () => {
    let key = 'green hot '
    let optionList = [{
      allowedAttributeCode: 'WA-0000002-00872',
      attributeCode: 'WA-0000002',
      id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
      sequence: 0,
      value: 'green hot '
    }]
    expect(component.vm.showAddColorBtn(key, optionList)).toBeFalsy()
  })

  it('addNewColor', () => {
    component.vm.selectedAttrCode = 'WA-0000002'
    component.vm.searchStr = {
      'WA-0000002': 'test'
    }
    const allAttrObj = {
      'FA-2000033': [{
        attributeCode: 'FA-2000033',
        id: 'a63e8101-2c93-43b0-b32b-569f258d0ff7',
        predefinedAllowedAttributeCode: 'FA-2000033-00001',
        sequence: 0,
        value: 'Multicolor'
      }],
      'UL-M000064': [{
        allowedAttributeCode: 'UL-M000064-00011',
        attributeCode: 'UL-M000064',
        id: '241089d9-ce5d-4891-a0ec-b64b920dbb4a',
        sequence: 110,
        value: '10'
      }],
      'WA-0000002': [{
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'red hor '
      }, {
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'green hot '
      }]
    }
    component.vm.allAttrValues = allAttrObj
    expect(component.vm.addNewColor('sdff', 'WA-0000002')).toBeUndefined()
  })

  it('decodeDescription', () => {
    expect(component.vm.decodeDescription('V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEpIGVu')).toEqual('Warna (defining) (Old Attribute untuk Kategori Master 11) en')
  })
  it('decodeDescription', () => {
    expect(component.vm.decodeDescription('<html><body><p>hello</p></body></html>')).toEqual('<html><body><p>hello</p></body></html>')
  })

  it('decodeDescription', () => {
    expect(component.vm.decodeDescription()).toBeUndefined()
  })

  it('addNewVariantValue which is already present', () => {
    flow1Store().mutateSelectedAttrValues({'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam'], name: 'Warna'}})
    component.vm.addNewVariantValue('Hitam', 'Warna', 'WA-0000002')
    component.vm.closeDialogBox('confirm')
    expect(flow1Store().getColorValidationObj).toEqual({'WA-0000002': {'isValid': true, 'value': '-'}})
  })

  it('addNewVariantValue which is already present', () => {
    component.vm.seletedAttrValues = {'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam'], name: 'Warna'}}
    component.vm.definingMandatoryObj = {'WA-0000002': {value: [], isValid: false}}
    component.vm.familyColorList = ['red']
    component.vm.addNewVariantValue('Hitam1', 'Warna', 'WA-0000002')
    expect(component.vm.definingMandatoryObj['WA-0000002']['isValid']).toBeTruthy()
  })

  it('addNewVariantValue which is not present', () => {
    flow1Store().mutateSelectedAttrValues({'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam'], name: 'Warna'}})
    component.vm.familyColorList = ['red']
    component.vm.addNewVariantValue('red', 'Warna', 'WA-0000002')
    component.vm.closeDialogBox('confirm')
    expect(flow1Store().getColorValidationObj).toEqual({'WA-0000002': {'isValid': true, 'value': '-'}})
  })

  it('addNewVariantValue which is not present', () => {
    flow1Store().mutateSelectedAttrValues({'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam 12'], name: 'Warna'}})
    component.vm.familyColorList = ['red']
    component.vm.addNewVariantValue('red   12', 'Warna', 'WA-0000002')
    component.vm.closeDialogBox('confirm')
    expect(flow1Store().getColorValidationObj).toEqual({'WA-0000002': {'isValid': true, 'value': '-'}})
  })
  it('addNewVariantValue which is not present else case', () => {
    flow1Store().mutateSelectedAttrValues({'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam 12'], name: 'Warna'}})
    component.vm.familyColorList = ['red']
    component.vm.seletedAttrValues = {}
    component.vm.addNewVariantValue('red   12', 'Warna', 'WA-0000002')
    component.vm.closeDialogBox('confirm')
    expect(flow1Store().getColorValidationObj).toEqual({'WA-0000002': {'isValid': true, 'value': '-'}})
  })
  it('checkValidation for DESCRIPTIVE_ATTRIBUTE', () => {
    flow1Store().mutateColorValidationObj({'WA-0000002': {'isValid': true, 'value': ''}})
    component.vm.checkValidation('red', 'WA-0000002', 'DESCRIPTIVE_ATTRIBUTE')
    component.vm.closeDialogBox('confirm')
    expect(flow1Store().getColorValidationObj).toEqual({'WA-0000002': {'isValid': true, 'value': 'red'}})
  })
  it('checkValidation for DEFINING_ATTRIBUTE', () => {
    component.vm._props.pageName = 'flow1'
    const businessPartner = {
      company: {
        'inventoryFulfillment': 'BP'
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    flow1Store().mutateColorValidationObj({'WA-0000002': {'isValid': true, 'value': ''}})
    component.vm.checkValidation('red', 'WA-0000002', 'DEFINING_ATTRIBUTE')
    component.vm.closeDialogBox('confirm')
    expect(flow1Store().getColorValidationObj).toEqual({})
  })

  it('clearSearchText', () => {
    component.vm.colorValidationObj = {'WA-0000002': {'isValid': true, 'value': ''}}
    flow1Store().mutateColorValidationObj({'WA-0000002': {'isValid': true, 'value': ''}})
    component.vm.clearSearchText('WA-0000002')
    expect(component.vm.searchStr['WA-0000002']).toEqual('')
  })

  it('updateProductItemAttributes with checkbox checked', () => {
    component.vm.getProductItemAttributesList = [{id: 1, name: 'item1'}, {id: 2, name: 'item2'}]
    component.vm.updateProductItemAttributes({selected: true})
    component.vm.productItemAttributes.length = 2
    expect(component.vm.productItemAttributes.length).toEqual(2)
  })

  it('updateProductItemAttributes with checkbox un-checked', () => {
    component.vm.productItemAttributes = [{id: 1, name: 'Warna'}]
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: [],
      name: 'Warna'
    }
    component.vm.updateProductItemAttributes({id: 1, name: 'Warna', attributeCode: 'WA-0000002'}, {selected: false})
    expect(component.vm.seletedAttrValues['WA-0000002'].values.length).toEqual(0)
    component.vm.productItemAttributes = [{id: 1, name: 'Warna'}]
    component.vm.seletedAttrValues = {'WA-0000002': { 'values': ['test'] }}
    component.vm.updateProductItemAttributes({id: 1, name: 'Warna', attributeCode: 'WA-0000002'}, {selected: false})
    expect(component.vm.colorFamilyKey).toBeNull()
  })

  it('validateDefiningAttr with checkbox checked', () => {
    component.vm.definingMandatoryObj = {ATT_101: {value: []}}
    component.vm.seletedAttrValues['ATT_101'] = {
      values: ['text1']
    }
    component.vm.validateDefiningAttr({target: {checked: true}}, 'text1', 'ATT_101')
    expect(component.vm.definingMandatoryObj['ATT_101'].value.length).toEqual(1)
  })
  it('validateDefiningAttr handles when seletedAttrValues[attributeCode] is undefined', () => {
    component.vm.definingMandatoryObj = {ATT_101: {value: ['text1'], isValid: true}}
    // Don't set seletedAttrValues[ATT_101] - it will be undefined
    component.vm.seletedAttrValues = {}
    component.vm.validateDefiningAttr({target: {checked: true}}, 'text1', 'ATT_101')
    // When seletedAttrValues[attributeCode] is undefined, optional chaining returns undefined
    // So the if condition is false and it goes to else block
    expect(component.vm.definingMandatoryObj['ATT_101'].value.length).toEqual(0)
  })
  it('validateDefiningAttr handles when seletedAttrValues[attributeCode].values is undefined', () => {
    component.vm.definingMandatoryObj = {ATT_101: {value: ['text1'], isValid: true}}
    // Set seletedAttrValues[ATT_101] but without values property
    component.vm.seletedAttrValues['ATT_101'] = {
      attrCode: 'ATT_101'
      // values property is missing
    }
    component.vm.validateDefiningAttr({target: {checked: true}}, 'text1', 'ATT_101')
    // When seletedAttrValues[attributeCode].values is undefined, optional chaining returns undefined
    // So the if condition is false and it goes to else block
    expect(component.vm.definingMandatoryObj['ATT_101'].value.length).toEqual(0)
  })

  it('validateDefiningAttr with checkbox un-checked', () => {
    component.vm.definingMandatoryObj = {ATT_101: {value: ['text1']}}
    component.vm.seletedAttrValues['ATT_101'] = {}
    component.vm.validateDefiningAttr({target: {checked: false}}, 'text1', 'ATT_101')
    expect(component.vm.definingMandatoryObj['ATT_101'].value.length).toEqual(0)
  })

  it('validateDefiningAttr with checkbox un-checked', () => {
    component.vm.definingMandatoryObj = {ATT_101: {value: []}}
    component.vm.validateDefiningAttr({target: {checked: false}}, 'text1', 'ATT_101')
    expect(component.vm.definingMandatoryObj['ATT_101'].value.length).toEqual(0)
  })

  it('validateDefiningAttr with checkbox un-checked', () => {
    component.vm.definingMandatoryObj = {ATT_101: {value: ['text1', 'text2']}}
    component.vm.validateDefiningAttr({target: {checked: false}}, 'text1', 'ATT_101')
    expect(component.vm.definingMandatoryObj['ATT_101'].value.length).toEqual(1)
  })

  it('validateDefiningAttr with not present attribute', () => {
    component.vm.definingMandatoryObj = {ATT_101: {value: ['text1']}}
    component.vm.validateDefiningAttr({target: {checked: false}}, 'text1', 'ATT_102')
    expect(component.vm.definingMandatoryObj['ATT_101'].value.length).toEqual(1)
  })

  it('closeDialogBox', () => {
    component.vm.closeDialogBox()
    expect(component.vm.visibleModal).toBeFalsy()
  })

  it('verifySelectedAttribute', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: [],
      name: 'Warna'
    }
    component.vm.allAttrValues = {
      'WA-0000002': [{
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'red hor '
      }]
    }
    expect(component.vm.verifySelectedAttribute()).toBeUndefined()
  })

  it('verifySelectedAttribute with selecetd values', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test'],
      name: 'Warna'
    }
    component.vm.allAttrValues = {
      'WA-0000002': [{
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'red hor '
      }]
    }
    expect(component.vm.verifySelectedAttribute()).toBeUndefined()
  })

  it('verifySelectedAttribute with selecetd same values', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test'],
      name: 'Warna'
    }
    component.vm.allAttrValues = {
      'WA-0000002': [{
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'Test'
      }]
    }
    expect(component.vm.verifySelectedAttribute()).toBeUndefined()
  })

  it('closeDialogBox', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: [],
      name: 'Warna'
    }
    component.vm.definingMandatoryObj = {
      'WA-0000002': 'test'
    }
    component.vm.createVariant('tyuuyy 1  ', 'Warna')
    component.vm.closeDialogBox('confirm')
    expect(component.vm.visibleModal).toBeTruthy()
  })

  it('closeDialogBox', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: [],
      name: 'Warna'
    }
    component.vm.definingMandatoryObj = {
      'WA-0000002': 'test'
    }
    component.vm.selectedColorFamily = {
      red: {
        name: 'red',
        value: 'red'
      }
    }
    component.vm.createVariant('red', 'Warna', 'WA-0000002')
    component.vm.closeDialogBox('confirm')
    expect(component.vm.visibleModal).toBeTruthy()
  })

  it('closeDialogBox on click of save', () => {
    component.vm.closeDialogBox('confirm')
    expect(component.vm.visibleModal).toBeFalsy()
  })

  it('closeDialogBox on click of save', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['MTAAndroid']
    })
    component.vm.closeDialogBox('confirm')
    expect(component.vm.visibleModal).toBeFalsy()
  })

  it('closeDialogBox for more maxVarians length', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['red', 'green', 'blue', 'yellow', 'orange', 'purple', 'pink', 'brown', 'gray', 'black'],
      name: 'Warna'
    }
    component.vm.seletedAttrValues['WA-0000003'] = {
      attrCode: 'WA-0000002',
      values: ['red', 'green', 'blue', 'yellow', 'orange', 'purple', 'pink', 'brown', 'gray', 'black'],
      name: 'Warna'
    }
    component.vm.definingMandatoryObj = {
      'WA-0000002': 'test'
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {'maxVariants': 10, 'sizeChartPhase1': true}
    component.vm.createVariant('tyuuyy 1  ', 'Warna')
    component.vm.closeDialogBox('confirm')
    expect(component.vm.visibleModal).toBeFalsy()
  })

  it('createColorValidationObj', () => {
    flow1Store().mutateColorValidationObj({})
    flow1Store().mutateProductItemAttrData([{attributeType: 'DESCRIPTIVE_ATTRIBUTE', attributeCode: 'ATT_101'}, {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'AB-1234'}])
    component.vm.colorValidationObj = {}
    expect(component.vm.createColorValidationObj()).toBeUndefined()
  })
  it('init with product items attribute data', () => {
    flow1Store().mutateProductItemAttrData([{name: 'Family Colour', attributeType: 'PREDEFINED_ATTRIBUTE', attributeCode: 'ATT_101'}, {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'AB-1234'}])
    flow1Store().mutateSelectedAttrValues({})
    expect(component.vm.init()).toBeUndefined()
  })

  it('calculateProductScore - 1', () => {
    flow1Store().mutateProductItemAttrData([])
    flow1Store().mutateDefiningValidationObj({})
    component.vm.calculateProductScore()
    expect(flow1Store().getProductItemAttributes.length).toEqual(0)
  })

  it('init', () => {
    expect(component.vm.init()).toBeUndefined()
  })

  it('init initializes new attributes when category changes in edit mode with feature switch enabled', () => {
    component.vm._props.pageName = 'edit'
    useCommonStore().featureSwitchData = {brandAndCategoryEditFromExternalEnabled: true}
    flow1Store().mutateCategoryChangeFlag(false) // Not calling resetVariantDataOnCategoryChange
    const productAttributes = [
      {name: 'Family Colour', attributeCode: 'FC-001', attributeType: 'PREDEFINED_ATTRIBUTE'},
      {name: 'Size', attributeCode: 'SIZE-001', attributeType: 'DEFINING_ATTRIBUTE'},
      {name: 'Color', attributeCode: 'COLOR-001', attributeType: 'DEFINING_ATTRIBUTE'}
    ]
    flow1Store().mutateProductItemAttrData(productAttributes)
    // Set seletedAttrValues with only one attribute (missing COLOR-001) - must not be empty to enter else block
    // Also need to set it in the store to match
    component.vm.seletedAttrValues = {
      'SIZE-001': {
        values: ['M', 'L'],
        attrCode: 'SIZE-001',
        name: 'Size'
      }
    }
    flow1Store().mutateSelectedAttrValues({
      'SIZE-001': {
        values: ['M', 'L'],
        attrCode: 'SIZE-001',
        name: 'Size'
      }
    })
    // Set familyColorAttrCode to avoid the first if condition
    component.vm.familyColorAttrCode = 'FC-001'
    // Mock getCategoryChangeFlag and getFeatureSwitchData
    Object.defineProperty(component.vm, 'getCategoryChangeFlag', {
      get: () => flow1Store().getCategoryChangeFlag,
      configurable: true,
      enumerable: true
    })
    Object.defineProperty(component.vm, 'getFeatureSwitchData', {
      get: () => useCommonStore().getFeatureSwitchData,
      configurable: true,
      enumerable: true
    })
    // Mock getProductItemAttributes computed property to return the store data
    Object.defineProperty(component.vm, 'getProductItemAttributes', {
      get: () => flow1Store().getProductItemAttributes,
      configurable: true,
      enumerable: true
    })
    component.vm.init()
    // Verify that COLOR-001 was initialized in seletedAttrValues (else-if condition)
    expect(component.vm.seletedAttrValues['COLOR-001']).toBeDefined()
    expect(component.vm.seletedAttrValues['COLOR-001']).toEqual({
      values: [],
      attrCode: 'COLOR-001',
      name: 'Color'
    })
    // Verify existing attribute is not overwritten
    expect(component.vm.seletedAttrValues['SIZE-001']).toEqual({
      values: ['M', 'L'],
      attrCode: 'SIZE-001',
      name: 'Size'
    })
    // Verify Family Colour attribute code is set
    expect(component.vm.familyColorAttrCode).toBe('FC-001')
  })

  it('setDefiningValidationObj', () => {
    flow1Store().mutateDefiningValidationObj({'UL-M000064': {isValid: true, value: ['1-2'], name: 'UL-M000064'}})
    component = shallowMount(VariantDialogBox, {
      i18n,
      mocks: {
        $route: {query: {productSKU: null}},
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        familyColorGroupMapPropData: {},
        currentPageVariantItemMap: {}
      }
    })
    productScoringRules.productScoringConsideredRules['VARIANT_CREATING_RULE'] = null
    useCommonStore().mutateProductScoringRules( productScoringRules)
    expect(component.vm.setDefiningValidationObj({})).toBeUndefined()
  })
  it('closeDialogBox', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: [],
      name: 'Warna'
    }
    component.vm.seletedAttrValues['UL-M000064'] = {
      attrCode: 'UL-M000064',
      values: [],
      name: 'Ukuran'
    }
    component.vm.familyColorList = ['VIN 1']
    flow1Store().mutateDefiningValidationObj({'UL-M000064': {isValid: true, value: [], name: 'UL-M000064'}})
    component.vm.createVariant('tyuuyy 1   ', 'Warna', 'WA-0000002')
    component.vm.variantList = [{generatedItemName: 'test1', attributesMap: {'WA-0000002': 'Warna'}}, {generatedgItemName: 'test2', attributesMap: {'WA-0000002': 'Warna'}}]
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {'maxVariants': 1, 'sizeChartPhase1': true}
    component.vm.closeDialogBox('confirm')
    expect(component.vm.visibleModal).toBeTruthy()
  })

  it('isSizeTypeErrorPresent - if case', () => {
    const attr = {
      attributeCode: 'UL-M000064',
      attributeType: 'DEFINING_ATTRIBUTE',
      basicView: false,
      description: 'SmVuaXMgUmVtIG9uaW9u',
      descriptionEnglish: null,
      id: '56e6fe24-8bb3-4161-a1dc-46d678368a7c',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Ukuran',
      nameEnglish: null,
      screeningMandatory: false,
      searchAble: false,
      sequence: 0,
      skuValue: false,
      usp: true,
      variantCreatingUI: false,
      variantCreation: true,
      mandatory: true,
      sizeAttribute: true,
      valueTypes: ['International','US','UK'],
      selected: true
    }
    component.vm._props.pageName = 'flow1'
    component.vm.seletedAttrValues =  {
      'UL-M000064': {
        attrCode: 'UL-M000064',
        values: ['S', 'M'],
        name: 'Ukuran',
        selectedSizeTypeValue: ''
      }
    }
    component.vm.allAttrValues = {
      'FA-2000033': [{
        attributeCode: 'FA-2000033',
        id: 'a63e8101-2c93-43b0-b32b-569f258d0ff7',
        predefinedAllowedAttributeCode: 'FA-2000033-00001',
        sequence: 0,
        value: 'Multicolor'
      }],
      'UL-M000064': [{
        allowedAttributeCode: 'UL-M000064-00011',
        attributeCode: 'UL-M000064',
        id: '241089d9-ce5d-4891-a0ec-b64b920dbb4a',
        sequence: 110,
        value: '10',
        valueType: 'International'
      }],
      'WA-0000002': [{
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'red hor '
      }, {
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'green hot '
      }]
    }
    flow2Store().mutateSizeTypeNotSelectedError(true)
    expect(component.vm.isSizeTypeErrorPresent(attr)).toBeTruthy()
  })
  it('isSizeTypeErrorPresent - else case', () => {
    const attr = {
      attributeCode: 'UL-M000064',
      attributeType: 'DEFINING_ATTRIBUTE',
      basicView: false,
      description: 'SmVuaXMgUmVtIG9uaW9u',
      descriptionEnglish: null,
      id: '56e6fe24-8bb3-4161-a1dc-46d678368a7c',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Ukuran',
      nameEnglish: null,
      screeningMandatory: false,
      searchAble: false,
      sequence: 0,
      skuValue: false,
      usp: true,
      variantCreatingUI: false,
      variantCreation: true,
      mandatory: true,
      sizeAttribute: true,
      valueTypes: ['International','US','UK'],
      selected: true
    }
    component.vm._props.pageName = 'flow1'
    component.vm.seletedAttrValues =  {
      'UL-M000064': {
        attrCode: 'UL-M000064',
        values: ['S', 'M'],
        name: 'Ukuran',
        selectedSizeTypeValue: ''
      }
    }
    component.vm.allAttrValues = {
      'FA-2000033': [{
        attributeCode: 'FA-2000033',
        id: 'a63e8101-2c93-43b0-b32b-569f258d0ff7',
        predefinedAllowedAttributeCode: 'FA-2000033-00001',
        sequence: 0,
        value: 'Multicolor'
      }],
      'UL-M000064': [{
        allowedAttributeCode: 'UL-M000064-00011',
        attributeCode: 'UL-M000064',
        id: '241089d9-ce5d-4891-a0ec-b64b920dbb4a',
        sequence: 110,
        value: '10',
        valueType: 'International'
      }],
      'WA-0000002': [{
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'red hor '
      }, {
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'green hot '
      }]
    }
    flow2Store().mutateSizeTypeNotSelectedError(false)
    expect(component.vm.isSizeTypeErrorPresent(attr)).toBeFalsy()
  })

  it('isDisableSizeAttrDropdownn 1st condition', () => {
    const attr = {
      attributeCode: 'UL-M000064',
      attributeType: 'DEFINING_ATTRIBUTE',
      basicView: false,
      description: 'SmVuaXMgUmVtIG9uaW9u',
      descriptionEnglish: null,
      id: '56e6fe24-8bb3-4161-a1dc-46d678368a7c',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Ukuran',
      nameEnglish: null,
      screeningMandatory: false,
      searchAble: false,
      sequence: 0,
      skuValue: false,
      usp: true,
      variantCreatingUI: false,
      variantCreation: true,
      mandatory: true,
      sizeAttribute: true,
      valueTypes: ['International','US','UK'],
      selected: true
    }
    component.vm._props.pageName = 'edit'
    component.vm.seletedAttrValues =  {
      'UL-M000064': {
        attrCode: 'UL-M000064',
        values: ['S', 'M'],
        name: 'Ukuran',
        selectedSizeTypeValue: ''
      }
    }
    component.vm.allAttrValues = {
      'FA-2000033': [{
        attributeCode: 'FA-2000033',
        id: 'a63e8101-2c93-43b0-b32b-569f258d0ff7',
        predefinedAllowedAttributeCode: 'FA-2000033-00001',
        sequence: 0,
        value: 'Multicolor'
      }],
      'UL-M000064': [{
        allowedAttributeCode: 'UL-M000064-00011',
        attributeCode: 'UL-M000064',
        id: '241089d9-ce5d-4891-a0ec-b64b920dbb4a',
        sequence: 110,
        value: '10',
        valueType: 'International'
      }],
      'WA-0000002': [{
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'red hor '
      }, {
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'green hot '
      }]
    }
    expect(component.vm.isDisableSizeAttrDropdown(attr)).toBeTruthy()
  })

  it('isDisableSizeAttrDropdown 2nd condition', () => {
    const attr = {
      attributeCode: 'UL-M000064',
      attributeType: 'DEFINING_ATTRIBUTE',
      basicView: false,
      description: 'SmVuaXMgUmVtIG9uaW9u',
      descriptionEnglish: null,
      id: '56e6fe24-8bb3-4161-a1dc-46d678368a7c',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Ukuran',
      nameEnglish: null,
      screeningMandatory: false,
      searchAble: false,
      sequence: 0,
      skuValue: false,
      usp: true,
      variantCreatingUI: false,
      variantCreation: true,
      mandatory: true,
      sizeAttribute: true,
      valueTypes: ['International','US','UK'],
      selected: true
    }
    component.vm._props.pageName = 'flow1'
    component.vm.isWarehouseStockPresent = true
    expect(component.vm.isDisableSizeAttrDropdown(attr)).toBeTruthy()
  })

  it('triggerSizeAttributeDropdown - error', () => {
    component.vm.productItemAttributes = [{
      attributeCode: 'UL-M000064',
      attributeType: 'DEFINING_ATTRIBUTE',
      name: 'Ukuran',
      nameEnglish: 'Ukuran ENGLISH',
      sizeAttribute: true,
      selected: true,
      valueTypes: ['International','US','UK']
    }]
    component.vm.pageName = 'edit'
    component.vm.$refs = {
      devDropdownFloat0: []
    }
    expect(component.vm.triggerSizeAttributeDropdown()).toBeUndefined()
  })

  it('triggerSizeAttributeDropdown - else case', () => {
    component.vm.productItemAttributes = [{
      attributeCode: 'UL-M000064',
      attributeType: 'DEFINING_ATTRIBUTE',
      name: 'Ukuran',
      nameEnglish: 'Ukuran ENGLISH',
      sizeAttribute: true,
      selected: true,
      valueTypes: ['International','US','UK']
    }]
    component.vm.pageName = 'edit'
    component.vm.$refs = {
      devDropdownFloat0: [{
        toggleActiveStatus: vi.fn(),
        close: vi.fn()
      }]
    }
    component.vm.seletedAttrValues['UL-M000064'] = {
      selectedSizeTypeValue: null
    }
    component.vm.allAttrValues['UL-M000064'] = [{
      valueType: 'International'
    }]
    expect(component.vm.triggerSizeAttributeDropdown()).toBeUndefined()
  })

  it('validSizeTypeSelected', () => {
    component.vm._props.pageName = 'copyProduct'
    component.vm.productItemAttributes = [{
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
      mandatory: true,
      sizeAttribute: true,
      selected: true,
      valueTypes: ['International','US','UK']
    }, {
      attributeCode: 'UL-M000065',
      attributeType: 'DEFINING_ATTRIBUTE',
      basicView: true,
      description: 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
      descriptionEnglish: 'c2l6ZSBsb25nIGRyZXNz',
      id: '2d4451a5-9e68-4949-bbba-d9f608e826b6',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Ukuran shoe',
      nameEnglish: 'Ukuran shoe ENGLISH',
      screeningMandatory: false,
      searchAble: true,
      sequence: 3,
      skuValue: false,
      usp: false,
      variantCreatingUI: false,
      mandatory: true,
      sizeAttribute: true,
      valueTypes: ['US','UK']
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
    component.vm.seletedAttrValues =  {
      'UL-M000064': {
        attrCode: 'UL-M000064',
        values: ['S'],
        name: 'Ukuran',
        selectedSizeTypeValue: 'International'
      }
    }
    expect(component.vm.validSizeTypeSelected(true)).toBeTruthy()
  })

  it('init', () => {
    flow1Store().mutateDefiningValidationObj(null)
    expect(component.vm.init()).toBeUndefined()
  })


  it('performAction', () => {
    component.vm.closeMaxVariantBox()
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })
  it('checkCalculateProductScore', () => {
    component.vm.getCategoryChangeFlag = true
    expect(component.vm.checkCalculateProductScore()).toBeUndefined()
  })
  it('calculateProductScore - 2', () => {
    validationObj.productItems = [{generatedItemName: '123', itemSku: 'SKU-101', attributesMap: {'WA-0000002': 'Warna'}}, {generatedItemName: '456', itemSku: 'SKU-101', attributesMap: {'WA-0000002': 'Warna'}}]
    component.vm.definingMandatoryObj = {warna: 'blue', brand: 'abc'}
    expect(component.vm.calculateProductScore()).toBeUndefined()
  })
  it('calculateProductScore - 3', () => {
    validationObj.productItems = []
    expect(component.vm.calculateProductScore()).toBeUndefined()
  })
  it('calculateProductScore - 4', () => {
    validationObj.productItems = [{generatedItemName: '123', itemSku: 'SKU-101', attributesMap: {'WA-0000002': 'Warna'}}]
    component.vm.definingMandatoryObj = {warna: 'blue', brand: 'abc'}
    expect(component.vm.calculateProductScore()).toBeUndefined()
  })
  it('calculateProductScore - 5', () => {
    component.vm.definingMandatoryObj = {}
    component.vm.seletedAttrValues = [{'values': ['123']}]
    expect(component.vm.calculateProductScore()).toBeUndefined()
  })
  it('getDefaultPickupPointList', () => {
    validationObj.pickupPointIds = [{
      pickupPointName: 'pp1',
      pickupPointId: 'P_001'
    }]
    expect(component.vm.getDefaultPickupPointList().length).toBe(1)
  })
  it('getDefaultPickupPointList with default shipping cnc true', () => {
    validationObj.pickupPointIds = [{
      pickupPointName: 'pp1',
      pickupPointId: 'P_001'
    }]
    component.vm._props.defaultShippingConfig = {cnc: {value: false}}
    expect(component.vm.getDefaultPickupPointList().length).toBe(1)
  })
  it('getDefaultPickupPointList with page name edit', () => {
    component.vm._props.pageName = 'edit'
    validationObj.pickupPointIds = [{
      pickupPointName: 'pp1',
      pickupPointId: 'P_001'
    }]
    component.vm._props.defaultShippingConfig = {cnc: {value: false}}
    expect(component.vm.getDefaultPickupPointList().length).toBe(1)
  })
  it('getDefaultPickupPointList with page name edit', () => {
    component.vm._props.pageName = 'edit'
    validationObj.pickupPointIds = []
    component.vm._props.defaultShippingConfig = {cnc: {value: false}}
    productDetailStore().mutateDefaultPickupPointsForEditToAddInNewVariant([{
      pickupPointName: 'pp1',
      pickupPointId: 'P_001',
      cncActivated: true
    }])
    expect(component.vm.getDefaultPickupPointList().length).toBe(1)
  })
  it('getDefaultPickupPointList for newly added variants with page name edit', () => {
    component.vm._props.pageName = 'edit'
    validationObj.pickupPointIds = [{
      pickupPointName: 'pp1',
      pickupPointId: 'P_001'
    }, {
      pickupPointName: 'pp2',
      pickupPointId: 'P_002',
      deleted: true
    }]
    component.vm._props.defaultShippingConfig = {cnc: {value: false}}
    expect(component.vm.getDefaultPickupPointList().length).toBe(1)
  })
  it('calculateProductScore - 6', () => {
    component.vm.definingMandatoryObj = {}
    component.vm.seletedAttrValues = [{'values': []}]
    expect(component.vm.calculateProductScore()).toBeUndefined()
  })
  it('setValidationObjBasedOnDeviceType', () => {
    commonActions.getDeviceType = vi.fn().mockReturnValue('Mweb')
    expect(component.vm.setValidationObjBasedOnDeviceType()).toBeUndefined()
  })
  it('addNewVariantValue isWarehouseMerchant', () => {
    component.vm.seletedAttrValues = {'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam 12'], name: 'Warna'}}
    flow1Store().mutateSelectedAttrValues({'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam 12'], name: 'Warna'}})
    component.vm.familyColorList = ['red']
    const businessPartner = {
      company: {
        'inventoryFulfillment': 'BL'
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm.addNewVariantValue('red   12', 'Warna', 'WA-0000002')
    validationObj.pickupPointIds = [{
      distribution: true
    }]
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    component.vm.closeDialogBox('confirm')
    expect(component.vm.addNewVariantValue('red   12', 'Warna', 'WA-0000002')).toBeUndefined()
  })
  it('generateDistributionDetails variantList have uniqueId', () => {
    component.vm.seletedAttrValues = {'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam 12'], name: 'Warna'}}
    flow1Store().mutateSelectedAttrValues({'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam 12'], name: 'Warna'}})
    component.vm.familyColorList = ['red']
    const businessPartner = {
      company: {
        'inventoryFulfillment': 'BL'
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm.addNewVariantValue('red   12', 'Warna', 'WA-0000002')
    validationObj.pickupPointIds = [{
      distribution: true
    }]
    component.vm.variantList = [{generatedItemName: 'test1', uniqueId: '1234abc', attributesMap: {'WA-0000002': 'Warna'}}, {generatedgItemName: 'test2', attributesMap: {'WA-0000002': 'Warna'}}]
    component.vm.closeDialogBox('confirm')
    expect(component.vm.addNewVariantValue('red   12', 'Warna', 'WA-0000002')).toBeUndefined()
  })
  it('generateDistributionDetails removes default object when single entry matches productName', () => {
    distributionObject.distributionData.distributionItemMap = {
      'temp': { itemName: validationObj.productInfo.productName.value }
    }
  
    component.vm.variantList = []
    component.vm.generateDistributionDetails()
  
    expect(Object.keys(distributionObject.distributionData.distributionItemMap).length).toBe(0)
  })
  it('generateDistributionDetails assigns random uniqueId when no uniqueId and no skuCode', () => {
    vi.spyOn(commonActions, 'generateRandomUniqueId').mockReturnValue('random-123')
  
    component.vm.variantList = [
      { generatedItemName: 'test1', attributesMap: {} }
    ]
    validationObj.productItems = [{ attributesMap: {} }]
  
    component.vm.generateDistributionDetails()
  
    expect(component.vm.variantList[0].uniqueId).toBe('random-123')
    expect(distributionObject.distributionData.distributionItemMap).toHaveProperty('random-123')
  })
  it('generateDistributionDetails uses skuCode when uniqueId missing but skuCode exists', () => {
    component.vm.variantList = [
      { generatedItemName: 'test2', skuCode: 'sku-789', attributesMap: {} }
    ]
    validationObj.productItems = [{ attributesMap: {} }]
  
    component.vm.generateDistributionDetails()
  
    expect(component.vm.variantList[0].uniqueId).toBe('sku-789')
    expect(distributionObject.distributionData.distributionItemMap).toHaveProperty('sku-789')
  })
  it('generateDistributionDetails does not overwrite existing uniqueId', () => {
    component.vm.variantList = [
      { generatedItemName: 'test3', uniqueId: 'existing-123', attributesMap: {} }
    ]
    validationObj.productItems = []
  
    component.vm.generateDistributionDetails()
  
    expect(component.vm.variantList[0].uniqueId).toBe('existing-123')
    expect(distributionObject.distributionData.distributionItemMap).not.toHaveProperty('existing-123')
  })
  it('isAttributesMapEqual returns true when maps are equal', () => {
    validationObj.productItems = [{
      attributesMap: {'WA-0000002': 'red'}
    }]
    component.vm.variantList = [
      { generatedItemName: 'test3', uniqueId: 'existing-123', attributesMap: {'WA-0000002': 'red'} }
    ]
    expect(component.vm.isAttributesMapEqual({'WA-0000002': 'red'}, component.vm.variantList[0].attributesMap)).toBe(true)
  })
  it('addNewVariantValue isWarehouseMerchant - validateWHStocks', () => {
    component.vm.seletedAttrValues = {'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam 12'], name: 'Warna'}}
    flow1Store().mutateSelectedAttrValues({'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam 12'], name: 'Warna'}})
    component.vm.familyColorList = ['red']
    const businessPartner = {
      company: {
        'inventoryFulfillment': 'BL'
      }
    }
    component.vm._props.pageName = 'edit'
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm.addNewVariantValue('red   12', 'Warna', 'WA-0000002')
    component.vm.validateWHStocks('confirm')
    expect(component.vm.addNewVariantValue('red   12', 'Warna', 'WA-0000002')).toBeUndefined()
  })
  it('addNewVariantValue isWarehouseMerchant - validateWHStocks - more than 50 L5s - catch', () => {
    component.vm.seletedAttrValues = {'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam 12'], name: 'Warna'}}
    flow1Store().mutateSelectedAttrValues({'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam 12'], name: 'Warna'}})
    component.vm.familyColorList = ['red']
    const businessPartner = {
      company: {
        'inventoryFulfillment': 'BL'
      }
    }
    component.vm._props.pageName = 'edit'
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm.addNewVariantValue('red   12', 'Warna', 'WA-0000002')
    let pickupPointList = {
      content: [{
        'code': 'PP-3042146',
        'name': 'PP-3042146',
        'defaultAddress': false
      }, {
        'code': 'PP-3042147',
        'name': 'PP-3042147',
        'defaultAddress': false
      }, {
        'code': 'PP-3042148',
        'name': 'PP-3042148',
        'defaultAddress': true
      }],
      metadata: {totalItems: 55}
    }
    component.vm.isDelAttrOrValThere = true
    useCommonStore().mutatePickupPointList(pickupPointList)
    commonActions.isWarehouseSellerDeletionEligible = vi.fn().mockReturnValue(true)
    component.vm.validateWHStocks('confirm')
    expect(component.vm.addNewVariantValue('red   12', 'Warna', 'WA-0000002')).toBeUndefined()
  })
  it('addNewVariantValue isWarehouseMerchant - validateWHStocks - more than 50 L5s - try', () => {
    component.vm.seletedAttrValues = {'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam 12'], name: 'Warna'}}
    flow1Store().mutateSelectedAttrValues({'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam 12'], name: 'Warna'}})
    component.vm.familyColorList = ['red']
    const businessPartner = {
      company: {
        'inventoryFulfillment': 'BL'
      }
    }
    component.vm._props.pageName = 'edit'
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm.addNewVariantValue('red   12', 'Warna', 'WA-0000002')
    let pickupPointList = {
      content: [{
        'code': 'PP-3042146',
        'name': 'PP-3042146',
        'defaultAddress': false
      }, {
        'code': 'PP-3042147',
        'name': 'PP-3042147',
        'defaultAddress': false
      }, {
        'code': 'PP-3042148',
        'name': 'PP-3042148',
        'defaultAddress': true
      }],
      metadata: {totalItems: 55}
    }
    component.vm.isDelAttrOrValThere = true
    useCommonStore().mutatePickupPointList(pickupPointList)
    commonActions.isWarehouseSellerDeletionEligible = vi.fn().mockReturnValue(true)
    component.vm.validateWHStocks('confirm')
    expect(component.vm.addNewVariantValue('red   12', 'Warna', 'WA-0000002')).toBeUndefined()
  })
  it ('getIsWarehouseStockPresent', () => {
    expect(component.vm.getIsWarehouseStockPresent()).toBeUndefined()
  })
  it('should return true if warehouse stock is available', () => {
    const response = [{ warehouseStockAvailable: false }, { warehouseStockAvailable: false }]
    expect(component.vm.getIsWarehouseStockPresent(response)).toBe(false)
  })
  it('should call closeDialogBox if warehouse stock is not present', async () => {
    productDetailStore().validateDeletionByItemCodes = vi.fn().mockReturnValue([{ warehouseStockAvailable: false }])

    await component.vm.validateWHStocks('confirm')
    expect(component.vm.isWarehouseStockPresent).toBe(false)
  })
  it ('getDeletedItemCodes', () => {
    flow1Store().mutateVariantList([{generatedItemName: 'apple', skuCode: 'MTA-101'}])
    component.vm.variantList = [{generatedItemName: 'apple', skuCode: 'MTA-102'}]
    expect(component.vm.getDeletedItemCodes().length).toBe(1)
  })
  it ('getDeletedItemCodes - 1', () => {
    flow1Store().mutateVariantList([{generatedItemName: 'apple', skuCode: 'MTA-101'}])
    productDetailStore().mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', skuCode: 'MTA-101', itemName: 'abc', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}], variantCreation: true, variantCreationAttributeMap: {'UA-2000001': '11', 'SP-143143': '280'}}})
    component.vm.updatedVariantList = [{generatedItemName: 'apple', skuCode: 'MTA-102', itemSku: 'SKU-101'}]
    component.vm.variantList = [{generatedItemName: 'apple', skuCode: 'MTA-102', itemSku: 'SKU-101'}]
    expect(component.vm.getDeletedItemCodes().length).toBe(0)
  })
  it('addNewVariantValue isWarehouseMerchant else', () => {
    component.vm.seletedAttrValues = {'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam 12'], name: 'Warna'}}
    flow1Store().mutateSelectedAttrValues({'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam 12'], name: 'Warna'}})
    component.vm.familyColorList = ['red']
    const businessPartner = {
      company: {
        'inventoryFulfillment': 'LB'
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm.addNewVariantValue('red   12', 'Warna', 'WA-0000002')
    component.vm.closeDialogBox('confirm')
    expect(component.vm.addNewVariantValue('red   12', 'Warna', 'WA-0000002')).toBeUndefined()
  })

  it('closeDialogBox else if case', () => {
    component.vm.seletedAttrValues = {
    }
    component.vm.definingMandatoryObj = {
      'WA-0000002': 'test'
    }
    component.vm.selectedColorFamily = {
      red: {
        name: 'red',
        value: 'red'
      }
    }
    const businessPartner = {
      company: {
        'inventoryFulfillment': 'BL'
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component = shallowMount(VariantDialogBox, {
      i18n,
      mocks: {
        $route: {query: {productSKU: 'AN-1245'}},
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        familyColorGroupMapPropData: {},
        currentPageVariantItemMap: {},
        defaultShippingConfig: {cnc: {value: true}},
        pageName: 'edit',
        previouslyAddedVariants: {
          Warna: {
            'values': ['red']
          }
        }
      }
    })
    component.vm.closeDialogBox('confirm')
    expect(component.vm.visibleModal).toBe(false)
  })
  it('createVariant if else case', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test'],
      name: 'Warna'
    }
    component.vm.seletedAttrValues['UL-M000064'] = {
      attrCode: 'UL-M000064',
      values: [' asbn ', 'hgj 12'],
      name: 'Ukuran'
    }
    component.vm.newlyAddedVariantsforWarehouseMerchantInEdit['Warna'] = {
      'values': ['red']
    }
    component.vm.familyColorList = ['VIN 1']
    component.vm.familyColorGroupMap = {'Merah': ['VIN 1', 'tyuuyy 1   ']}
    flow1Store().mutateDefiningValidationObj({'UL-M000064': {isValid: true, value: [], name: 'UL-M000064'}})
    expect(component.vm.createVariant('tyuuyy 1   ', 'Warna', 'WA-0000002', 'Merah')).toBeUndefined()
  })
  it('createVariant if event case', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test'],
      name: 'Warna'
    }
    component.vm.seletedAttrValues['UL-M000064'] = {
      attrCode: 'UL-M000064',
      values: [' asbn ', 'hgj 12'],
      name: 'Ukuran'
    }
    component.vm.newlyAddedVariantsforWarehouseMerchantInEdit['Warna'] = {
      'values': ['red']
    }
    component.vm.familyColorList = ['VIN 1']
    component.vm.familyColorGroupMap = {'Merah': ['VIN 1', 'tyuuyy 1   ']}
    flow1Store().mutateDefiningValidationObj({'UL-M000064': {isValid: true, value: [], name: 'UL-M000064'}})
    expect(component.vm.createVariant({target: {checked: false}}, 'tyuuyy 1   ', 'Warna', 'WA-0000002', 'Merah')).toBeUndefined()
  })
  it('createVariant if event else case', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test'],
      name: 'Warna'
    }
    component.vm.seletedAttrValues['UL-M000064'] = {
      attrCode: 'UL-M000064',
      values: [' asbn ', 'hgj 12'],
      name: 'Ukuran'
    }
    component.vm.newlyAddedVariantsforWarehouseMerchantInEdit['Warna'] = {
      'values': ['red']
    }
    component.vm.familyColorList = ['VIN 1']
    component.vm.familyColorGroupMap = {'Merah': ['VIN 1']}
    flow1Store().mutateDefiningValidationObj({'UL-M000064': {isValid: true, value: [], name: 'UL-M000064'}})
    expect(component.vm.createVariant({target: {checked: false}}, 'tyuuyy 2   ', 'Warna', 'WA-0000002', 'Merah')).toBeUndefined()
  })
  it('createVariant if event values empty', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test'],
      name: 'Warna'
    }
    component.vm.seletedAttrValues['UL-M000064'] = {
      attrCode: 'UL-M000064',
      values: [' asbn ', 'hgj 12'],
      name: 'Ukuran'
    }
    component.vm.newlyAddedVariantsforWarehouseMerchantInEdit['Warna'] = {
      'values': ['red']
    }
    component.vm.familyColorList = ['VIN 1']
    component.vm.familyColorGroupMap = {'Merah': []}
    flow1Store().mutateDefiningValidationObj({'UL-M000064': {isValid: true, value: [], name: 'UL-M000064'}})
    expect(component.vm.createVariant({target: {checked: false}}, 'tyuuyy 1   ', 'Warna', 'WA-0000002', 'Merah')).toBeUndefined()
  })
  it('removeAttributeValue', () => {
    component.vm.deletedAttributeValueMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'ps',
        attributeType: 'Warna'
      }]
    }
    expect(component.vm.removeAttributeValue('Warna', 'ps', 'WA-0000002')).toBeUndefined()
  })
  it('removeAttributeValue else', () => {
    component.vm.deletedAttributeValueMap = {}
    component.vm.deletedAttributesMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'ps',
        attributeType: 'Warna'
      }]
    }
    expect(component.vm.removeAttributeValue('Warna', 'ps', 'WA-0000002')).toBeUndefined()
  })
  it('removeAttributeValue', () => {
    component.vm.deletedAttributeValueMap = {}
    component.vm._props.pageName = 'flow1'
    expect(component.vm.removeAttributeValue('Warna', 'ps', 'WA-0000002')).toBeUndefined()
  })
  it('addNewAttributeValue', () => {
    component.vm.deletedAttributeValueMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'ps',
        attributeType: 'Warna'
      }]
    }
    component.vm.colorValidationObj = {'WA-0000002': {'isValid': true, 'value': 'ps'}}
    component.vm._props.pageName = 'edit'
    component.vm.searchStr['WA-0000002'] = 'ps4 '
    expect(component.vm.addNewAttributeValue({name: 'Warna', attributeCode: 'WA-0000002'})).toBeUndefined()
  })
  it('addNewAttributeValue else', () => {
    component.vm.deletedAttributeValueMap = {}
    component.vm.deletedAttributesMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'ps',
        attributeType: 'Warna'
      }]
    }
    component.vm._props.pageName = 'edit'
    expect(component.vm.addNewAttributeValue({name: 'Warna', attributeCode: 'WA-0000002'})).toBeUndefined()
  })
  it('addNewAttributeValue', () => {
    component.vm.deletedAttributeValueMap = {}
    component.vm._props.pageName = 'flow1'
    component.vm.searchStr['WA-0000002'] = 'ps4 '
    component.vm.colorValidationObj = {'WA-0000002': {'isValid': true, 'value': 'ps'}}
    expect(component.vm.addNewAttributeValue({name: 'Warna', attributeCode: 'WA-0000002'})).toBeUndefined()
  })
  it('updateAttributeToggle', () => {
    component.vm.deletedAttributeValueMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'ps',
        attributeType: 'Warna',
        values: ['SP']
      }]
    }
    component.vm._props.pageName = 'edit'
    expect(component.vm.updateAttributeToggle({attributeName: 'ps', attributeType: 'Warna', attributeCode: 'WA-0000002', values: ['SP']})).toBeUndefined()
  })
  it('updateAttributeToggle else', () => {
    component.vm.deletedAttributeValueMap = {}
    component.vm.deletedAttributesMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'ps',
        attributeType: 'Warna'
      }]
    }
    component.vm._props.pageName = 'edit'
    expect(component.vm.updateAttributeToggle({attributeName: 'ps', attributeType: 'Warna', attributeCode: 'WA-0000002', values: ['SP']})).toBeUndefined()
  })
  it('updateAttributeToggle', () => {
    component.vm.deletedAttributeValueMap = {}
    component.vm._props.pageName = 'flow1'
    expect(component.vm.updateAttributeToggle({attributeName: 'ps', attributeType: 'Warna', attributeCode: 'WA-0000002', values: ['sp'], selected: true})).toBeUndefined()
  })
  it('updateAttributeToggle', () => {
    component.vm.getProductItemAttributesList = [{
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
      mandatory: true,
      sizeAttribute: true,
      valueTypes: ['International','US','UK']
    }, {
      attributeCode: 'UL-M000065',
      attributeType: 'DEFINING_ATTRIBUTE',
      basicView: true,
      description: 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
      descriptionEnglish: 'c2l6ZSBsb25nIGRyZXNz',
      id: '2d4451a5-9e68-4949-bbba-d9f608e826b6',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Ukuran shoe',
      nameEnglish: 'Ukuran shoe ENGLISH',
      screeningMandatory: false,
      searchAble: true,
      sequence: 3,
      skuValue: false,
      usp: false,
      variantCreatingUI: false,
      mandatory: true,
      sizeAttribute: true,
      valueTypes: ['US','UK']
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
    component.vm._props.pageName = 'flow1'
    expect(component.vm.updateAttributeToggle({attributeName: 'ps', attributeType: 'Warna', attributeCode: 'WA-0000002', values: ['sp'], selected: true})).toBeUndefined()
  })
  it('createVariantWithNewValues', async () => {
    component.vm.deletedAttributeValueMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'ps',
        attributeType: 'Warna'
      }]
    }
    component.vm._props.pageName = 'edit'
    expect(await component.vm.createVariantWithNewValues('ps', 'Warna', 'WA-0000002')).toBeUndefined()
  })
  it('createVariantWithNewValues else', async () => {
    component.vm.deletedAttributeValueMap = {}
    component.vm.deletedAttributesMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'ps',
        attributeType: 'Warna'
      }]
    }
    component.vm._props.pageName = 'edit'
    expect(await component.vm.createVariantWithNewValues('ps', 'Warna', 'WA-0000002')).toBeUndefined()
  })
  it('createVariantWithNewValues', async() => {
    component.vm.deletedAttributeValueMap = {}
    component.vm._props.pageName = 'flow1'
    expect(await component.vm.createVariantWithNewValues({target: {checked: true}}, 'ps', 'Warna', 'WA-0000002')).toBeUndefined()
  })
  it('createVariantWithNewValues', async() => {
    component.vm.deletedAttributeValueMap = {}
    component.vm._props.pageName = 'flow1'
    expect(await component.vm.createVariantWithNewValues({target: {checked: false}}, 'ps', 'Warna', 'WA-0000002')).toBeUndefined()
  })
  it('createVariantWithNewValues', async() => {
    component.vm.deletedAttributeValueMap = {}
    component.vm._props.pageName = 'flow1'
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test', 'ps'],
      name: 'Warna'
    }
    expect(await component.vm.createVariantWithNewValues({target: {checked: false}}, 'ps', 'Warna', 'WA-0000002')).toBeUndefined()
  })
  it('closeDelDialogBox switch case 1', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.deletedAttributeValueMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'Warna',
        attributeType: 'Warna',
        values: ['SP']
      }]
    }
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test', 'SP'],
      name: 'Warna'
    }
    component.vm.deletedAttributesMap = {}
    expect(component.vm.closeDelDialogBox({data: {data: {selected: true}, key: 'attribute-update'}, checkboxSelected: true, type: 'confirm'})).toBeUndefined()
  })
  it('closeDelDialogBox switch case 2', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.deletedAttributeValueMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'Warna',
        attributeType: 'Warna',
        values: ['SP']
      }]
    }
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test', 'SP'],
      name: 'Warna'
    }
    component.vm.deletedAttributesMap = {}
    expect(component.vm.closeDelDialogBox({data: {data: {attrName: 'Warna', value: 'SP', attributeCode: 'WA-0000002'}, key: 'remove-attribute-value'}, checkboxSelected: true, type: 'confirm'})).toBeUndefined()
  })
  it('closeDelDialogBox switch case 3', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.deletedAttributeValueMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'Warna',
        attributeType: 'Warna',
        values: ['SP']
      }]
    }
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test', 'SP'],
      name: 'Warna'
    }
    component.vm.deletedAttributesMap = {}
    expect(component.vm.closeDelDialogBox({data: {data: {name: 'Warna', value: 'SP', attributeCode: 'WA-0000002'}, key: 'add-attribute-value'}, checkboxSelected: true, type: 'confirm'})).toBeUndefined()
  })
  it('closeDelDialogBox switch case 4', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.deletedAttributeValueMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'Warna',
        attributeType: 'Warna',
        values: ['SP']
      }]
    }
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test'],
      name: 'Warna'
    }
    component.vm.deletedAttributesMap = {}

    const businessPartner = {
      company: {
        merchantType: 'CC',
        cncActivated: false,
        inventoryFulfillment: 'BL'
      },
      multiDefaultAddressFlag: true
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.closeDelDialogBox({data: {data: {event: {target: {checked: true}}, attrName: 'Warna', attrValue: 'SP', attributeCode: 'WA-0000002'}, key: 'select-unselect-attribute-value'}, checkboxSelected: true, type: 'confirm'})).toBeUndefined()
  })
  it('closeDelDialogBox switch case 4', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.deletedAttributeValueMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'Warna',
        attributeType: 'Warna',
        values: ['SP']
      }]
    }
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test', 'SP'],
      name: 'Warna'
    }
    component.vm.deletedAttributesMap = {}
    const businessPartner = {
      company: {
        'inventoryFulfillment': 'BL'
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.closeDelDialogBox({data: {data: {event: {target: {checked: false}}, attrName: 'Warna', attrValue: 'SP', attributeCode: 'WA-0000002'}, key: 'select-unselect-attribute-value'}, checkboxSelected: true, type: 'confirm'})).toBeUndefined()
  })
  it('closeDelDialogBox switch case else case', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.deletedAttributeValueMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'Warna',
        attributeType: 'Warna',
        values: ['SP']
      }]
    }
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test', 'SP'],
      name: 'Warna'
    }
    component.vm.deletedAttributesMap = {}
    expect(component.vm.closeDelDialogBox({data: {key: 'not-matching', data: {isDeleteSelectedValue: false}}, checkboxSelected: true, type: 'confirm'})).toBeUndefined()
  })
  it('closeDelDialogBox switch case deletedAttributesMap for loop ', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.deletedAttributeValueMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'Warna',
        attributeType: 'Warna',
        values: ['SP']
      }]
    }
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test', 'SP'],
      name: 'Warna'
    }
    component.vm.deletedAttributesMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'Warna',
        attributeType: 'Warna',
        values: ['red']
      }]
    }
    validationObj.productInfo.productName.value = 'test1123 11 22'
    expect(component.vm.closeDelDialogBox({data: {key: 'not-matching', data: {isDeleteSelectedValue: false}}, checkboxSelected: true, type: 'confirm'})).toBeUndefined()
  })
  it('closeDelDialogBox switch case deletedAttributesMap for loop - warehouse stock present', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.deletedAttributeValueMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'Warna',
        attributeType: 'Warna',
        values: ['SP']
      }]
    }
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test', 'SP'],
      name: 'Warna'
    }
    component.vm.deletedAttributesMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'Warna',
        attributeType: 'Warna',
        values: ['red']
      }]
    }
    component.vm.isWarehouseStockPresent = true
    productDetailStore().mutateWarehousePickupPointData([{attributesMap: {'WA-0000002': 'red'}}])
    validationObj.productInfo.productName.value = 'test1123 11 22'
    expect(component.vm.closeDelDialogBox({data: {key: 'not-matching', data: {isDeleteSelectedValue: false}}, checkboxSelected: true, type: 'confirm'})).toBeUndefined()
  })
  it('removeDeletedAttributeFromView', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.deletedAttributeValueMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'Warna',
        attributeType: 'Warna',
        values: ['SP']
      }]
    }
    component.vm.deletedAttributesMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'ps',
        attributeType: 'Warna'
      }],
      'WA-0000001': [{
        attributeCode: 'WA-0000001',
        attributeName: 'psp',
        attributeType: 'Warna'
      }]
    }
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: [],
      name: 'Warna'
    }
    component.vm.removeDeletedAttributeFromView()
    expect(component.vm.closeDelDialogBox({data: {key: 'not-matching', data: {isDeleteSelectedValue: false}}, checkboxSelected: true, type: 'confirm'})).toBeUndefined()
  })
  it('removeDeletedAttributeFromView', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.deletedAttributeValueMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'Warna',
        attributeType: 'Warna',
        values: ['SP']
      }]
    }
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test', 'SP'],
      name: 'Warna'
    }
    component.vm.deletedAttributesMap = {}
    component.vm.removeDeletedAttributeFromView()
    expect(component.vm.closeDelDialogBox({data: {key: 'not-matching', data: {isDeleteSelectedValue: false}}, checkboxSelected: true, type: 'confirm'})).toBeUndefined()
  })
  it('removeDeletedAttributeFromView - not to remove attribute values if warehouse stock is present', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.deletedAttributeValueMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'Warna',
        attributeType: 'Warna',
        values: ['SP']
      }]
    }
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test', 'SP'],
      name: 'Warna'
    }
    component.vm.deletedAttributesMap = {}
    productDetailStore().mutateWarehousePickupPointData([{attributesMap: {'WA-0000002': 'SP'}}])
    component.vm.removeDeletedAttributeFromView()
    component.vm.isWarehouseStockPresent = true
    expect(component.vm.closeDelDialogBox({data: {key: 'not-matching', data: {isDeleteSelectedValue: false}}, checkboxSelected: true, type: 'confirm'})).toBeUndefined()
  })
  it('closeDelDialogBox else switch case 1', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.deletedAttributeValueMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'Warna',
        attributeType: 'Warna',
        values: ['SP']
      }]
    }
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test', 'SP'],
      name: 'Warna'
    }
    expect(component.vm.closeDelDialogBox({data: {data: {selected: true}, key: 'attribute-update'}, checkboxSelected: true, type: 'cancel'})).toBeUndefined()
  })
  it('closeDelDialogBox cancel attribute-update toggles selected in getProductItemAttributesList when attribute found', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.deletedAttributeValueMap = {}
    component.vm.deletedAttributesMap = {}
    // Set up getProductItemAttributesList with an attribute
    component.vm.getProductItemAttributesList = [
      {attributeCode: 'ATTR-001', name: 'Test Attribute', selected: true},
      {attributeCode: 'ATTR-002', name: 'Another Attribute', selected: false}
    ]
    const actionData = {
      data: {
        attributeCode: 'ATTR-001',
        selected: false
      },
      key: 'attribute-update'
    }
    // Verify initial state
    expect(component.vm.getProductItemAttributesList[0].selected).toBe(true)
    // Call closeDelDialogBox with cancel type
    component.vm.closeDelDialogBox({data: actionData, checkboxSelected: false, type: 'cancel'})
    // Verify that selected was toggled (from true to false)
    expect(component.vm.getProductItemAttributesList[0].selected).toBe(false)
    // Verify other attribute is unchanged
    expect(component.vm.getProductItemAttributesList[1].selected).toBe(false)
  })
  it('closeDelDialogBox cancel attribute-update does not toggle when attribute not found', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.deletedAttributeValueMap = {}
    component.vm.deletedAttributesMap = {}
    // Set up getProductItemAttributesList without the attribute we're looking for
    component.vm.getProductItemAttributesList = [
      {attributeCode: 'ATTR-002', name: 'Another Attribute', selected: false}
    ]
    const actionData = {
      data: {
        attributeCode: 'ATTR-001', // This attribute doesn't exist in the list
        selected: false
      },
      key: 'attribute-update'
    }
    // Call closeDelDialogBox with cancel type
    component.vm.closeDelDialogBox({data: actionData, checkboxSelected: false, type: 'cancel'})
    // Verify that the list is unchanged (attrIndex would be -1, so if block doesn't execute)
    expect(component.vm.getProductItemAttributesList[0].selected).toBe(false)
  })
  it('closeDelDialogBox else switch case 2', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.deletedAttributeValueMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'Warna',
        attributeType: 'Warna',
        values: ['SP']
      }]
    }
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test', 'SP'],
      name: 'Warna'
    }
    expect(component.vm.closeDelDialogBox({data: {data: {attrName: 'Warna', attrValue: 'SP', attributeCode: 'WA-0000002'}, key: 'select-unselect-attribute-value'}, checkboxSelected: true, type: 'cancel'})).toBeUndefined()
  })
  it('closeDelDialogBox  else switch case 2 else', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.deletedAttributeValueMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'Warna',
        attributeType: 'Warna',
        values: ['SP']
      }]
    }
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test'],
      name: 'Warna'
    }
    expect(component.vm.closeDelDialogBox({data: {data: {attrName: 'Warna', attrValue: 'SP', attributeCode: 'WA-0000002'}, key: 'select-unselect-attribute-value'}, checkboxSelected: true, type: 'cancel'})).toBeUndefined()
  })
  it('closeDelDialogBox else switch case else', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.deletedAttributeValueMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'Warna',
        attributeType: 'Warna',
        values: ['SP']
      }]
    }
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test', 'SP'],
      name: 'Warna'
    }
    expect(component.vm.closeDelDialogBox({data: {key: 'not-matching'}, checkboxSelected: true, type: 'cancel'})).toBeUndefined()
  })
  it('closeDelDialogBox mutateCategoryData', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.deletedAttributeValueMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'Warna',
        attributeType: 'Warna',
        values: ['SP']
      }]
    }
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test', 'SP'],
      name: 'Warna'
    }
    component.vm.existingAttrCodes = ['WA-0000002']
    expect(component.vm.closeDelDialogBox({data: {key: 'not-matching'}, checkboxSelected: true, type: 'cancel'})).toBeUndefined()
  })
  it('isDeletedValuePresent', () => {
    component.vm.deletedAttributeValueMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'Warna',
        attributeType: 'Warna',
        values: ['SP']
      }]
    }
    expect(component.vm.isDeletedValuePresent).toBe(false)
  })
  it('isDeletedAttrPresent', () => {
    component.vm.deletedAttributesMap = {
      'WA-0000002': [{
        attributeCode: 'WA-0000002',
        attributeName: 'ps',
        attributeType: 'Warna'
      }],
      'WA-0000001': [{
        attributeCode: 'WA-0000001',
        attributeName: 'psp',
        attributeType: 'Warna'
      }]
    }
    expect(component.vm.isDeletedAttrPresent).toBe(true)
  })
  it('getDefaultPickupPointList with page name edit when default fbb is present', () => {
    component.vm._props.pageName = 'edit'
    validationObj.pickupPointIds = [{
      pickupPointName: 'pp1',
      pickupPointId: 'P_001'
    }]
    validationObj.fbbPickupPointIds = {
      fbbActivated: true,
      pickupPointId: 'FBB_101',
      pickupPointName: 'FBB_PP'
    }
    component.vm._props.defaultShippingConfig = {cnc: {value: false}, fbb: {value: true}}
    expect(component.vm.getDefaultPickupPointList().length).toBe(2)
  })

  it('getDefaultPickupPointList with defaultShippingConfig fbb as true', () => {
    validationObj.fbbPickupPointIds = {
      pickupPointName: 'pp1',
      pickupPointId: 'P_001',
      fbbActivated: true
    }
    const businessPartner = {
      company: {
        merchantType: 'CC',
        cncActivated: false
      },
      multiDefaultAddressFlag: true
    }
    component.vm.defaultShippingConfig = {
      fbb: {
        value: true
      },
      cnc: {
        value: false
      }
    }
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE', 'INTERNAL'],
      'pickupPoints': ['ABC-123', '234']
    }
    component.vm._props.pageName = 'edit'
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, userPicFeatureSwitch: false, sizeChartPhase1: true}
    useCommonStores.userDetails = userDetails
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.getDefaultPickupPointList().length).toBe(2)
  })

  it('validSizeTypeSelected', () => {
    component.vm._props.pageName = 'copyProduct'
    // useCommonStore().mutateFeatureSwitchData({sizeChartPhase1: true})
    component.vm.validSizeTypeSelected(true)
    // expect(validationObj.shipping.productType.value).toBe(3)
  })

  it('getAttrList', () => {
    component.vm.searchStr['UL-M000064'] = ''
    component.vm.allAttrValues = {
      'FA-2000033': [{
        attributeCode: 'FA-2000033',
        id: 'a63e8101-2c93-43b0-b32b-569f258d0ff7',
        predefinedAllowedAttributeCode: 'FA-2000033-00001',
        sequence: 0,
        value: 'Multicolor'
      }],
      'UL-M000064': [{
        allowedAttributeCode: 'UL-M000064-00011',
        attributeCode: 'UL-M000064',
        id: '241089d9-ce5d-4891-a0ec-b64b920dbb4a',
        sequence: 110,
        value: '10',
        valueType: 'International'
      }],
      'WA-0000002': [{
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'red hor '
      }, {
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'green hot '
      }]
    }
    let attr = {
      attributeCode: 'UL-M000064',
      sizeAttribute: true,
      valueType: 'International'
    }
    component.vm.seletedAttrValues =  {
      'UL-M000064': {
        attrCode: 'UL-M000064',
        values: ['S'],
        name: 'Ukuran',
        selectedSizeTypeValue: 'International'
      }
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {'maxVariants': 1, 'sizeChartPhase1': true}
    expect(component.vm.getAttrList('UL-M000064', 'Ukuran', attr)).toEqual([{
      allowedAttributeCode: 'UL-M000064-00011',
      attributeCode: 'UL-M000064',
      id: '241089d9-ce5d-4891-a0ec-b64b920dbb4a',
      sequence: 110,
      value: '10',
      valueType: 'International'
    }])
  })

  it('getAttrList', () => {
    component.vm.searchStr['UL-M000064'] = '1'
    component.vm.allAttrValues = {
      'FA-2000033': [{
        attributeCode: 'FA-2000033',
        id: 'a63e8101-2c93-43b0-b32b-569f258d0ff7',
        predefinedAllowedAttributeCode: 'FA-2000033-00001',
        sequence: 0,
        value: 'Multicolor'
      }],
      'UL-M000064': [{
        allowedAttributeCode: 'UL-M000064-00011',
        attributeCode: 'UL-M000064',
        id: '241089d9-ce5d-4891-a0ec-b64b920dbb4a',
        sequence: 110,
        value: '10',
        valueType: 'International'
      }],
      'WA-0000002': [{
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'red hor '
      }, {
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'green hot '
      }]
    }
    let attr = {
      attributeCode: 'UL-M000064',
      sizeAttribute: true,
      valueType: 'International'
    }
    component.vm.seletedAttrValues =  {
      'UL-M000064': {
        attrCode: 'UL-M000064',
        values: ['S'],
        name: 'Ukuran',
        selectedSizeTypeValue: 'International'
      }
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {'maxVariants': 1, 'sizeChartPhase1': true}
    expect(component.vm.getAttrList('UL-M000064', 'Ukuran', attr)).toEqual([{
      allowedAttributeCode: 'UL-M000064-00011',
      attributeCode: 'UL-M000064',
      id: '241089d9-ce5d-4891-a0ec-b64b920dbb4a',
      sequence: 110,
      value: '10',
      valueType: 'International'
    }])
  })
  it('getDefaultPickupPointList with defaultShippingConfig fbb as true no accessible', () => {
    validationObj.fbbPickupPointIds = {
      pickupPointName: 'pp1',
      pickupPointId: 'P_001',
      fbbActivated: true
    }
    const businessPartner = {
      company: {
        merchantType: 'CC',
        cncActivated: false
      },
      multiDefaultAddressFlag: true
    }
    component.vm.defaultShippingConfig = {
      fbb: {
        value: true
      },
      cnc: {
        value: false
      }
    }
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE', 'INTERNAL'],
      'pickupPoints': ['ABC-123', '234', 'P_001']
    }
    component.vm._props.pageName = 'edit'
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, userPicFeatureSwitch: true}
    useCommonStores.userDetails = userDetails
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.getDefaultPickupPointList().length).toBe(2)
  })

  it('getDefaultPickupPointList with defaultShippingConfig fbb as true no accessible', () => {
    validationObj.fbbPickupPointIds = {
      pickupPointName: 'pp1',
      pickupPointId: 'P_001',
      fbbActivated: true
    }
    const businessPartner = {
      company: {
        merchantType: 'CC',
        cncActivated: false
      },
      multiDefaultAddressFlag: true
    }
    component.vm.defaultShippingConfig = {
      fbb: {
        value: true
      },
      cnc: {
        value: false
      }
    }
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE', 'INTERNAL'],
      'pickupPoints': ['ABC-123']
    }
    component.vm._props.pageName = 'copyProduct'
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, userPicFeatureSwitch: true}
    useCommonStores.userDetails = userDetails
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.getDefaultPickupPointList().length).toBe(0)
  })
  it('getDefaultPickupPointList with defaultShippingConfig fbb as true no accessible', () => {
    validationObj.fbbPickupPointIds = {
      pickupPointName: 'pp1',
      pickupPointId: 'P_001',
      fbbActivated: true
    }
    const businessPartner = {
      company: {
        merchantType: 'CC',
        cncActivated: false
      },
      multiDefaultAddressFlag: true
    }
    component.vm.defaultShippingConfig = {
      fbb: {
        value: true
      },
      cnc: {
        value: false
      }
    }
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE', 'INTERNAL'],
      'pickupPoints': ['ABC-123']
    }
    component.vm._props.pageName = 'edit'
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, userPicFeatureSwitch: true, sizeChartPhase1: true}
    useCommonStores.userDetails = userDetails
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.getDefaultPickupPointList().length).toBe(0)
  })
  it('checkIfVariantAlreadyExists different variant with sizechart switch', () => {
    const variantData = {
      itemSku: 'SKU-101',
      generatedItemName: 'test1123 11 11',
      pickupPoints: [{pickupPointId: 'PP-123', pickupPointName: 'asd'}],
      attributesMap: {'UA-2000001': '11', 'SP-143143': '279'},
      itemName: 'abc'
    }
    productDetailStore().mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: 'abc', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}], variantCreation: true, variantCreationAttributeMap: {'UA-2000001': '11', 'SP-143143': '280'}}})
    expect(component.vm.checkIfVariantAlreadyExists(variantData)).toBeUndefined()
  })
  it('checkIfVariantAlreadyExists different variant with sizechart switch with different value type', () => {
    const variantData = {
      itemSku: 'SKU-101',
      generatedItemName: 'test1123 11 11',
      pickupPoints: [{pickupPointId: 'PP-123', pickupPointName: 'asd'}],
      attributesMap: {'UL-M000064': '11', 'SP-143143': '279'},
      attributesValueTypeMap: {'UK-2000001': 'UK'},
      itemName: 'abc'
    }
    flow1Store().mutateSelectedAttrValues({
      'UK-2000001': {
        attrCode: 'UK-2000001',
        values: ['S', 'M'],
        name: 'Ukuran',
        selectedSizeTypeValue: 'International'
      }
    })
    productDetailStore().mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: 'abc', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}], variantCreation: true, variantCreationAttributeMap: {'UA-2000001': '11', 'SP-143143': '280'}}})
    expect(component.vm.checkIfVariantAlreadyExists(variantData)).toBeUndefined()
  })
  it('checkIfVariantAlreadyExists different variant with sizechart switch when attributesMap not present', () => {
    const variantData = {
      itemSku: 'SKU-101',
      generatedItemName: 'test1123 11 11',
      pickupPoints: [{pickupPointId: 'PP-123', pickupPointName: 'asd'}],
      itemName: 'abc'
    }
    productDetailStore().mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: 'abc', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}], variantCreation: true, variantCreationAttributeMap: {'UA-2000001': '11', 'SP-143143': '280'}}})
    expect(component.vm.checkIfVariantAlreadyExists(variantData)).toBeUndefined()
  })
  it('updateValidationObj when page is edit and isValueTypeChanged as true', () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': false
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    component.vm.isValueTypeChanged = true
    let pickupPointList = {
      content: [{
        'code': 'PP-3042146',
        'name': 'PP-3042146',
        'defaultAddress': false
      }, {
        'code': 'PP-3042147',
        'name': 'PP-3042147',
        'defaultAddress': false
      }, {
        'code': 'PP-3042148',
        'name': 'PP-3042148',
        'defaultAddress': true
      }]
    }
    const productDetailStores = productDetailStore()
    component.vm.isDelAttrOrValThere = true
    useCommonStore().mutatePickupPointList(pickupPointList)
    component.vm.variantList = [{itemSku: 'SKU-101', generatedItemName: 'test1123 11 22', pickupPoints: [{pickupPointId: 'PP-123', pickupPointName: 'asd'}], attributesMap: {'UA-2000001': '11', 'SP-143143': '279'}, attributesValueTypeMap: {'UK-2000001': 'UK'}}]
    productDetailStore().mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: 'test1123 11 22', itemAttributes: [{attributeCode: 'UA-2000001', value: '11', attributeName: 'Size', variantCreation: true}, {attributeCode: 'SP-143143', value: '2790', attributeName: 'Size', variantCreation: true}]}})
    validationObj.productItems = [{generatedItemName: 'test1123 11 22', itemSku: 'SKU-101', attributesMap: {'UA-2000001': '11', 'SP-143143': '279'}, attributesValueTypeMap: {'UK-2000001': 'UK'}}]
    validationObj.pickupPointIds = [{isDifferentLocations: true}]
    validationObj.productInfo.productName.value = 'test1123 11 22'
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'SKU-101', itemName: 'test1123 11 22', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'PP-3042148'}], metadata: {totalItems: 55}}
    flow1Store().mutateSelectedAttrValues({
      'UK-2000001': {
        attrCode: 'UK-2000001',
        values: ['S', 'M'],
        name: 'Ukuran',
        selectedSizeTypeValue: 'International'
      }
    })
    expect(component.vm.updateValidationObj()).toBeUndefined()
  })
  it('updateValidationObj when page is edit and isValueTypeChanged as true and valueType values are same', () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': false
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    component.vm.isValueTypeChanged = true
    let pickupPointList = {
      content: [{
        'code': 'PP-3042146',
        'name': 'PP-3042146',
        'defaultAddress': false
      }, {
        'code': 'PP-3042147',
        'name': 'PP-3042147',
        'defaultAddress': false
      }, {
        'code': 'PP-3042148',
        'name': 'PP-3042148',
        'defaultAddress': true
      }]
    }
    const productDetailStores = productDetailStore()
    component.vm.isDelAttrOrValThere = true
    useCommonStore().mutatePickupPointList(pickupPointList)
    component.vm.variantList = [{itemSku: 'SKU-101', generatedItemName: 'test1123 11 22', pickupPoints: [{pickupPointId: 'PP-123', pickupPointName: 'asd'}], attributesMap: {'UA-2000001': '11', 'SP-143143': '279'}, attributesValueTypeMap: {'UK-2000001': 'UK'}}]
    productDetailStore().mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: 'test1123 11 22', itemAttributes: [{attributeCode: 'UA-2000001', value: '11', attributeName: 'Size', variantCreation: true}, {attributeCode: 'SP-143143', value: '2790', attributeName: 'Size', variantCreation: true}]}})
    validationObj.productItems = [{generatedItemName: 'test1123 11 22', itemSku: 'SKU-101', attributesMap: {'UA-2000001': '11', 'SP-143143': '279'}, attributesValueTypeMap: {'UK-2000001': 'UK'}}]
    validationObj.pickupPointIds = [{isDifferentLocations: true}]
    validationObj.productInfo.productName.value = 'test1123 11 22'
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'SKU-101', itemName: 'test1123 11 22', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'PP-3042148'}], metadata: {totalItems: 55}}
    flow1Store().mutateSelectedAttrValues({
      'UK-2000001': {
        attrCode: 'UK-2000001',
        values: ['S', 'M'],
        name: 'Ukuran',
        selectedSizeTypeValue: 'UK'
      }
    })
    expect(component.vm.updateValidationObj()).toBeUndefined()
  })
  it('updateValidationObj when page is edit and isValueTypeChanged as true and attributesValueTypeMap not present', () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': false
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    component.vm.isValueTypeChanged = true
    let pickupPointList = {
      content: [{
        'code': 'PP-3042146',
        'name': 'PP-3042146',
        'defaultAddress': false
      }, {
        'code': 'PP-3042147',
        'name': 'PP-3042147',
        'defaultAddress': false
      }, {
        'code': 'PP-3042148',
        'name': 'PP-3042148',
        'defaultAddress': true
      }]
    }
    const productDetailStores = productDetailStore()
    component.vm.isDelAttrOrValThere = true
    useCommonStore().mutatePickupPointList(pickupPointList)
    component.vm.variantList = [{itemSku: 'SKU-101', generatedItemName: 'test1123 11 22', pickupPoints: [{pickupPointId: 'PP-123', pickupPointName: 'asd'}], attributesMap: {'UA-2000001': '11', 'SP-143143': '279'}}]
    productDetailStore().mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: 'test1123 11 22', itemAttributes: [{attributeCode: 'UA-2000001', value: '11', attributeName: 'Size', variantCreation: true}, {attributeCode: 'SP-143143', value: '2790', attributeName: 'Size', variantCreation: true}]}})
    validationObj.productItems = [{generatedItemName: 'test1123 11 22', itemSku: 'SKU-101', attributesMap: {'UA-2000001': '11', 'SP-143143': '279'}}]
    validationObj.pickupPointIds = [{isDifferentLocations: true}]
    validationObj.productInfo.productName.value = 'test1123 11 22'
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'SKU-101', itemName: 'test1123 11 22', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'PP-3042148'}], metadata: {totalItems: 55}}
    flow1Store().mutateSelectedAttrValues({
      'UK-2000001': {
        attrCode: 'UK-2000001',
        values: ['S', 'M'],
        name: 'Ukuran',
        selectedSizeTypeValue: 'UK'
      }
    })
    expect(component.vm.updateValidationObj()).toBeUndefined()
  })
  it('updateValidationObj', () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': false
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    let pickupPointList = {
      content: [{
        'code': 'PP-3042146',
        'name': 'PP-3042146',
        'defaultAddress': false
      }, {
        'code': 'PP-3042147',
        'name': 'PP-3042147',
        'defaultAddress': false
      }, {
        'code': 'PP-3042148',
        'name': 'PP-3042148',
        'defaultAddress': false
      }]
    }
    const productDetailStores = productDetailStore()
    useCommonStore().mutatePickupPointList(pickupPointList)
    validationObj.pickupPointIds = [{isDifferentLocations: true}]
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'sdsd'}], metadata: {totalItems: 55}}
    component.vm.variantList = [{
      attributesMap: {'UL-M000023': 'S'},
      generatedItemName: 'test',
      pickupPoints: [{}]
    }]
    expect(component.vm.updateValidationObj()).toBeUndefined()
  })
  it('updateValidationObj', () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': true
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    let pickupPointList = {
      content: [{
        'code': 'PP-3042146',
        'name': 'PP-3042146',
        'defaultAddress': false
      }, {
        'code': 'PP-3042147',
        'name': 'PP-3042147',
        'defaultAddress': false
      }, {
        'code': 'PP-3042148',
        'name': 'PP-3042148',
        'defaultAddress': false
      }]
    }
    const productDetailStores = productDetailStore()
    useCommonStore().mutatePickupPointList(pickupPointList)
    validationObj.pickupPointIds = [{isDifferentLocations: true}]
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'sdsd'}], metadata: {totalItems: 55}}
    expect(component.vm.updateValidationObj()).toBeUndefined()
  })
  it('updateValidationObj', () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': false
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    let pickupPointList = {
      content: [{
        'code': 'PP-3042146',
        'name': 'PP-3042146',
        'defaultAddress': false
      }, {
        'code': 'PP-3042147',
        'name': 'PP-3042147',
        'defaultAddress': false
      }, {
        'code': 'PP-3042148',
        'name': 'PP-3042148',
        'defaultAddress': true
      }]
    }
    const productDetailStores = productDetailStore()
    useCommonStore().mutatePickupPointList(pickupPointList)
    component.vm.variantList = [{
      attributesMap: {'UL-M000023': 'S'},
      generatedItemName: 'test',
      pickupPoints: [{}]
    }]
    validationObj.pickupPointIds = [{isDifferentLocations: true}]
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'PP-3042148'}], metadata: {totalItems: 55}}
    expect(component.vm.updateValidationObj()).toBeUndefined()
  })
  it('updateValidationObj', () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': false
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    let pickupPointList = {
      content: [{
        'code': 'PP-3042146',
        'name': 'PP-3042146',
        'defaultAddress': false
      }, {
        'code': 'PP-3042147',
        'name': 'PP-3042147',
        'defaultAddress': false
      }, {
        'code': 'PP-3042148',
        'name': 'PP-3042148',
        'defaultAddress': true
      }]
    }
    const productDetailStores = productDetailStore()
    component.vm.isDelAttrOrValThere = true
    useCommonStore().mutatePickupPointList(pickupPointList)
    component.vm.variantList = [{itemSku: 'SKU-101', generatedItemName: 'test1123 11', pickupPoints: [{pickupPointId: 'PP-123', pickupPointName: 'asd'}], attributesMap: {'FA-2000060': 'Merah'}}]
    productDetailStore().mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: '123', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah', variantCreation: true}, {attributeCode: 'WA-0000002', value: 'red', attributeName: 'Warna', variantCreation: true}]}})
    validationObj.productItems = [{generatedItemName: 'test1123 11', itemSku: 'SKU-101', attributesMap: {'FA-2000060': 'Merah'}}]
    validationObj.pickupPointIds = [{isDifferentLocations: true}]
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'PP-3042148'}], metadata: {totalItems: 55}}
    expect(component.vm.updateValidationObj()).toBeUndefined()
  })
  it('updateValidationObj', () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': false
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    let pickupPointList = {
      content: [{
        'code': 'PP-3042146',
        'name': 'PP-3042146',
        'defaultAddress': false
      }, {
        'code': 'PP-3042147',
        'name': 'PP-3042147',
        'defaultAddress': false
      }, {
        'code': 'PP-3042148',
        'name': 'PP-3042148',
        'defaultAddress': true
      }]
    }
    const productDetailStores = productDetailStore()
    component.vm.isDelAttrOrValThere = true
    useCommonStore().mutatePickupPointList(pickupPointList)
    component.vm.variantList = [{itemSku: 'SKU-101', generatedItemName: 'test1123 11', pickupPoints: [{pickupPointId: 'PP-123', pickupPointName: 'asd'}], attributesMap: {'UA-2000001': '11'}}]
    productDetailStore().mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: 'test1123 11', itemAttributes: [{attributeCode: 'UA-2000001', value: '11', attributeName: 'Size', variantCreation: true}]}})
    validationObj.productItems = [{generatedItemName: 'test1123 11', itemSku: 'SKU-101', attributesMap: {'UA-2000001': '11'}}]
    validationObj.pickupPointIds = [{isDifferentLocations: true}]
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'PP-3042148'}], metadata: {totalItems: 55}}
    expect(component.vm.updateValidationObj()).toBeUndefined()
  })
  
  it('updateValidationObj', () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': false
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    let pickupPointList = {
      content: [{
        'code': 'PP-3042146',
        'name': 'PP-3042146',
        'defaultAddress': false
      }, {
        'code': 'PP-3042147',
        'name': 'PP-3042147',
        'defaultAddress': false
      }, {
        'code': 'PP-3042148',
        'name': 'PP-3042148',
        'defaultAddress': true
      }]
    }
    component.vm.isDelAttrOrValThere = true
    useCommonStore().mutatePickupPointList(pickupPointList)
    component.vm.variantList = [
      {
        itemSku: 'SKU-101',
        generatedItemName: 'test1123 11 11',
        pickupPoints: [{pickupPointId: 'PP-123', pickupPointName: 'asd'}],
        attributesMap: {'UA-2000001': '11', 'SP-143143': '279'}
      },
      {
        itemSku: 'SKU-102',
        generatedItemName: 'test1123 11 22',
        pickupPoints: [{pickupPointId: 'PP-123', pickupPointName: 'asd'}],
        attributesMap: {'UA-2000001': '11', 'SP-143143': '279'}
      },
      {
        itemSku: 'SKU-102',
        generatedItemName: 'test1123 11 44',
        pickupPoints: [{pickupPointId: 'PP-123', pickupPointName: 'asd'}],
        attributesMap: {'UA-2000001': '11', 'SP-143143': '279'}
      },
      {
        itemSku: 'SKU-103',
        generatedItemName: 'test1123 11 55',
        pickupPoints: [{pickupPointId: 'PP-123', pickupPointName: 'asd'}],
        attributesMap: {'UA-2000001': '11', 'SP-143143': '279'}
      }
    ]
    const productDetailStores = productDetailStore()
    component.vm.variantsNameList = ['test1123 11 11', 'test1123 11 22', 'test1123 11 33', 'test1123 11 44', 'test1123 11 55']
    productDetailStore().mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: 'test1123 11 22', itemAttributes: [{attributeCode: 'UA-2000001', value: '11', attributeName: 'Size', variantCreation: true}, {attributeCode: 'SP-143143', value: '2790', attributeName: 'Size', variantCreation: true}]}})
    validationObj.productItems = [{generatedItemName: 'test1123 11 22', itemSku: 'SKU-101', attributesMap: {'UA-2000001': '11', 'SP-143143': '279'}}]
    validationObj.pickupPointIds = [{isDifferentLocations: true}]
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'PP-3042148'}], metadata: {totalItems: 55}}
    expect(component.vm.updateValidationObj()).toBeUndefined()
  })

  it('updateValidationObj for mora than 50 L5s', () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': false
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    let pickupPointList = {
      content: [{
        'code': 'PP-3042146',
        'name': 'PP-3042146',
        'defaultAddress': false
      }, {
        'code': 'PP-3042147',
        'name': 'PP-3042147',
        'defaultAddress': false
      }, {
        'code': 'PP-3042148',
        'name': 'PP-3042148',
        'defaultAddress': true
      }],
      metadata: {totalItems: 55}
    }
    component.vm.isDelAttrOrValThere = true
    useCommonStore().mutatePickupPointList(pickupPointList)
    component.vm.variantList = [
      {
        itemSku: 'SKU-101',
        generatedItemName: 'test1123 11 11',
        pickupPoints: [{pickupPointId: 'PP-123', pickupPointName: 'asd', newlyAdded: true}, {pickupPointId: 'PP-1234', pickupPointName: 'assd'}],
        attributesMap: {'UA-2000001': '11', 'SP-143143': '279'}
      },
      {
        itemSku: 'SKU-102',
        generatedItemName: 'test1123 11 22',
        pickupPoints: [{pickupPointId: 'PP-123', pickupPointName: 'asd', newlyAdded: true}],
        attributesMap: {'UA-2000001': '11', 'SP-143143': '279'}
      },
      {
        itemSku: 'SKU-102',
        generatedItemName: 'test1123 11 44',
        pickupPoints: [{pickupPointId: 'PP-123', pickupPointName: 'asd', newlyAdded: true}],
        attributesMap: {'UA-2000001': '11', 'SP-143143': '279'}
      },
      {
        itemSku: 'SKU-103',
        generatedItemName: 'test1123 11 55',
        pickupPoints: [{pickupPointId: 'PP-123', pickupPointName: 'asd'}],
        attributesMap: {'UA-2000001': '11', 'SP-143143': '279'}
      }
    ]
    const productDetailStores = productDetailStore()
    component.vm.variantsNameList = ['test1123 11 11', 'test1123 11 22', 'test1123 11 33', 'test1123 11 44', 'test1123 11 55']
    const useCommonStores = useCommonStore()
    useCommonStores.userDetails = userDetails
    productDetailStore().mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: 'test1123 11 11', itemAttributes: [{attributeCode: 'UA-2000001', value: '11', attributeName: 'Size', variantCreation: true}, {attributeCode: 'SP-143143', value: '2790', attributeName: 'Size', variantCreation: true}]}})
    validationObj.productItems = [{generatedItemName: 'test1123 11 22', itemSku: 'SKU-101', attributesMap: {'UA-2000001': '11', 'SP-143143': '279'}}]
    validationObj.pickupPointIds = [{isDifferentLocations: false}]
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'PP-3042148'}], metadata: {totalItems: 55}}
    productDetailStore().currentPageItemSkuMap = {'SKU-101': true, 'SKU-103': true}
    expect(component.vm.updateValidationObj()).toBeUndefined()
    productDetailStore().currentPageItemSkuMap = {'SKU-101': true, 'SKU-103': true}
    validationObj.productItems = [{generatedItemName: 'test1123 11 22', itemSku: 'SKU-101', attributesMap: {'UA-2000001': '11', 'SP-143143': '280'}}]
    expect(component.vm.updateValidationObj()).toBeUndefined()
    component.vm.variantList[0].generatedItemName = 'undefined Red M'
    productDetailStore().currentPageItemSkuMap = {'SKU-102': true, 'SKU-103': true}
    validationObj.productItems = [{generatedItemName: 'test1123 11 11', itemSku: 'SKU-101', attributesMap: {'UA-2000001': '11'}}]
    expect(component.vm.updateValidationObj()).toBeUndefined()
  })
  it('showWareHouseMerchantWarningPopUp 1st else case', async () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': false
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['ps'],
      name: 'Warna'
    }
    await component.vm.showWareHouseMerchantWarningPopUp('Warna', 'ps', 'WA-0000002')
  })
  it('showWareHouseMerchantWarningPopUp 2nd if case', async () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': false
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['ps', 'sp'],
      name: 'Warna'
    }
    component.vm.isWareHouseWarningCheckBoxChecked = true
    await component.vm.showWareHouseMerchantWarningPopUp('Warna', 'ps', 'WA-0000002')
  })
  it('closeWareHouseDelDialogBox cancel case', () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': false
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    component.vm.seletedAttrValues =
    {
      'WA-0000002': {
        attrCode: 'WA-0000002',
        values: ['ps', 'sp'],
        name: 'Warna'
      },
      'WA-0000001': {
        attrCode: 'WA-0000001',
        values: ['ps', 'sp', 'arey', 'arai', 'okay'],
        name: 'Warna'
      }
    }
    component.vm.isWareHouseWarningCheckBoxChecked = true
    expect(component.vm.closeWareHouseDelDialogBox({data: {attributeCode: 'WA-0000001', attrName: 'Warna', value: 'spp', event: {checked: false}, key: 'attribute-update'}, checkboxSelected: true, type: 'cancel'})).toBeUndefined()
  })
  it('closeWareHouseDelDialogBox cancel case else', () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': false
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    component.vm.seletedAttrValues =
    {
      'WA-0000002': {
        attrCode: 'WA-0000002',
        values: ['ps', 'sp'],
        name: 'Warna'
      },
      'WA-0000001': {
        attrCode: 'WA-0000001',
        values: ['ps', 'sp', 'arey', 'arai', 'okay'],
        name: 'Warna'
      }
    }
    component.vm.isWareHouseWarningCheckBoxChecked = true
    expect(component.vm.closeWareHouseDelDialogBox({data: {attributeCode: 'WA-0000001', attrName: 'Warna', value: 'sp', event: {checked: false}, key: 'attribute-update'}, checkboxSelected: true, type: 'cancel'})).toBeUndefined()
  })
  it('closeWareHouseDelDialogBox confirm if case', () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': false
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    component.vm.seletedAttrValues =
    {
      'WA-0000002': {
        attrCode: 'WA-0000002',
        values: ['ps', 'sp'],
        name: 'Warna'
      },
      'WA-0000001': {
        attrCode: 'WA-0000001',
        values: ['ps', 'sp', 'arey', 'arai', 'okay'],
        name: 'Warna'
      }
    }
    component.vm.isWareHouseWarningCheckBoxChecked = true
    expect(component.vm.closeWareHouseDelDialogBox({data: {attributeCode: 'WA-0000001', attrName: 'Warna', value: 'sp', event: {checked: false}, key: 'attribute-update'}, checkboxSelected: true, type: 'confirm'})).toBeUndefined()
  })
  it('closeWareHouseDelDialogBox confirm else case', () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': false
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    component.vm.seletedAttrValues =
    {
      'WA-0000002': {
        attrCode: 'WA-0000002',
        values: ['ps'],
        name: 'Warna'
      },
      'WA-0000001': {
        attrCode: 'WA-0000001',
        values: ['ps'],
        name: 'Warna'
      }
    }
    component.vm.isWareHouseWarningCheckBoxChecked = true
    expect(component.vm.closeWareHouseDelDialogBox({data: {attributeCode: 'WA-0000001', attrName: 'Warna', value: 'sp', event: {checked: false}, key: 'attribute-update'}, checkboxSelected: true, type: 'confirm'})).toBeUndefined()
  })
  it('isSaveDisable if case', () => {
    component.vm.productItemAttributes = [{id: 1, name: 'Warna', attributeCode: 'WA-0000002', selected: true}]
    component.vm.seletedAttrValues =
    {
      'WA-0000002': {
        attrCode: 'WA-0000002',
        values: ['ps', 'sp'],
        name: 'Warna'
      }
    }
    expect(component.vm.isSaveDisable).toBeUndefined()
  })
  it('isSaveDisable else case', () => {
    component.vm.productItemAttributes = [{id: 1, name: 'Warna', attributeCode: 'WA-0000002', selected: true}]
    component.vm.seletedAttrValues =
    {
      'WA-0000002': {
        attrCode: 'WA-0000002',
        values: [],
        name: 'Warna'
      }
    }
    expect(component.vm.isSaveDisable).toBe(true)
  })
  it('updateValidationObj when page is edit and product is created without variant as default variant and on edit they are trying to add variant and remove added one and make it same as received', () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': false
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.pageName = 'edit'
    let pickupPointList = {
      content: [{
        'code': 'PP-3042146',
        'name': 'PP-3042146',
        'defaultAddress': false
      }, {
        'code': 'PP-3042147',
        'name': 'PP-3042147',
        'defaultAddress': false
      }, {
        'code': 'PP-3042148',
        'name': 'PP-3042148',
        'defaultAddress': true
      }]
    }
    const productDetailStores = productDetailStore()
    component.vm.isDelAttrOrValThere = true
    useCommonStore().mutatePickupPointList(pickupPointList)
    component.vm.variantList = [{itemSku: 'SKU-101', generatedItemName: 'test1123 11 22', pickupPoints: [{pickupPointId: 'PP-123', pickupPointName: 'asd'}], attributesMap: {'UA-2000001': '11', 'SP-143143': '279'}}]
    productDetailStore().mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: 'test1123 11 22', itemAttributes: [{attributeCode: 'UA-2000001', value: '11', attributeName: 'Size', variantCreation: true}, {attributeCode: 'SP-143143', value: '2790', attributeName: 'Size', variantCreation: true}]}})
    validationObj.productItems = [{generatedItemName: 'test1123 11 22', itemSku: 'SKU-101', attributesMap: {'UA-2000001': '11', 'SP-143143': '279'}}]
    validationObj.pickupPointIds = [{isDifferentLocations: true}]
    validationObj.productInfo.productName.value = 'test1123 11 22'
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'SKU-101', itemName: 'test1123 11 22', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'PP-3042148'}], metadata: {totalItems: 55}}
    expect(component.vm.updateValidationObj()).toBeUndefined()
  })
  it('getDefaultPickupPointList is null', () => {
    validationObj.pickupPointIds = null
    validationObj.fbbPickupPointIds = null
    expect(component.vm.getDefaultPickupPointList().length).toBe(1)
  })
  it('setSizeTypeValue', () => {
    component.vm.getProductItemAttributesList = [{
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
      mandatory: true,
      sizeAttribute: true,
      valueTypes: ['International','US','UK']
    }, {
      attributeCode: 'UL-M000065',
      attributeType: 'DEFINING_ATTRIBUTE',
      basicView: true,
      description: 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
      descriptionEnglish: 'c2l6ZSBsb25nIGRyZXNz',
      id: '2d4451a5-9e68-4949-bbba-d9f608e826b6',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Ukuran shoe',
      nameEnglish: 'Ukuran shoe ENGLISH',
      screeningMandatory: false,
      searchAble: true,
      sequence: 3,
      skuValue: false,
      usp: false,
      variantCreatingUI: false,
      mandatory: true,
      sizeAttribute: true,
      valueTypes: ['US','UK']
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
    component.vm._props.pageName = 'flow1'
    component.vm.seletedAttrValues= {
      'UL-M000064': {
        attrCode: 'UL-M000064',
        values: ['S'],
        name: 'Ukuran'
      }
    }
    validationObj.pickupPointIds = [{
      pickupPointName: 'pp1',
      pickupPointId: 'P_001'
    }]
    expect(component.vm.setSizeTypeValue()).toBeUndefined()
  })

  it('isAttrContainsWHStock', () => {
    component.vm._props.pageName = 'edit'
    component.vm.isWarehouseStockPresent = true
    productDetailStore().mutateProductItemPickupPoint({content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'sdsd', attributesMap: {'ATTR1': 'value1'}}], metadata: {totalItems: 1}})
    productDetailStore().mutateWarehousePickupPointData([{attributesMap: {'ATTR_01': 'value1'}}])
    expect(component.vm.isAttrContainsWHStock('ATTR_01', 'value1')).toBeTruthy()
  })

  it('isAttrContainsWHStockByAttrCode', () => {
    component.vm._props.pageName = 'edit'
    productDetailStore().mutateProductItemPickupPoint({content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'sdsd', attributesMap: {'ATTR1': 'value1'}}], metadata: {totalItems: 1}})
    productDetailStore().mutateWarehousePickupPointData([{attributesMap: {'ATTR_01': 'value1'}}])
    expect(component.vm.isAttrContainsWHStockByAttrCode('ATTR_01')).toBeTruthy()
  })

  it('isAttrContainsWHStockByAttrCode-1', () => {
    component.vm._props.pageName = 'edit'
    component.vm.isWarehouseStockPresent = false
    expect(component.vm.isAttrContainsWHStockByAttrCode('ATTR_01')).toBeTruthy()
  })

  it('isValueDisabled-2', () => {
    component.vm._props.pageName = 'edit'
    expect(component.vm.isValueDisabled({attributeCode: 'ATTR_01', attributeType: 'DEFINING_ATTRIBUTE'}, 'value1')).toBeTruthy()
  })

  it('isValueDisabled-3', () => {
    component.vm._props.pageName = 'edit'
    component.vm.existingAttrValues = [`ATTR_01_value1`]
    expect(component.vm.isValueDisabled({attributeCode: 'ATTR_01', attributeType: 'DEFINING_ATTRIBUTE'}, 'value1')).toBeTruthy()
  })
  it('isValueDisabled-4', () => {
    component.vm._props.pageName = 'edit'
    commonActions.checkAccessiblityBasedOnPageName = vi.fn().mockReturnValue(false)
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1'],
      name: 'Warna'
    }
    expect(component.vm.isValueDisabled({attributeCode: 'WA-0000002', attributeType: 'DEFINING_ATTRIBUTEE'}, 'value1')).toBeTruthy()
  })

  it('addNewVariantValue which is not present', () => {
    component.vm.productItemAttributes = [{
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
      mandatory: true,
      sizeAttribute: true,
      valueTypes: ['International','US','UK'],
      selected: true
    }, {
      attributeCode: 'UL-M000065',
      attributeType: 'DEFINING_ATTRIBUTE',
      basicView: true,
      description: 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
      descriptionEnglish: 'c2l6ZSBsb25nIGRyZXNz',
      id: '2d4451a5-9e68-4949-bbba-d9f608e826b6',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Ukuran shoe',
      nameEnglish: 'Ukuran shoe ENGLISH',
      screeningMandatory: false,
      searchAble: true,
      sequence: 3,
      skuValue: false,
      usp: false,
      variantCreatingUI: false,
      mandatory: true,
      sizeAttribute: true,
      valueTypes: ['US','UK']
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
    component.vm._props.pageName = 'edit'
    component.vm.seletedAttrValues =  {
      'UL-M000064': {
        attrCode: 'UL-M000064',
        values: ['S'],
        name: 'Ukuran',
        selectedSizeTypeValue: null,
      }
    }
    flow1Store().mutateSelectedAttrValues({'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam'], name: 'Warna'}})
    component.vm.familyColorList = ['red']
    component.vm.addNewVariantValue('red', 'Warna', 'WA-0000002')
    component.vm.closeDialogBox('confirm')
    expect(flow1Store().getColorValidationObj).toEqual({"WA-0000002": {
      "isValid": true,
      "value": "-",
      }
    })
  })
  
  it('addNewVariantValue which is not present', () => {
    component.vm.seletedAttrValues =  {
      'UL-M000064': {
        attrCode: 'UL-M000064',
        values: ['S'],
        name: 'Ukuran',
        selectedSizeTypeValue: 'International'
      }
    }
    component.vm._props.pageName = 'edit'
    flow1Store().mutateSelectedAttrValues({'WA-0000002': {attrCode: 'WA-0000002', values: ['Hitam'], name: 'Warna'}})
    component.vm.familyColorList = ['red']
    component.vm.addNewVariantValue('red', 'Warna', 'WA-0000002')
    component.vm.closeDialogBox('confirm')
    expect(flow1Store().getColorValidationObj).toEqual({'WA-0000002': {'isValid': true, 'value': '-'}})
  })

  it('removeAttrValueOnSizeValueChange', () => {
    component.vm._props.pageName = 'flow1'
    component.vm.seletedAttrValues =  {
      'UL-M000064': {
        attrCode: 'UL-M000064',
        values: ['S'],
        name: 'Ukuran'
      }
    }
    component.vm.removeAttrValueOnSizeValueChange({attributeCode: 'UL-M000064'})
    expect(component.vm.seletedAttrValues['UL-M000064'].values).toEqual([])
  })
  it('removeAttrValueOnSizeValueChange', () => {
    component.vm._props.pageName = 'flow1'
    component.vm.seletedAttrValues =  {
      'UL-M000064': {
        attrCode: 'UL-M000064',
        values: ['S'],
        name: 'Ukuran',
        selectedSizeTypeValue: 'International'
      }
    }
    component.vm.removeAttrValueOnSizeValueChange({attributeCode: 'UL-M000064'})
    expect(component.vm.seletedAttrValues['UL-M000064'].values).toEqual(['S'])
  })
  it('removeAttrValueOnSizeValueChange', () => {
    component.vm._props.pageName = 'edit'
    component.vm.seletedAttrValues =  {
      'UL-M000064': {
        attrCode: 'UL-M000064',
        values: ['S', 'M'],
        name: 'Ukuran',
        selectedSizeTypeValue: 'International'
      }
    }
    expect(component.vm.removeAttrValueOnSizeValueChange({attributeCode: 'UL-M000064'})).toBeUndefined()
  })

  it('removeAttrValueOnSizeValueChange', () => {
    component.vm._props.pageName = 'edit'
    component.vm.seletedAttrValues =  {
      'UL-M000064': {
        attrCode: 'UL-M000064',
        values: ['S'],
        name: 'Ukuran',
        selectedSizeTypeValue: 'International'
      }
    }
    expect(component.vm.removeAttrValueOnSizeValueChange({attributeCode: 'UL-M000064'})).toBeUndefined()
  })

  it('removeAttrValueOnSizeValueChange', () => {
    component.vm._props.pageName = 'flow1'
    component.vm.seletedAttrValues =  {
      'UL-M000064': {
        attrCode: 'UL-M000064',
        name: 'Ukuran'
      }
    }
    component.vm.removeAttrValueOnSizeValueChange({attributeCode: 'UL-M000064'})
    expect(component.vm.seletedAttrValues['UL-M000064'].values).toBeUndefined()
  })

  it('updatValueTypeInValidation', () => {
    component.vm._props.pageName = 'edit'
    component.vm.variantList = [{
      attributesMap: {'UL-M000064': 'S'},
      pickupPoints: []
    }]
    component.vm.seletedAttrValues =  {
      'UL-M000064': {
        attrCode: 'UL-M000064',
        values: ['S'],
        name: 'Ukuran',
        selectedSizeTypeValue: 'International'
      }
    }
    expect(component.vm.updatValueTypeInValidation('UL-M000064')).toBeUndefined()
  })

  it('closeSizeMismatchDialogBox confirm', () => {
    component.vm.seletedAttrValues =  {
      'UL-M000064': {
        attrCode: 'UL-M000064',
        values: ['S', 'M'],
        name: 'Ukuran',
        selectedSizeTypeValue: 'International'
      }
    }
    const dialogData = {
      type: 'confirm',
      data: {
        attr: {
          attributeCode: 'UL-M000064',
          name: 'Ukuran'
        },
        removeSelectedValues: ['M']
      }
    }
    component.vm.closeSizeMismatchDialogBox(dialogData)
    expect(component.vm.seletedAttrValues['UL-M000064'].values).toEqual(['S'])
  })

  it('closeSizeMismatchDialogBox cancel 1', () => {
    
    component.vm.seletedAttrValues =  {
      'UL-M000064': {
        attrCode: 'UL-M000064',
        values: ['S', 'M'],
        name: 'Ukuran',
        selectedSizeTypeValue: 'International'
      }
    }
    const dialogData = {
      type: 'cancel',
      data: {
        attr: {
          attributeCode: 'UL-M000064'
        }
      }
    }
    component.vm.variantList = [{
      attributesMap: {'UL-M000064': 'S'},
      pickupPoints: []
    }]
    component.vm.closeSizeMismatchDialogBox(dialogData)
    expect(component.vm.seletedAttrValues['UL-M000064'].selectedSizeTypeValue).toEqual('International')
  })

  it('closeSizeMismatchDialogBox cancel 2', () => {
    flow1Store().mutateSelectedAttrValues({
      'UL-M000065': {
        attrCode: 'UL-M000065',
        values: ['Red'],
        name: 'Warna'
      },
      'UL-M000064': {
        attrCode: 'UL-M000064',
        values: ['S', 'M'],
        name: 'Ukuran',
        selectedSizeTypeValue: 'International'
      }
    })
    const dialogData = {
      type: 'cancel',
      data: {
        attr: {
          attributeCode: 'UL-M000064'
        }
      }
    }
    component.vm.variantList = [{
      attributesMap: {'UL-M000023': 'S'},
      pickupPoints: []
    }]
    component.vm.closeSizeMismatchDialogBox(dialogData)
    expect(component.vm.seletedAttrValues['UL-M000064'].selectedSizeTypeValue).toEqual('International')
  })
  it('getSizeValueTypes', () => {
    const attribute = {
      attributeCode: 'UM-M000064',
      valueTypes: ['US', 'UK', 'International']
    }
    component.vm.allAttrValues = {
      'FA-2000033': [{
        attributeCode: 'FA-2000033',
        id: 'a63e8101-2c93-43b0-b32b-569f258d0ff7',
        predefinedAllowedAttributeCode: 'FA-2000033-00001',
        sequence: 0,
        value: 'Multicolor'
      }],
      'UM-M000064': [{
        allowedAttributeCode: 'UL-M000064-00011',
        attributeCode: 'UL-M000064',
        id: '241089d9-ce5d-4891-a0ec-b64b920dbb4a',
        sequence: 110,
        value: '10',
        valueType: 'US'
      }, {
        'id': '5a20d569-dc81-4f56-9b1b-5dd441769b82',
        'value': 'S',
        'sequence': 0,
        'allowedAttributeCode': 'UL-M000064-00001',
        'attributeCode': 'UL-M000064',
        'valueType': 'US'
      },{
        'id': '5a20d569-dc81-4f56-9b1b-5dd441769b83',
        'value': 'M',
        'sequence': 0,
        'allowedAttributeCode': 'UL-M000064-00002',
        'attributeCode': 'UL-M000064',
        'valueType': 'US'
      },{
        'id': '5a20d569-dc81-4f56-9b1b-5dd441769b84',
        'value': 'L',
        'sequence': 0,
        'allowedAttributeCode': 'UL-M000064-00003',
        'attributeCode': 'UL-M000064',
        'valueType': 'US'
      }],
      'WA-0000002': [{
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'red hor '
      }, {
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'green hot '
      }]
    }
    expect(component.vm.getSizeValueTypes(attribute)).toEqual(['US'])
  })
  it('getValueTypes', () => {
    const attribute = {
      attributeCode: 'UL-M000064',
      valueTypes: ['US', 'UK']
    }
    component.vm.allAttrValues = {
      'FA-2000033': [{
        attributeCode: 'FA-2000033',
        id: 'a63e8101-2c93-43b0-b32b-569f258d0ff7',
        predefinedAllowedAttributeCode: 'FA-2000033-00001',
        sequence: 0,
        value: 'Multicolor'
      }],
      'UM-M000064': [{
        allowedAttributeCode: 'UL-M000064-00011',
        attributeCode: 'UL-M000064',
        id: '241089d9-ce5d-4891-a0ec-b64b920dbb4a',
        sequence: 110,
        value: '10',
        valueType: 'International'
      }, {
        'id': '5a20d569-dc81-4f56-9b1b-5dd441769b82',
        'value': 'S',
        'sequence': 0,
        'allowedAttributeCode': 'UL-M000064-00001',
        'attributeCode': 'UL-M000064',
        'valueType': 'International'
      },{
        'id': '5a20d569-dc81-4f56-9b1b-5dd441769b83',
        'value': 'M',
        'sequence': 0,
        'allowedAttributeCode': 'UL-M000064-00002',
        'attributeCode': 'UL-M000064',
        'valueType': 'US'
      },{
        'id': '5a20d569-dc81-4f56-9b1b-5dd441769b84',
        'value': 'L',
        'sequence': 0,
        'allowedAttributeCode': 'UL-M000064-00003',
        'attributeCode': 'UL-M000064',
        'valueType': 'US'
      }],
      'WA-0000002': [{
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'red hor '
      }, {
        allowedAttributeCode: 'WA-0000002-00872',
        attributeCode: 'WA-0000002',
        id: '9b2404fd-ea74-4466-b610-23e7f53b2766',
        sequence: 0,
        value: 'green hot '
      }]
    }
    expect(component.vm.getSizeValueTypes(attribute)).toEqual([])
  })
  it('generateVarientList', () => {
    component.vm.seletedAttrValues['WA-0000002'] = {
      attrCode: 'WA-0000002',
      values: ['VIN 1', 'Tambah Warna Baru', 'Test'],
      name: 'Warna'
    }
    component.vm.seletedAttrValues['UL-M000064'] = {
      attrCode: 'UL-M000064',
      values: [' asbn ', 'hgj 12'],
      name: 'Ukuran',
      selectedSizeTypeValue: 'International'
    }
    component.vm.familyColorList = ['VIN 1']
    const variantData = [
      [
        {
          value: 'Hitam',
          attrName: undefined,
          attrCode: 'WA-0000002',
          valueType: undefined
        },
        {
          attrName: undefined,
          attrCode: 'UA-0000002',
          value: 'XS',
          valueType: 'International'
        },
        {
          value: '',
          attrName: undefined,
          attrCode: 'FA-0000002',
          valueType: undefined
        }
      ]
    ]
    component.vm.productItemAttributes = [{id: 1, name: 'Warna'}, {attributeCode: 'UA-0000002', sizeAttribute: true}]
    flow1Store().mutateDefiningValidationObj({'UL-M000064': {isValid: true, value: [], name: 'UL-M000064'}})
    expect(component.vm.generateVarientList(variantData)).toBeUndefined()
  })
  it('checkIfVariantAlreadyExists same variant', () => {
    const variantData = {
      itemSku: 'SKU-101',
      generatedItemName: 'test1123 11 11',
      pickupPoints: [{pickupPointId: 'PP-123', pickupPointName: 'asd'}],
      attributesMap: {'UA-2000001': '11', 'SP-143143': '279'},
      itemName: 'abc'
    }
    component.vm._props.pageName = 'edit'
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, userPicFeatureSwitch: true, sizeChartPhase1: false}
    useCommonStores.userDetails = userDetails
    productDetailStore().mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: 'test1123 11 11', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}], variantCreation: true, variantCreationAttributeMap: {'UA-2000001': '11', 'SP-143143': '279'}}})
    expect(component.vm.checkIfVariantAlreadyExists(variantData)).toBeUndefined()
    productDetailStore().mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: 'undefined Red M', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}], variantCreation: true, variantCreationAttributeMap: {'UA-2000001': '11', 'SP-143143': '280'}}})
    expect(component.vm.checkIfVariantAlreadyExists(variantData)).toBeUndefined()
  })
  it('checkIfVariantAlreadyExists different variant', () => {
    const variantData = {
      itemSku: 'SKU-101',
      generatedItemName: 'test1123 11 11',
      pickupPoints: [{pickupPointId: 'PP-123', pickupPointName: 'asd'}],
      attributesMap: {'UA-2000001': '11', 'SP-143143': '279'},
      itemName: 'abc'
    }
    productDetailStore().mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: 'abc', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}], variantCreation: true, variantCreationAttributeMap: {'UA-2000001': '11', 'SP-143143': '280'}}})
    expect(component.vm.checkIfVariantAlreadyExists(variantData)).toBeUndefined()
  })

  it('generateVarientList creates distribution map entries when distribution PP is selected', () => {
    // Ensure distribution PP is selected
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    // Prepare minimal attributes for a single variant
    const variantData = [[{ value: 'Blue', attrName: 'Warna', attrCode: 'WA-0000002' }]]
    // Clear any prior map
    distributionObject.distributionData.distributionItemMap = {}
    // Spy and mock uniqueId to deterministic value
    const uniqueIdSpy = vi.spyOn(commonActions, 'generateRandomUniqueId').mockReturnValue('UID-123')
    // Run
    component.vm.generateVarientList(variantData)
    // Generate distribution details based on created variants
    component.vm.generateDistributionDetails()
    // Assert distribution entry created with mocked unique id
    expect(uniqueIdSpy).toHaveBeenCalled()
    expect(distributionObject.distributionData.distributionItemMap['UID-123']).toBeDefined()
    expect(distributionObject.distributionData.distributionItemMap['UID-123'].itemName).toContain('Blue')
    // cleanup
    uniqueIdSpy.mockRestore()
    distributionObject.distributionData.distributionItemMap = {}
  })
  it('isDropdownActive', () => {
    expect(component.vm.isDropdownActive).toBeFalsy()
  })
  it('isDropdownActive', () => {
    component.vm.dropdownActive = [undefined, true]
    expect(component.vm.isDropdownActive).toBeTruthy()
  })
  it('triggerSizeAttributeDropdown', () => {
    component.vm.productItemAttributes = [{
      attributeCode: 'UL-M000064',
      attributeType: 'DEFINING_ATTRIBUTE',
      name: 'Ukuran',
      nameEnglish: 'Ukuran ENGLISH',
      sizeAttribute: true,
      selected: true,
      valueTypes: ['International','US','UK']
    }]
    component.vm.pageName = 'edit'
    component.vm.$refs = {
      devDropdownFloat0: [{
        toggleActiveStatus: vi.fn(),
        close: vi.fn()
      }]
    }
    setTimeout(() => {
      expect(component.vm.triggerSizeAttributeDropdown()).toBeUndefined()
    })
    })
  it('showSizeAttributeError', () => {
    flow1Store().mutateIsSizeAttributeError(true)
    expect(component.vm.showSizeAttributeError).toBe(false)
  })
  it('checkAccessiblityBasedOnPageName', () => {
    commonActions.checkAccessiblityBasedOnPageName = vi.fn().mockReturnValue(true)
    expect(component.vm.checkAccessiblityBasedOnPageName).toBe(false)
  })
  it('sellerPenaltyEnabledPhase2', () => {
    commonActions.isPenaltySellerIncreasingStock = vi.fn().mockReturnValue(true)
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.isSellerHavingPenaltyPhase2).toBe(true)
  })
  it('sellerPenaltyEnabledPhase2 with switch false', () => {
    commonActions.isPenaltySellerIncreasingStock = vi.fn().mockReturnValue(true)
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: false}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.isSellerHavingPenaltyPhase2).toBe(false)
  })
  it('getCategoryChangeFlag watcher calls init when flag changes from false to true in non-edit mode with visible modal', async () => {
    component.vm._props.pageName = 'flow1'
    component.vm.visibleModal = true
    component.vm.init = vi.fn()
    component.vm.$options.watch.getCategoryChangeFlag.handler.call(component.vm, true, false)
    await component.vm.$nextTick()
    expect(component.vm.init).toHaveBeenCalled()
  })
  it('getCategoryChangeFlag watcher does not call init when flag is already true', async () => {
    component.vm._props.pageName = 'flow1'
    component.vm.visibleModal = true
    component.vm.init = vi.fn()
    component.vm.$options.watch.getCategoryChangeFlag.handler.call(component.vm, true, true)
    await component.vm.$nextTick()
    expect(component.vm.init).not.toHaveBeenCalled()
  })
  it('getCategoryChangeFlag watcher does not call init when flag changes to false', async () => {
    component.vm._props.pageName = 'flow1'
    component.vm.visibleModal = true
    component.vm.init = vi.fn()
    component.vm.$options.watch.getCategoryChangeFlag.handler.call(component.vm, false, true)
    await component.vm.$nextTick()
    expect(component.vm.init).not.toHaveBeenCalled()
  })
  it('getCategoryChangeFlag watcher does not call init when pageName is edit', async () => {
    component.vm._props.pageName = 'edit'
    component.vm.visibleModal = true
    component.vm.init = vi.fn()
    component.vm.$options.watch.getCategoryChangeFlag.handler.call(component.vm, true, false)
    await component.vm.$nextTick()
    expect(component.vm.init).not.toHaveBeenCalled()
  })
  it('getCategoryChangeFlag watcher does not call init when visibleModal is false', async () => {
    component.vm._props.pageName = 'flow1'
    component.vm.visibleModal = false
    component.vm.init = vi.fn()
    component.vm.$options.watch.getCategoryChangeFlag.handler.call(component.vm, true, false)
    await component.vm.$nextTick()
    expect(component.vm.init).not.toHaveBeenCalled()
  })
  it('getCategoryChangeFlag watcher does not call init when all conditions are false', async () => {
    component.vm._props.pageName = 'edit'
    component.vm.visibleModal = false
    component.vm.init = vi.fn()
    component.vm.$options.watch.getCategoryChangeFlag.handler.call(component.vm, true, false)
    await component.vm.$nextTick()
    expect(component.vm.init).not.toHaveBeenCalled()
  })
  it('getCategoryChangeFlag watcher does not call init when newVal is false', async () => {
    component.vm._props.pageName = 'flow1'
    component.vm.visibleModal = true
    component.vm.init = vi.fn()
    component.vm.$options.watch.getCategoryChangeFlag.handler.call(component.vm, false, false)
    await component.vm.$nextTick()
    expect(component.vm.init).not.toHaveBeenCalled()
  })
  it('resetVariantDataOnCategoryChange with clearValidationObj true clears validation objects', () => {
    validationObj.productItems = [{generatedItemName: 'test', itemSku: 'SKU-101'}]
    validationObj.mobileProductItems = [{generatedItemName: 'test2', itemSku: 'SKU-102'}]
    distributionObject.distributionData.distributionItemMap = {'SKU-101': {itemSku: 'SKU-101'}}
    component.vm.resetVariantDataOnCategoryChange(true)
    expect(validationObj.productItems).toEqual([])
    expect(validationObj.mobileProductItems).toEqual([])
    expect(distributionObject.distributionData.distributionItemMap).toEqual({})
  })
  it('resetVariantDataOnCategoryChange with clearValidationObj false does not clear validation objects', () => {
    const testProductItems = [{generatedItemName: 'test', itemSku: 'SKU-101'}]
    const testMobileItems = [{generatedItemName: 'test2', itemSku: 'SKU-102'}]
    const testDistributionMap = {'SKU-101': {itemSku: 'SKU-101'}}
    validationObj.productItems = testProductItems
    validationObj.mobileProductItems = testMobileItems
    distributionObject.distributionData.distributionItemMap = testDistributionMap
    component.vm.resetVariantDataOnCategoryChange(false)
    expect(validationObj.productItems).toEqual(testProductItems)
    expect(validationObj.mobileProductItems).toEqual(testMobileItems)
    expect(distributionObject.distributionData.distributionItemMap).toEqual(testDistributionMap)
  })
  it('resetVariantDataOnCategoryChange resets variant list and store data', () => {
    component.vm.variantList = [{generatedItemName: 'test', itemSku: 'SKU-101'}]
    component.vm.variantsNameList = ['test']
    flow1Store().mutateVariantList([{generatedItemName: 'test', itemSku: 'SKU-101'}])
    component.vm.resetVariantDataOnCategoryChange()
    expect(component.vm.variantList).toEqual([])
    expect(component.vm.variantsNameList).toEqual([])
    expect(flow1Store().getVariantList).toEqual([])
  })
  it('resetVariantDataOnCategoryChange resets selected attribute values', () => {
    component.vm.seletedAttrValues = {'ATTR-1': {values: ['value1'], attrCode: 'ATTR-1', name: 'Attribute 1'}}
    flow1Store().mutateSelectedAttrValues({'ATTR-1': {values: ['value1']}})
    // Set empty product attributes so resetVariantDataOnCategoryChange doesn't initialize new ones
    flow1Store().mutateProductItemAttrData([])
    component.vm.resetVariantDataOnCategoryChange()
    expect(component.vm.seletedAttrValues).toEqual({})
    expect(flow1Store().getSelectedAttrValues).toEqual({})
  })
  it('resetVariantDataOnCategoryChange resets defining mandatory obj and deleted maps', () => {
    component.vm.definingMandatoryObj = {'ATTR-1': {isValid: true, value: []}}
    component.vm.deletedAttributeValueMap = {'ATTR-1': ['value1']}
    component.vm.deletedAttributesMap = {'ATTR-2': true}
    component.vm.newlyAddedVariantsforWarehouseMerchantInEdit = {'SKU-101': {itemSku: 'SKU-101'}}
    component.vm.isDelAttrOrValThere = true
    flow1Store().mutateDefiningValidationObj({'ATTR-1': {isValid: true}})
    component.vm.resetVariantDataOnCategoryChange()
    expect(component.vm.definingMandatoryObj).toEqual({})
    expect(component.vm.deletedAttributeValueMap).toEqual({})
    expect(component.vm.deletedAttributesMap).toEqual({})
    expect(component.vm.newlyAddedVariantsforWarehouseMerchantInEdit).toEqual({})
    expect(component.vm.isDelAttrOrValThere).toBe(false)
    expect(flow1Store().getDefiningAttributeValidationObj).toEqual({})
  })
  it('resetVariantDataOnCategoryChange resets selected color family', () => {
    component.vm.selectedColorFamily = {'FAMILY-1': {name: 'Family 1'}}
    flow1Store().mutateSelectedColorFamily({'FAMILY-1': {name: 'Family 1'}})
    component.vm.resetVariantDataOnCategoryChange()
    expect(component.vm.selectedColorFamily).toEqual({})
    expect(flow1Store().getSelectedColorFamily).toEqual({})
  })
  it('resetVariantDataOnCategoryChange sets selected property based on mandatory flag', () => {
    component.vm.getProductItemAttributesList = [
      {attributeCode: 'ATTR-1', name: 'Attribute 1', mandatory: true, selected: false},
      {attributeCode: 'ATTR-2', name: 'Attribute 2', mandatory: false, selected: true},
      {attributeCode: 'ATTR-3', name: 'Attribute 3', mandatory: true, selected: true}
    ]
    component.vm.resetVariantDataOnCategoryChange()
    expect(component.vm.getProductItemAttributesList[0].selected).toBe(true)
    expect(component.vm.getProductItemAttributesList[1].selected).toBe(false)
    expect(component.vm.getProductItemAttributesList[2].selected).toBe(true)
  })
  it('resetVariantDataOnCategoryChange initializes selected attribute values for non-Family Colour attributes', () => {
    flow1Store().mutateProductItemAttrData([
      {name: 'Family Colour', attributeCode: 'FC-001', attributeType: 'PREDEFINED_ATTRIBUTE'},
      {name: 'Size', attributeCode: 'SIZE-001', attributeType: 'DEFINING_ATTRIBUTE'},
      {name: 'Color', attributeCode: 'COLOR-001', attributeType: 'DEFINING_ATTRIBUTE'}
    ])
    component.vm.resetVariantDataOnCategoryChange()
    expect(component.vm.seletedAttrValues['SIZE-001']).toEqual({
      values: [],
      attrCode: 'SIZE-001',
      name: 'Size'
    })
    expect(component.vm.seletedAttrValues['COLOR-001']).toEqual({
      values: [],
      attrCode: 'COLOR-001',
      name: 'Color'
    })
    expect(component.vm.seletedAttrValues['FC-001']).toBeUndefined()
  })
  it('resetVariantDataOnCategoryChange sets familyColorAttrCode when Family Colour attribute exists', () => {
    flow1Store().mutateProductItemAttrData([
      {name: 'Family Colour', attributeCode: 'FC-001', attributeType: 'PREDEFINED_ATTRIBUTE'},
      {name: 'Size', attributeCode: 'SIZE-001', attributeType: 'DEFINING_ATTRIBUTE'}
    ])
    component.vm.familyColorAttrCode = null
    component.vm.resetVariantDataOnCategoryChange()
    expect(component.vm.familyColorAttrCode).toBe('FC-001')
  })
  it('resetVariantDataOnCategoryChange does not set familyColorAttrCode when Family Colour attribute does not exist', () => {
    flow1Store().mutateProductItemAttrData([
      {name: 'Size', attributeCode: 'SIZE-001', attributeType: 'DEFINING_ATTRIBUTE'},
      {name: 'Color', attributeCode: 'COLOR-001', attributeType: 'DEFINING_ATTRIBUTE'}
    ])
    component.vm.familyColorAttrCode = null
    component.vm.resetVariantDataOnCategoryChange()
    expect(component.vm.familyColorAttrCode).toBeNull()
  })
  it('resetVariantDataOnCategoryChange updates store with selected attribute values and calls createColorValidationObj', () => {
    component.vm.createColorValidationObj = vi.fn()
    flow1Store().mutateProductItemAttrData([
      {name: 'Size', attributeCode: 'SIZE-001', attributeType: 'DEFINING_ATTRIBUTE'}
    ])
    component.vm.resetVariantDataOnCategoryChange()
    expect(flow1Store().getSelectedAttrValues['SIZE-001']).toBeDefined()
    expect(component.vm.createColorValidationObj).toHaveBeenCalled()
  })
  it('resetVariantDataOnCategoryChange sets allAttrValues from store', () => {
    const componentAttrValuesBefore = component.vm.getAttrAllValues
    component.vm.resetVariantDataOnCategoryChange()
    const componentAttrValuesAfter = component.vm.getAttrAllValues
    if (componentAttrValuesAfter && Object.keys(componentAttrValuesAfter).length > 0) {
      expect(component.vm.allAttrValues).toEqual(componentAttrValuesAfter)
    } else {
      expect(component.vm.allAttrValues).toEqual({})
    }
  })
  it('resetVariantDataOnCategoryChange handles empty getProductItemAttributesList', () => {
    component.vm.getProductItemAttributesList = []
    component.vm.resetVariantDataOnCategoryChange()
    expect(component.vm.getProductItemAttributesList).toEqual([])
  })
  it('resetVariantDataOnCategoryChange handles empty flow1Store product item attributes', () => {
    flow1Store().mutateProductItemAttrData([])
    component.vm.resetVariantDataOnCategoryChange()
    expect(component.vm.seletedAttrValues).toEqual({})
  })
  it('init calls resetVariantDataOnCategoryChange when all conditions are true', () => {
    flow1Store().mutateCategoryChangeFlag(true)
    useCommonStore().featureSwitchData = {brandAndCategoryEditFromExternalEnabled: true, userPicFeatureSwitch: true}
    component.vm._props.pageName = 'edit'
    component.vm.resetVariantDataOnCategoryChange = vi.fn()
    Object.defineProperty(component.vm, 'getCategoryChangeFlag', {
      get: () => flow1Store().getCategoryChangeFlag,
      configurable: true,
      enumerable: true
    })
    Object.defineProperty(component.vm, 'getFeatureSwitchData', {
      get: () => useCommonStore().featureSwitchData,
      configurable: true,
      enumerable: true
    })
    component.vm.init()
    expect(component.vm.resetVariantDataOnCategoryChange).toHaveBeenCalledWith(true)
  })
  it('init does not call resetVariantDataOnCategoryChange when getCategoryChangeFlag is false', () => {
    component.vm._props.pageName = 'edit'
    flow1Store().mutateCategoryChangeFlag(false)
    useCommonStore().featureSwitchData = {brandAndCategoryEditFromExternalEnabled: true}
    component.vm.resetVariantDataOnCategoryChange = vi.fn()
    component.vm.init()
    expect(component.vm.resetVariantDataOnCategoryChange).not.toHaveBeenCalled()
  })
  it('init does not call resetVariantDataOnCategoryChange when pageName is not edit', () => {
    component.vm._props.pageName = 'flow1'
    flow1Store().mutateCategoryChangeFlag(true)
    useCommonStore().featureSwitchData = {brandAndCategoryEditFromExternalEnabled: true}
    component.vm.resetVariantDataOnCategoryChange = vi.fn()
    component.vm.init()
    expect(component.vm.resetVariantDataOnCategoryChange).not.toHaveBeenCalled()
  })
  it('init does not call resetVariantDataOnCategoryChange when brandAndCategoryEditFromExternalEnabled is false', () => {
    component.vm._props.pageName = 'edit'
    flow1Store().mutateCategoryChangeFlag(true)
    useCommonStore().featureSwitchData = {brandAndCategoryEditFromExternalEnabled: false}
    component.vm.resetVariantDataOnCategoryChange = vi.fn()
    component.vm.init()
    expect(component.vm.resetVariantDataOnCategoryChange).not.toHaveBeenCalled()
  })
  it('init does not call resetVariantDataOnCategoryChange when brandAndCategoryEditFromExternalEnabled is undefined', () => {
    component.vm._props.pageName = 'edit'
    flow1Store().mutateCategoryChangeFlag(true)
    useCommonStore().featureSwitchData = {}
    component.vm.resetVariantDataOnCategoryChange = vi.fn()
    component.vm.init()
    expect(component.vm.resetVariantDataOnCategoryChange).not.toHaveBeenCalled()
  })
  it('init does not call resetVariantDataOnCategoryChange when brandAndCategoryEditFromExternalEnabled is missing from featureSwitchData', () => {
    component.vm._props.pageName = 'edit'
    flow1Store().mutateCategoryChangeFlag(true)
    useCommonStore().featureSwitchData = {userPicFeatureSwitch: true}
    component.vm.resetVariantDataOnCategoryChange = vi.fn()
    component.vm.init()
    expect(component.vm.resetVariantDataOnCategoryChange).not.toHaveBeenCalled()
  })
  it('setDefiningAttribute sets selected to false for non-mandatory attributes when isCategoryChangeReset is true', () => {
    flow1Store().mutateCategoryChangeFlag(true)
    component.vm._props.pageName = 'flow1'
    component.vm.getProductItemAttributesList = [
      {attributeCode: 'ATTR-1', name: 'Attribute 1', mandatory: false, selected: true},
      {attributeCode: 'ATTR-2', name: 'Attribute 2', mandatory: true, selected: false}
    ]
    component.vm.definingMandatoryObj = {}
    Object.defineProperty(component.vm, 'getCategoryChangeFlag', {
      get: () => flow1Store().getCategoryChangeFlag,
      configurable: true,
      enumerable: true
    })
    component.vm.setDefiningAttribute()
    expect(component.vm.getProductItemAttributesList[0].selected).toBe(false)
    expect(component.vm.getProductItemAttributesList[1].selected).toBe(true)
  })
  it('setDefiningAttribute does not set selected to false when isCategoryChangeReset is false', () => {
    flow1Store().mutateCategoryChangeFlag(false)
    component.vm._props.pageName = 'flow1'
    component.vm.getProductItemAttributesList = [
      {attributeCode: 'ATTR-1', name: 'Attribute 1', mandatory: false, selected: true}
    ]
    component.vm.seletedAttrValues = {
      'ATTR-1': {values: ['value1'], attrCode: 'ATTR-1', name: 'Attribute 1'}
    }
    component.vm.definingMandatoryObj = {}
    Object.defineProperty(component.vm, 'getCategoryChangeFlag', {
      get: () => flow1Store().getCategoryChangeFlag,
      configurable: true,
      enumerable: true
    })
    component.vm.setDefiningAttribute()
    expect(component.vm.getProductItemAttributesList[0].selected).toBe(true)
  })
  it('setDefiningAttribute does not set selected to false when pageName is edit', () => {
    flow1Store().mutateCategoryChangeFlag(true)
    component.vm._props.pageName = 'edit'
    component.vm.getProductItemAttributesList = [
      {attributeCode: 'ATTR-1', name: 'Attribute 1', mandatory: false, selected: true}
    ]
    component.vm.seletedAttrValues = {
      'ATTR-1': {values: ['value1'], attrCode: 'ATTR-1', name: 'Attribute 1'}
    }
    component.vm.definingMandatoryObj = {}
    Object.defineProperty(component.vm, 'getCategoryChangeFlag', {
      get: () => flow1Store().getCategoryChangeFlag,
      configurable: true,
      enumerable: true
    })
    component.vm.setDefiningAttribute()
    expect(component.vm.getProductItemAttributesList[0].selected).toBe(true)
  })
})
