import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'

import categoryData from '@vue3/app-constants/category-data'
import validationObj from '@vue3/app-constants/validation-object'
import CommonService from '@vue3/utils/common-service'
import ApiService from '@vue3/api/flow1-api-service'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import { setActivePinia, createPinia } from 'pinia'
import addNewProdMock from '@vue3/api-mock/add-new-product-mock'
import i18n from '@vue3/i18n'

import { useCommonStore } from '@vue3/store/module/common-store'
import { flow1Store } from '@vue3/store/module/flow1-store'
import { createTestingPinia } from '@pinia/testing'

document.cookie = document.cookie = 'scoringTutorialVisitedUser=[]'
document.cookie = document.cookie = 'uploadUrlMessageVisitedUser=[]'
productScoringRules.productScoringConsideredRules = JSON.parse(JSON.stringify(productScoringRules.globalProductScoringObj))
productScoringRules.totalProductScore = 100
setActivePinia(createPinia())
const callBack = vi.fn()
const updateAttrValues = vi.fn()

let obj = {
  productInfo: {
    productName: {
      name: 'productName',
      validationFun: 'isEmpty',
      value: 'apple',
      isValid: true
    },
    brand: {
      name: 'brand',
      validationFun: 'isEmpty',
      value: '',
      isValid: true,
      isSelected: true
    },
    category: {
      name: 'category',
      validationFun: 'isEmpty',
      value: '',
      isValid: true
    },
    description: {
      name: 'description',
      validationFun: 'isEmpty',
      value: '',
      isValid: true
    },
    usp: {
      name: 'usp',
      validationFun: 'isEmpty',
      value: '',
      isValid: true
    }
  }
}
const initializeFlow1StoreData = () => {
  const store = flow1Store()
  store.selectedAttrValues = {}
  store.categoryData = {
    categoryAttributes: [{
      sizeAttribute: true,
      attributeCode: 'size'
    }]
  }
  store.mutateCategoryData({
    categoryAttributes: [{
      sizeAttribute: true,
      attributeCode: 'size'
    }]
  })
  store.selectedSizeChartCode = null
  store.sizeTypeNotSelectedError = false
  store.wholesaleErrorArr = []
  store.productItemAttributes = []
  store.allAttrValues = {}
  store.attrDataFlag = false
  store.currentStep = 1
  store.isExistingProduct = false
  store.isDuplicateProduct = false
  store.invalidBrandStatus = false
  store.originalProductName = ''
  store.selectedCatCode = 'IP-1000003'
  store.categoryWholesaleConfig = null
  store.isWholesaleConfigEnabled = false
  store.documentType = null
  store.subCatId = null
  store.selectedCatObj = null
  store.selectedCatName = null
  store.attrAllValues = {}
  store.variantList = []
  store.colorValidationObj = {}
  store.selectedColorFamily = null
  store.familyColorAttrCode = null
  store.definingAttributeValidationObj = {}
  store.sizeChartCatImg = null
  store.attrDataFlag = false
  store.currentStep = 1
  store.isExistingProduct = false
  store.isDuplicateProduct = false
  store.invalidBrandStatus = false
  store.originalProductName = ''
  store.selectedCatCode = 'IP-1000003'
  store.categoryWholesaleConfig = null
  store.isWholesaleConfigEnabled = false
  store.documentType = null
  store.subCatId = null
  store.selectedCatObj = null
  store.selectedCatName = null
  store.attrAllValues = {}
  store.variantList = []
  store.colorValidationObj = {}
  store.selectedColorFamily = null
  store.familyColorAttrCode = null
  store.definingAttributeValidationObj = {}
  store.sizeChartCatImg = null
  store.selectedSizeChartCode = ''
  store.createNewProduct = {
    currentStep: 1,
    productName: '',
    selectedBrandData: {},
    subCatId: ' ',
    selectedCatCode: null,
    productInfoAttributes: [],
    productSpecificationAttributes: [],
    productItemAttributes: [],
    allAttrValues: {},
    attrDataFlag: false,
    basicViewFlag: false,
    seletedAttrValues: {
      size: {
        values: ['S', 'M', 'L', 'XL', 'XXL']
      }
    }
  }
}

vi.mock('@vue3/api/flow1-api-service', () => {
  return {
    default: {
      getCategoryAttr: vi.fn((success, errorHandler) =>
        success({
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
              }],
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
              warranty: false,
              wholesalePriceConfigEnabled: true
            },
            metadata: {
              page: 0,
              size: 5,
              totalItems: 5
            }
          }
        })
      ),
      getRecommendedProductsInformationFromCategory: vi.fn((data, success) =>
        success({
          body: {
            'success': true,
            content: []
          }
        })
      ),
      getAttrAllValue: vi.fn((attrCode, successCB, errorCB) => {
        successCB({
          body: {
            'success': true,
            content: [{
              attributeCode: 'TI-M000163',
              id: '179d77f0-ffee-46f9-ab12-abb2a6920a86',
              predefinedAllowedAttributeCode: 'TI-M000163-00002',
              sequence: 50,
              value: 'Blazer'
            }, {
              attributeCode: 'TI-M000163',
              id: '4dedf252-c860-499c-b1ef-faabca179e94',
              predefinedAllowedAttributeCode: 'TI-M000163-00004',
              sequence: 40,
              value: 'Cardigan'
            }, {
              attributeCode: 'TI-M000163',
              id: 'ac0960f0-8381-4eaa-8dec-9876cec7db77',
              predefinedAllowedAttributeCode: 'TI-M000163-00003',
              sequence: 30,
              value: 'Jacket & Coat'
            }, {
              attributeCode: 'TI-M000163',
              id: '3c14abe4-289c-4e69-a166-9ea92093b4b2',
              predefinedAllowedAttributeCode: 'TI-M000163-00001',
              sequence: 20,
              value: 'Rompi'
            }, {
              attributeCode: 'TI-M000163',
              id: 'deaa5f89-afd5-4e14-9014-53e83f997c3b',
              predefinedAllowedAttributeCode: 'TI-M000163-00005',
              sequence: 10,
              value: 'Sweater'
            }],
            metadata: {
              page: 0,
              size: 5,
              totalItems: 5
            }
          },
          url: '/backend/master/api/attributes/TI-2000081/allValues'
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getCategoryConfig: vi.fn((success, failure) => {
        success({
          body: {
            'errorMessage': null,
            'errorCode': null,
            'success': true,
            'requestId': 'requestId',
            'value': {
              'configurationType': 'PRICE_PERCENTAGE',
              'wholesaleConfig': [{
                'quantity': 2,
                'minWholesaleDiscount': [{
                  'price': '1000',
                  'percentage': '1'
                }, {
                  'price': '1000',
                  'percentage': '2'
                }]
              }, {
                'quantity': 5,
                'minWholesaleDiscount': [{
                  'price': '1000',
                  'percentage': '10'
                }, {
                  'price': '4000',
                  'percentage': '18'
                }]
              }, {
                'quantity': 2,
                'minWholesaleDiscount': [{
                  'price': '1000',
                  'percentage': '5'
                }, {
                  'price': '4000',
                  'percentage': '8'
                }]
              }]
            }
          }
        })
        failure({body: {errorMessage: 'Error', success: false}})
      }),
      getCategoryTree: vi.fn((categoryCodes, success, failure) => {
        success({
          body: {
            'success': true,
            'requestId': 'raghav.agarwal@gdn-commerce.com--2210039217489513802',
            'content': [
              {
                'catalogCode': '10001',
                'categories': [
                  {
                    'categoryId': 'category_id',
                    'level': '2',
                    'categoryCode': 'AU-1000040',
                    'categoryName': 'Audio',
                    'categoryNameEnglish': ''
                  },
                  {
                    'categoryId': 'category_id',
                    'level': '2',
                    'categoryCode': 'AU-1000040',
                    'categoryName': 'Audio',
                    'categoryNameEnglish': 'Peralatan Elektronik'
                  },
                  {
                    'categoryId': 'category_id',
                    'level': '3',
                    'categoryCode': 'AU-1000040',
                    'categoryName': 'Audio',
                    'categoryNameEnglish': 'Peralatan Elektronik'
                  }
                ]
              }
            ],
            'metadata': {
              'page': 0,
              'size': 0
            }
          }
        })
        failure({body: {errorMessage: 'Error', success: false}})
      })
    }
  }
})

describe('common-service.js', () => {
  let component
  beforeEach(() => {
    initializeFlow1StoreData()
    component = shallowMount(CommonService, {
      mocks: {
        preventDefault: () => false
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('for init function with product name and category attribute true', () => {
    validationObj['productInfo'] = obj.productInfo
    categoryData.selectedTopCat = true
    CommonService.init(true, validationObj.productInfo, callBack, updateAttrValues, false)
    expect(component.vm.mounted).toEqual(undefined)
  })

  it('for init function', () => {
    CommonService.init(false, validationObj, callBack, updateAttrValues, false)
  })

  it('for init function with product name and category attribute true and no attribute present', () => {
    ApiService.getCategoryAttr = vi.fn((success, errorMessage) =>
      success({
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
              mandatory: false
            }],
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
      })
    )
    validationObj['productInfo'] = obj.productInfo
    categoryData.selectedTopCat = true
    CommonService.init(true, validationObj.productInfo, callBack, updateAttrValues)
  })
  it('for init function with product name and category attribute true and no attribute present and isCategoryAttr false', () => {
    ApiService.getCategoryAttr = vi.fn((success, errorMessage) =>
      success({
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
              nameEnglish: 'Brand ENGLISH',
              screeningMandatory: false,
              searchAble: true,
              sequence: 0,
              skuValue: false,
              usp: true,
              variantCreatingUI: false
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
              variantCreatingUI: false
            }],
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
            wholesalePriceConfigEnabled: true,
            warranty: false
          },
          metadata: {
            page: 0,
            size: 5,
            totalItems: 5
          }
        }
      })
    )
    validationObj['productInfo'] = obj.productInfo
    categoryData.selectedTopCat = true
    let previousAttrObj = {
      selectedColorFamily: {
        'Pink': {
          name: 'Pink',
          value: 'Multicolor',
          isValid: true
        }
      },
      selectedAttrValues: {
        'WA-100024': {
          attrCode: 'WA-100024',
          values: ['Pink'],
          name: 'Warna'
        }
      }
    }
    let attrData = {
      'categoryAttributes': [{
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
        variantCreatingUI: false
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
        mandatory: false
      }, {
        attributeCode: 'JE-2000008',
        attributeType: 'DESCRIPTIVE_ATTRIBUTE',
        basicView: false,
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
      }]}
    flow1Store().mutateIsDuplicateProduct(true)
    flow1Store().mutateIsExistingProduct(true)
    CommonService.init(false, validationObj.productInfo, callBack, updateAttrValues, true, attrData, previousAttrObj)
  })
  it('for init function with defining attributes', () => {
    ApiService.getCategoryAttr = vi.fn((success, errorMessage) =>
      success({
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
              attributeCode: 'WA-100024',
              attributeType: 'DEFINING_ATTRIBUTE',
              basicView: false,
              description: 'SmVuaXMgUmVtIG9uaW9u',
              descriptionEnglish: null,
              id: '56e6fe24-8bb3-4161-a1dc-46d678368a7c',
              mainAttributeFlag: false,
              mainDefiningAttribute: false,
              name: 'Warna',
              nameEnglish: null,
              screeningMandatory: false,
              searchAble: false,
              sequence: 0,
              skuValue: false,
              usp: true,
              variantCreatingUI: true
            }, {
              attributeCode: 'WA-100029',
              attributeType: 'DESCRIPTIVE_ATTRIBUTE',
              basicView: false,
              description: 'SmVuaXMgUmVtIG9uaW9u',
              descriptionEnglish: null,
              id: '56e6fe24-8bb3-4161-a1dc-46d678368awere',
              mainAttributeFlag: false,
              mainDefiningAttribute: false,
              name: 'Warna',
              nameEnglish: null,
              screeningMandatory: false,
              searchAble: false,
              sequence: 0,
              skuValue: true,
              usp: true,
              variantCreatingUI: true,
              mandatory: true
            }, {
              attributeCode: 'WA-10002909',
              attributeType: 'DESCRIPTIVE_ATTRIBUTE',
              basicView: false,
              description: 'SmVuaXMgUmVtIG9uaW9u',
              descriptionEnglish: null,
              id: '56e6fe24-8bb3-4161-a1dc-46d67836999',
              mainAttributeFlag: false,
              mainDefiningAttribute: false,
              name: 'Warna',
              nameEnglish: null,
              screeningMandatory: false,
              searchAble: false,
              sequence: 0,
              skuValue: true,
              usp: true,
              variantCreatingUI: true,
              mandatory: false
            }],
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
      })
    )
    let previousAttrObj = {
      selectedColorFamily: {
        'Pink': {
          name: 'Pink',
          value: 'Multicolor',
          isValid: true
        }
      },
      selectedAttrValues: {
        'WA-100024': {
          attrCode: 'WA-100024',
          values: ['Pink'],
          name: 'Warna'
        }
      }
    }
    let attrData = {categoryAttributes: [{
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
      variantCreatingUI: false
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
      mandatory: false
    }, {
      attributeCode: 'JE-2000008',
      attributeType: 'DESCRIPTIVE_ATTRIBUTE',
      basicView: false,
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
    }]}
    validationObj['productInfo'] = obj.productInfo
    categoryData.selectedTopCat = true
    flow1Store().mutateIsDuplicateProduct(true)
    flow1Store().mutateIsExistingProduct(true)
    CommonService.init(false, validationObj.productInfo, callBack, updateAttrValues, false, attrData, previousAttrObj)
  })

  it('for init function with defining attributes', () => {
    ApiService.getCategoryAttr = vi.fn((success, errorMessage) =>
      success({
        body: {
          'success': true,
          value: {
            catalog: {
              catalogCode: '10001',
              catalogType: 'MASTER_CATALOG',
              id: '41591a5a-daad-11e4-b9d6-1681e6b88ec1',
              name: 'MASTER CATALOG'
            },
            categoryAttributes: [],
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
            wholesalePriceConfigEnabled: false,
            warranty: false
          },
          metadata: {
            page: 0,
            size: 5,
            totalItems: 5
          }
        }
      })
    )
    let previousAttrObj = {}
    let attrData = {}
    validationObj['productInfo'] = obj.productInfo
    categoryData.selectedTopCat = true
    flow1Store().mutateIsDuplicateProduct(true)
    flow1Store().mutateIsExistingProduct(true)
    CommonService.init(false, validationObj.productInfo, callBack, updateAttrValues, false, attrData, previousAttrObj)
  })

  it('updateProductSpecificationValidationObj', () => {
    let attrData = [{
      basicView: true
    }, {
      skuValue: true
    }]
    flow1Store().mutateProductSpecificationValidation(attrData)
    flow1Store().mutateCategoryChangeFlag(true)
    CommonService.updateProductSpecificationValidationObj([])
    expect(productScoringRules.productScoringConsideredRules['REMAINING_ATTRIBUTE_RULE'].fields.otherAttr).toEqual({})
  })
  it('updateProductSpecificationValidationObj', () => {
    let attrData = [{
      basicView: true
    }, {
      skuValue: true
    }]
    const flow1store = flow1Store()
    flow1store.validationObj.productSpecification = attrData
    flow1store.createNewProduct.categoryChangeFlag = false
    CommonService.updateProductSpecificationValidationObj([])
    expect(productScoringRules.productScoringConsideredRules['REMAINING_ATTRIBUTE_RULE'].fields.otherAttr).toEqual({})
  })
  it('setValuesInCookie', () => {
    expect(CommonService.setValuesInCookie(' productNameSuggestionRecommendationKey', (10 * 365 * 24 * 60 * 60), 'EDE4B0BA9889DAADF98099779F4B5B39A24AC64ECAC593CA1BD25E70B950A9C8')).toBeUndefined()
  })
  it('setValuesInCookie', () => {
    expect(CommonService.setValuesInCookie(' productNameSuggestionRecommendationKey', (10 * 365 * 24 * 60 * 60), [], ' Saloni123')).toBeUndefined()
  })
  it('checkUserIdInCookieExists', () => {
    document.cookie = document.cookie = 'scoringTutorialVisitedUser=["cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb"]'
    expect(CommonService.checkUserIdInCookieExists('scoringTutorialVisitedUser', 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb')).toEqual({isUserExist: true, userArr: ['cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb']})
    document.cookie = document.cookie = 'scoringTutorialVisitedUser=[]'
    expect(CommonService.checkUserIdInCookieExists('scoringTutorialVisitedUser', [])).toEqual({isUserExist: false, userArr: []})
    document.cookie = ' scoringTutorialVisitedUser=[]'
    expect(CommonService.checkUserIdInCookieExists(' scoringTutorialVisitedUser', [])).toEqual({isUserExist: false, userArr: []})
  })
  it('getPrice', () => {
    i18n.global.locale.value = 'id'
    expect(CommonService.getPrice(2000)).toEqual('2.000')
  })
  it('getPrice', () => {
    i18n.global.locale.value = 'en'
    expect(CommonService.getPrice(1000)).toEqual('1,000')
  })
  it('filterVariantsByText', () => {
    expect(CommonService.filterVariantsByText({generatedItemName: ''})).toBeTruthy()
  })
  it('getNumericPrice', () => {
    expect(CommonService.getNumericPrice(1000)).toEqual(1000)
  })
  it('getNumericPrice', () => {
    expect(CommonService.getNumericPrice()).toEqual(0)
  })
  it('getNumericPrice', () => {
    expect(CommonService.getNumericPrice('1,000')).toEqual(1000)
  })
  it('showSizeAttributeError - should return true when size attribute has empty values', () => {
    // Reset the store to ensure clean state
    setActivePinia(createPinia())
    const store = flow1Store()
    store.mutateSelectedSizeChartCode('size')
    store.mutateCategoryData({
      categoryAttributes: [{
        sizeAttribute: true,
        attributeCode: 'size'
      }]
    })
    expect(CommonService.showSizeAttributeError({size: {values: []}})).toEqual(true)
  })

  it('showSizeAttributeError - should return false when no size attributes exist', () => {
    const store = flow1Store()
    store.mutateSelectedSizeChartCode('size')
    store.mutateCategoryData({
      categoryAttributes: [{
        sizeAttribute: false,
        attributeCode: 'color'
      }]
    })
    expect(CommonService.showSizeAttributeError({size: {values: []}})).toEqual(false)
  })

  it('showSizeAttributeError - should return false when no selected size chart code', () => {
    const store = flow1Store()
    store.mutateSelectedSizeChartCode(null)
    store.mutateCategoryData({
      categoryAttributes: [{
        sizeAttribute: true,
        attributeCode: 'size'
      }]
    })
    expect(CommonService.showSizeAttributeError({size: {values: []}})).toEqual(false)
  })

  it('showSizeAttributeError - should return false when size attribute has values', () => {
    const store = flow1Store()
    store.mutateSelectedSizeChartCode('size')
    store.mutateCategoryData({
      categoryAttributes: [{
        sizeAttribute: true,
        attributeCode: 'size'
      }]
    })
    expect(CommonService.showSizeAttributeError({size: {values: ['S', 'M', 'L']}})).toEqual(false)
  })

  it('showSizeAttributeError - should return false when selectedAttrValues is empty', () => {
    const store = flow1Store()
    store.mutateSelectedSizeChartCode('size')
    store.mutateCategoryData({
      categoryAttributes: [{
        sizeAttribute: true,
        attributeCode: 'size'
      }]
    })
    expect(CommonService.showSizeAttributeError({})).toEqual(false)
  })

  it('showSizeAttributeError - should return false when size attribute not in selectedAttrValues', () => {
    const store = flow1Store()
    store.mutateSelectedSizeChartCode('size')
    store.mutateCategoryData({
      categoryAttributes: [{
        sizeAttribute: true,
        attributeCode: 'size'
      }]
    })
    expect(CommonService.showSizeAttributeError({color: {values: []}})).toEqual(false)
  })

  it('showSizeAttributeError - should return true for multiple size attributes with empty values', () => {
    // Reset the store to ensure clean state
    setActivePinia(createPinia())
    const store = flow1Store()
    store.mutateSelectedSizeChartCode('size')
    store.mutateCategoryData({
      categoryAttributes: [{
        sizeAttribute: true,
        attributeCode: 'size'
      }, {
        sizeAttribute: true,
        attributeCode: 'length'
      }]
    })
    expect(CommonService.showSizeAttributeError({
      size: {values: []},
      length: {values: ['Short', 'Long']}
    })).toEqual(true)
  })

  it('showSizeAttributeError - should return false for multiple size attributes with values', () => {
    // Reset the store to ensure clean state
    setActivePinia(createPinia())
    const store = flow1Store()
    store.mutateSelectedSizeChartCode('size')
    store.mutateCategoryData({
      categoryAttributes: [{
        sizeAttribute: true,
        attributeCode: 'size'
      }, {
        sizeAttribute: true,
        attributeCode: 'length'
      }]
    })
    expect(CommonService.showSizeAttributeError({
      size: {values: ['S', 'M', 'L']},
      length: {values: ['Short', 'Long']}
    })).toEqual(false)
  })

  it('showSizeAttributeError - debug test to understand store state', () => {
    // Reset the store to ensure clean state
    setActivePinia(createPinia())
    const store = flow1Store()
    
    // Set up the store
    store.mutateSelectedSizeChartCode('size')
    store.mutateCategoryData({
      categoryAttributes: [{
        sizeAttribute: true,
        attributeCode: 'size'
      }]
    })
    // Test the function
    const result = CommonService.showSizeAttributeError({size: {values: []}})
    
    expect(result).toEqual(true)
  })

  it('for init function - should reuse existing categoryData when categoryCode matches selectedCatCode', () => {
    const store = flow1Store()
    const categoryCode = 'AP-1000005'
    const existingCategoryData = {
      categoryCode: categoryCode,
      categoryAttributes: [{
        attributeCode: 'BR-M036969',
        attributeType: 'PREDEFINED_ATTRIBUTE',
        basicView: true,
        name: 'Brand',
        mandatory: true
      }],
      documentType: 'SIMPLE',
      wholesalePriceConfigEnabled: false,
      shippingResponses: []
    }
    // Set both selectedCatCode and categoryData to match
    // This will make the condition in init() true: currentCategoryData && currentCategoryData.categoryCode === selectedCatCode
    // Set both directly and via mutation to ensure it's set correctly
    store.mutateSelectedCatCode(categoryCode)
    store.categoryData = existingCategoryData // Set directly like initializeFlow1StoreData does
    store.mutateCategoryData(existingCategoryData) // Also set via mutation
    
    // Spy on getCategoryAttr BEFORE calling init to verify it's NOT called when condition is true
    const getCategoryAttrSpy = vi.spyOn(store, 'getCategoryAttr')
    const getCategoryTreeByCategoryCodeSpy = vi.spyOn(store, 'getCategoryTreeByCategoryCode').mockImplementation(({ successCB }) => {
      successCB([{
        categories: [{
          categoryId: 'category_id',
          categoryCode: categoryCode,
          categoryName: 'Test Category',
          categoryNameEnglish: 'Test Category English'
        }]
      }])
    })
    CommonService.init(true, validationObj.productInfo, callBack, updateAttrValues, false)
    expect(getCategoryAttrSpy).not.toHaveBeenCalled()
    expect(getCategoryTreeByCategoryCodeSpy).toHaveBeenCalled()
    getCategoryAttrSpy.mockRestore()
    getCategoryTreeByCategoryCodeSpy.mockRestore()
  })
})
