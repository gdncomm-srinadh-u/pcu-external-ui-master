import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import categoryTree from '@vue3/components/RA-Product/js/category-tree.js'
import { setActivePinia, createPinia } from 'pinia'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import i18n from '@vue3/i18n'
import validationObj from '@vue3/app-constants/validation-object'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import productFieldTracker from '@vue3/utils/product-field-tracker.js'
import commonActions from '@vue3/utils/common-actions'

vi.mock('@vue3/utils/product-field-tracker.js', () => ({
  default: {
    trackFieldBlur: vi.fn()
  }
}))
vi.mock('@vue3/utils/category-attribute-service', () => ({
  default: {
    init: vi.fn()
  }
}))
vi.mock('@vue3/utils/product-scoring/calculate-product-score-service', () => ({
  default: {
    generateProductScore: vi.fn(),
    updateAllProductScore: vi.fn()
  }
}))
vi.mock('@vue3/utils/form-trackers-data.js', () => ({
  default: {
    flow1: vi.fn()
  }
}))

setActivePinia(createPinia())

global.window.dataLayer = []

let suggestions = [
  {
    'categories': [
      {
        'categoryId': 'category_id',
        'categoryLevel': '1',
        'categoryCode': 'PE-1000360',
        'categoryName': 'Peralatan Elektronik',
        'categoryNameEnglish': 'Peralatan Elektronik'
      },
      {
        'categoryId': 'category_id',
        'categoryLevel': '2',
        'categoryCode': 'AU-1000040',
        'categoryName': 'Audio',
        'categoryNameEnglish': ''
      },
      {
        'categoryId': 'category_id',
        'categoryLevel': '3',
        'categoryCode': 'EA-1000008',
        'categoryName': 'Earphone & Headphone',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }
    ]
  },
  {
    'categories': [
      {
        'categoryId': 'category_id',
        'categoryLevel': '1',
        'categoryCode': 'PE-1000360',
        'categoryName': 'Peralatan Elektronik',
        'categoryNameEnglish': 'Peralatan Elektronik'
      },
      {
        'categoryId': 'category_id',
        'categoryLevel': '2',
        'categoryCode': 'AU-1000040',
        'categoryName': 'Audio',
        'categoryNameEnglish': 'Peralatan Elektronik'
      },
      {
        'categoryId': 'category_id',
        'categoryLevel': '3',
        'categoryCode': 'EA-1000008',
        'categoryName': 'Earphone & Headphone',
        'categoryNameEnglish': 'Peralatan Elektronik'
      },
      {
        'categoryId': 'category_id',
        'categoryLevel': '4',
        'categoryCode': 'EA-1000020',
        'categoryName': 'Earphone',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }
    ]
  },
  {
    'categories': [
      {
        'categoryId': 'category_id',
        'categoryLevel': '1',
        'categoryCode': 'PE-1000360',
        'categoryName': 'Peralatan Elektronik',
        'categoryNameEnglish': 'Peralatan Elektronik'
      },
      {
        'categoryId': 'category_id',
        'categoryLevel': '2',
        'categoryCode': 'AU-1000040',
        'categoryName': 'Audio',
        'categoryNameEnglish': 'Peralatan Elektronik'
      },
      {
        'categoryId': 'category_id',
        'categoryLevel': '3',
        'categoryCode': 'EA-1000008',
        'categoryName': 'Earphone & Headphone',
        'categoryNameEnglish': 'Peralatan Elektronik'
      },
      {
        'categoryId': 'category_id',
        'categoryLevel': '4',
        'categoryCode': 'EA-1000020',
        'categoryName': 'Earphone',
        'categoryNameEnglish': 'Peralatan Elektronik'
      },
      {
        'categoryId': 'category_id',
        'categoryLevel': '5',
        'categoryCode': 'IN-1000031',
        'categoryName': 'Wired In Ear',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }
    ]
  },
  {
    'categories': [
      {
        'categoryId': 'category_id',
        'categoryLevel': '1',
        'categoryCode': 'PE-1000360',
        'categoryName': 'Peralatan Elektronik',
        'categoryNameEnglish': 'Peralatan Elektronik'
      },
      {
        'categoryId': 'category_id',
        'categoryLevel': '2',
        'categoryCode': 'AU-1000040',
        'categoryName': 'Audio',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }
    ]
  },
  {
    'categories': [
      {
        'categoryId': 'category_id',
        'categoryLevel': '1',
        'categoryCode': 'PE-1000360',
        'categoryName': 'Peralatan Elektronik',
        'categoryNameEnglish': 'Peralatan Elektronik'
      },
      {
        'categoryId': 'category_id',
        'categoryLevel': '2',
        'categoryCode': 'AU-1000040',
        'categoryName': 'Audio',
        'categoryNameEnglish': 'Peralatan Elektronik'
      },
      {
        'categoryId': 'category_id',
        'categoryLevel': '3',
        'categoryCode': 'EA-1000008',
        'categoryName': 'Earphone & Headphone',
        'categoryNameEnglish': 'Peralatan Elektronik'
      },
      {
        'categoryId': 'category_id',
        'categoryLevel': '4',
        'categoryCode': 'EA-1000020',
        'categoryName': 'Earphone',
        'categoryNameEnglish': 'Peralatan Elektronik'
      },
      {
        'categoryId': 'category_id',
        'categoryLevel': '5',
        'categoryCode': 'EA-1000009',
        'categoryName': 'Earbud',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }
    ]
  }
]

vi.mock('@vue3/api/external-service.js', () => ({
  default: {
  getCatalogData: vi.fn((success, errorHandler) => {
    success({
      body: {
        'errorMessage': null,
        'errorCode': null,
        'success': true,
        'requestId': 'ratan@mail.com-8612420352398145266',
        'content': [
          {
            'id': '41591a5a-daad-11e4-b9d6-1681e6b88ec1',
            'name': 'MASTER CATALOG',
            'catalogCode': '10001',
            'catalogType': 'MASTER_CATALOG'
          }
        ],
        'metadata': {
          'page': 0,
          'size': 0,
          'totalItems': null
        }
      }
    })
    errorHandler({body: {errorMessage: 'some error'}})
  }),
  getProductScoringRules: vi.fn((categoryCode, success, errorHandler) => {
    success({
      body: {
        'success': true,
        'requestId': 'some_request_id',
        'value': {
          'catgeoryCode': 'DEFAULT_CATEGORY_CODE',
          'productScoreRules': {
            'MANDATORY_INFO_RULE': {
              'maxScore': 15,
              'ruleConfig': null
            },
            'PRODUCT_TITLE_RULE': {
              'maxScore': 10,
              'ruleConfig': null
            },
            'DESCRIPTION_RULE': {
              'maxScore': 15,
              'ruleConfig': [
                {
                  'operator': '>=',
                  'value': 15,
                  'score': 7.5
                },
                {
                  'operator': '>=',
                  'value': 30,
                  'score': 15
                }
              ]
            },
            'RECOMMENDED_ATTRIBUTE_RULE': {
              'maxScore': 20,
              'ruleConfig': null
            },
            'REMAINING_ATTRIBUTE_RULE': {
              'maxScore': 9,
              'ruleConfig': null
            },
            'USP_RULE': {
              'maxScore': 5,
              'ruleConfig': [
                {
                  'operator': '>=',
                  'value': 70,
                  'score': 2.5
                },
                {
                  'operator': '>=',
                  'value': 150,
                  'score': 5
                }
              ]
            },
            'VIDEO_URL_RULE': {
              'maxScore': 2,
              'ruleConfig': null
            },
            'IMAGE_RULE': {
              'maxScore': 18,
              'ruleConfig': [
                {
                  'operator': '==',
                  'value': 1,
                  'score': 0
                },
                {
                  'operator': '==',
                  'value': 2,
                  'score': 9
                },
                {
                  'operator': '>=',
                  'value': 3,
                  'score': 18
                }
              ]
            },
            'VARIANT_CREATING_RULE': {
              'maxScore': 5,
              'ruleConfig': null
            },
            'EAN_UPC_RULE': {
              'maxScore': 1,
              'ruleConfig': null
            }
          },
          'ignoreSymbols': [
            ' '
          ],
          'ignoreAttributes': [
            {
              'attributeName': 'Tipe Garansi',
              'value': 'No Warranty',
              'ignoreAttributeNames': [
                'Lama Garansi',
                'Detail Garansi'
              ]
            }
          ]
        }
      }
    })
  }),
  getPickupPointDetails: vi.fn((requestData, params, success, errorHandler) => {
    success({
      body: {
        'success': true,
        'content': [{
          'code': 'PP-3096899',
          'name': '345345345',
          'defaultAddress': false,
          'archived': false
        },
        {
          'code': 'PP-3096896',
          'name': '345345345',
          'defaultAddress': true,
          'archived': false
        }],
        'metadata': {
          'pageSize': 20,
          'pageNumber': 0,
          'totalItems': 25
        }
      }
    })
    errorHandler({body: {errorMessage: 'some error'}})
  })
  }
}))
vi.mock('@vue3/api/flow1-api-service', () => ({
  default: {
  getSubcategoryData: vi.fn((success, errorHandler) =>
    success({
      body: {
        'success': true,
        content: [{
          activated: true,
          catalog: null,
          categoryCode: 'LA-1000062',
          childCount: 1,
          defaultDescription: 'PHA+YWJjZDwvcD4=',
          description: null,
          descriptionEnglish: null,
          display: false,
          id: '2d12d31f-dcf5-41e6-981b-f7cf35a2c0dc',
          internalActivationInterval: null,
          logisticAdjustment: 1,
          name: 'Laptop',
          nameEnglish: null,
          needIdentity: true,
          parentCategoryId: '01bd218f-582c-4549-a4c1-a7d5709e24bb',
          sequence: 2,
          shortDescription: 'abcd',
          state: null,
          viewable: false,
          warranty: false
        }],
        metadata: {
          page: 0,
          size: 2147483647,
          totalItems: 1
        }
      }
    })
  ),
  getAttrAllValue: vi.fn((attrCode, success, errorHandler) =>
    success({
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
  ),
  validateCategory: vi.fn((categoryId, success, errorHandler) =>
    success({
      body: {
        'success': true,
        'errorCode': 'ERR-001',
        'errorMessage': 'Category is deleted'
      }
    })
  ),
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
          warranty: false
        },
        metadata: {
          page: 0,
          size: 5,
          totalItems: 5
        }
      }
    })
  ),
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
                'categoryNameEnglish': 'Peralatan Elektronik'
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
  }),
  getProductConfig: vi.fn((configuration, success, failure) => {
    success({
      body: {
        'success': true,
        'requestId': 'mohammad.parvej@coviam.com',
        'content':
        [
          {
            'merchantCode': 'AUU-60001',
            'categoryCode': 'CA-1122333',
            'reviewConfig': 'Post-live'
          }
        ]
      }
    })
    failure({ body: { errorMessage: 'some error' } })
  }),
  getTopCategorySuggestionsByPrdName: vi.fn((productName, success, failure) => {
    success({ body: {
      'success': true,
      'requestId': 'dinesh.jain@gdn-commerce.com',
      'content': [
        {
          'categories': [
            {
              'categoryId': 'category_id',
              'categoryLevel': '1',
              'categoryCode': 'PE-1000360',
              'categoryName': 'Peralatan Elektronik',
              'categoryNameEnglish': 'Peralatan Elektronik'
            },
            {
              'categoryId': 'category_id',
              'categoryLevel': '2',
              'categoryCode': 'AU-1000040',
              'categoryName': 'Audio',
              'categoryNameEnglish': 'Peralatan Elektronik'
            },
            {
              'categoryId': 'category_id',
              'categoryLevel': '3',
              'categoryCode': 'EA-1000008',
              'categoryName': 'Earphone & Headphone',
              'categoryNameEnglish': 'Peralatan Elektronik'
            }
          ]
        },
        {
          'categories': [
            {
              'categoryId': 'category_id',
              'categoryLevel': '1',
              'categoryCode': 'PE-1000360',
              'categoryName': 'Peralatan Elektronik',
              'categoryNameEnglish': 'Peralatan Elektronik'
            },
            {
              'categoryId': 'category_id',
              'categoryLevel': '2',
              'categoryCode': 'AU-1000040',
              'categoryName': 'Audio',
              'categoryNameEnglish': 'Peralatan Elektronik'
            },
            {
              'categoryId': 'category_id',
              'categoryLevel': '3',
              'categoryCode': 'EA-1000008',
              'categoryName': 'Earphone & Headphone',
              'categoryNameEnglish': 'Peralatan Elektronik'
            },
            {
              'categoryId': 'category_id',
              'categoryLevel': '4',
              'categoryCode': 'EA-1000020',
              'categoryName': 'Earphone',
              'categoryNameEnglish': 'Peralatan Elektronik'
            }
          ]
        },
        {
          'categories': [
            {
              'categoryId': 'category_id',
              'categoryLevel': '1',
              'categoryCode': 'PE-1000360',
              'categoryName': 'Peralatan Elektronik',
              'categoryNameEnglish': 'Peralatan Elektronik'
            },
            {
              'categoryId': 'category_id',
              'categoryLevel': '2',
              'categoryCode': 'AU-1000040',
              'categoryName': 'Audio',
              'categoryNameEnglish': 'Peralatan Elektronik'
            },
            {
              'categoryId': 'category_id',
              'categoryLevel': '3',
              'categoryCode': 'EA-1000008',
              'categoryName': 'Earphone & Headphone',
              'categoryNameEnglish': 'Peralatan Elektronik'
            },
            {
              'categoryId': 'category_id',
              'categoryLevel': '4',
              'categoryCode': 'EA-1000020',
              'categoryName': 'Earphone',
              'categoryNameEnglish': 'Peralatan Elektronik'
            },
            {
              'categoryId': 'category_id',
              'categoryLevel': '5',
              'categoryCode': 'IN-1000031',
              'categoryName': 'Wired In Ear',
              'categoryNameEnglish': 'Peralatan Elektronik'
            }
          ]
        },
        {
          'categories': [
            {
              'categoryId': 'category_id',
              'categoryLevel': '1',
              'categoryCode': 'PE-1000360',
              'categoryName': 'Peralatan Elektronik',
              'categoryNameEnglish': 'Peralatan Elektronik'
            },
            {
              'categoryId': 'category_id',
              'categoryLevel': '2',
              'categoryCode': 'AU-1000040',
              'categoryName': 'Audio',
              'categoryNameEnglish': 'Peralatan Elektronik'
            }
          ]
        },
        {
          'categories': [
            {
              'categoryId': 'category_id',
              'categoryLevel': '1',
              'categoryCode': 'PE-1000360',
              'categoryName': 'Peralatan Elektronik',
              'categoryNameEnglish': 'Peralatan Elektronik'
            },
            {
              'categoryId': 'category_id',
              'categoryLevel': '2',
              'categoryCode': 'AU-1000040',
              'categoryName': 'Audio',
              'categoryNameEnglish': 'Peralatan Elektronik'
            },
            {
              'categoryId': 'category_id',
              'categoryLevel': '3',
              'categoryCode': 'EA-1000008',
              'categoryName': 'Earphone & Headphone',
              'categoryNameEnglish': 'Peralatan Elektronik'
            },
            {
              'categoryId': 'category_id',
              'categoryLevel': '4',
              'categoryCode': 'EA-1000020',
              'categoryName': 'Earphone',
              'categoryNameEnglish': 'Peralatan Elektronik'
            },
            {
              'categoryId': 'category_id',
              'categoryLevel': '5',
              'categoryCode': 'EA-1000009',
              'categoryName': 'Earbud',
              'categoryNameEnglish': 'Peralatan Elektronik'
            }
          ]
        }
      ]
    } })
    failure({body: {errorMessage: 'error'}})
  }
  )
  }
}))

const userDetails = {
  mode: {
    code: 'TOQ-15120'
  }
}
useCommonStore().mutateUserDetails(userDetails)
document.getElementById = () => {
  return {}
}

describe('categoryTree', () => {
  let component
  const createComponent = (propsData = {}) => {
    return shallowMount(categoryTree, {
      i18n,
      propsData: {
        isNeedCorrection: false,
        pageName: 'flow1',
        ...propsData
      },
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      }
    })
  }
  beforeEach(() => {
    component = createComponent()
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('toggleCategoryTree', () => {
    component.vm.showCategoryTree = true
    component.vm.toggleCategoryTree()
    expect(component.vm.showCategoryTree).toBeFalsy()
  })

  it('selectCategory', () => {
    useCommonStore().mutateShowWarningAlert(true)
    component.vm.showCategoryTree = true
    component.vm.selectedTopCatSugg = 'top-cat-1'
    component.vm.updateCategoryData = vi.fn().mockImplementation(() => {
      component.vm.toggleCategoryTree()
    })
    component.vm.selectCategory({id: '123asd-asdf21'}, 0)
    expect(component.vm.showCategoryTree).toBeFalsy()
  })

  it('selectCategory', () => {
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = true
    useCommonStore().mutateShowWarningAlert(false)
    component.vm.showCategoryTree = true
    component.vm.selectedTopCatSugg = null
    component.vm.selectCategory({id: '123asd-asdf21'}, 0)
    expect(component.vm.showCategoryTree).toBeTruthy()
  })

  it('selectCategory for mutateShowWarning text true', () => {
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = true
    useCommonStore().mutateShowWarningAlert(true)
    component.vm.showCategoryTree = true
    component.vm.selectedTopCatSugg = null
    component.vm.selectCategory({id: '123asd-asdf21'}, 0)
    expect(component.vm.showCategoryTree).toBeTruthy()
  })

  it('selectCategory should call checkDefiningAttributesBeforeChange when in edit mode with different category', async () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.orderStatus = false
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = false
    const featureSwitchData = {
      brandAndCategoryEditFromExternalEnabled: true
    }
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    const currentCategoryData = {
      categoryCode: 'CAT-001',
      categoryAttributes: []
    }
    flow1Store().mutateCategoryData(currentCategoryData)
    flow1Store().mutateSelectedCatCode('CAT-001')
    await component.vm.$nextTick()
    component.vm.checkDefiningAttributesBeforeChange = vi.fn()
    component.vm.updateCategoryData = vi.fn()
    const selectedCategory = {
      id: 'new-cat-id',
      categoryCode: 'CAT-002'
    }

    component.vm.selectCategory(selectedCategory, 0, false)

    expect(component.vm.checkDefiningAttributesBeforeChange).toHaveBeenCalledWith(selectedCategory, 0, false)
    expect(component.vm.updateCategoryData).not.toHaveBeenCalled()
  })

  it('selectCategory should call updateCategoryData when in edit mode but category is disabled', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.orderStatus = true
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = false
    flow1Store().mutateSelectedCatCode('CAT-001')
    component.vm.updateCategoryData = vi.fn()
    const selectedCategory = {
      id: 'new-cat-id',
      categoryCode: 'CAT-002'
    }

    component.vm.selectCategory(selectedCategory, 0, false)

    expect(component.vm.updateCategoryData).toHaveBeenCalledWith(selectedCategory, 0)
  })

  it('selectCategory should call updateCategoryData when in edit mode but no selected category exists', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.orderStatus = false
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = false
    const featureSwitchData = {
      brandAndCategoryEditFromExternalEnabled: true
    }
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    flow1Store().mutateSelectedCatCode(null)
    component.vm.updateCategoryData = vi.fn()
    const selectedCategory = {
      id: 'new-cat-id',
      categoryCode: 'CAT-002'
    }

    component.vm.selectCategory(selectedCategory, 0, false)

    expect(component.vm.updateCategoryData).toHaveBeenCalledWith(selectedCategory, 0)
  })

  it('selectCategory should call updateCategoryData when in edit mode but same category is selected', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.orderStatus = false
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = false
    const featureSwitchData = {
      brandAndCategoryEditFromExternalEnabled: true
    }
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    flow1Store().mutateSelectedCatCode('CAT-001')
    component.vm.updateCategoryData = vi.fn()
    const selectedCategory = {
      id: 'same-cat-id',
      categoryCode: 'CAT-001'
    }

    component.vm.selectCategory(selectedCategory, 0, false)

    expect(component.vm.updateCategoryData).toHaveBeenCalledWith(selectedCategory, 0)
  })

  it('selectCategory should call updateCategoryData when not in edit mode', () => {
    component.vm._props.pageName = 'flow1'
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = false
    component.vm.updateCategoryData = vi.fn()
    const selectedCategory = {
      id: 'new-cat-id',
      categoryCode: 'CAT-002'
    }

    component.vm.selectCategory(selectedCategory, 0, false)

    expect(component.vm.updateCategoryData).toHaveBeenCalledWith(selectedCategory, 0)
  })

  it('callOnChangeCategory', () => {
    component.vm.callOnChangeCategory({checkboxSelected: true, type: 'confirm', data: {selectedCategory: 'iphne', levelIndex: 1, isRecommendations: true}})
    expect(component.vm.isDlsDialogBoxOpen).toBeFalsy()
  })
  it('callOnChangeCategory', () => {
    component.vm.callOnChangeCategory({checkboxSelected: true, type: 'confirm', data: {selectedCategory: 'iphne', levelIndex: 1, isRecommendations: false}})
    expect(component.vm.isDlsDialogBoxOpen).toBeFalsy()
  })
  it('callOnChangeCategory else case', () => {
    component.vm.callOnChangeCategory({type: 'cancel'})
    expect(component.vm.isDlsDialogBoxOpen).toBeFalsy()
  })
  it('getSubCategoryDetails', () => {
    expect(component.vm.getSubCategoryDetails(0, '123asd-asdf21')).toBeUndefined()
  })
  it('callOnSuccessOfCatalogData', () => {
    expect(component.vm.callOnSuccessOfCatalogData()).toBeUndefined()
  })

  it('resetSelection', () => {
    component.vm.categoryTreeData[0] = [{
      activated: true,
      catalog: null,
      categoryCode: 'LA-1000062',
      childCount: 1,
      defaultDescription: 'PHA+YWJjZDwvcD4=',
      description: null,
      descriptionEnglish: null,
      display: false,
      id: '2d12d31f-dcf5-41e6-981b-f7cf35a2c0dc',
      internalActivationInterval: null,
      logisticAdjustment: 1,
      name: 'Laptop',
      nameEnglish: null,
      needIdentity: true,
      parentCategoryId: '01bd218f-582c-4549-a4c1-a7d5709e24bb',
      sequence: 2,
      shortDescription: 'abcd',
      state: null,
      viewable: false,
      warranty: false
    }]
    component.vm.currentLevel = 0
    expect(component.vm.resetSelection()).toBeUndefined()
  })

  it('resetSelection', () => {
    component.vm.categoryTreeData[0] = [{
      activated: true,
      catalog: null,
      categoryCode: 'LA-1000062',
      childCount: 1,
      defaultDescription: 'PHA+YWJjZDwvcD4=',
      description: null,
      descriptionEnglish: null,
      display: false,
      id: '2d12d31f-dcf5-41e6-981b-f7cf35a2c0dc',
      internalActivationInterval: null,
      logisticAdjustment: 1,
      name: 'Laptop',
      nameEnglish: null,
      needIdentity: true,
      parentCategoryId: '01bd218f-582c-4549-a4c1-a7d5709e24bb',
      sequence: 2,
      shortDescription: 'abcd',
      state: null,
      viewable: false,
      warranty: false
    }]
    component.vm.categoryTreeData[1] = [{
      activated: true,
      catalog: null,
      categoryCode: 'LA-1000062',
      childCount: 1,
      defaultDescription: 'PHA+YWJjZDwvcD4=',
      description: null,
      descriptionEnglish: null,
      display: false,
      id: '2d12d31f-dcf5-41e6-981b-f7cf35a2c0dc',
      internalActivationInterval: null,
      logisticAdjustment: 1,
      name: 'Laptop',
      nameEnglish: null,
      needIdentity: true,
      parentCategoryId: '01bd218f-582c-4549-a4c1-a7d5709e24bb',
      sequence: 2,
      shortDescription: 'abcd',
      state: null,
      viewable: false,
      warranty: false
    }]
    component.vm.currentLevel = 0
    expect(component.vm.resetSelection()).toBeUndefined()
  })
  it('resetSelection', () => {
    component.vm.categoryTreeData[0] = [{
      activated: true,
      catalog: null,
      categoryCode: 'LA-1000062',
      childCount: 1,
      defaultDescription: 'PHA+YWJjZDwvcD4=',
      description: null,
      descriptionEnglish: null,
      display: false,
      id: '2d12d31f-dcf5-41e6-981b-f7cf35a2c0dc',
      internalActivationInterval: null,
      logisticAdjustment: 1,
      name: 'Laptop',
      nameEnglish: null,
      needIdentity: true,
      parentCategoryId: '01bd218f-582c-4549-a4c1-a7d5709e24bb',
      sequence: 2,
      shortDescription: 'abcd',
      state: null,
      viewable: false,
      warranty: false
    }]
    component.vm.categoryTreeData[1] = [{
      activated: true,
      catalog: null,
      categoryCode: 'LA-1000062',
      childCount: 1,
      defaultDescription: 'PHA+YWJjZDwvcD4=',
      description: null,
      descriptionEnglish: null,
      display: false,
      id: '2d12d31f-dcf5-41e6-981b-f7cf35a2c0dc',
      internalActivationInterval: null,
      logisticAdjustment: 1,
      name: 'Laptop',
      nameEnglish: null,
      needIdentity: true,
      parentCategoryId: '01bd218f-582c-4549-a4c1-a7d5709e24bb',
      sequence: 2,
      shortDescription: 'abcd',
      state: null,
      viewable: false,
      warranty: false
    }]
    component.vm.selectedTopCatSugg = null
    component.vm.currentLevel = 1
    expect(component.vm.resetSelection()).toBeUndefined()
  })

  it('checkValidCategory', () => {
    component.vm.topCategorySuggestions = suggestions
    expect(component.vm.checkValidCategory(2, 'top-cat-2')).toBeUndefined()
  })

  it('checkValidCategory', () => {
    component.vm.selectedCategory = {
      categoryCode: 'IN-1000031'
    }
    useCommonStore().mutateShowWarningAlert(true)
    component.vm.topCategorySuggestions = suggestions
    expect(component.vm.checkValidCategory(2, 'top-cat-2')).toBeUndefined()
  })
  it('checkValidCategory', () => {
    component.vm.selectedCategory = {
      categoryCode: 'IN-1000031'
    }
    flow1Store().mutateIsExistingProduct(true)
    useCommonStore().mutateShowWarningAlert(false)
    component.vm.topCategorySuggestions = suggestions
    expect(component.vm.checkValidCategory(2, 'top-cat-2')).toBeUndefined()
  })

  it('validateCategorySuccess should call selectCategory when duplicate product and warning alert is shown', () => {
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = true
    const useCommonStores = useCommonStore()
    useCommonStores.showWarningAlert = true
    const data = {
      index: 2,
      selectedTopCatId: 'top-cat-2',
      selectedCategory: {
        categoryId: '123'
      }
    }
    const res = {
      body: {
        errorCode: ''
      }
    }
    component.vm.topCategorySuggestions = suggestions
    flow1Store().mutateUndoOption({show: false})
    expect(component.vm.validateCategorySuccess(res, data)).toBeUndefined()
  })
  it('validateCategorySuccess should call selectedTopCat when not duplicate product and not in edit mode', () => {
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = false
    useCommonStore().mutateShowWarningAlert(true)
    component.vm._props.pageName = 'flow1'
    component.vm.selectedTopCat = vi.fn()
    const data = {
      index: 2,
      selectedCategory: {
        categoryId: 'top-cat-2'
      }
    }
    const res = {
      body: {
        errorCode: ''
      }
    }
    component.vm.topCategorySuggestions = suggestions
    flow1Store().mutateUndoOption({show: false})

    component.vm.validateCategorySuccess(res, data)

    expect(component.vm.selectedTopCat).toHaveBeenCalledWith(2, 'top-cat-2')
  })

  it('validateCategorySuccess should call checkDefiningAttributesBeforeChange when in edit mode with different category', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.orderStatus = false
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = false
    const featureSwitchData = {
      brandAndCategoryEditFromExternalEnabled: true
    }
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    flow1Store().mutateSelectedCatCode('CAT-001')
    component.vm.checkDefiningAttributesBeforeChange = vi.fn()
    component.vm.selectedTopCat = vi.fn()
    useCommonStore().mutateTextLoader = vi.fn()
    const data = {
      index: 2,
      selectedCategory: {
        categoryCode: 'CAT-002',
        categoryId: 'cat-002-id'
      }
    }
    const res = {
      body: {
        errorCode: ''
      }
    }

    component.vm.validateCategorySuccess(res, data)

    expect(useCommonStore().mutateTextLoader).toHaveBeenCalledWith(false)
    expect(component.vm.checkDefiningAttributesBeforeChange).toHaveBeenCalledWith(data.selectedCategory, 2, true)
    expect(component.vm.selectedTopCat).not.toHaveBeenCalled()
  })

  it('validateCategorySuccess should call selectedTopCat when in edit mode but category is disabled', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.orderStatus = true
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = false
    component.vm.selectedTopCat = vi.fn()
    useCommonStore().mutateTextLoader = vi.fn()
    const data = {
      index: 2,
      selectedCategory: {
        categoryCode: 'CAT-002',
        categoryId: 'cat-002-id'
      }
    }
    const res = {
      body: {
        errorCode: ''
      }
    }

    component.vm.validateCategorySuccess(res, data)

    expect(component.vm.selectedTopCat).toHaveBeenCalledWith(2, 'cat-002-id')
  })

  it('validateCategorySuccess should call selectedTopCat when in edit mode but no selected category code exists', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.orderStatus = false
    const featureSwitchData = {
      brandAndCategoryEditFromExternalEnabled: true
    }
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    flow1Store().mutateSelectedCatCode(null)
    component.vm.selectedTopCat = vi.fn()
    useCommonStore().mutateTextLoader = vi.fn()
    const data = {
      index: 2,
      selectedCategory: {
        categoryCode: 'CAT-002',
        categoryId: 'cat-002-id'
      }
    }
    const res = {
      body: {
        errorCode: ''
      }
    }

    component.vm.validateCategorySuccess(res, data)

    expect(component.vm.selectedTopCat).toHaveBeenCalledWith(2, 'cat-002-id')
  })

  it('validateCategorySuccess should call selectedTopCat when in edit mode but same category is selected', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.orderStatus = false
    const featureSwitchData = {
      brandAndCategoryEditFromExternalEnabled: true
    }
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    flow1Store().mutateSelectedCatCode('CAT-001')
    component.vm.selectedTopCat = vi.fn()
    useCommonStore().mutateTextLoader = vi.fn()
    const data = {
      index: 2,
      selectedCategory: {
        categoryCode: 'CAT-001',
        categoryId: 'cat-001-id'
      }
    }
    const res = {
      body: {
        errorCode: ''
      }
    }

    component.vm.validateCategorySuccess(res, data)

    expect(component.vm.selectedTopCat).toHaveBeenCalledWith(2, 'cat-001-id')
  })

  it('validateCategorySuccess should show toast message when response has errorCode', () => {
    component.vm.$t = vi.fn((key) => key)
    vi.spyOn(commonActions, 'showDLSToaster').mockImplementation(() => {})
    useCommonStore().mutateTextLoader = vi.fn()
    const data = {
      index: 2,
      selectedCategory: {
        categoryId: 'cat-002-id'
      }
    }
    const res = {
      body: {
        errorCode: 'ERROR_123'
      }
    }

    component.vm.validateCategorySuccess(res, data)

    expect(useCommonStore().mutateTextLoader).toHaveBeenCalledWith(false)
    expect(component.vm.$t).toHaveBeenCalledWith('add-new-product.invalid-cat-suggestions')
    expect(commonActions.showDLSToaster).toHaveBeenCalledWith(component.vm, 'danger', 'add-new-product.invalid-cat-suggestions')
  })

  it('validateCategorySuccess should call selectCategory when duplicate product but showWarningAlert is false', () => {
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = true
    useCommonStore().mutateShowWarningAlert(false)
    component.vm.selectCategory = vi.fn()
    component.vm.selectedTopCat = vi.fn()
    useCommonStore().mutateTextLoader = vi.fn()
    const data = {
      index: 2,
      selectedCategory: {
        categoryCode: 'CAT-002',
        categoryId: 'cat-002-id'
      }
    }
    const res = {
      body: {
        errorCode: ''
      }
    }

    component.vm.validateCategorySuccess(res, data)

    expect(component.vm.selectCategory).not.toHaveBeenCalled()
    expect(component.vm.selectedTopCat).toHaveBeenCalledWith(2, 'cat-002-id')
  })

  it('validateCategorySuccess with error code for copy product', () => {
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = true
    useCommonStore().mutateShowWarningAlert(true)
    const data = {
      index: 2,
      selectedTopCatId: 'top-cat-2'
    }
    const res = {
      body: {
        errorCode: 'ER-1234'
      }
    }
    component.vm.topCategorySuggestions = suggestions
    flow1Store().mutateUndoOption({show: false})
    expect(component.vm.validateCategorySuccess(res, data)).toBeUndefined()
  })
  it('validateCategorySuccess with error code not for copy product', () => {
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = false
    useCommonStore().mutateShowWarningAlert(true)
    const data = {
      index: 2,
      selectedTopCatId: 'top-cat-2'
    }
    const res = {
      body: {
        errorCode: 'ER-1234'
      }
    }
    component.vm.topCategorySuggestions = suggestions
    flow1Store().mutateUndoOption({show: false})
    expect(component.vm.validateCategorySuccess(res, data)).toBeUndefined()
  })

  it('getTopCategorySuggestions', () => {
    validationObj.productInfo.productName.value = 'apple'
    expect(component.vm.getTopCategorySuggestions()).toBeUndefined()
  })

  it('getTopCategorySuggestions', () => {
    validationObj.productInfo.productName.value = ''
    expect(component.vm.getTopCategorySuggestions()).toBeUndefined()
  })

  it('checkForCategorySuggestions', () => {
    component.vm.showCategoryTree = false
    component.vm.checkForCategorySuggestions()
    expect(component.vm.showCategoryTree).toBeTruthy()
  })

  it('checkForCategorySuggestions', () => {
    component.vm.showCategoryTree = true
    component.vm.checkForCategorySuggestions()
    expect(component.vm.showCategoryTree).toBeFalsy()
  })

  it('toggleCategorySuggestions', () => {
    component.vm.showCategorySuggestions = false
    component.vm.toggleCategorySuggestions()
    expect(component.vm.showCategorySuggestions).toBeTruthy()
  })

  it('toggleCategoryTree', () => {
    flow1Store().mutateSelectedCatCode(null)
    component.vm.showCategoryTree = false
    component.vm.categoryTreeData[0] = [{
      activated: true,
      catalog: null,
      categoryCode: 'LA-1000062',
      childCount: 1,
      defaultDescription: 'PHA+YWJjZDwvcD4=',
      description: null,
      descriptionEnglish: null,
      display: false,
      id: '2d12d31f-dcf5-41e6-981b-f7cf35a2c0dc',
      internalActivationInterval: null,
      logisticAdjustment: 1,
      name: 'Laptop',
      nameEnglish: null,
      needIdentity: true,
      parentCategoryId: '01bd218f-582c-4549-a4c1-a7d5709e24bb',
      sequence: 2,
      shortDescription: 'abcd',
      state: null,
      viewable: false,
      warranty: false
    }]
    component.vm.categoryTreeData[1] = [{
      activated: true,
      catalog: null,
      categoryCode: 'LA-1000062',
      childCount: 1,
      defaultDescription: 'PHA+YWJjZDwvcD4=',
      description: null,
      descriptionEnglish: null,
      display: false,
      id: '2d12d31f-dcf5-41e6-981b-f7cf35a2c0dc',
      internalActivationInterval: null,
      logisticAdjustment: 1,
      name: 'Laptop',
      nameEnglish: null,
      needIdentity: true,
      parentCategoryId: '01bd218f-582c-4549-a4c1-a7d5709e24bb',
      sequence: 2,
      shortDescription: 'abcd',
      state: null,
      viewable: false,
      warranty: false
    }]
    component.vm.toggleCategoryTree()
    expect(component.vm.showCategoryTree).toBeTruthy()
  })

  it('hideCategoryTree', () => {
    component.vm.hideCategoryTree()
    expect(component.vm.showCategoryTree).toBeFalsy()
  })

  it('getSubCategorySuccess if case', () => {
    let res = [{}]
    document.getElementById = () => {
      return {
        style: {
          height: ''
        }
      }
    }
    expect(component.vm.getSubCategorySuccess(res)).toBeUndefined()
  })
  it('getSubCategorySuccess no ele', () => {
    let res = [{}]
    document.getElementById = () => {
      return  null
    }
    expect(component.vm.getSubCategorySuccess(res)).toBeUndefined()
  })
  it('updateDependentComponents', () => {
    expect(component.vm.updateDependentComponents()).toBeUndefined()
  })
  it('updateDependentComponents', () => {
    component.vm._props.pageName = 'edit'
    expect(component.vm.updateDependentComponents()).toBeUndefined()
  })
  it('getProductConfigSuccess', () => {
    expect(component.vm.getProductConfigSuccess({body: {content: [{reviewConfig: true}]}})).toBeUndefined()
  })
  it('callOnTopCatSuggestionSuccess', () => {
    expect(component.vm.callOnTopCatSuggestionSuccess({body: {content: [{reviewConfig: true}]}})).toBeUndefined()
  })
  it('scoringRulesSuccess else case', () => {
    useCommonStore().getScoringRules.productScoreRules = {
      DESCRIPTION_RULE: {
        ruleConfig: null,
        maxScore: 10
      }
    }
    expect(component.vm.scoringRulesSuccess()).toBeUndefined()
  })
  it('scoringRulesSuccess if case', () => {
    useCommonStore().getScoringRules.productScoreRules = {
      DESCRIPTION_RULE: {
        ruleConfig: null,
        maxScore: 10
      }
    }
    productScoringRules.productScoringConsideredRules = {
        DESCRIPTION_RULE: {
          fields: {'description': ''},
          functionName: 'calculateDescriptionScoring',
          scoreValue: 0
      }
    }
    expect(component.vm.scoringRulesSuccess()).toBeUndefined()
  })
  it('updateFieldValues if case', () => {
    expect(component.vm.updateFieldValues({DESCRIPTION_RULE: {
      fields: {'description': ''},
      functionName: 'calculateDescriptionScoring',
      scoreValue: 0
    }}, 'DESCRIPTION_RULE')).toBeUndefined()
  })
  it('updateFieldValues else if case', () => {
    validationObj = {
      nonMandatoryFieldObj: {
        productInfo: {
          description: 'ghfhg'
        }
      },
      productInfo: []
    }
    expect(component.vm.updateFieldValues({DESCRIPTION_RULE: {
      fields: {'description': ''},
      functionName: 'calculateDescriptionScoring',
      scoreValue: 0
    }}, 'DESCRIPTION_RULE')).toBeUndefined()
  })
  it('updateFieldValues else case if case', () => {
    validationObj = {
      nonMandatoryFieldObj: {
        productInfo: {
          description: ''
        }
      },
      productInfo: []
    }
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
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.productSpecificationAttributes = attr
    expect(component.vm.updateFieldValues({RECOMMENDED_ATTRIBUTE_RULE: {
      fields: {'description': ''},
      functionName: 'calculateDescriptionScoring',
      scoreValue: 0
    }}, 'RECOMMENDED_ATTRIBUTE_RULE')).toBeUndefined()
  })
  it('updateFieldValues else case else if case', () => {
    validationObj = {
      nonMandatoryFieldObj: {
        productInfo: {
          description: ''
        }
      },
      productInfo: []
    }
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
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.productSpecificationAttributes = attr
    expect(component.vm.updateFieldValues({REMAINING_ATTRIBUTE_RULE: {
      fields: {'description': ''},
      functionName: 'calculateDescriptionScoring',
      scoreValue: 0
    }}, 'REMAINING_ATTRIBUTE_RULE')).toBeUndefined()
  })
  it('updateFieldValues else case else case', () => {
    validationObj = {
      nonMandatoryFieldObj: {
        productInfo: {
          description: ''
        }
      },
      productInfo: []
    }
    expect(component.vm.updateFieldValues({DESCRIPTION_RULE: {
      fields: {'description': ''},
      functionName: 'calculateDescriptionScoring',
      scoreValue: 0
    }}, 'DESCRIPTION_RULE')).toBeUndefined()
  })
  it('isCategoryDisable', () => {
    component.vm._props.pageName = 'flow1'
    expect(component.vm.isCategoryDisable).toBeFalsy()
  })
  it('isCategoryDisable', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.orderStatus = true
    expect(component.vm.isCategoryDisable).toBeTruthy()
  })
  it('isCategoryDisable', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.orderStatus = false
    const featureSwitchData = {
      brandAndCategoryEditFromExternalEnabled: false
    }
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    expect(component.vm.isCategoryDisable).toBeTruthy()
  })

  it('trackCategorySelection should call tracker when pageName is flow1', () => {
    vi.clearAllMocks()
    component.vm._props.pageName = 'flow1'
    useCommonStore().pagesNames = 'flow1'
    const categoryData = { categoryName: 'Test Category' }
    component.vm.trackCategorySelection(categoryData)
    expect(productFieldTracker.trackFieldBlur).toHaveBeenCalledWith('category', 'Test Category')
  })

  it('getCategoryDefiningAttributes should return empty array when categoryAttributes is null', () => {
    const result = component.vm.getCategoryDefiningAttributes(null)
    expect(result).toEqual([])
  })

  it('getCategoryDefiningAttributes should return empty array when categoryAttributes is not an array', () => {
    const result = component.vm.getCategoryDefiningAttributes({})
    expect(result).toEqual([])
  })

  it('getCategoryDefiningAttributes should filter defining attributes correctly', () => {
    const categoryAttributes = [
      {
        attributeCode: 'ATTR1',
        attributeType: 'DEFINING_ATTRIBUTE'
      },
      {
        attributeCode: 'ATTR2',
        attributeType: 'DESCRIPTIVE_ATTRIBUTE',
        variantCreation: true
      },
      {
        attributeCode: 'ATTR3',
        attributeType: 'DESCRIPTIVE_ATTRIBUTE',
        variantCreation: false
      },
      {
        attributeCode: 'ATTR4',
        attributeType: 'PREDEFINED_ATTRIBUTE'
      }
    ]
    const result = component.vm.getCategoryDefiningAttributes(categoryAttributes)
    expect(result).toHaveLength(2)
    expect(result[0].attributeCode).toBe('ATTR1')
    expect(result[1].attributeCode).toBe('ATTR2')
  })

  it('getCategoryDefiningAttributes should return empty array when no defining attributes exist', () => {
    const categoryAttributes = [
      {
        attributeCode: 'ATTR1',
        attributeType: 'PREDEFINED_ATTRIBUTE'
      },
      {
        attributeCode: 'ATTR2',
        attributeType: 'DESCRIPTIVE_ATTRIBUTE',
        variantCreation: false
      }
    ]
    const result = component.vm.getCategoryDefiningAttributes(categoryAttributes)
    expect(result).toEqual([])
  })

  it('compareDefiningAttributes should return false when currentAttrs is null', () => {
    const newAttrs = [{ attributeCode: 'ATTR1' }]
    const result = component.vm.compareDefiningAttributes(null, newAttrs)
    expect(result).toBe(false)
  })

  it('compareDefiningAttributes should return false when newAttrs is null', () => {
    const currentAttrs = [{ attributeCode: 'ATTR1' }]
    const result = component.vm.compareDefiningAttributes(currentAttrs, null)
    expect(result).toBe(false)
  })

  it('compareDefiningAttributes should return true when attributes are the same', () => {
    const currentAttrs = [
      { attributeCode: 'ATTR1' },
      { attributeCode: 'ATTR2' }
    ]
    const newAttrs = [
      { attributeCode: 'ATTR2' },
      { attributeCode: 'ATTR1' }
    ]
    const result = component.vm.compareDefiningAttributes(currentAttrs, newAttrs)
    expect(result).toBe(true)
  })

  it('compareDefiningAttributes should return false when attributes are different', () => {
    const currentAttrs = [
      { attributeCode: 'ATTR1' },
      { attributeCode: 'ATTR2' }
    ]
    const newAttrs = [
      { attributeCode: 'ATTR1' },
      { attributeCode: 'ATTR3' }
    ]
    const result = component.vm.compareDefiningAttributes(currentAttrs, newAttrs)
    expect(result).toBe(false)
  })

  it('compareDefiningAttributes should return false when number of attributes differ', () => {
    const currentAttrs = [
      { attributeCode: 'ATTR1' },
      { attributeCode: 'ATTR2' }
    ]
    const newAttrs = [
      { attributeCode: 'ATTR1' }
    ]
    const result = component.vm.compareDefiningAttributes(currentAttrs, newAttrs)
    expect(result).toBe(false)
  })

  it('compareDefiningAttributes should return false when currentAttrs is undefined', () => {
    const newAttrs = [{ attributeCode: 'ATTR1' }]
    const result = component.vm.compareDefiningAttributes(undefined, newAttrs)
    expect(result).toBe(false)
  })

  it('compareDefiningAttributes should return false when newAttrs is undefined', () => {
    const currentAttrs = [{ attributeCode: 'ATTR1' }]
    const result = component.vm.compareDefiningAttributes(currentAttrs, undefined)
    expect(result).toBe(false)
  })

  it('compareDefiningAttributes should return true when both arrays are empty', () => {
    const result = component.vm.compareDefiningAttributes([], [])
    expect(result).toBe(true)
  })

  it('compareDefiningAttributes should return false when both are null', () => {
    const result = component.vm.compareDefiningAttributes(null, null)
    expect(result).toBe(false)
  })

  it('compareDefiningAttributes should return false when both are undefined', () => {
    const result = component.vm.compareDefiningAttributes(undefined, undefined)
    expect(result).toBe(false)
  })

  it('checkDefiningAttributesBeforeChange should call getCategoryAttr when defining attributes exist', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.orderStatus = false
    const featureSwitchData = {
      brandAndCategoryEditFromExternalEnabled: true
    }
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    flow1Store().mutateSelectedCatCode('CAT-001')
    flow1Store().mutateSubCatId('sub-cat-001')
    useCommonStore().mutateTextLoader = vi.fn()
    const getCategoryAttrSpy = vi.spyOn(flow1Store(), 'getCategoryAttr')
    const currentCategoryData = {
      categoryAttributes: [
        {
          attributeCode: 'ATTR1',
          attributeType: 'DEFINING_ATTRIBUTE'
        }
      ]
    }
    flow1Store().mutateCategoryData(currentCategoryData)
    const selectedCategory = {
      id: 'new-cat-id',
      categoryCode: 'CAT-002',
      categoryId: 'new-cat-id'
    }

    component.vm.checkDefiningAttributesBeforeChange(selectedCategory, 0, false)

    expect(useCommonStore().mutateTextLoader).toHaveBeenCalledWith(true)
    expect(getCategoryAttrSpy).toHaveBeenCalled()
  })

  it('checkDefiningAttributesBeforeChange should call getCategoryAttr when no defining attributes exist', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.orderStatus = false
    const featureSwitchData = {
      brandAndCategoryEditFromExternalEnabled: true
    }
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    flow1Store().mutateSelectedCatCode('CAT-001')
    flow1Store().mutateSubCatId('sub-cat-001')
    useCommonStore().mutateTextLoader = vi.fn()
    const getCategoryAttrSpy = vi.spyOn(flow1Store(), 'getCategoryAttr')
    const currentCategoryData = {
      categoryAttributes: []
    }
    flow1Store().mutateCategoryData(currentCategoryData)
    const selectedCategory = {
      id: 'new-cat-id',
      categoryCode: 'CAT-002',
      categoryId: 'new-cat-id'
    }
    component.vm.updateCategoryData = vi.fn()
    component.vm.updateCategoryDetails = vi.fn()

    component.vm.checkDefiningAttributesBeforeChange(selectedCategory, 0, false)

    expect(useCommonStore().mutateTextLoader).toHaveBeenCalledWith(true)
    expect(getCategoryAttrSpy).toHaveBeenCalled()
  })

  it('checkDefiningAttributesBeforeChange should use categoryId when id is not present', () => {
    component.vm.validator = {
      value: null,
      isValid: true
    }
    component.vm._props.pageName = 'edit'
    component.vm._props.orderStatus = false
    const featureSwitchData = {
      brandAndCategoryEditFromExternalEnabled: true
    }
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    flow1Store().mutateSelectedCatCode('CAT-001')
    flow1Store().mutateSubCatId('sub-cat-001')
    useCommonStore().mutateTextLoader = vi.fn()
    // Mock getCategoryAttr to avoid calling real implementation that requires validationObj
    const getCategoryAttrSpy = vi.spyOn(flow1Store(), 'getCategoryAttr').mockImplementation((options) => {
      // Call the success callback directly to test the flow
      if (options.success) {
        options.success({ categoryAttributes: [] }, options.data)
      }
    })
    const mutateSubCatIdSpy = vi.spyOn(flow1Store(), 'mutateSubCatId')
    const currentCategoryData = {
      categoryCode: 'CAT-001',
      categoryAttributes: [],
      id: 'sub-cat-001'
    }
    flow1Store().mutateCategoryData(currentCategoryData)
    const selectedCategory = {
      categoryId: 'cat-id-from-categoryId',
      categoryCode: 'CAT-002'
    }

    component.vm.checkDefiningAttributesBeforeChange(selectedCategory, 0, false)

    expect(mutateSubCatIdSpy).toHaveBeenCalledWith('cat-id-from-categoryId')
    expect(getCategoryAttrSpy).toHaveBeenCalled()
  })

  it('checkDefiningAttributesBeforeChange should use id when both id and categoryId are present', () => {
    component.vm.validator = {
      value: null,
      isValid: true
    }
    component.vm._props.pageName = 'edit'
    component.vm._props.orderStatus = false
    const featureSwitchData = {
      brandAndCategoryEditFromExternalEnabled: true
    }
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    flow1Store().mutateSelectedCatCode('CAT-001')
    flow1Store().mutateSubCatId('sub-cat-001')
    useCommonStore().mutateTextLoader = vi.fn()
    // Mock getCategoryAttr to avoid calling real implementation that requires validationObj
    const getCategoryAttrSpy = vi.spyOn(flow1Store(), 'getCategoryAttr').mockImplementation((options) => {
      // Call the success callback directly to test the flow
      if (options.success) {
        options.success({ categoryAttributes: [] }, options.data)
      }
    })
    const mutateSubCatIdSpy = vi.spyOn(flow1Store(), 'mutateSubCatId')
    const currentCategoryData = {
      categoryCode: 'CAT-001',
      categoryAttributes: []
    }
    flow1Store().mutateCategoryData(currentCategoryData)
    const selectedCategory = {
      id: 'cat-id-from-id',
      categoryId: 'cat-id-from-categoryId',
      categoryCode: 'CAT-002'
    }

    component.vm.checkDefiningAttributesBeforeChange(selectedCategory, 0, false)

    expect(mutateSubCatIdSpy).toHaveBeenCalledWith('cat-id-from-id')
    expect(getCategoryAttrSpy).toHaveBeenCalled()
  })

  it('compareDefiningAttributesSuccess should restore previous data and return early when response is null', () => {
    useCommonStore().mutateTextLoader = vi.fn()
    component.vm.updateCategoryData = vi.fn()
    component.vm.isDlsDialogBoxOpen = false
    const data = {
      currentCategoryData: { categoryCode: 'CAT-001' },
      currentSubCatId: 'sub-cat-001',
      currentDefiningAttrs: [],
      selectedCategory: { id: 'new-cat-id', categoryCode: 'CAT-002' },
      levelIndex: 0
    }
    flow1Store().mutateCategoryData = vi.fn()
    flow1Store().mutateSubCatId = vi.fn()

    component.vm.compareDefiningAttributesSuccess(null, data)

    expect(useCommonStore().mutateTextLoader).toHaveBeenCalledWith(false)
    expect(flow1Store().mutateCategoryData).toHaveBeenCalledWith(data.currentCategoryData)
    expect(flow1Store().mutateSubCatId).toHaveBeenCalledWith(data.currentSubCatId)
    expect(component.vm.updateCategoryData).not.toHaveBeenCalled()
  })

  it('compareDefiningAttributesSuccess should restore previous data and return early when response is undefined', () => {
    useCommonStore().mutateTextLoader = vi.fn()
    component.vm.updateCategoryData = vi.fn()
    component.vm.isDlsDialogBoxOpen = false
    const data = {
      currentCategoryData: { categoryCode: 'CAT-001' },
      currentSubCatId: 'sub-cat-001',
      currentDefiningAttrs: [],
      selectedCategory: { id: 'new-cat-id', categoryCode: 'CAT-002' },
      levelIndex: 0
    }
    flow1Store().mutateCategoryData = vi.fn()
    flow1Store().mutateSubCatId = vi.fn()

    component.vm.compareDefiningAttributesSuccess(undefined, data)

    expect(useCommonStore().mutateTextLoader).toHaveBeenCalledWith(false)
    expect(flow1Store().mutateCategoryData).toHaveBeenCalledWith(data.currentCategoryData)
    expect(flow1Store().mutateSubCatId).toHaveBeenCalledWith(data.currentSubCatId)
    expect(component.vm.updateCategoryData).not.toHaveBeenCalled()
  })

  it('compareDefiningAttributesSuccess should restore previous data and return early when response.categoryAttributes is missing', () => {
    useCommonStore().mutateTextLoader = vi.fn()
    component.vm.updateCategoryData = vi.fn()
    component.vm.isDlsDialogBoxOpen = false
    const data = {
      currentCategoryData: { categoryCode: 'CAT-001' },
      currentSubCatId: 'sub-cat-001',
      currentDefiningAttrs: [],
      selectedCategory: { id: 'new-cat-id', categoryCode: 'CAT-002' },
      levelIndex: 0
    }
    flow1Store().mutateCategoryData = vi.fn()
    flow1Store().mutateSubCatId = vi.fn()

    component.vm.compareDefiningAttributesSuccess({}, data)

    expect(useCommonStore().mutateTextLoader).toHaveBeenCalledWith(false)
    expect(flow1Store().mutateCategoryData).toHaveBeenCalledWith(data.currentCategoryData)
    expect(flow1Store().mutateSubCatId).toHaveBeenCalledWith(data.currentSubCatId)
    expect(component.vm.updateCategoryData).not.toHaveBeenCalled()
  })

  it('compareDefiningAttributesSuccess should handle missing currentCategoryData in early return', () => {
    useCommonStore().mutateTextLoader = vi.fn()
    component.vm.updateCategoryData = vi.fn()
    component.vm.isDlsDialogBoxOpen = false
    const data = {
      currentSubCatId: 'sub-cat-001',
      currentDefiningAttrs: [],
      selectedCategory: { id: 'new-cat-id', categoryCode: 'CAT-002' },
      levelIndex: 0
    }
    flow1Store().mutateCategoryData = vi.fn()
    flow1Store().mutateSubCatId = vi.fn()

    component.vm.compareDefiningAttributesSuccess(null, data)

    expect(useCommonStore().mutateTextLoader).toHaveBeenCalledWith(false)
    expect(flow1Store().mutateCategoryData).not.toHaveBeenCalled()
    expect(flow1Store().mutateSubCatId).toHaveBeenCalledWith(data.currentSubCatId)
    expect(component.vm.updateCategoryData).not.toHaveBeenCalled()
  })

  it('compareDefiningAttributesSuccess should handle missing currentSubCatId in early return', () => {
    useCommonStore().mutateTextLoader = vi.fn()
    component.vm.updateCategoryData = vi.fn()
    component.vm.isDlsDialogBoxOpen = false
    const data = {
      currentCategoryData: { categoryCode: 'CAT-001' },
      currentDefiningAttrs: [],
      selectedCategory: { id: 'new-cat-id', categoryCode: 'CAT-002' },
      levelIndex: 0
    }
    flow1Store().mutateCategoryData = vi.fn()
    flow1Store().mutateSubCatId = vi.fn()

    component.vm.compareDefiningAttributesSuccess(null, data)

    expect(useCommonStore().mutateTextLoader).toHaveBeenCalledWith(false)
    expect(flow1Store().mutateCategoryData).toHaveBeenCalledWith(data.currentCategoryData)
    expect(flow1Store().mutateSubCatId).not.toHaveBeenCalled()
    expect(component.vm.updateCategoryData).not.toHaveBeenCalled()
  })

  it('compareDefiningAttributesSuccess should handle missing currentDefiningAttrs and default to empty array', () => {
    useCommonStore().mutateTextLoader = vi.fn()
    component.vm.updateCategoryData = vi.fn()
    component.vm.isDlsDialogBoxOpen = false
    const response = {
      categoryAttributes: []
    }
    const data = {
      selectedCategory: { id: 'new-cat-id', categoryCode: 'CAT-002' },
      levelIndex: 0
    }

    component.vm.compareDefiningAttributesSuccess(response, data)

    expect(useCommonStore().mutateTextLoader).toHaveBeenCalledWith(false)
    expect(component.vm.updateCategoryData).toHaveBeenCalledWith(
      data.selectedCategory,
      data.levelIndex,
      response
    )
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
  })

  it('compareDefiningAttributesSuccess should proceed with category change when attributes are same and not recommendations', () => {
    useCommonStore().mutateTextLoader = vi.fn()
    component.vm.updateCategoryData = vi.fn()
    component.vm.selectedTopCat = vi.fn()
    component.vm.isDlsDialogBoxOpen = false
    const response = {
      categoryAttributes: [
        { attributeCode: 'ATTR1', attributeType: 'DEFINING_ATTRIBUTE' }
      ]
    }
    const data = {
      currentDefiningAttrs: [
        { attributeCode: 'ATTR1' }
      ],
      selectedCategory: { id: 'new-cat-id', categoryCode: 'CAT-002' },
      levelIndex: 0,
      isRecommendations: false
    }

    component.vm.compareDefiningAttributesSuccess(response, data)

    expect(useCommonStore().mutateTextLoader).toHaveBeenCalledWith(false)
    expect(component.vm.updateCategoryData).toHaveBeenCalledWith(
      data.selectedCategory,
      data.levelIndex,
      response
    )
    expect(component.vm.selectedTopCat).not.toHaveBeenCalled()
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
  })

  it('compareDefiningAttributesSuccess should call selectedTopCat when attributes are same and isRecommendations is true', () => {
    useCommonStore().mutateTextLoader = vi.fn()
    component.vm.updateCategoryData = vi.fn()
    component.vm.selectedTopCat = vi.fn()
    component.vm.isDlsDialogBoxOpen = false
    const response = {
      categoryAttributes: [
        { attributeCode: 'ATTR1', attributeType: 'DEFINING_ATTRIBUTE' }
      ]
    }
    const data = {
      currentDefiningAttrs: [
        { attributeCode: 'ATTR1' }
      ],
      selectedCategory: { id: 'new-cat-id', categoryCode: 'CAT-002' },
      levelIndex: 2,
      isRecommendations: true
    }

    component.vm.compareDefiningAttributesSuccess(response, data)

    expect(useCommonStore().mutateTextLoader).toHaveBeenCalledWith(false)
    expect(component.vm.selectedTopCat).toHaveBeenCalledWith(2, 'new-cat-id')
    expect(component.vm.updateCategoryData).not.toHaveBeenCalled()
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
  })

  it('compareDefiningAttributesSuccess should call selectedTopCat with categoryId when id is not present and isRecommendations is true', () => {
    useCommonStore().mutateTextLoader = vi.fn()
    component.vm.updateCategoryData = vi.fn()
    component.vm.selectedTopCat = vi.fn()
    component.vm.isDlsDialogBoxOpen = false
    const response = {
      categoryAttributes: [
        { attributeCode: 'ATTR1', attributeType: 'DEFINING_ATTRIBUTE' }
      ]
    }
    const data = {
      currentDefiningAttrs: [
        { attributeCode: 'ATTR1' }
      ],
      selectedCategory: { categoryId: 'cat-id-from-categoryId', categoryCode: 'CAT-002' },
      levelIndex: 2,
      isRecommendations: true
    }

    component.vm.compareDefiningAttributesSuccess(response, data)

    expect(component.vm.selectedTopCat).toHaveBeenCalledWith(2, 'cat-id-from-categoryId')
    expect(component.vm.updateCategoryData).not.toHaveBeenCalled()
  })

  it('compareDefiningAttributesSuccess should show dialog when attributes are different', () => {
    useCommonStore().mutateTextLoader = vi.fn()
    component.vm.updateCategoryData = vi.fn()
    component.vm.isDlsDialogBoxOpen = false
    const response = {
      categoryAttributes: [
        { attributeCode: 'ATTR1', attributeType: 'DEFINING_ATTRIBUTE' }
      ]
    }
    const data = {
      currentDefiningAttrs: [
        { attributeCode: 'ATTR2' }
      ],
      currentCategoryData: { categoryCode: 'CAT-001' },
      currentSubCatId: 'sub-cat-001',
      selectedCategory: { id: 'new-cat-id', categoryCode: 'CAT-002' },
      levelIndex: 0,
      isRecommendations: false
    }
    flow1Store().mutateCategoryData = vi.fn()
    flow1Store().mutateSubCatId = vi.fn()
    i18n.global.messages.value = {
      en: {
        brand_and_category_edit: {
          variant_type_change_title: 'Change category?',
          variant_type_change_text: 'Different attributes',
          cancel: 'Cancel',
          change: 'Change'
        }
      }
    }
    i18n.global.locale.value = 'en'

    component.vm.compareDefiningAttributesSuccess(response, data)

    expect(useCommonStore().mutateTextLoader).toHaveBeenCalledWith(false)
    expect(component.vm.isDlsDialogBoxOpen).toBe(true)
    expect(component.vm.dialogData).toBeDefined()
    expect(component.vm.dialogData.title).toBe('Change category?')
    expect(component.vm.dialogData.data.newCategoryAttrResponse).toEqual(response)
  })

  it('callOnChangeCategoryWithDefiningAttrs should proceed with category change when user confirms and not recommendations', () => {
    component.vm.isDlsDialogBoxOpen = true
    component.vm.updateCategoryData = vi.fn()
    component.vm.selectedTopCat = vi.fn()
    flow1Store().mutateCategoryData = vi.fn()
    flow1Store().mutateSubCatId = vi.fn()
    const newCategoryAttrResponse = {
      categoryCode: 'CAT-002',
      categoryAttributes: []
    }
    const info = {
      type: 'confirm',
      data: {
        selectedCategory: { id: 'new-cat-id', categoryCode: 'CAT-002', categoryId: 'new-cat-id' },
        levelIndex: 0,
        isRecommendations: false,
        newCategoryAttrResponse
      }
    }

    component.vm.callOnChangeCategoryWithDefiningAttrs(info)

    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
    expect(flow1Store().mutateCategoryData).toHaveBeenCalledWith(newCategoryAttrResponse)
    expect(flow1Store().mutateSubCatId).toHaveBeenCalledWith('new-cat-id')
    expect(component.vm.updateCategoryData).toHaveBeenCalledWith(
      info.data.selectedCategory,
      info.data.levelIndex,
      newCategoryAttrResponse
    )
    expect(component.vm.selectedTopCat).not.toHaveBeenCalled()
  })

  it('callOnChangeCategoryWithDefiningAttrs should call selectedTopCat when user confirms and isRecommendations is true', () => {
    component.vm.isDlsDialogBoxOpen = true
    component.vm.updateCategoryData = vi.fn()
    component.vm.selectedTopCat = vi.fn()
    flow1Store().mutateCategoryData = vi.fn()
    flow1Store().mutateSubCatId = vi.fn()
    const newCategoryAttrResponse = {
      categoryCode: 'CAT-002',
      categoryAttributes: []
    }
    const info = {
      type: 'confirm',
      data: {
        selectedCategory: { id: 'new-cat-id', categoryCode: 'CAT-002', categoryId: 'new-cat-id' },
        levelIndex: 2,
        isRecommendations: true,
        newCategoryAttrResponse
      }
    }

    component.vm.callOnChangeCategoryWithDefiningAttrs(info)

    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
    expect(flow1Store().mutateCategoryData).toHaveBeenCalledWith(newCategoryAttrResponse)
    expect(flow1Store().mutateSubCatId).toHaveBeenCalledWith('new-cat-id')
    expect(component.vm.selectedTopCat).toHaveBeenCalledWith(2, 'new-cat-id')
    expect(component.vm.updateCategoryData).not.toHaveBeenCalled()
  })

  it('callOnChangeCategoryWithDefiningAttrs should use categoryId when id is not present and not recommendations', () => {
    component.vm.isDlsDialogBoxOpen = true
    component.vm.updateCategoryData = vi.fn()
    component.vm.selectedTopCat = vi.fn()
    flow1Store().mutateCategoryData = vi.fn()
    flow1Store().mutateSubCatId = vi.fn()
    const newCategoryAttrResponse = {
      categoryCode: 'CAT-002',
      categoryAttributes: []
    }
    const info = {
      type: 'confirm',
      data: {
        selectedCategory: { categoryId: 'cat-id-from-categoryId', categoryCode: 'CAT-002' },
        levelIndex: 0,
        isRecommendations: false,
        newCategoryAttrResponse
      }
    }

    component.vm.callOnChangeCategoryWithDefiningAttrs(info)

    expect(flow1Store().mutateSubCatId).toHaveBeenCalledWith('cat-id-from-categoryId')
    expect(component.vm.updateCategoryData).toHaveBeenCalled()
    expect(component.vm.selectedTopCat).not.toHaveBeenCalled()
  })

  it('callOnChangeCategoryWithDefiningAttrs should use categoryId when id is not present and isRecommendations is true', () => {
    component.vm.isDlsDialogBoxOpen = true
    component.vm.updateCategoryData = vi.fn()
    component.vm.selectedTopCat = vi.fn()
    flow1Store().mutateCategoryData = vi.fn()
    flow1Store().mutateSubCatId = vi.fn()
    const newCategoryAttrResponse = {
      categoryCode: 'CAT-002',
      categoryAttributes: []
    }
    const info = {
      type: 'confirm',
      data: {
        selectedCategory: { categoryId: 'cat-id-from-categoryId', categoryCode: 'CAT-002' },
        levelIndex: 2,
        isRecommendations: true,
        newCategoryAttrResponse
      }
    }

    component.vm.callOnChangeCategoryWithDefiningAttrs(info)

    expect(flow1Store().mutateSubCatId).toHaveBeenCalledWith('cat-id-from-categoryId')
    expect(component.vm.selectedTopCat).toHaveBeenCalledWith(2, 'cat-id-from-categoryId')
    expect(component.vm.updateCategoryData).not.toHaveBeenCalled()
  })

  it('callOnChangeCategoryWithDefiningAttrs should use id when both id and categoryId are present and not recommendations', () => {
    component.vm.isDlsDialogBoxOpen = true
    component.vm.updateCategoryData = vi.fn()
    component.vm.selectedTopCat = vi.fn()
    flow1Store().mutateCategoryData = vi.fn()
    flow1Store().mutateSubCatId = vi.fn()
    const newCategoryAttrResponse = {
      categoryCode: 'CAT-002',
      categoryAttributes: []
    }
    const info = {
      type: 'confirm',
      data: {
        selectedCategory: { id: 'cat-id-from-id', categoryId: 'cat-id-from-categoryId', categoryCode: 'CAT-002' },
        levelIndex: 0,
        isRecommendations: false,
        newCategoryAttrResponse
      }
    }

    component.vm.callOnChangeCategoryWithDefiningAttrs(info)

    expect(flow1Store().mutateSubCatId).toHaveBeenCalledWith('cat-id-from-id')
    expect(component.vm.updateCategoryData).toHaveBeenCalled()
    expect(component.vm.selectedTopCat).not.toHaveBeenCalled()
  })

  it('callOnChangeCategoryWithDefiningAttrs should use id when both id and categoryId are present and isRecommendations is true', () => {
    component.vm.isDlsDialogBoxOpen = true
    component.vm.updateCategoryData = vi.fn()
    component.vm.selectedTopCat = vi.fn()
    flow1Store().mutateCategoryData = vi.fn()
    flow1Store().mutateSubCatId = vi.fn()
    const newCategoryAttrResponse = {
      categoryCode: 'CAT-002',
      categoryAttributes: []
    }
    const info = {
      type: 'confirm',
      data: {
        selectedCategory: { id: 'cat-id-from-id', categoryId: 'cat-id-from-categoryId', categoryCode: 'CAT-002' },
        levelIndex: 2,
        isRecommendations: true,
        newCategoryAttrResponse
      }
    }

    component.vm.callOnChangeCategoryWithDefiningAttrs(info)

    expect(flow1Store().mutateSubCatId).toHaveBeenCalledWith('cat-id-from-id')
    expect(component.vm.selectedTopCat).toHaveBeenCalledWith(2, 'cat-id-from-id')
    expect(component.vm.updateCategoryData).not.toHaveBeenCalled()
  })

  it('callOnChangeCategoryWithDefiningAttrs should call resetToCurrentCategory when user cancels', () => {
    component.vm.isDlsDialogBoxOpen = true
    component.vm.updateCategoryData = vi.fn()
    component.vm.selectedTopCat = vi.fn()
    component.vm.resetToCurrentCategory = vi.fn()
    flow1Store().mutateCategoryData = vi.fn()
    flow1Store().mutateSubCatId = vi.fn()
    const info = {
      type: 'cancel',
      data: {
        currentCategoryData: { categoryCode: 'CAT-001' },
        currentSubCatId: 'sub-cat-001'
      }
    }

    component.vm.callOnChangeCategoryWithDefiningAttrs(info)

    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
    expect(component.vm.resetToCurrentCategory).toHaveBeenCalledWith(info.data)
    expect(component.vm.updateCategoryData).not.toHaveBeenCalled()
    expect(component.vm.selectedTopCat).not.toHaveBeenCalled()
  })

  it('callOnChangeCategoryWithDefiningAttrs should emit category-updated when user confirms and isCategoryNeedRevision is true', () => {
    component = createComponent({
      pageName: 'edit',
      isCategoryNeedRevision: true
    })
    const emitSpy = vi.spyOn(component.vm, '$emit')
    component.vm.isDlsDialogBoxOpen = true
    component.vm.updateCategoryData = vi.fn()
    component.vm.selectedTopCat = vi.fn()
    flow1Store().mutateCategoryData = vi.fn()
    flow1Store().mutateSubCatId = vi.fn()
    const newCategoryAttrResponse = {
      categoryCode: 'CAT-002',
      categoryAttributes: []
    }
    const info = {
      type: 'confirm',
      data: {
        selectedCategory: { id: 'new-cat-id', categoryCode: 'CAT-002', categoryId: 'new-cat-id' },
        levelIndex: 0,
        isRecommendations: false,
        newCategoryAttrResponse
      }
    }

    component.vm.callOnChangeCategoryWithDefiningAttrs(info)

    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
    expect(emitSpy).toHaveBeenCalledWith('category-updated')
    expect(flow1Store().mutateCategoryData).toHaveBeenCalledWith(newCategoryAttrResponse)
    expect(flow1Store().mutateSubCatId).toHaveBeenCalledWith('new-cat-id')
    expect(component.vm.updateCategoryData).toHaveBeenCalledWith(
      info.data.selectedCategory,
      info.data.levelIndex,
      newCategoryAttrResponse
    )
    expect(component.vm.selectedTopCat).not.toHaveBeenCalled()
  })

  it('callOnChangeCategoryWithDefiningAttrs should not emit category-updated when user confirms and isCategoryNeedRevision is false', () => {
    component = createComponent({
      pageName: 'edit',
      isCategoryNeedRevision: false
    })
    const emitSpy = vi.spyOn(component.vm, '$emit')
    component.vm.isDlsDialogBoxOpen = true
    component.vm.updateCategoryData = vi.fn()
    component.vm.selectedTopCat = vi.fn()
    flow1Store().mutateCategoryData = vi.fn()
    flow1Store().mutateSubCatId = vi.fn()
    const newCategoryAttrResponse = {
      categoryCode: 'CAT-002',
      categoryAttributes: []
    }
    const info = {
      type: 'confirm',
      data: {
        selectedCategory: { id: 'new-cat-id', categoryCode: 'CAT-002', categoryId: 'new-cat-id' },
        levelIndex: 0,
        isRecommendations: false,
        newCategoryAttrResponse
      }
    }

    component.vm.callOnChangeCategoryWithDefiningAttrs(info)

    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
    expect(emitSpy).not.toHaveBeenCalledWith('category-updated')
    expect(flow1Store().mutateCategoryData).toHaveBeenCalledWith(newCategoryAttrResponse)
    expect(flow1Store().mutateSubCatId).toHaveBeenCalledWith('new-cat-id')
    expect(component.vm.updateCategoryData).toHaveBeenCalledWith(
      info.data.selectedCategory,
      info.data.levelIndex,
      newCategoryAttrResponse
    )
    expect(component.vm.selectedTopCat).not.toHaveBeenCalled()
  })

  it('callOnChangeCategoryWithDefiningAttrs should emit category-updated when user confirms, isCategoryNeedRevision is true and isRecommendations is true', () => {
    component = createComponent({
      pageName: 'edit',
      isCategoryNeedRevision: true
    })
    const emitSpy = vi.spyOn(component.vm, '$emit')
    component.vm.isDlsDialogBoxOpen = true
    component.vm.updateCategoryData = vi.fn()
    component.vm.selectedTopCat = vi.fn()
    flow1Store().mutateCategoryData = vi.fn()
    flow1Store().mutateSubCatId = vi.fn()
    const newCategoryAttrResponse = {
      categoryCode: 'CAT-002',
      categoryAttributes: []
    }
    const info = {
      type: 'confirm',
      data: {
        selectedCategory: { id: 'new-cat-id', categoryCode: 'CAT-002', categoryId: 'new-cat-id' },
        levelIndex: 2,
        isRecommendations: true,
        newCategoryAttrResponse
      }
    }

    component.vm.callOnChangeCategoryWithDefiningAttrs(info)

    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
    expect(emitSpy).toHaveBeenCalledWith('category-updated')
    expect(flow1Store().mutateCategoryData).toHaveBeenCalledWith(newCategoryAttrResponse)
    expect(flow1Store().mutateSubCatId).toHaveBeenCalledWith('new-cat-id')
    expect(component.vm.selectedTopCat).toHaveBeenCalledWith(2, 'new-cat-id')
    expect(component.vm.updateCategoryData).not.toHaveBeenCalled()
  })

  it('selectedTopCat should process category selection from recommendations', async () => {
    component.vm.validator = {
      value: 'selected-top-cat-id',
      isValid: true
    }
    component.vm.topCategorySuggestions = [{
      categories: [
        { categoryId: 'cat-1', categoryCode: 'CAT-001', categoryName: 'Category 1' },
        { categoryId: 'cat-2', categoryCode: 'CAT-002', categoryName: 'Category 2' }
      ]
    }]
    component.vm.selectedTopCatSugg = null
    component.vm.selectedCategory = {}
    component.vm.showCategoryTree = true
    component.vm.updatevalidationObj = vi.fn()
    component.vm.updateDependentComponents = vi.fn()
    component.vm.getProductConfiguration = vi.fn()
    component.vm.getProductScoringRules = vi.fn()
    component.vm.trackCategorySelection = vi.fn()
    component.vm.toggleCategoryTree = vi.fn()
    flow1Store().mutateSelectedCatCode = vi.fn()
    flow1Store().mutateSubCatId = vi.fn()
    flow1Store().mutateSelectedCatObj = vi.fn()
    flow1Store().mutateAttrDataFlag = vi.fn()
    flow1Store().mutateCategoryChangeFlag = vi.fn()
    useCommonStore().mutateCreateProductId('test-product-id')
    global.window.dataLayer = []
    const categoryService = await import('@vue3/utils/category-attribute-service')
    const calculateProductScoring = await import('@vue3/utils/product-scoring/calculate-product-score-service')
    const formTrackerData = await import('@vue3/utils/form-trackers-data.js')

    component.vm.selectedTopCat(0, 'selected-top-cat-id')

    expect(component.vm.selectedTopCatSugg).toBe('selected-top-cat-id')
    expect(flow1Store().mutateSelectedCatCode).toHaveBeenCalledWith('CAT-002')
    expect(flow1Store().mutateSubCatId).toHaveBeenCalledWith('cat-2')
    expect(flow1Store().mutateSelectedCatObj).toHaveBeenCalledWith({ categoryId: 'cat-2', categoryCode: 'CAT-002', categoryName: 'Category 2' })
    expect(component.vm.selectedCategory).toEqual({ categoryId: 'cat-2', categoryCode: 'CAT-002', categoryName: 'Category 2' })
    expect(formTrackerData.default.flow1).toHaveBeenCalled()
    expect(flow1Store().mutateAttrDataFlag).toHaveBeenCalledWith(false)
    expect(flow1Store().mutateCategoryChangeFlag).toHaveBeenCalledWith(true)
    expect(component.vm.updatevalidationObj).toHaveBeenCalledWith('selected-top-cat-id')
    expect(categoryService.default.init).toHaveBeenCalledWith(component.vm.updateDependentComponents)
    expect(component.vm.getProductConfiguration).toHaveBeenCalled()
    expect(component.vm.getProductScoringRules).toHaveBeenCalled()
    expect(calculateProductScoring.default.generateProductScore).toHaveBeenCalledWith('category', 'selected-top-cat-id')
    expect(component.vm.trackCategorySelection).toHaveBeenCalledWith(component.vm.selectedCategory)
    expect(component.vm.toggleCategoryTree).toHaveBeenCalled()
  })
  it('compareDefiningAttributesSuccess should emit category-updated when attributes are same and isCategoryNeedRevision is true', () => {
    component = createComponent({
      pageName: 'edit',
      isCategoryNeedRevision: true
    })
    const emitSpy = vi.spyOn(component.vm, '$emit')
    useCommonStore().mutateTextLoader = vi.fn()
    component.vm.updateCategoryData = vi.fn()
    component.vm.isDlsDialogBoxOpen = false
    const response = {
      categoryAttributes: [
        { attributeCode: 'ATTR1', attributeType: 'DEFINING_ATTRIBUTE' }
      ]
    }
    const data = {
      currentDefiningAttrs: [
        { attributeCode: 'ATTR1' }
      ],
      selectedCategory: { id: 'new-cat-id', categoryCode: 'CAT-002' },
      levelIndex: 0,
      isRecommendations: false
    }
    component.vm.compareDefiningAttributesSuccess(response, data)
    expect(useCommonStore().mutateTextLoader).toHaveBeenCalledWith(false)
    expect(emitSpy).toHaveBeenCalledWith('category-updated')
    expect(component.vm.updateCategoryData).toHaveBeenCalledWith(
      data.selectedCategory,
      data.levelIndex,
      response
    )
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
  })
  it('compareDefiningAttributesSuccess should not emit category-updated when attributes are same and isCategoryNeedRevision is false', () => {
    component = createComponent({
      pageName: 'edit',
      isCategoryNeedRevision: false
    })
    const emitSpy = vi.spyOn(component.vm, '$emit')
    useCommonStore().mutateTextLoader = vi.fn()
    component.vm.updateCategoryData = vi.fn()
    component.vm.isDlsDialogBoxOpen = false
    const response = {
      categoryAttributes: [
        { attributeCode: 'ATTR1', attributeType: 'DEFINING_ATTRIBUTE' }
      ]
    }
    const data = {
      currentDefiningAttrs: [
        { attributeCode: 'ATTR1' }
      ],
      selectedCategory: { id: 'new-cat-id', categoryCode: 'CAT-002' },
      levelIndex: 0,
      isRecommendations: false
    }
    component.vm.compareDefiningAttributesSuccess(response, data)
    expect(useCommonStore().mutateTextLoader).toHaveBeenCalledWith(false)
    expect(emitSpy).not.toHaveBeenCalledWith('category-updated')
    expect(component.vm.updateCategoryData).toHaveBeenCalledWith(
      data.selectedCategory,
      data.levelIndex,
      response
    )
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
  })

  it('compareDefiningAttributesSuccess should emit category-updated when attributes are same, isCategoryNeedRevision is true and isRecommendations is true', () => {
    component = createComponent({
      pageName: 'edit',
      isCategoryNeedRevision: true
    })
    const emitSpy = vi.spyOn(component.vm, '$emit')
    useCommonStore().mutateTextLoader = vi.fn()
    component.vm.updateCategoryData = vi.fn()
    component.vm.selectedTopCat = vi.fn()
    component.vm.isDlsDialogBoxOpen = false
    const response = {
      categoryAttributes: [
        { attributeCode: 'ATTR1', attributeType: 'DEFINING_ATTRIBUTE' }
      ]
    }
    const data = {
      currentDefiningAttrs: [
        { attributeCode: 'ATTR1' }
      ],
      selectedCategory: { id: 'new-cat-id', categoryCode: 'CAT-002' },
      levelIndex: 2,
      isRecommendations: true
    }

    component.vm.compareDefiningAttributesSuccess(response, data)

    expect(useCommonStore().mutateTextLoader).toHaveBeenCalledWith(false)
    expect(emitSpy).toHaveBeenCalledWith('category-updated')
    expect(component.vm.selectedTopCat).toHaveBeenCalledWith(2, 'new-cat-id')
    expect(component.vm.updateCategoryData).not.toHaveBeenCalled()
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
  })

  it('isCategoryValid should return true when validator.isValid is false', () => {
    component = createComponent({
      isCategoryNeedRevision: false,
      isCategoryRevised: false
    })
    component.vm.validator = {
      isValid: false
    }
    useCommonStore().mutateFeatureSwitchData({ brandAndCategoryEditFromExternalEnabled: false })
    expect(component.vm.isCategoryValid).toBe(true)
  })

  it('isCategoryValid should return true when all conditions are true', () => {
    component = createComponent({
      isCategoryNeedRevision: true,
      isCategoryRevised: false
    })
    component.vm.validator = {
      isValid: true
    }
    useCommonStore().mutateFeatureSwitchData({ brandAndCategoryEditFromExternalEnabled: true })
    expect(component.vm.isCategoryValid).toBe(true)
  })

  it('isCategoryValid should return false when validator.isValid is true and isCategoryNeedRevision is false', () => {
    component = createComponent({
      isCategoryNeedRevision: false,
      isCategoryRevised: false
    })
    component.vm.validator = {
      isValid: true
    }
    useCommonStore().mutateFeatureSwitchData({ brandAndCategoryEditFromExternalEnabled: true })
    expect(component.vm.isCategoryValid).toBe(false)
  })

  it('isCategoryValid should return false when validator.isValid is true and isCategoryRevised is true', () => {
    component = createComponent({
      isCategoryNeedRevision: true,
      isCategoryRevised: true
    })
    component.vm.validator = {
      isValid: true
    }
    useCommonStore().mutateFeatureSwitchData({ brandAndCategoryEditFromExternalEnabled: true })
    expect(component.vm.isCategoryValid).toBe(false)
  })

  it('isCategoryValid should return false when validator.isValid is true and brandAndCategoryEditFromExternalEnabled is false', () => {
    component = createComponent({
      isCategoryNeedRevision: true,
      isCategoryRevised: false
    })
    component.vm.validator = {
      isValid: true
    }
    useCommonStore().mutateFeatureSwitchData({ brandAndCategoryEditFromExternalEnabled: false })
    expect(component.vm.isCategoryValid).toBe(false)
  })

  it('isCategoryValid should return false when validator.isValid is true and getFeatureSwitchData is undefined', () => {
    // Set feature switch data without brandAndCategoryEditFromExternalEnabled property
    useCommonStore().mutateFeatureSwitchData({})
    component = createComponent({
      isCategoryNeedRevision: true,
      isCategoryRevised: false
    })
    component.vm.validator = {
      isValid: true
    }
    // When getFeatureSwitchData.brandAndCategoryEditFromExternalEnabled is undefined,
    // the expression (true && true && undefined) evaluates to undefined
    // and (false || undefined) evaluates to undefined
    // Since undefined is falsy, we check for falsy value
    expect(component.vm.isCategoryValid).toBeFalsy()
  })

  it('isCategoryValid should return false when validator.isValid is true and all conditions are false', () => {
    component = createComponent({
      isCategoryNeedRevision: false,
      isCategoryRevised: true
    })
    component.vm.validator = {
      isValid: true
    }
    useCommonStore().mutateFeatureSwitchData({ brandAndCategoryEditFromExternalEnabled: false })
    expect(component.vm.isCategoryValid).toBe(false)
  })
})
