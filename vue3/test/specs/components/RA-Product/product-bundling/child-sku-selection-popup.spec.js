import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ChildSkuSelectionPopup from '@vue3/components/RA-Product/product-bundling/js/child-sku-selection-popup.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'

setActivePinia(createPinia())

vi.mock('@vue3/api/qr-code-service', () => {
  return {
    default: {
      getProductQrL3Listing: vi.fn((params, payload, success, errorHandler) => {
        success({
          body: {
            "success": true,
            "requestId": "local.testing@gdn-commerce.com-6bc6d33e-2713-47c8-b84b-28c37c351373",
            "content": [
              {
                "productSku": "FBB-60021-00031",
                "productName": "puol",
                "variantCount": 1,
                "categoryName": "Dekorasi taman",
                "imageUrl": "/catalog-image/110/MTA-48689183/puma_puol_full02_hsu0oi8y.jpg",
                "l5Count": 1
              },
              {
                "productSku": "FBB-60021-00030",
                "productName": "pulu",
                "variantCount": 1,
                "categoryName": "Figure Lainnya",
                "imageUrl": "/catalog-image/109/MTA-48689182/puma_pulu_full01_tylazolr.jpg",
                "l5Count": 1
              }
            ],
            'metadata': {
              'page': 0,
              'size': 25,
              'totalItems': 2
            }
          }
        })
        errorHandler({body: {errorMessage: 'some Error'}})
      })
    }
  }
})

vi.mock('@vue3/api/flow1-api-service', () => {
  return {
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
  }
})

const useCommonStores = useCommonStore()
useCommonStores.featureSwitchData = {productBundlingEligibleMerchants: 'TD,TC'}
useCommonStore().mutateBusinessPartner({company: {'merchantType': 'TD'}})

describe('ChildSkuSelectionPopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ChildSkuSelectionPopup, {
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        pageName: 'edit'
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('getSelectedCategoryCode', () => {
    component = shallowMount(ChildSkuSelectionPopup, {
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        pageName: 'flow1'
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    component.vm.getSelectedCategoryCode({selectedCategoryCodes: ['MTA-1234']})
    expect(component.vm.selectedCategories).toEqual(['MTA-1234'])
  })
  it('getSubcategoryDataSuccess', () => {
    const response = [{
      activated: false,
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
    }, {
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
    expect(component.vm.getSubcategoryDataSuccess(response)).toBeUndefined()
  })


  it('getProductQrL3ListingSuccess', () => {
    const response = {
      body: {
        "success": true,
        "requestId": "local.testing@gdn-commerce.com-6bc6d33e-2713-47c8-b84b-28c37c351373",
        "content": [
          {
            "productSku": "FBB-60021-00031",
            "productName": "puol",
            "variantCount": 1,
            "categoryName": "Dekorasi taman",
            "imageUrl": "/catalog-image/110/MTA-48689183/puma_puol_full02_hsu0oi8y.jpg",
            "l5Count": 1
          },
          {
            "productSku": "FBB-60021-00030",
            "productName": "pulu",
            "variantCount": 1,
            "categoryName": "Figure Lainnya",
            "imageUrl": "/catalog-image/109/MTA-48689182/puma_pulu_full01_tylazolr.jpg",
            "l5Count": 1
          }
        ],
        'metadata': {
          'page': 0,
          'size': 25,
          'totalItems': 2
        }
      }
    }
    expect(component.vm.getProductQrL3ListingSuccess(response)).toBeUndefined()
  })

  it('resetFilters', () => {
    component.vm.resetFilters()
    expect(component.vm.selectedCategories).toEqual([])
  })

  it('updateSelectedItemMap', () => {
    component.vm.updateSelectedItemMap({'FBB-60021-00026-00001': {itemName: 'item1', itemSku: 'FBB-60021-00026-00001'}})
    expect(component.vm.selectedItemMap).toEqual({'FBB-60021-00026-00001': {itemName: 'item1', itemSku: 'FBB-60021-00026-00001'}})
  })

  it('getTotalSelectedL4Count', () => {
    component.vm.updateSelectedItemMap({'FBB-60021-00026-00001': {itemName: 'item1', itemSku: 'FBB-60021-00026-00001', isSelected: true}})
    expect(component.vm.getTotalSelectedL4Count).toBe(1)
  })

  it('closeDialog with save', () => {
    component.vm.closeDialog(true)
    expect(component.vm.visibleModal).toBeFalsy()
    expect(component.emitted('updateSelectedItemMap')).toBeTruthy()
  })

  it('closeDialog', () => {
    component.vm.closeDialog()
    expect(component.vm.visibleModal).toBeFalsy()
    expect(component.emitted('close')).toBeTruthy()
  })

  it('getPaginatedData', () => {
    component.vm.getPaginatedData(1)
    expect(component.vm.childSkuListingParams.page).toEqual(0)
  })
  it('isAnyProductSelected', () => {
    expect(component.vm.isAnyProductSelected).toBeUndefined()
  })
  it('searchProduct', () => {
    expect(component.vm.searchProduct()).toBeUndefined()
  })
  it('isAnyProductSelected', () => {
    component.vm.selectedItemMap = {
      'FBB-60021-00026-00001': {
        isSelected: true
      }
    }
    expect(component.vm.isAnyProductSelected).toBeTruthy()
  })
})
