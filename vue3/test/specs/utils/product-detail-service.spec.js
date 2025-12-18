import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'

import { useCommonStore } from '@vue3/store/module/common-store'
import { flow1Store } from '@vue3/store/module/flow1-store'
import { flow2Store } from '@vue3/store/module/flow2-store'
import { productDetailStore } from '@vue3/store/module/product-detail-store'
import { createTestingPinia } from '@pinia/testing'

import validationObj from '@vue3/app-constants/validation-object'
import productDetailService from '@vue3/utils/RA-Utils/product-details-service.js'
import addNewProdMock from '@vue3/api-mock/add-new-product-mock'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'

import { setActivePinia, createPinia } from 'pinia'
setActivePinia(createPinia())
vi.mock('@vue3/api/flow1-api-service', () => {
  return {
    default: {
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
        success({
          body: {
            'success': false,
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
      })
    }
  }
})
productScoringRules.productScoringConsideredRules = JSON.parse(JSON.stringify(productScoringRules.globalProductScoringObj))
describe('productDetailService', () => {
  beforeEach(() => {
    shallowMount(productDetailService, {
      mocks: {
        preventDefault: () => false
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
  it('isCncMerchant', () => {
    const featureSwitch = useCommonStore()
    featureSwitch.featureSwitchData.multiPickupPointEnabled = true
    featureSwitch.businessPartner = {
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        merchantType: 'CC'
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: true
    }
    expect(productDetailService.isCncMerchant()).toBeTruthy()
  })
  it('getAttributeValue with product attribute values length empty', () => {
    expect(productDetailService.getAttributeValue({productAttributeValues: []})).toEqual('')
  })
  it('getAttributeValue with product attribute values length empty', () => {
    expect(productDetailService.getAttributeValue({attribute: {attributeType: 'DEFINING_ATTRIBUTE'},
      productAttributeValues: [{
        value: 'xl'
      }]})).toEqual('')
  })
  it('updateProductResponse for copy product', () => {
    flow1Store().mutateIsDuplicateProduct(true)
    const response = {
      'id': '8a648d92-85e7-47f8-912e-4f3c4c9d237b',
      'productCode': 'MTA-0433519',
      'name': 'dress',
      'length': 11.0,
      'width': 111.0,
      'weight': 111.0,
      'height': 111.0,
      'shippingWeight': 0.23,
      'description': 'PHA+ZHJlc3M8L3A+',
      'longDescription': 'PHA+ZHJlc3M8L3A+',
      'brand': 'Longview',
      'brandCode': 'BR-M036969-08411',
      'brandApprovalStatus': 'APPROVED',
      'uniqueSellingPoint': '<p>dress</p>',
      'uom': 'PC',
      'activated': false,
      'viewable': false,
      'productStory': null,
      'specificationDetail': '-',
      'url': '',
      'images': [{'id': 'b3b1c096-bf79-4ad9-9566-9db4e1445d2d',
        'locationPath': '/100/MTA-0892827/puma_apiautomation_full01.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': '12c190f1d975aa2543e92725e857811d',
        'active': true,
        'originalImage': false,
        'edited': false,
        'revised': false,
        'mainImages': true,
        'commonImage': true
      }, {
        'id': '23d16ec1-05ce-41f8-ab92-1c00abdefaf9',
        'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': null,
        'active': false,
        'mainImages': true,
        'commonImage': false
      }],
      'preOrder': {
        'isPreOrder': false,
        'preOrderType': null,
        'preOrderValue': null,
        'preOrderDate': null
      },
      'productType': 1,
      'promoSKU': false,
      'productItemResponses': [{
        'id': '09370188-2151-4883-a622-0cd33b1b4dc0',
        'generatedItemName': 'dress 12 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914691001',
        'skuCode': 'MTA-0410273-00002',
        'activated': false,
        'viewable': false,
        'hash': 'ffYFOZu7lBDg4anx9OhYi4tn4VwgYAkCdqYSJUmbEvY=',
        'images': [{
          'id': 'a83cd4d0-e3a9-4c1a-a3e3-4dd3160cceb7',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'variantCreation': true,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '12'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'variantCreation': true,
            'variantCreatingUI': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Multicolor'
        }],
        'dangerousGoodsLevel': 0
      }, {
        'id': '7162b115-eb6c-4682-af77-ce268f02e5dd',
        'generatedItemName': 'dress 10 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914665665',
        'skuCode': 'MTA-0410273-00001',
        'activated': false,
        'viewable': false,
        'hash': 'QfGx0AYYRGpAKNDWp3onTDfZVQ1XGrOUcITR0h07dyU=',
        'images': [{
          'id': 'f47bf716-7030-4b8c-994c-e65d4cc63312',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'variantCreation': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '10'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'variantCreation': true,
            'variantCreatingUI': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Multicolor'
        }],
        'dangerousGoodsLevel': 0
      }],
      'productAttributeResponses': [
        {
          'id': '3a2a3944-1aae-4160-9a18-3b9d813a91da',
          'attribute': {
            'id': '7d60a72f-27da-41cf-868a-816a7c09a006',
            'name': 'Aroma',
            'attributeCode': 'AR-0037110',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'TkUtMjAwMDM5NA==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Aroma descriptive',
            'descriptionEnglish': 'TkUtMjAwMDM5NA==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Aroma',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '613f34eb-b9cd-4c82-b674-252e7138f28b',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '2',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000030',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '987a8bd0-80b3-4b79-b915-9433af7155cd',
                'predefinedAllowedAttributeCode': 'WA-2000030-00005',
                'value': 'CHECK101',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000031',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '7f95ec53-2a03-4ead-8a4c-c5f28d6f768a',
          'attribute': {
            'id': '8587e4a0-fad6-49b4-a21d-1b88aa2d1a28',
            'name': 'Artist',
            'attributeCode': 'AR-0036954',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'skuValue': false,
            'allowedAttributeValues': null,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Artist',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'bdfd5bff-613c-4ff7-9ec3-7a3e52f3abc7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '23',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'bddcb55c-d4d6-4dd8-b348-ea53f38ef829',
          'attribute': {
            'id': '0aba67b9-4da8-40cd-b110-6adab8d39c0f',
            'name': 'Warna_Predefined_False',
            'attributeCode': 'WA-2000032',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna_Predefined_False',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'd0422ef1-9272-43d5-ab48-3fe74c4d21bd',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '131b72f8-a28f-4abd-a02e-58276e3c835a',
                'predefinedAllowedAttributeCode': 'WA-2000032-00001',
                'value': 'white',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '3d90f869-eb2c-4371-b1c6-9c21afb172dc',
          'attribute': {
            'id': 'c2224665-a2d6-4afc-a372-d7fdc816343b',
            'name': 'Ukuran',
            'attributeCode': 'UH-M000151',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Ukuran',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'c4018173-5d8e-4c01-838d-5aaa5368dd75',
              'allowedAttributeValue': {
                'id': '85d22b9f-f21a-4e8a-81cb-fc670d8a52e1',
                'allowedAttributeCode': 'UH-M000151-00004',
                'value': 'L',
                'sequence': 40
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            },
            {
              'id': '48a5fdd3-0e36-4091-b08c-cc23d36f2438',
              'allowedAttributeValue': {
                'id': 'd4404d40-8fc8-41e1-a29d-5baad1fd0a83',
                'allowedAttributeCode': 'UH-M000151-00003',
                'value': 'M',
                'sequence': 30
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1f0e0d94-fe0b-4b55-91f8-52f6f2b932ca',
          'attribute': {
            'id': 'cfad93be-0834-487b-ac35-7e37ab4ea1c3',
            'name': 'Warna',
            'attributeCode': 'WA-2000046',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '4f8718bb-46b2-4c4f-a597-32e7ccc43bde',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': 'red',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '5aeba49a-60dc-4a9e-9fd8-2d58562dd835',
          'attribute': {
            'id': 'd58fcc6b-a9c0-4488-a60d-43c759b8354c',
            'name': 'Warna',
            'attributeCode': 'WA-0036753',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'skuValue': true,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '67a3f2c7-eed4-4ece-bcbf-e1c68acf3b73',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '-',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1dbbddf8-52cf-43b8-aa14-fdd511d641fe',
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Brand',
          'sequence': null,
          'productAttributeValues': [
            {
              'id': '5d16de11-1925-497b-ad7f-0a1306cfe4f7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '17b830ca-6803-4be2-a46b-ca86150e0b7d',
                'predefinedAllowedAttributeCode': 'BRD-02106',
                'value': 'Damage Control',
                'sequence': null
              }
            }
          ],
          'ownByProductItem': false
        }
      ],
      'productCategoryResponses': [{
        'id': '168acd65-d0e7-428a-a00a-e9cb17bfcf44',
        'name': 'Long Dress',
        'categoryCode': '10510'
      }],
      'categories': ['Fashion Wanita', 'Dress', 'Long Dress'],
      'categoriesEnglish': ['Fashion Wanita ENGLISH', 'Sepatu English', 'Sepatu Kece English']
    }
    expect(productDetailService.updateProductResponse({body: {value: response}})).toBeUndefined()
  })
  it('updateProductResponse for flow2 product', () => {
    flow1Store().mutateIsDuplicateProduct(false)
    flow1Store().mutateIsExistingProduct(true)
    const response = {
      'id': '8a648d92-85e7-47f8-912e-4f3c4c9d237b',
      'productCode': 'MTA-0433519',
      'name': 'dress',
      'length': 11.0,
      'width': 111.0,
      'weight': 111.0,
      'height': 111.0,
      'shippingWeight': 0.23,
      'description': 'PHA+ZHJlc3M8L3A+',
      'longDescription': 'PHA+ZHJlc3M8L3A+',
      'brand': 'Longview',
      'brandCode': 'BR-M036969-08411',
      'brandApprovalStatus': 'APPROVED',
      'uniqueSellingPoint': '<p>dress</p>',
      'uom': 'PC',
      'activated': false,
      'viewable': false,
      'productStory': null,
      'specificationDetail': '-',
      'url': '',
      'images': [{'id': 'b3b1c096-bf79-4ad9-9566-9db4e1445d2d',
        'locationPath': '/100/MTA-0892827/puma_apiautomation_full01.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': '12c190f1d975aa2543e92725e857811d',
        'active': true,
        'originalImage': false,
        'edited': false,
        'revised': false,
        'mainImages': true,
        'commonImage': true
      }, {
        'id': '23d16ec1-05ce-41f8-ab92-1c00abdefaf9',
        'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': null,
        'active': false,
        'mainImages': true,
        'commonImage': false
      }],
      'preOrder': {
        'isPreOrder': false,
        'preOrderType': null,
        'preOrderValue': null,
        'preOrderDate': null
      },
      'productType': 1,
      'promoSKU': false,
      'productItemResponses': [{
        'id': '09370188-2151-4883-a622-0cd33b1b4dc0',
        'generatedItemName': 'dress 12 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914691001',
        'skuCode': 'MTA-0410273-00002',
        'activated': false,
        'viewable': false,
        'hash': 'ffYFOZu7lBDg4anx9OhYi4tn4VwgYAkCdqYSJUmbEvY=',
        'images': [{
          'id': 'a83cd4d0-e3a9-4c1a-a3e3-4dd3160cceb7',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'variantCreation': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '12'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true,
            'variantCreatingUI': true,
            'variantCreation': true
          },
          'value': 'Multicolor'
        }],
        'dangerousGoodsLevel': 0
      }, {
        'id': '7162b115-eb6c-4682-af77-ce268f02e5dd',
        'generatedItemName': 'dress 10 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914665665',
        'skuCode': 'MTA-0410273-00001',
        'activated': false,
        'viewable': false,
        'hash': 'QfGx0AYYRGpAKNDWp3onTDfZVQ1XGrOUcITR0h07dyU=',
        'images': [{
          'id': 'f47bf716-7030-4b8c-994c-e65d4cc63312',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'variantCreation': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '10'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'variantCreation': true,
            'variantCreatingUI': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Multicolor'
        }],
        'dangerousGoodsLevel': 0
      }],
      'productAttributeResponses': [
        {
          'id': '3a2a3944-1aae-4160-9a18-3b9d813a91da',
          'attribute': {
            'id': '7d60a72f-27da-41cf-868a-816a7c09a006',
            'name': 'Aroma',
            'attributeCode': 'AR-0037110',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'TkUtMjAwMDM5NA==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Aroma descriptive',
            'descriptionEnglish': 'TkUtMjAwMDM5NA==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Aroma',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '613f34eb-b9cd-4c82-b674-252e7138f28b',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '2',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000030',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '987a8bd0-80b3-4b79-b915-9433af7155cd',
                'predefinedAllowedAttributeCode': 'WA-2000030-00005',
                'value': 'CHECK101',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000031',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '7f95ec53-2a03-4ead-8a4c-c5f28d6f768a',
          'attribute': {
            'id': '8587e4a0-fad6-49b4-a21d-1b88aa2d1a28',
            'name': 'Artist',
            'attributeCode': 'AR-0036954',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'skuValue': false,
            'allowedAttributeValues': null,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Artist',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'bdfd5bff-613c-4ff7-9ec3-7a3e52f3abc7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '23',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'bddcb55c-d4d6-4dd8-b348-ea53f38ef829',
          'attribute': {
            'id': '0aba67b9-4da8-40cd-b110-6adab8d39c0f',
            'name': 'Warna_Predefined_False',
            'attributeCode': 'WA-2000032',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna_Predefined_False',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'd0422ef1-9272-43d5-ab48-3fe74c4d21bd',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '131b72f8-a28f-4abd-a02e-58276e3c835a',
                'predefinedAllowedAttributeCode': 'WA-2000032-00001',
                'value': 'white',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '3d90f869-eb2c-4371-b1c6-9c21afb172dc',
          'attribute': {
            'id': 'c2224665-a2d6-4afc-a372-d7fdc816343b',
            'name': 'Ukuran',
            'attributeCode': 'UH-M000151',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Ukuran',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'c4018173-5d8e-4c01-838d-5aaa5368dd75',
              'allowedAttributeValue': {
                'id': '85d22b9f-f21a-4e8a-81cb-fc670d8a52e1',
                'allowedAttributeCode': 'UH-M000151-00004',
                'value': 'L',
                'sequence': 40
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            },
            {
              'id': '48a5fdd3-0e36-4091-b08c-cc23d36f2438',
              'allowedAttributeValue': {
                'id': 'd4404d40-8fc8-41e1-a29d-5baad1fd0a83',
                'allowedAttributeCode': 'UH-M000151-00003',
                'value': 'M',
                'sequence': 30
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1f0e0d94-fe0b-4b55-91f8-52f6f2b932ca',
          'attribute': {
            'id': 'cfad93be-0834-487b-ac35-7e37ab4ea1c3',
            'name': 'Warna',
            'attributeCode': 'WA-2000046',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '4f8718bb-46b2-4c4f-a597-32e7ccc43bde',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': 'red',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '5aeba49a-60dc-4a9e-9fd8-2d58562dd835',
          'attribute': {
            'id': 'd58fcc6b-a9c0-4488-a60d-43c759b8354c',
            'name': 'Warna',
            'attributeCode': 'WA-0036753',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'skuValue': true,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '67a3f2c7-eed4-4ece-bcbf-e1c68acf3b73',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '-',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1dbbddf8-52cf-43b8-aa14-fdd511d641fe',
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Brand',
          'sequence': null,
          'productAttributeValues': [
            {
              'id': '5d16de11-1925-497b-ad7f-0a1306cfe4f7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '17b830ca-6803-4be2-a46b-ca86150e0b7d',
                'predefinedAllowedAttributeCode': 'BRD-02106',
                'value': 'Damage Control',
                'sequence': null
              }
            }
          ],
          'ownByProductItem': false
        }
      ],
      'productCategoryResponses': [{
        'id': '168acd65-d0e7-428a-a00a-e9cb17bfcf44',
        'name': 'Long Dress',
        'categoryCode': '10510'
      }],
      'categories': ['Fashion Wanita', 'Dress', 'Long Dress'],
      'categoriesEnglish': ['Fashion Wanita ENGLISH', 'Sepatu English', 'Sepatu Kece English']
    }
    expect(productDetailService.updateProductResponse({body: {value: response}})).toBeUndefined()
  })
  it('formVariantAttributesForCreation with predefined attribute for detail without warna', () => {
    flow1Store().mutateIsDuplicateProduct(false)
    flow1Store().mutateIsExistingProduct(false)
    const response = {
      'id': '8a648d92-85e7-47f8-912e-4f3c4c9d237b',
      'productCode': 'MTA-0433519',
      'name': 'dress',
      'length': 11.0,
      'width': 111.0,
      'weight': 111.0,
      'height': 111.0,
      'shippingWeight': 0.23,
      'description': 'PHA+ZHJlc3M8L3A+',
      'longDescription': 'PHA+ZHJlc3M8L3A+',
      'brand': 'Longview',
      'brandCode': 'BR-M036969-08411',
      'brandApprovalStatus': 'APPROVED',
      'uniqueSellingPoint': '<p>dress</p>',
      'uom': 'PC',
      'activated': false,
      'viewable': false,
      'productStory': null,
      'specificationDetail': '-',
      'url': '',
      'images': [{'id': 'b3b1c096-bf79-4ad9-9566-9db4e1445d2d',
        'locationPath': '/100/MTA-0892827/puma_apiautomation_full01.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': '12c190f1d975aa2543e92725e857811d',
        'active': true,
        'originalImage': false,
        'edited': false,
        'revised': false,
        'mainImages': true,
        'commonImage': true
      }, {
        'id': '23d16ec1-05ce-41f8-ab92-1c00abdefaf9',
        'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': null,
        'active': false,
        'mainImages': true,
        'commonImage': false
      }],
      'preOrder': {
        'isPreOrder': false,
        'preOrderType': null,
        'preOrderValue': null,
        'preOrderDate': null
      },
      'productType': 1,
      'promoSKU': false,
      'productItemResponses': [{
        'id': '09370188-2151-4883-a622-0cd33b1b4dc0',
        'generatedItemName': 'dress 12 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914691001',
        'skuCode': 'MTA-0410273-00002',
        'activated': false,
        'viewable': false,
        'hash': 'ffYFOZu7lBDg4anx9OhYi4tn4VwgYAkCdqYSJUmbEvY=',
        'images': [{
          'id': 'a83cd4d0-e3a9-4c1a-a3e3-4dd3160cceb7',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'variantCreation': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '12'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true,
            'variantCreatingUI': true,
            'variantCreation': true
          },
          'value': 'Multicolor'
        }],
        'dangerousGoodsLevel': 0
      }, {
        'id': '7162b115-eb6c-4682-af77-ce268f02e5dd',
        'generatedItemName': 'dress 10 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914665665',
        'skuCode': 'MTA-0410273-00001',
        'activated': false,
        'viewable': false,
        'hash': 'QfGx0AYYRGpAKNDWp3onTDfZVQ1XGrOUcITR0h07dyU=',
        'images': [{
          'id': 'f47bf716-7030-4b8c-994c-e65d4cc63312',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'variantCreation': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '10'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'variantCreation': true,
            'variantCreatingUI': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Multicolor'
        }],
        'dangerousGoodsLevel': 0
      }],
      'productAttributeResponses': [
        {
          'id': '3a2a3944-1aae-4160-9a18-3b9d813a91da',
          'attribute': {
            'id': '7d60a72f-27da-41cf-868a-816a7c09a006',
            'name': 'Aroma',
            'attributeCode': 'AR-0037110',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'TkUtMjAwMDM5NA==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Aroma descriptive',
            'descriptionEnglish': 'TkUtMjAwMDM5NA==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Aroma',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '613f34eb-b9cd-4c82-b674-252e7138f28b',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '2',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000030',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '987a8bd0-80b3-4b79-b915-9433af7155cd',
                'predefinedAllowedAttributeCode': 'WA-2000030-00005',
                'value': 'CHECK101',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000031',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '7f95ec53-2a03-4ead-8a4c-c5f28d6f768a',
          'attribute': {
            'id': '8587e4a0-fad6-49b4-a21d-1b88aa2d1a28',
            'name': 'Artist',
            'attributeCode': 'AR-0036954',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'skuValue': false,
            'allowedAttributeValues': null,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Artist',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'bdfd5bff-613c-4ff7-9ec3-7a3e52f3abc7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '23',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'bddcb55c-d4d6-4dd8-b348-ea53f38ef829',
          'attribute': {
            'id': '0aba67b9-4da8-40cd-b110-6adab8d39c0f',
            'name': 'Warna_Predefined_False',
            'attributeCode': 'WA-2000032',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna_Predefined_False',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'd0422ef1-9272-43d5-ab48-3fe74c4d21bd',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '131b72f8-a28f-4abd-a02e-58276e3c835a',
                'predefinedAllowedAttributeCode': 'WA-2000032-00001',
                'value': 'white',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '3d90f869-eb2c-4371-b1c6-9c21afb172dc',
          'attribute': {
            'id': 'c2224665-a2d6-4afc-a372-d7fdc816343b',
            'name': 'Ukuran',
            'attributeCode': 'UH-M000151',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Ukuran',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'c4018173-5d8e-4c01-838d-5aaa5368dd75',
              'allowedAttributeValue': {
                'id': '85d22b9f-f21a-4e8a-81cb-fc670d8a52e1',
                'allowedAttributeCode': 'UH-M000151-00004',
                'value': 'L',
                'sequence': 40
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            },
            {
              'id': '48a5fdd3-0e36-4091-b08c-cc23d36f2438',
              'allowedAttributeValue': {
                'id': 'd4404d40-8fc8-41e1-a29d-5baad1fd0a83',
                'allowedAttributeCode': 'UH-M000151-00003',
                'value': 'M',
                'sequence': 30
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1f0e0d94-fe0b-4b55-91f8-52f6f2b932ca',
          'attribute': {
            'id': 'cfad93be-0834-487b-ac35-7e37ab4ea1c3',
            'name': 'Ukran',
            'attributeCode': 'WA-2000046',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Ukran',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '4f8718bb-46b2-4c4f-a597-32e7ccc43bde',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': 'red',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '5aeba49a-60dc-4a9e-9fd8-2d58562dd835',
          'attribute': {
            'id': 'd58fcc6b-a9c0-4488-a60d-43c759b8354c',
            'name': 'Ukran',
            'attributeCode': 'WA-0036753',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'skuValue': true,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Ukran',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '67a3f2c7-eed4-4ece-bcbf-e1c68acf3b73',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '-',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1dbbddf8-52cf-43b8-aa14-fdd511d641fe',
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Brand',
          'sequence': null,
          'productAttributeValues': [
            {
              'id': '5d16de11-1925-497b-ad7f-0a1306cfe4f7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '17b830ca-6803-4be2-a46b-ca86150e0b7d',
                'predefinedAllowedAttributeCode': 'BRD-02106',
                'value': 'Damage Control',
                'sequence': null
              }
            }
          ],
          'ownByProductItem': false
        }
      ],
      'productCategoryResponses': [{
        'id': '168acd65-d0e7-428a-a00a-e9cb17bfcf44',
        'name': 'Long Dress',
        'categoryCode': '10510'
      }],
      'categories': ['Fashion Wanita', 'Dress', 'Long Dress'],
      'categoriesEnglish': ['Fashion Wanita ENGLISH', 'Sepatu English', 'Sepatu Kece English']
    }
    expect(productDetailService.updateProductResponse({body: {value: response}})).toBeUndefined()
    productDetailService.formVariantAttributesForCreation([{nameEnglish: 'some different', attributeType: 'PREDEFINED_ATTRIBUTE', variantCreation: false}])
    expect(validationObj.productItems).toEqual([])
  })
  it('formVariantAttributesForCreation with predefined attribute for detail without warna', () => {
    flow1Store().mutateIsDuplicateProduct(false)
    flow1Store().mutateIsExistingProduct(false)
    const response = {
      'id': '8a648d92-85e7-47f8-912e-4f3c4c9d237b',
      'productCode': 'MTA-0433519',
      'name': 'dress',
      'length': 11.0,
      'width': 111.0,
      'weight': 111.0,
      'height': 111.0,
      'shippingWeight': 0.23,
      'description': 'PHA+ZHJlc3M8L3A+',
      'longDescription': 'PHA+ZHJlc3M8L3A+',
      'brand': 'Longview',
      'brandCode': 'BR-M036969-08411',
      'brandApprovalStatus': 'APPROVED',
      'uniqueSellingPoint': '<p>dress</p>',
      'uom': 'PC',
      'activated': false,
      'viewable': false,
      'productStory': null,
      'specificationDetail': '-',
      'url': '',
      'images': [{'id': 'b3b1c096-bf79-4ad9-9566-9db4e1445d2d',
        'locationPath': '/100/MTA-0892827/puma_apiautomation_full01.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': '12c190f1d975aa2543e92725e857811d',
        'active': true,
        'originalImage': false,
        'edited': false,
        'revised': false,
        'mainImages': true,
        'commonImage': true
      }, {
        'id': '23d16ec1-05ce-41f8-ab92-1c00abdefaf9',
        'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': null,
        'active': false,
        'mainImages': true,
        'commonImage': false
      }],
      'preOrder': {
        'isPreOrder': false,
        'preOrderType': null,
        'preOrderValue': null,
        'preOrderDate': null
      },
      'productType': 1,
      'promoSKU': false,
      'productItemResponses': [{
        'id': '09370188-2151-4883-a622-0cd33b1b4dc0',
        'generatedItemName': 'dress 12 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914691001',
        'skuCode': 'MTA-0410273-00002',
        'activated': false,
        'viewable': false,
        'hash': 'ffYFOZu7lBDg4anx9OhYi4tn4VwgYAkCdqYSJUmbEvY=',
        'images': [{
          'id': 'a83cd4d0-e3a9-4c1a-a3e3-4dd3160cceb7',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'variantCreation': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '12'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true,
            'variantCreatingUI': true,
            'variantCreation': true
          },
          'value': 'Multicolor'
        }],
        'dangerousGoodsLevel': 0
      }, {
        'id': '7162b115-eb6c-4682-af77-ce268f02e5dd',
        'generatedItemName': 'dress 10 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914665665',
        'skuCode': 'MTA-0410273-00001',
        'activated': false,
        'viewable': false,
        'hash': 'QfGx0AYYRGpAKNDWp3onTDfZVQ1XGrOUcITR0h07dyU=',
        'images': [{
          'id': 'f47bf716-7030-4b8c-994c-e65d4cc63312',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'variantCreation': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '10'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'variantCreation': true,
            'variantCreatingUI': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Multicolor'
        }],
        'dangerousGoodsLevel': 0
      }],
      'productAttributeResponses': [
        {
          'id': '3a2a3944-1aae-4160-9a18-3b9d813a91da',
          'attribute': {
            'id': '7d60a72f-27da-41cf-868a-816a7c09a006',
            'name': 'Aroma',
            'attributeCode': 'AR-0037110',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'TkUtMjAwMDM5NA==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Aroma descriptive',
            'descriptionEnglish': 'TkUtMjAwMDM5NA==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Aroma',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '613f34eb-b9cd-4c82-b674-252e7138f28b',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '2',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000030',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '987a8bd0-80b3-4b79-b915-9433af7155cd',
                'predefinedAllowedAttributeCode': 'WA-2000030-00005',
                'value': 'CHECK101',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000031',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '7f95ec53-2a03-4ead-8a4c-c5f28d6f768a',
          'attribute': {
            'id': '8587e4a0-fad6-49b4-a21d-1b88aa2d1a28',
            'name': 'Artist',
            'attributeCode': 'AR-0036954',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'skuValue': false,
            'allowedAttributeValues': null,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Artist',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'bdfd5bff-613c-4ff7-9ec3-7a3e52f3abc7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '23',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'bddcb55c-d4d6-4dd8-b348-ea53f38ef829',
          'attribute': {
            'id': '0aba67b9-4da8-40cd-b110-6adab8d39c0f',
            'name': 'Warna_Predefined_False',
            'attributeCode': 'WA-2000032',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna_Predefined_False',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'd0422ef1-9272-43d5-ab48-3fe74c4d21bd',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '131b72f8-a28f-4abd-a02e-58276e3c835a',
                'predefinedAllowedAttributeCode': 'WA-2000032-00001',
                'value': 'white',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '3d90f869-eb2c-4371-b1c6-9c21afb172dc',
          'attribute': {
            'id': 'c2224665-a2d6-4afc-a372-d7fdc816343b',
            'name': 'Ukuran',
            'attributeCode': 'UH-M000151',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Ukuran',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'c4018173-5d8e-4c01-838d-5aaa5368dd75',
              'allowedAttributeValue': {
                'id': '85d22b9f-f21a-4e8a-81cb-fc670d8a52e1',
                'allowedAttributeCode': 'UH-M000151-00004',
                'value': 'L',
                'sequence': 40
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            },
            {
              'id': '48a5fdd3-0e36-4091-b08c-cc23d36f2438',
              'allowedAttributeValue': {
                'id': 'd4404d40-8fc8-41e1-a29d-5baad1fd0a83',
                'allowedAttributeCode': 'UH-M000151-00003',
                'value': 'M',
                'sequence': 30
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1f0e0d94-fe0b-4b55-91f8-52f6f2b932ca',
          'attribute': {
            'id': 'cfad93be-0834-487b-ac35-7e37ab4ea1c3',
            'name': 'Warna',
            'attributeCode': 'WA-2000046',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '4f8718bb-46b2-4c4f-a597-32e7ccc43bde',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': 'red',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '5aeba49a-60dc-4a9e-9fd8-2d58562dd835',
          'attribute': {
            'id': 'd58fcc6b-a9c0-4488-a60d-43c759b8354c',
            'name': 'Warna',
            'attributeCode': 'WA-0036753',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'skuValue': true,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '67a3f2c7-eed4-4ece-bcbf-e1c68acf3b73',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '-',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1dbbddf8-52cf-43b8-aa14-fdd511d641fe',
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Brand',
          'sequence': null,
          'productAttributeValues': [
            {
              'id': '5d16de11-1925-497b-ad7f-0a1306cfe4f7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '17b830ca-6803-4be2-a46b-ca86150e0b7d',
                'predefinedAllowedAttributeCode': 'BRD-02106',
                'value': 'Damage Control',
                'sequence': null
              }
            }
          ],
          'ownByProductItem': false
        }
      ],
      'productCategoryResponses': [{
        'id': '168acd65-d0e7-428a-a00a-e9cb17bfcf44',
        'name': 'Long Dress',
        'categoryCode': '10510'
      }],
      'categories': ['Fashion Wanita', 'Dress', 'Long Dress'],
      'categoriesEnglish': ['Fashion Wanita ENGLISH', 'Sepatu English', 'Sepatu Kece English']
    }
    expect(productDetailService.updateProductResponse({body: {value: response}})).toBeUndefined()
    productDetailService.formVariantAttributesForCreation([{nameEnglish: 'some different', attributeType: 'PREDEFINED_ATTRIBUTE', variantCreation: false}])
    expect(validationObj.productItems).toEqual([])
  })

  it('formVariantAttributesForCreation with DESCRIPTIVE_ATTRIBUTE for detail without warna', () => {
    flow1Store().mutateIsDuplicateProduct(false)
    flow1Store().mutateIsExistingProduct(false)
    const response = {
      'id': '8a648d92-85e7-47f8-912e-4f3c4c9d237b',
      'productCode': 'MTA-0433519',
      'name': 'dress',
      'length': 11.0,
      'width': 111.0,
      'weight': 111.0,
      'height': 111.0,
      'shippingWeight': 0.23,
      'description': 'PHA+ZHJlc3M8L3A+',
      'longDescription': 'PHA+ZHJlc3M8L3A+',
      'brand': 'Longview',
      'brandCode': 'BR-M036969-08411',
      'brandApprovalStatus': 'APPROVED',
      'uniqueSellingPoint': '<p>dress</p>',
      'uom': 'PC',
      'activated': false,
      'viewable': false,
      'productStory': null,
      'specificationDetail': '-',
      'url': '',
      'images': [{'id': 'b3b1c096-bf79-4ad9-9566-9db4e1445d2d',
        'locationPath': '/100/MTA-0892827/puma_apiautomation_full013.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': '12c190f1d975aa2543e92725e857811d',
        'active': true,
        'originalImage': false,
        'edited': false,
        'revised': false,
        'mainImages': true,
        'commonImage': true
      }, {
        'id': '23d16ec1-05ce-41f8-ab92-1c00abdefaf9',
        'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': null,
        'active': false,
        'mainImages': true,
        'commonImage': false
      }],
      'preOrder': {
        'isPreOrder': false,
        'preOrderType': null,
        'preOrderValue': null,
        'preOrderDate': null
      },
      'productType': 1,
      'promoSKU': false,
      'productItemResponses': [{
        'id': '09370188-2151-4883-a622-0cd33b1b4dc0',
        'generatedItemName': 'dress 12 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914691001',
        'skuCode': 'MTA-0410273-00002',
        'activated': false,
        'viewable': false,
        'hash': 'ffYFOZu7lBDg4anx9OhYi4tn4VwgYAkCdqYSJUmbEvY=',
        'images': [{
          'id': 'a83cd4d0-e3a9-4c1a-a3e3-4dd3160cceb7',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'variantCreation': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '12'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'variantCreation': true,
            'variantCreatingUI': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Multicolor'
        }],
        'dangerousGoodsLevel': 0
      }, {
        'id': '7162b115-eb6c-4682-af77-ce268f02e5dd',
        'generatedItemName': 'dress 10 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914665665',
        'skuCode': 'MTA-0410273-00001',
        'activated': false,
        'viewable': false,
        'hash': 'QfGx0AYYRGpAKNDWp3onTDfZVQ1XGrOUcITR0h07dyU=',
        'images': [{
          'id': 'f47bf716-7030-4b8c-994c-e65d4cc63312',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'variantCreation': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '10'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'variantCreation': true,
            'variantCreatingUI': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Multicolor'
        }],
        'dangerousGoodsLevel': 0
      }],
      'productAttributeResponses': [
        {
          'id': '3a2a3944-1aae-4160-9a18-3b9d813a91da',
          'attribute': {
            'id': '7d60a72f-27da-41cf-868a-816a7c09a006',
            'name': 'Warna',
            'attributeCode': 'AR-0037110',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'TkUtMjAwMDM5NA==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'TkUtMjAwMDM5NA==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '613f34eb-b9cd-4c82-b674-252e7138f28b',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': 'red',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        }
      ],
      'productCategoryResponses': [{
        'id': '168acd65-d0e7-428a-a00a-e9cb17bfcf44',
        'name': 'Long Dress',
        'categoryCode': '10510'
      }],
      'categories': ['Fashion Wanita', 'Dress', 'Long Dress'],
      'categoriesEnglish': ['Fashion Wanita ENGLISH', 'Sepatu English', 'Sepatu Kece English']
    }
    productDetailService.formVariantAttributesForCreation([{nameEnglish: 'some different', attributeType: 'DESCRIPTIVE_ATTRIBUTE', variantCreation: true, mandatory: true}])
    expect(validationObj.productItems).toEqual([])
  })
  it('formVariantAttributesForCreation with DESCRIPTIVE_ATTRIBUTE for detail without warna with mandatory false', () => {
    flow1Store().mutateIsDuplicateProduct(false)
    flow1Store().mutateIsExistingProduct(false)
    productDetailService.formVariantAttributesForCreation([{nameEnglish: 'some different', attributeType: 'DESCRIPTIVE_ATTRIBUTE', variantCreation: true, mandatory: false}])
    expect(validationObj.productItems).toEqual([])
  })
  it('formVariantAttributesForCreation without attributes', () => {
    flow1Store().mutateIsDuplicateProduct(false)
    flow1Store().mutateIsExistingProduct(false)
    productDetailService.formVariantAttributesForCreation([])
    expect(validationObj.productItems).toEqual([])
  })
  it('updateProductResponse without defining attributes', () => {
    flow1Store().mutateIsDuplicateProduct(true)
    const response = {
      'id': '8a648d92-85e7-47f8-912e-4f3c4c9d237b',
      'productCode': 'MTA-0433519',
      'name': 'dress',
      'length': 11.0,
      'width': 111.0,
      'weight': 111.0,
      'height': 111.0,
      'shippingWeight': 0.23,
      'description': 'PHA+ZHJlc3M8L3A+',
      'longDescription': 'PHA+ZHJlc3M8L3A+',
      'brand': 'Longview',
      'brandCode': 'BR-M036969-08411',
      'brandApprovalStatus': 'APPROVED',
      'uniqueSellingPoint': '<p>dress</p>',
      'uom': 'PC',
      'activated': false,
      'viewable': false,
      'productStory': null,
      'specificationDetail': '-',
      'url': '',
      'images': [{'id': 'b3b1c096-bf79-4ad9-9566-9db4e1445d2d',
        'locationPath': '/100/MTA-0892827/puma_apiautomation_full013.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': '12c190f1d975aa2543e92725e857811d',
        'active': true,
        'originalImage': false,
        'edited': false,
        'revised': false,
        'mainImages': true,
        'commonImage': true
      }, {
        'id': '23d16ec1-05ce-41f8-ab92-1c00abdefaf9',
        'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': null,
        'active': false,
        'mainImages': true,
        'commonImage': false
      }],
      'preOrder': {
        'isPreOrder': false,
        'preOrderType': null,
        'preOrderValue': null,
        'preOrderDate': null
      },
      'productType': 1,
      'promoSKU': false,
      'productItemResponses': [{
        'id': '09370188-2151-4883-a622-0cd33b1b4dc0',
        'generatedItemName': 'dress 12 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914691001',
        'skuCode': 'MTA-0410273-00002',
        'activated': false,
        'viewable': false,
        'hash': 'ffYFOZu7lBDg4anx9OhYi4tn4VwgYAkCdqYSJUmbEvY=',
        'images': [{
          'id': 'a83cd4d0-e3a9-4c1a-a3e3-4dd3160cceb7',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'variantCreation': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '12'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'variantCreation': true,
            'variantCreatingUI': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Multicolor'
        }],
        'dangerousGoodsLevel': 0
      }, {
        'id': '7162b115-eb6c-4682-af77-ce268f02e5dd',
        'generatedItemName': 'dress 10 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914665665',
        'skuCode': 'MTA-0410273-00001',
        'activated': false,
        'viewable': false,
        'hash': 'QfGx0AYYRGpAKNDWp3onTDfZVQ1XGrOUcITR0h07dyU=',
        'images': [{
          'id': 'f47bf716-7030-4b8c-994c-e65d4cc63312',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'variantCreation': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '10'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'variantCreation': true,
            'variantCreatingUI': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Multicolor'
        }],
        'dangerousGoodsLevel': 0
      }],
      'productAttributeResponses': [
        {
          'id': '3a2a3944-1aae-4160-9a18-3b9d813a91da',
          'attribute': {
            'id': '7d60a72f-27da-41cf-868a-816a7c09a006',
            'name': 'Aroma',
            'attributeCode': 'AR-0037110',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'TkUtMjAwMDM5NA==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Aroma descriptive',
            'descriptionEnglish': 'TkUtMjAwMDM5NA==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Aroma',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '613f34eb-b9cd-4c82-b674-252e7138f28b',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '2',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        }
      ],
      'productCategoryResponses': [{
        'id': '168acd65-d0e7-428a-a00a-e9cb17bfcf44',
        'name': 'Long Dress',
        'categoryCode': '10510'
      }],
      'categories': ['Fashion Wanita', 'Dress', 'Long Dress'],
      'categoriesEnglish': ['Fashion Wanita ENGLISH', 'Sepatu English', 'Sepatu Kece English']
    }
    expect(productDetailService.updateProductResponse({body: {value: response}})).toBeUndefined()
  })
  it('updateProductResponse without defining attributes', () => {
    const flow1Stores = flow1Store()
    const response = {
      'id': '8a648d92-85e7-47f8-912e-4f3c4c9d237b',
      'productCode': 'MTA-0433519',
      'productName': 'dress',
      'length': 11.0,
      'width': 111.0,
      'weight': 111.0,
      'height': 111.0,
      'shippingWeight': 0.23,
      'description': 'PHA+ZHJlc3M8L3A+',
      'longDescription': 'PHA+ZHJlc3M8L3A+',
      'brand': 'Longview',
      'brandCode': 'BR-M036969-08411',
      'brandApprovalStatus': 'APPROVED',
      'uniqueSellingPoint': '<p>dress</p>',
      'uom': 'PC',
      'activated': false,
      'viewable': false,
      'productStory': null,
      'specificationDetail': '-',
      'url': '',
      'images': [{'id': 'b3b1c096-bf79-4ad9-9566-9db4e1445d2d',
        'locationPath': '/100/MTA-0892827/puma_apiautomation_full013.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': '12c190f1d975aa2543e92725e857811d',
        'active': true,
        'originalImage': false,
        'edited': false,
        'revised': false,
        'mainImages': true,
        'commonImage': true
      }, {
        'id': '23d16ec1-05ce-41f8-ab92-1c00abdefaf9',
        'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': null,
        'active': false,
        'mainImages': true,
        'commonImage': false
      }],
      'preOrder': {
        'isPreOrder': false,
        'preOrderType': null,
        'preOrderValue': null,
        'preOrderDate': null
      },
      'productType': 1,
      'promoSKU': false,
      'productItemResponses': [{
        'id': '09370188-2151-4883-a622-0cd33b1b4dc0',
        'generatedItemName': 'dress 12 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914691001',
        'skuCode': 'MTA-0410273-00002',
        'activated': false,
        'viewable': false,
        'hash': 'ffYFOZu7lBDg4anx9OhYi4tn4VwgYAkCdqYSJUmbEvY=',
        'images': [{
          'id': 'a83cd4d0-e3a9-4c1a-a3e3-4dd3160cceb7',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'variantCreation': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '12'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'variantCreation': true,
            'variantCreatingUI': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Multicolor'
        }],
        'dangerousGoodsLevel': 0
      }, {
        'id': '7162b115-eb6c-4682-af77-ce268f02e5dd',
        'generatedItemName': 'dress 10 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914665665',
        'skuCode': 'MTA-0410273-00001',
        'activated': false,
        'viewable': false,
        'hash': 'QfGx0AYYRGpAKNDWp3onTDfZVQ1XGrOUcITR0h07dyU=',
        'images': [{
          'id': 'f47bf716-7030-4b8c-994c-e65d4cc63312',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'variantCreation': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '10'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'variantCreation': true,
            'variantCreatingUI': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Multicolor'
        }],
        'dangerousGoodsLevel': 0
      }],
      'productAttributeResponses': null,
      'productCategoryResponses': [{
        'id': '168acd65-d0e7-428a-a00a-e9cb17bfcf44',
        'name': 'Long Dress',
        'categoryCode': '10510'
      }],
      'categories': ['Fashion Wanita', 'Dress', 'Long Dress'],
      'categoriesEnglish': ['Fashion Wanita ENGLISH', 'Sepatu English', 'Sepatu Kece English']
    }
    flow1Stores.isDuplicateProduct = true
    expect(productDetailService.updateProductResponse({body: {value: response}})).toBeUndefined()
  })
  it('formVariantAttributesForCreation with predefined attribute for flow2', () => {
    productDetailService.productResponse = {
      productAttributeResponses: [{
        attribute: {
          attributeType: 'PREDEFINED_ATTRIBUTE',
          variantCreation: false
        }
      }]
    }
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = true
    flow1Stores.createNewProduct.isExistingProduct = true
    productDetailService.formVariantAttributesForCreation([{nameEnglish: 'some different', attributeType: 'PREDEFINED_ATTRIBUTE', variantCreation: false}])
    expect(validationObj.productItems).toEqual([{'Images': [], 'attributesMap': {}, 'attributesValueTypeMap': {}, 'checkIsVariantChanged': null, 'contentChanged': false, 'dangerousGoodsLevel': 0, 'gdnProductItemSku': '', 'generatedItemName': '', 'id': null, 'markDefaultAddress': false, 'sellerSku': {value: '', isValid: true, existingItemSku: null, error: ''}, 'oldVariantName': '', 'pickupPoints': [{'b2bBuyable': false, 'b2bDisplay': false, 'b2bManaged': false, 'b2bPrice': {'en': 0, 'error': '', 'in': 0, 'isValid': true, 'value': 0}, 'buyable': false, 'cncActive': false, 'discount': 0, 'display': false, 'distribution': false, 'fbbActivated': false, 'id': '', 'minimumStock': 0, 'normalPrice': {'en': 0, 'error': '', 'in': 0, 'isValid': true, 'value': 0}, 'pickupPointId': '', 'pickupPointName': '', 'price': 0, 'salePrice': 0, 'sellingPrice': {'en': 0, 'error': '', 'in': 0, 'isValid': true, 'value': 0}, 'stock': {'isValid': true, 'value': 0}, 'preOrderQuota': { 'initial': 0,'isValid': true,'oldPending': 0,'pending': 0 },'wholesaleObj': [], 'wholesalePriceActivated': false}], 'productItemHashCode': '', 'productItemId': '', 'productType': 1, 'showWholesaleDiscountError': {'closed': false, 'show': false}, 'upcCode': {'isExistsWithinSeller': false, 'isReused': false, 'isValid': true, 'value': ''}}])
  })
  it('formVariantAttributesForCreation with predefined attribute for flow2', () => {
    productDetailService.productResponse = {
      productAttributeResponses: [{
        attribute: {
          attributeType: 'PREDEFINED_ATTRIBUTE',
          variantCreation: false
        }
      }]
    }
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = false
    flow1Stores.createNewProduct.isExistingProduct = true
    productDetailService.formVariantAttributesForCreation([{nameEnglish: 'some different', attributeType: 'PREDEFINED_ATTRIBUTE', variantCreation: false}])
    expect(validationObj.productItems).toEqual([{'Images': [], 'attributesMap': {}, 'attributesValueTypeMap': {}, 'attributesValueTypeMap': {}, 'checkIsVariantChanged': null, 'contentChanged': false, 'dangerousGoodsLevel': 0, 'gdnProductItemSku': '', 'generatedItemName': '', 'id': null, 'markDefaultAddress': false, 'sellerSku': {value: '', isValid: true, existingItemSku: null, error: '', existingItemSku: null}, 'oldVariantName': '', 'pickupPoints': [{'b2bBuyable': false, 'b2bDisplay': false, 'b2bManaged': false, 'b2bPrice': {'en': 0, 'error': '', 'in': 0, 'isValid': true, 'value': 0}, 'buyable': false, 'cncActive': false, 'discount': 0, 'display': false, 'distribution': false, 'fbbActivated': false, 'id': '', 'minimumStock': 0, 'normalPrice': {'en': 0, 'error': '', 'in': 0, 'isValid': true, 'value': 0}, 'pickupPointId': '', 'pickupPointName': '', 'price': 0, 'salePrice': 0, 'sellingPrice': {'en': 0, 'error': '', 'in': 0, 'isValid': true, 'value': 0}, 'stock': {'isValid': true, 'value': 0}, 'preOrderQuota': { 'initial': 0,'isValid': true,'oldPending': 0,'pending': 0 }, 'wholesaleObj': [], 'wholesalePriceActivated': false}], 'productItemHashCode': '', 'productItemId': '', 'productType': 1, 'showWholesaleDiscountError': {'closed': false, 'show': false}, 'upcCode': { 'isExistsWithinSeller': false, 'isReused': false, 'isValid': true, 'value': ''}}])
  })
  it('formVariantAttributesForCreation with predefined attribute for detail', () => {
    productDetailService.productResponse = {
      productAttributeResponses: [{
        attribute: {
          attributeType: 'PREDEFINED_ATTRIBUTE',
          variantCreation: false
        }
      }]
    }
    flow1Store().mutateIsDuplicateProduct(false)
    flow1Store().mutateIsExistingProduct(false)
    productDetailService.formVariantAttributesForCreation([{nameEnglish: 'some different', attributeType: 'PREDEFINED_ATTRIBUTE', variantCreation: false}])
    expect(validationObj.productItems).toEqual([])
  })
  it('updatePPDataForFlow2AndCopy', () => {
    validationObj.pickupPointIds = []
    validationObj.productItems = [{
      generatedItemName: 'apple'
    }]
    const flow1Stores = flow1Store()
    const productDetailStores = productDetailStore()
    flow1Stores.createNewProduct.productItemAttributes = [{name: 'Family Colour', attributeType: 'PREDEFINED_ATTRIBUTE', attributeCode: 'ATT_101'}, {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'AB-1234'}]
    productDetailStores.itemSkuDetail = {attributes: [
      {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'ABC-1234',mandatory: true, values: ['abc']},
      {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'ABC-1234',mandatory: true, values: ['abc12']},
      {attributeType: 'PREDEFINED_ATTRIBUTE', attributeCode: 'ABC-1234',mandatory: true, values: ['abc12']},
      {attributeType: 'DESCRIPTIVE_ATTRIBUTE',variantCreation: true, attributeCode: 'ABC-1234', values: ['abc']}]} 
      flow1Stores.getProductConfig({configuration: {}, success: vi.fn(), vm: this})
    productDetailService.updatePPDataForFlow2AndCopy({productCategoryResponses: [{categoryCode: 'CA-1234'}]})
    expect(validationObj.productItems[0]).toEqual({'generatedItemName': 'apple', 'pickupPoints': [{'b2bBuyable': false, 'b2bDisplay': false, 'b2bManaged': false, 'b2bPrice': {'en': 0, 'error': '', 'in': 0, 'isValid': true, 'value': 0}, 'buyable': false, 'cncActive': false, 'discount': 0, 'display': false, 'distribution': false, 'fbbActivated': false, 'id': '', 'minimumStock': 0, 'normalPrice': {'en': 0, 'error': '', 'in': 0, 'isValid': true, 'value': 0}, 'pickupPointId': '', 'pickupPointName': '', 'price': 0, 'salePrice': 0, 'sellingPrice': {'en': 0, 'error': '', 'in': 0, 'isValid': true, 'value': 0}, 'stock': {'isValid': true, 'value': 0}, 'preOrderQuota': { 'initial': 0,'isValid': true,'oldPending': 0,'pending': 0 }, 'wholesaleObj': [], 'wholesalePriceActivated': false}]})
  })
  it('addValuesToDefiningAttr', () => {
    const defAttr = {
      'WA-1234': {
        attributeCode: 'WA-1234',
        values: ['red']
      },
      'RA-12345': {
        attributeCode: 'RA-1234',
        values: ['some random word']
      }
    }
    const productDefAttr = [{
      attribute: {
        attributeCode: 'WA-1234',
        attributeType: 'DEFINING_ATTRIBUTE'
      },
      productAttributeValues: [{
        allowedAttributeValue: {
          value: 'red'
        }
      }]
    }, {
      attribute: {
        attributeCode: 'RA-1234',
        attributeType: 'DESCRIPTIVE_ATTRIBUTE'
      },
      productAttributeValues: [{
        allowedAttributeValue: {
          descriptiveAttributeValue: 'some random word'
        }
      }]
    }]
    expect(productDetailService.addValuesToDefiningAttr(defAttr, productDefAttr, 'values', 'attributeCode', false)).toEqual({'RA-12345': {'attributeCode': 'RA-1234', 'values': ['some random word', undefined]}, 'WA-1234': {'attributeCode': 'WA-1234', 'values': ['red', 'red']}})
  })
  it('addValuesToDefiningAttr for mandatory def attr', () => {
    const defAttr = {
      'WA-1234': {
        attributeCode: 'WA-1234',
        values: ['red']
      },
      'RA-12345': {
        attributeCode: 'RA-1234',
        values: ['some random word']
      }
    }
    const productDefAttr = [{
      attribute: {
        attributeCode: 'WA-1234',
        attributeType: 'DEFINING_ATTRIBUTE'
      },
      productAttributeValues: [{
        allowedAttributeValue: {
          value: 'red'
        }
      }]
    }, {
      attribute: {
        attributeCode: 'RA-1234',
        attributeType: 'PREDEFINED_ATTRIBUTE'
      },
      productAttributeValues: [{
        allowedAttributeValue: {
          descriptiveAttributeValue: null
        }
      }]
    }]
    expect(productDetailService.addValuesToDefiningAttr(defAttr, productDefAttr, 'values', 'attributeCode', true)).toEqual({'RA-12345': {'attributeCode': 'RA-1234', 'isValid': true, 'values': ['some random word', '']}, 'WA-1234': {'attributeCode': 'WA-1234', 'isValid': true, 'values': ['red', 'red']}})
  })
  it('generateCartesianProductData', () => {
    const data = {
      'attrCode': 'WA-1234',
      values: ['red', 'green']
    }
    expect(productDetailService.generateCartesianProductData('warna', data)).toEqual([{'attrCode': 'WA-1234', 'attrName': 'warna', 'value': 'red'}, {'attrCode': 'WA-1234', 'attrName': 'warna', 'value': 'green'}])
  })
  it('cartesianProduct', () => {
    expect(productDetailService.cartesianProduct([[{attrCode: 'UH-M000151',
      attrName: 'Ukuran',
      value: 'L'}, {attrCode: 'UH-M000151',
      attrName: 'Ukuran',
      value: 'M'}], [{attrCode: 'WA-M000151',
      attrName: 'Warna',
      value: 'red'}]])).toEqual([[{'attrCode': 'UH-M000151', 'attrName': 'Ukuran', 'value': 'L'}, {'attrCode': 'WA-M000151', 'attrName': 'Warna', 'value': 'red'}], [{'attrCode': 'UH-M000151', 'attrName': 'Ukuran', 'value': 'M'}, {'attrCode': 'WA-M000151', 'attrName': 'Warna', 'value': 'red'}]])
  })
  it('generateVarientList', () => {
    expect(productDetailService.generateVarientList([[{value: 'L', attrName: 'Ukuran', attrCode: 'UH-M000151'}, {value: 'red', attrName: 'Warna', attrCode: 'WA-M000151'}], [{value: 'L', attrName: 'Ukuran', attrCode: 'UH-M000151'}, {value: 'red', attrName: 'Warna', attrCode: 'WA-M000151'}]])).toEqual(
      [{'Images': [], 'Ukuran': 'L', 'Warna': 'red', 'attributesMap': {'UH-M000151': 'L', 'WA-M000151': 'red'}, 'attributesValueTypeMap': {}, 'checkIsVariantChanged': null, 'contentChanged': false, 'dangerousGoodsLevel': 0, 'gdnProductItemSku': '', 'generatedItemName': ' L red', 'id': null, 'markDefaultAddress': false, 'sellerSku': {value: '', isValid: true, existingItemSku: null, error: '', existingItemSku: null}, 'oldVariantName': ' L red', 'pickupPoints': [], 'productItemHashCode': '', 'productItemId': '', 'productType': 1, 'showWholesaleDiscountError': {'closed': false, 'show': false}, 'upcCode': {'isExistsWithinSeller': false, 'isReused': false, 'isValid': true, 'value': ''}}, {'Images': [], 'Ukuran': 'L', 'Warna': 'red', 'attributesMap': {'UH-M000151': 'L', 'WA-M000151': 'red'}, 'attributesValueTypeMap': {}, 'checkIsVariantChanged': null, 'contentChanged': false, 'dangerousGoodsLevel': 0, 'gdnProductItemSku': '', 'generatedItemName': ' L red', 'id': null, 'markDefaultAddress': false, 'sellerSku': {value: '', isValid: true, existingItemSku: null, error: ''}, 'oldVariantName': ' L red', 'pickupPoints': [], 'productItemHashCode': '', 'productItemId': '', 'productType': 1, 'showWholesaleDiscountError': {'closed': false, 'show': false}, 'upcCode': {'isExistsWithinSeller': false, 'isReused': false, 'isValid': true, 'value': ''}}])
  })
  it('generateVarientList', () => {
    const response = {
      'id': '8a648d92-85e7-47f8-912e-4f3c4c9d237b',
      'productCode': 'MTA-0433519',
      'name': '',
      'length': 11.0,
      'width': 111.0,
      'weight': 111.0,
      'height': 111.0,
      'shippingWeight': 0.23,
      'description': 'PHA+ZHJlc3M8L3A+',
      'longDescription': 'PHA+ZHJlc3M8L3A+',
      'brand': 'Longview',
      'brandCode': 'BR-M036969-08411',
      'brandApprovalStatus': 'APPROVED',
      'uniqueSellingPoint': '<p>dress</p>',
      'uom': 'PC',
      'activated': false,
      'viewable': false,
      'productStory': null,
      'specificationDetail': '-',
      'url': '',
      'images': [{'id': 'b3b1c096-bf79-4ad9-9566-9db4e1445d2d',
        'locationPath': '/100/MTA-0892827/puma_apiautomation_full014.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': '12c190f1d975aa2543e92725e857811d',
        'active': true,
        'originalImage': false,
        'edited': false,
        'revised': false,
        'mainImages': true,
        'commonImage': true
      }, {
        'id': '23d16ec1-05ce-41f8-ab92-1c00abdefaf9',
        'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': null,
        'active': false,
        'mainImages': true,
        'commonImage': false
      }],
      'preOrder': {
        'isPreOrder': false,
        'preOrderType': null,
        'preOrderValue': null,
        'preOrderDate': null
      },
      'productType': 1,
      'promoSKU': false,
      'productItemResponses': [{
        'id': '09370188-2151-4883-a622-0cd33b1b4dc0',
        'generatedItemName': 'dress 12 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914691001',
        'skuCode': 'MTA-0410273-00002',
        'activated': false,
        'viewable': false,
        'hash': 'ffYFOZu7lBDg4anx9OhYi4tn4VwgYAkCdqYSJUmbEvY=',
        'images': [{
          'id': 'a83cd4d0-e3a9-4c1a-a3e3-4dd3160cceb7',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'variantCreation': true,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '12'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'variantCreation': true,
            'variantCreatingUI': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Multicolor'
        }],
        'dangerousGoodsLevel': 0
      }, {
        'id': '7162b115-eb6c-4682-af77-ce268f02e5dd',
        'generatedItemName': 'dress 10 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914665665',
        'skuCode': 'MTA-0410273-00001',
        'activated': false,
        'viewable': false,
        'hash': 'QfGx0AYYRGpAKNDWp3onTDfZVQ1XGrOUcITR0h07dyU=',
        'images': [{
          'id': 'f47bf716-7030-4b8c-994c-e65d4cc63312',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'variantCreation': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '10'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'variantCreation': true,
            'variantCreatingUI': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Multicolor'
        }],
        'dangerousGoodsLevel': 0
      }],
      'productAttributeResponses': [
        {
          'id': '3a2a3944-1aae-4160-9a18-3b9d813a91da',
          'attribute': {
            'id': '7d60a72f-27da-41cf-868a-816a7c09a006',
            'name': 'Aroma',
            'attributeCode': 'AR-0037110',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'TkUtMjAwMDM5NA==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Aroma descriptive',
            'descriptionEnglish': 'TkUtMjAwMDM5NA==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Aroma',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '613f34eb-b9cd-4c82-b674-252e7138f28b',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '2',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000030',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '987a8bd0-80b3-4b79-b915-9433af7155cd',
                'predefinedAllowedAttributeCode': 'WA-2000030-00005',
                'value': 'CHECK101',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000031',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '7f95ec53-2a03-4ead-8a4c-c5f28d6f768a',
          'attribute': {
            'id': '8587e4a0-fad6-49b4-a21d-1b88aa2d1a28',
            'name': 'Artist',
            'attributeCode': 'AR-0036954',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'skuValue': false,
            'allowedAttributeValues': null,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Artist',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'bdfd5bff-613c-4ff7-9ec3-7a3e52f3abc7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '23',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'bddcb55c-d4d6-4dd8-b348-ea53f38ef829',
          'attribute': {
            'id': '0aba67b9-4da8-40cd-b110-6adab8d39c0f',
            'name': 'Warna_Predefined_False',
            'attributeCode': 'WA-2000032',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna_Predefined_False',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'd0422ef1-9272-43d5-ab48-3fe74c4d21bd',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '131b72f8-a28f-4abd-a02e-58276e3c835a',
                'predefinedAllowedAttributeCode': 'WA-2000032-00001',
                'value': 'white',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '3d90f869-eb2c-4371-b1c6-9c21afb172dc',
          'attribute': {
            'id': 'c2224665-a2d6-4afc-a372-d7fdc816343b',
            'name': 'Ukuran',
            'attributeCode': 'UH-M000151',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Ukuran',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'c4018173-5d8e-4c01-838d-5aaa5368dd75',
              'allowedAttributeValue': {
                'id': '85d22b9f-f21a-4e8a-81cb-fc670d8a52e1',
                'allowedAttributeCode': 'UH-M000151-00004',
                'value': 'L',
                'sequence': 40
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            },
            {
              'id': '48a5fdd3-0e36-4091-b08c-cc23d36f2438',
              'allowedAttributeValue': {
                'id': 'd4404d40-8fc8-41e1-a29d-5baad1fd0a83',
                'allowedAttributeCode': 'UH-M000151-00003',
                'value': 'M',
                'sequence': 30
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1f0e0d94-fe0b-4b55-91f8-52f6f2b932ca',
          'attribute': {
            'id': 'cfad93be-0834-487b-ac35-7e37ab4ea1c3',
            'name': 'Warna',
            'attributeCode': 'WA-2000046',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '4f8718bb-46b2-4c4f-a597-32e7ccc43bde',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': 'red',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '5aeba49a-60dc-4a9e-9fd8-2d58562dd835',
          'attribute': {
            'id': 'd58fcc6b-a9c0-4488-a60d-43c759b8354c',
            'name': 'Warna',
            'attributeCode': 'WA-0036753',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'skuValue': true,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '67a3f2c7-eed4-4ece-bcbf-e1c68acf3b73',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '-',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1dbbddf8-52cf-43b8-aa14-fdd511d641fe',
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Brand',
          'sequence': null,
          'productAttributeValues': [
            {
              'id': '5d16de11-1925-497b-ad7f-0a1306cfe4f7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '17b830ca-6803-4be2-a46b-ca86150e0b7d',
                'predefinedAllowedAttributeCode': 'BRD-02106',
                'value': 'Damage Control',
                'sequence': null
              }
            }
          ],
          'ownByProductItem': false
        }
      ],
      'productCategoryResponses': [{
        'id': '168acd65-d0e7-428a-a00a-e9cb17bfcf44',
        'name': 'Long Dress',
        'categoryCode': '10510'
      }],
      'categories': ['Fashion Wanita', 'Dress', 'Long Dress'],
      'categoriesEnglish': ['Fashion Wanita ENGLISH', 'Sepatu English', 'Sepatu Kece English']
    }
    productDetailService.updateProductResponse({body: {value: response}})
    expect(productDetailService.generateVarientList([[{value: 'L', attrName: 'Ukuran', attrCode: 'UH-M000151'}, {value: 'red', attrName: 'Warna', attrCode: 'WA-M000151'}], [{value: 'L', attrName: 'Ukuran', attrCode: 'UH-M000151'}, {value: 'red', attrName: 'Warna', attrCode: 'WA-M000151'}]])).toEqual(
      [{'Images': [], 'Ukuran': 'L', 'Warna': 'red', 'attributesMap': {'UH-M000151': 'L', 'WA-M000151': 'red'}, 'attributesValueTypeMap': {}, 'checkIsVariantChanged': null, 'contentChanged': false, 'dangerousGoodsLevel': 0, 'gdnProductItemSku': '', 'generatedItemName': ' L red', 'id': null, 'markDefaultAddress': false, 'sellerSku': {value: '', isValid: true, existingItemSku: null, error: ''}, 'oldVariantName': ' L red', 'pickupPoints': [], 'productItemHashCode': '', 'productItemId': '', 'productType': 1, 'showWholesaleDiscountError': {'closed': false, 'show': false}, 'upcCode': {'isExistsWithinSeller': false, 'isReused': false, 'isValid': true, 'value': ''}}, {'Images': [], 'Ukuran': 'L', 'Warna': 'red', 'attributesMap': {'UH-M000151': 'L', 'WA-M000151': 'red'}, 'attributesValueTypeMap': {},  'checkIsVariantChanged': null, 'contentChanged': false, 'dangerousGoodsLevel': 0, 'gdnProductItemSku': '', 'generatedItemName': ' L red', 'id': null, 'markDefaultAddress': false, 'sellerSku': {value: '', isValid: true, existingItemSku: null, error: ''}, 'oldVariantName': ' L red', 'pickupPoints': [], 'productItemHashCode': '', 'productItemId': '', 'productType': 1, 'showWholesaleDiscountError': {'closed': false, 'show': false}, 'upcCode': {'isExistsWithinSeller': false, 'isReused': false, 'isValid': true, 'value': ''}}])
  })
  it('compareName', () => {
    expect(productDetailService.compareName('apple', 'apple red')).toBeFalsy()
  })
  it('compareName with same name', () => {
    expect(productDetailService.compareName('apple red', 'apple red')).toBeTruthy()
  })
  it('compareName with different names', () => {
    expect(productDetailService.compareName('apple1234 1234556', 'apple1234 123454665')).toBeFalsy()
  })

  it('generateListObjWithImagesEanUpc', () => {
    const data = {
      activated: true,
      dangerousGoodsLevel: 0,
      generatedItemName: 'Test product - check with multi variant L red',
      hash: 'MbRmCXJtLlIciB3KZyKdm++31b54Exnf1G2pADxE1vs=',
      id: 'ab1aa6ec-61dc-4c05-a2d9-430bc5bb41bd',
      images: [{
        active: true,
        edited: false,
        hashCode: '045b8a9e6fb1615c7e703b96503cc487',
        id: 'cbed2f4d-b81d-40ed-afe1-57a1406f33a7',
        locationPath: '/99/MTA-0878038/Damage_Control_Test_product_-_check_with_multi_variant_full01_qvohmcwu.jpg',
        mainImages: true,
        markForDelete: false,
        originalImage: false,
        revised: false,
        sequence: 0
      }],
      itemDeliveryWeight: null,
      itemHeight: null,
      itemLength: null,
      itemWeight: null,
      itemWidth: null,
      productItemAttributeValueResponses: [{
        attribute: {
          allowedAttributeValues: null,
          attributeCode: 'UH-M000151',
          attributeType: 'DEFINING_ATTRIBUTE',
          basicView: true,
          description: 'VWt1cmFuIEhlbG0gKE9sZCBBdHRyaWJ1dGUgdW50dWsgS2F0ZWdvcmkgTWFzdGVyIDExKQ==',
          descriptionEnglish: 'VWt1cmFuIEhlbG0gKE9sZCBBdHRyaWJ1dGUgdW50dWsgS2F0ZWdvcmkgTWFzdGVyIDExKSBlbmdsaXNo',
          id: 'c2224665-a2d6-4afc-a372-d7fdc816343b',
          mandatory: true,
          name: 'Ukuran',
          nameEnglish: 'Size',
          predefinedAllowedAttributeValues: null,
          screeningMandatory: false,
          searchAble: true,
          skuValue: false,
          variantCreatingUI: false,
          variantCreation: true
        },
        id: 'a4e636ec-fb37-41d7-8e5b-aff4a6d7d5f9',
        value: 'L'
      },
      {
        attribute: {
          allowedAttributeValues: null,
          attributeCode: 'UH-M000151',
          attributeType: 'DESCRIPTIVE_ATTRIBUTE',
          basicView: true,
          description: 'VWt1cmFuIEhlbG0gKE9sZCBBdHRyaWJ1dGUgdW50dWsgS2F0ZWdvcmkgTWFzdGVyIDExKQ==',
          descriptionEnglish: 'VWt1cmFuIEhlbG0gKE9sZCBBdHRyaWJ1dGUgdW50dWsgS2F0ZWdvcmkgTWFzdGVyIDExKSBlbmdsaXNo',
          id: 'c2224665-a2d6-4afc-a372-d7fdc816343b',
          mandatory: true,
          name: 'Warna',
          nameEnglish: 'Size',
          predefinedAllowedAttributeValues: null,
          screeningMandatory: false,
          searchAble: true,
          skuValue: false,
          variantCreatingUI: false,
          variantCreation: true
        },
        id: 'a4e636ec-fb37-41d7-8e5b-aff4a6d7d5f9',
        value: 'L'
      }
      ],
      skuCode: 'MTA-0878038-00001',
      thumbnailActive: false,
      thumbnailPath: null,
      upcCode: '',
      vatApplicable: true,
      viewable: true
    }
    const obj = {
      Images: [],
      Ukuran: 'L',
      Warna: 'red',
      attributesMap: {'UH-M000151': 'L', 'WA-2000046': 'red'},
      checkIsVariantChanged: null,
      contentChanged: false,
      dangerousGoodsLevel: 0,
      gdnProductItemSku: '',
      generatedItemName: 'Test product - check with multi variant L red',
      id: null,
      markDefaultAddress: false,
      sellerSku: {value: '', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [],
      productItemHashCode: '',
      productItemId: '',
      productType: null,
      showWholesaleDiscountError: {show: false, closed: false},
      upcCode: ''
    }
    expect(productDetailService.generateListObjWithImagesEanUpc(obj, data)).toEqual({'Images': [{'active': true, 'edited': false, 'hashCode': '045b8a9e6fb1615c7e703b96503cc487', 'id': 'cbed2f4d-b81d-40ed-afe1-57a1406f33a7', 'locationPath': '/99/MTA-0878038/Damage_Control_Test_product_-_check_with_multi_variant_full01_qvohmcwu.jpg', 'mainImages': true, 'markForDelete': false, 'originalImage': false, 'revised': false, 'sequence': 0}], 'Ukuran': 'L', 'Warna': 'red', 'attributesMap': {'UH-M000151': 'L', 'WA-2000046': 'red'}, 'checkIsVariantChanged': null, 'contentChanged': false, 'dangerousGoodsLevel': 0, 'gdnProductItemSku': '', 'generatedItemName': 'Test product - check with multi variant L red', 'id': null, 'markDefaultAddress': false, 'sellerSku': {value: '', isValid: true, existingItemSku: null, error: ''}, 'pickupPoints': [], 'productItemHashCode': '', 'productItemId': '', 'productType': null, 'showWholesaleDiscountError': {'closed': false, 'show': false}, 'upcCode': ''})
  })

  it('generateListObjWithImagesEanUpc with data as null', () => {
    const data = null
    const obj = {
      Images: [],
      Ukuran: 'L',
      Warna: 'red',
      attributesMap: {'UH-M000151': 'L', 'WA-2000046': 'red'},
      checkIsVariantChanged: null,
      contentChanged: false,
      dangerousGoodsLevel: 0,
      gdnProductItemSku: '',
      generatedItemName: 'Test product - check with multi variant L red',
      id: null,
      markDefaultAddress: false,
      sellerSku: {value: '', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [],
      productItemHashCode: '',
      productItemId: '',
      productType: null,
      showWholesaleDiscountError: {show: false, closed: false},
      upcCode: ''
    }
    expect(productDetailService.generateListObjWithImagesEanUpc(obj, data)).toEqual({'Images': [], 'Ukuran': 'L', 'Warna': 'red', 'attributesMap': {'UH-M000151': 'L', 'WA-2000046': 'red'}, 'checkIsVariantChanged': null, 'contentChanged': false, 'dangerousGoodsLevel': 0, 'gdnProductItemSku': '', 'generatedItemName': 'Test product - check with multi variant L red', 'id': null, 'markDefaultAddress': false, 'sellerSku': {value: '', isValid: true, existingItemSku: null, error: ''}, 'pickupPoints': [], 'productItemHashCode': '', 'productItemId': '', 'productType': null, 'showWholesaleDiscountError': {'closed': false, 'show': false}, 'upcCode': ''})
  })
  it('createVariantList', () => {
    const productItems = [{
      activated: true,
      dangerousGoodsLevel: 0,
      generatedItemName: 'Test product - check with multi variant L red',
      hash: 'MbRmCXJtLlIciB3KZyKdm++31b54Exnf1G2pADxE1vs=',
      id: 'ab1aa6ec-61dc-4c05-a2d9-430bc5bb41bd',
      images: [{active: true,
        edited: false,
        hashCode: '045b8a9e6fb1615c7e703b96503cc487',
        id: 'cbed2f4d-b81d-40ed-afe1-57a1406f33a7',
        locationPath: '/99/MTA-0878038/Damage_Control_Test_product_-_check_with_multi_variant_full01_qvohmcwu.jpg',
        mainImages: true,
        markForDelete: false,
        originalImage: false,
        revised: false,
        sequence: 0}],
      itemDeliveryWeight: null,
      itemHeight: null,
      itemLength: null,
      itemWeight: null,
      itemWidth: null,
      productItemAttributeValueResponses: [
        {attribute:
          {id: 'c2224665-a2d6-4afc-a372-d7fdc816343b',
            name: 'Ukuran',
            attributeCode: 'UH-M000151',
            attributeType: 'DEFINING_ATTRIBUTE',
            searchAble: true,
            skuValue: false,
            variantCreatingUI: false,
            variantCreation: true
          },
        id: 'a4e636ec-fb37-41d7-8e5b-aff4a6d7d5f9',
        value: 'L'}],
      skuCode: 'MTA-0878038-00001',
      thumbnailActive: false,
      thumbnailPath: null,
      upcCode: '',
      vatApplicable: true,
      viewable: true
    }]
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.seletedAttrValues = {'UH-M000151': {
      'attrCode': 'UH-M000151',
      'values': ['L'],
      'name': 'Ukuran'
    }}
    productDetailService.createVariantList(productItems)
    expect(validationObj.productItems).toEqual([])
  })
  it('updateCategoryDetails', () => {
    flow1Store().mutateIsExistingProduct(false)
    expect(productDetailService.updateCategoryDetails({attributes: {attributeName: 'Brand'}}, 'category')).toBeUndefined()
  })
  it('updateProductDetails', () => {
    expect(productDetailService.updateProductDetails(
      {
        'id': '6038f58de4b0d186aeee444c',
        'productSku': 'TOQ-15779-06598',
        'productCode': 'MTA-0517665',
        'businessPartnerCode': 'TOQ-15779',
        'synchronize': true,
        'productName': 'testUSP22212',
        'productType': 2,
        'categoryCode': 'AS-1000019',
        'categoryName': 'Ashok 31',
        'categoryHierarchy': 'Ashok 1 > Ashok 2 > Ashok 31',
        'brand': 'Samson',
        'description': '<p>bvjdxbcz</p>',
        'specificationDetail': '<ul><li>Brand<ul><li>Samson</li></ul></li><li>Aksesoris<ul><li>3</li></ul></li></ul>',
        'uniqueSellingPoint': '• Case Premium Bagian Belakang Dove Transparan , Kelebihan :~Bagian belakang dove.~Ada crack / Anti jatuh.~Bagian belakang transparan tampil elegant~Anti Pecah / Sobek karena pakai bahan lentur.~Penuh warna glosy di List sekelilingnya~Slim dan pas di gengam di tangan~Anti lecet karena menggunakan Kualitas bahan terbaik~Lepas pasang sangat mudah , tidak keras / kasar.',
        'productStory': null,
        'l5Count': 0,
        'productItemResponses': [],
        'productLevel3Logistics': [
          {
            'logisticProductCode': 'GOSEND',
            'logisticProductName': 'GOSEND Instant',
            'requiredLongLat': true,
            'highlightedInformation': 'high',
            'selected': false
          },
          {
            'logisticProductCode': 'GOSEND_INSTANT_HD',
            'logisticProductName': 'GOSEND_INSTANT_HD',
            'requiredLongLat': true,
            'highlightedInformation': null,
            'selected': false
          },
          {
            'logisticProductCode': 'GOSEND_SAMEDAY',
            'logisticProductName': 'GOSEND Sameday',
            'requiredLongLat': true,
            'highlightedInformation': null,
            'selected': true
          },
          {
            'logisticProductCode': 'GRAB_INSTANT_HD',
            'logisticProductName': 'GRAB_INSTANT_HD',
            'requiredLongLat': true,
            'highlightedInformation': null,
            'selected': false
          },
          {
            'logisticProductCode': 'GRAB_SAMEDAY',
            'logisticProductName': 'GRAB Sameday',
            'requiredLongLat': true,
            'highlightedInformation': '<p>Batas autocancel<span> </span><strong>1 hari kerja</strong>. Fulfillment hanya dapat dilakukan pukul 08.00 - 15.30.</p>',
            'selected': false
          },
          {
            'logisticProductCode': 'JNE',
            'logisticProductName': 'JNE Regular',
            'requiredLongLat': false,
            'highlightedInformation': null,
            'selected': true
          },
          {
            'logisticProductCode': 'RPX_COD',
            'logisticProductName': 'RPX COD (ERP)',
            'requiredLongLat': false,
            'highlightedInformation': null,
            'selected': true
          }
        ],
        pickupPointCodes: ['PP-120001', 'PP-123004'],
        'attributes': [
          {
            'id': null,
            'attributeCode': 'AC-0036577',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'values': [
              '-'
            ],
            'skuValue': true,
            'attributeName': 'Active Ingredient',
            'itemSku': null,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          {
            'id': null,
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'values': [
              'Apple'
            ],
            'skuValue': false,
            'attributeName': 'Brand',
            'itemSku': null,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          {
            'id': null,
            'attributeCode': 'NE-2001106',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'values': [
              '-'
            ],
            'skuValue': false,
            'attributeName': 'NewPredefinedAttribute',
            'itemSku': null,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          {
            'id': null,
            'attributeCode': 'AP-2000180',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'values': [
              '-'
            ],
            'skuValue': false,
            'attributeName': 'APreDef',
            'itemSku': null,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          {
            'id': null,
            'attributeCode': 'WA-2000046',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'values': [
              'red'
            ],
            'skuValue': false,
            'attributeName': 'Warna',
            'itemSku': 'TOQ-15120-07308-00001',
            'variantCreation': true,
            'mandatory': true,
            'basicView': false
          },
          {
            'id': null,
            'attributeCode': 'UA-M000044',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'values': [
              '1-2'
            ],
            'skuValue': false,
            'attributeName': 'Ukuran',
            'itemSku': 'TOQ-15120-07308-00001',
            'variantCreation': true,
            'mandatory': false,
            'basicView': true
          },
          {
            'id': null,
            'attributeCode': 'WA-2000046',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'values': [
              'blue'
            ],
            'skuValue': false,
            'attributeName': 'Warna',
            'itemSku': 'TOQ-15120-07308-00002',
            'variantCreation': true,
            'mandatory': true,
            'basicView': false
          },
          {
            'id': null,
            'attributeCode': 'UA-M000044',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'values': [
              '1-2'
            ],
            'skuValue': false,
            'attributeName': 'Ukuran',
            'itemSku': 'TOQ-15120-07308-00002',
            'variantCreation': true,
            'mandatory': false,
            'basicView': true
          },
          {
            'id': null,
            'attributeCode': 'WA-2000046',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'values': [
              'red'
            ],
            'skuValue': false,
            'attributeName': 'Warna',
            'itemSku': 'TOQ-15120-07308-00003',
            'variantCreation': true,
            'mandatory': true,
            'basicView': false
          },
          {
            'id': null,
            'attributeCode': 'UA-M000044',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'values': [
              '2XL'
            ],
            'skuValue': false,
            'attributeName': 'Ukuran',
            'itemSku': 'TOQ-15120-07308-00003',
            'variantCreation': true,
            'mandatory': false,
            'basicView': true
          },
          {
            'id': null,
            'attributeCode': 'WA-2000046',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'values': [
              'blue'
            ],
            'skuValue': false,
            'attributeName': 'Warna',
            'itemSku': 'TOQ-15120-07308-00004',
            'variantCreation': true,
            'mandatory': true,
            'basicView': false
          },
          {
            'id': null,
            'attributeCode': 'UA-M000044',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'values': [
              '2XL'
            ],
            'skuValue': false,
            'attributeName': 'Ukuran',
            'itemSku': 'TOQ-15120-07308-00004',
            'variantCreation': true,
            'mandatory': false,
            'basicView': true
          }
        ],
        'commonImages': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr3.jpg',
            'src': 'somesrc'
          }
        ],
        'url': '',
        'installationRequired': false,
        'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
        'enableEdit': true,
        'version': null,
        'wholesalePriceConfigEnabled': false,
        'productScore': {
          'MANDATORY_INFO_RULE': 15.0,
          'PRODUCT_TITLE_RULE': 0.0,
          'DESCRIPTION_RULE': 0.0,
          'USP_RULE': 5.0,
          'RECOMMENDED_ATTRIBUTE_RULE': 20.0,
          'REMAINING_ATTRIBUTE_RULE': 9.0,
          'VIDEO_URL_RULE': 0.0,
          'IMAGE_RULE': 0.0,
          'VARIANT_CREATING_RULE': 5.0,
          'EAN_UPC_RULE': 1.0,
          'TOTAL_SCORE': 55.0
        },
        'productEditable': true,
        'isSuspended': false,
        'distinctPickUpPoints': [
          {
            'pickupPointCode': null,
            'pickupPointName': null
          }
        ],
        'cogsViewable': false,
        'pristineSupportedCategory': false,
        'preOrder': {
          'isPreOrder': true,
          'preOrderType': 'Day',
          'preOrderValue': 10,
          'preOrderDate': null
        }
      })).toBeUndefined()
  })
  it('updateProductSpecifications', () => {
    flow1Store().mutateIsExistingProduct(false)
    flow1Store().mutateIsDuplicateProduct(false)
    productDetailService.productResponse = {
      attributes: [{attributeCode: '1234'}]
    }
    expect(productDetailService.updateProductSpecifications({categoryAttributes: [{
      attributeCode: 'BR-M036969',
      attributeType: 'PREDEFINED_ATTRIBUTE',
      basicView: true,
      description: 'QnJhbmQgKFByZWRlZmluZWQp',
      descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
      id: '176cff65-5e57-4458-920d-2d120d471d22',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Brand',
      nameEnglish: 'Brand ENGLISH 2',
      screeningMandatory: false,
      searchAble: true,
      sequence: 0,
      skuValue: false,
      usp: true,
      variantCreatingUI: false,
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
      mandatory: true
    }, {
      attributeCode: 'BR-M0369698',
      attributeType: 'DESCRIPTIVE_ATTRIBUTE',
      basicView: true,
      description: 'QnJhbmQgKFByZWRlZmluZWQp',
      descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
      id: '176cff65-5e57-4458-920d-2d120d471d224',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'some descriptive attribute with variant creation true',
      nameEnglish: 'some random attribute en',
      screeningMandatory: false,
      searchAble: true,
      sequence: 0,
      skuValue: false,
      usp: true,
      variantCreatingUI: false,
      mandatory: true,
      variantCreation: true
    }, {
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
      mandatory: true
    }]})).toBeUndefined()
  })
  it('updateProductSpecifications for getIsExistingProduct and getIsDuplicateProduct', () => {
    productDetailService.updateProductSpecifications(
      {
        'id': '7f659ba0-8807-44ad-8514-64676a6d5d5d',
        'name': 'Aksesoris Action Cam',
        'categoryCode': 'AK-1000156',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'VlZaa01HVnNjRmxVYmxwcVlsZDRObE5WVmtkaGJWSklZa2hhYVdGVlNrVlhWbU4zWlVFOVBRPT0=',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': {
          'id': '41591a5a-daad-11e4-b9d6-1681e6b88ec1',
          'name': 'MASTER CATALOG',
          'catalogCode': '10001',
          'catalogType': 'MASTER_CATALOG'
        },
        'parentCategoryId': 'e8414cfb-86bd-49b7-9dd3-cdcd9597a07e',
        'internalActivationInterval': null,
        'nameEnglish': 'Action Cam Accessories',
        'descriptionEnglish': 'QWtzZXNvcmlzIEFjdGlvbiBDYW0x',
        'childCount': 0,
        'umkm': false,
        'dangerousGoodsLevel': 1,
        'wholesalePriceConfigEnabled': true,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': {
          'id': 'f2fb45ef-1099-4e2d-83ce-d494cbc45f97',
          'storeId': '10001',
          'oscCode': '12345435678',
          'oscShortText': 'sadf',
          'oscLongText': 'asd',
          'activated': true
        },
        'shippingResponses': [{
          'id': 'd13e3aea-6ba6-4dcf-9bcc-c6bb395be64d',
          'deliveredByMerchant': false,
          'specialHandling': false,
          'directFlight': false,
          'ageLimit': false,
          'sizeChartRequired': false
        }],
        'masterCategoryReference': null,
        'salesCategoryReference': [{
          'salesCategoryResponse': {
            'id': '2adc487b-6b4b-4eaf-ac91-0d8c59901b60',
            'name': 'Aksesoris Action Cam',
            'categoryCode': 'AK-1000011',
            'sequence': 3,
            'shortDescription': null,
            'description': null,
            'defaultDescription': 'LQ==',
            'state': null,
            'display': true,
            'logisticAdjustment': 0,
            'warranty': false,
            'needIdentity': false,
            'activated': true,
            'viewable': false,
            'catalog': null,
            'parentCategoryId': 'e3320e42-0b29-450f-bcb6-4061742ffe82',
            'internalActivationInterval': null,
            'nameEnglish': 'Aksesoris Action Cam',
            'descriptionEnglish': null,
            'childCount': 0,
            'umkm': false,
            'dangerousGoodsLevel': 0,
            'wholesalePriceConfigEnabled': false,
            'genericTemplateEligible': false,
            'documentType': null,
            'originalSalesCategory': null
          }
        }],
        'categoryAttributes': [{
          'id': 'ae547724-a8b0-4d2d-aee0-c2377bebdbfc',
          'name': 'Tipe Produk',
          'attributeCode': 'TI-2000042',
          'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
          'searchAble': false,
          'description': 'VGlwZSBQcm9kdWs=',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Product Type',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'UHJvZHVjdCBUeXBl',
          'variantCreation': false,
          'mandatory': false,
          'basicView': true,
          'usp': true,
          'mainDefiningAttribute': true
        },
        {
          'id': '483d641c-e731-46c7-8650-a76478a4a546',
          'name': 'Kompatibilitas',
          'attributeCode': 'KO-2000044',
          'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
          'searchAble': false,
          'description': 'S29tcGF0aWJpbGl0YXM=',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Compatibility',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'S29tcGF0aWJpbGl0YXM=',
          'variantCreation': false,
          'mandatory': false,
          'basicView': true,
          'usp': true,
          'mainDefiningAttribute': true
        },
        {
          'id': '28f69725-9fd3-46af-a36d-f037dbe02243',
          'name': 'Material',
          'attributeCode': 'MA-0000006',
          'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
          'searchAble': false,
          'description': 'TWF0ZXJpYWw=',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Material',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'TWF0ZXJpYWw=',
          'variantCreation': false,
          'mandatory': false,
          'basicView': false,
          'usp': true,
          'mainDefiningAttribute': true
        },
        {
          'id': 'e783b64b-a53c-43ba-a16f-a148832098ce',
          'name': 'Dimensi Produk',
          'attributeCode': 'DI-2000028',
          'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
          'searchAble': false,
          'description': 'RGltZW5zaSBQcm9kdWs=',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Product Dimension',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'RGltZW5zaSBQcm9kdWs=',
          'variantCreation': false,
          'mandatory': false,
          'basicView': true,
          'usp': false,
          'mainDefiningAttribute': true
        },
        {
          'id': 'abc7d7d6-63c1-4fd1-8d36-b15d93a91a26',
          'name': 'Berat',
          'attributeCode': 'BE-2000032',
          'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
          'searchAble': false,
          'description': 'QmVyYXQgUHJvZHVr',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Weight',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'QmVyYXQgUHJvZHVr',
          'variantCreation': false,
          'mandatory': false,
          'basicView': true,
          'usp': false,
          'mainDefiningAttribute': true
        },
        {
          'id': '6aa628c8-f5b7-46e8-aac7-a5d95403bf6f',
          'name': 'Kelengkapan Paket',
          'attributeCode': 'KE-2000092',
          'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
          'searchAble': false,
          'description': 'S2VsZW5na2FwYW4gUGFrZXQ=',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Package Completeness',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'S2VsZW5na2FwYW4gUGFrZXQ=',
          'variantCreation': false,
          'mandatory': false,
          'basicView': true,
          'usp': false,
          'mainDefiningAttribute': true
        },
        {
          'id': '8c7cfad6-6079-4027-b384-61dc0951bdc9',
          'name': 'Lain-lain',
          'attributeCode': 'LA-2000050',
          'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
          'searchAble': false,
          'description': 'TGFpbi1sYWlu',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Miscellaneous',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'TGFpbi1sYWlu',
          'variantCreation': false,
          'mandatory': false,
          'basicView': false,
          'usp': false,
          'mainDefiningAttribute': true
        },
        {
          'id': 'cfad93be-0834-487b-ac35-7e37ab4ea1c3',
          'name': 'Warna',
          'attributeCode': 'WA-2000046',
          'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
          'searchAble': true,
          'description': 'Q29sb3I=',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Color',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'Q29sb3I=',
          'variantCreation': true,
          'mandatory': false,
          'basicView': false,
          'usp': false,
          'mainDefiningAttribute': true
        },
        {
          'id': '176cff65-5e57-4458-920d-2d120d471d22',
          'name': 'Brand',
          'attributeCode': 'BR-M036969',
          'attributeType': 'PREDEFINED_ATTRIBUTE',
          'searchAble': true,
          'description': 'QnJhbmQgKFByZWRlZmluZWQp',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Brand',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
          'variantCreation': false,
          'mandatory': false,
          'basicView': true,
          'usp': false,
          'mainDefiningAttribute': true
        },
        {
          'id': '4f39c68b-dbb8-42fa-a45a-94d92b9be3d9',
          'name': 'Tipe Garansi',
          'attributeCode': 'TI-2000081',
          'attributeType': 'PREDEFINED_ATTRIBUTE',
          'searchAble': true,
          'description': 'VGlwZSBHYXJhbnNp',
          'skuValue': true,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Warranty Type',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'V2FycmFudHkgVHlwZQ==',
          'variantCreation': false,
          'mandatory': false,
          'basicView': true,
          'usp': false,
          'mainDefiningAttribute': true
        },
        {
          'id': '08c113ee-5824-4017-8c03-04511c661ad4',
          'name': 'Lama Garansi',
          'attributeCode': 'LA-2000095',
          'attributeType': 'PREDEFINED_ATTRIBUTE',
          'searchAble': true,
          'description': 'TGFtYSBHYXJhbnNp',
          'skuValue': true,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Warranty Period',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'V2FycmFudHkgUGVyaW9k',
          'variantCreation': false,
          'mandatory': false,
          'basicView': true,
          'usp': false,
          'mainDefiningAttribute': true
        },
        {
          'id': 'db34fe92-5d51-4068-9e0b-a68f5c09224d',
          'name': 'Variasi',
          'attributeCode': 'VA-2000007',
          'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
          'searchAble': false,
          'description': 'VmFyaWFzaQ==',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Variant',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'VmFyaWFudA==',
          'variantCreation': true,
          'mandatory': false,
          'basicView': false,
          'usp': false,
          'mainDefiningAttribute': true
        },
        {
          'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
          'name': 'Family Colour',
          'attributeCode': 'FA-2000033',
          'attributeType': 'PREDEFINED_ATTRIBUTE',
          'searchAble': false,
          'description': 'Rm9yIGFkZGluZyBjb2xvdXItZmFtaWx5IGNvcnJlc3BvbmRpbmcgdG8gdGhlIGNvbG91ciBhdHRyaWI=',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Family Colour',
          'screeningMandatory': true,
          'variantCreatingUI': true,
          'descriptionEnglish': 'Rm9yIGFkZGluZyBjb2xvdXItZmFtaWx5IGNvcnJlc3BvbmRpbmcgdG8gdGhlIGNvbG91ciBhdHRyaWI=',
          'variantCreation': false,
          'mandatory': false,
          'basicView': true,
          'usp': false,
          'mainDefiningAttribute': true
        }
        ]
      }
    )
  })

  it('updateProductSpecifications for else', () => {
    productDetailService.updateProductSpecifications(
      {
        'id': '7f659ba0-8807-44ad-8514-64676a6d5d5d',
        'name': 'Aksesoris Action Cam',
        'categoryCode': 'AK-1000156',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'VlZaa01HVnNjRmxVYmxwcVlsZDRObE5WVmtkaGJWSklZa2hhYVdGVlNrVlhWbU4zWlVFOVBRPT0=',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': {
          'id': '41591a5a-daad-11e4-b9d6-1681e6b88ec1',
          'name': 'MASTER CATALOG',
          'catalogCode': '10001',
          'catalogType': 'MASTER_CATALOG'
        },
        'parentCategoryId': 'e8414cfb-86bd-49b7-9dd3-cdcd9597a07e',
        'internalActivationInterval': null,
        'nameEnglish': 'Action Cam Accessories',
        'descriptionEnglish': 'QWtzZXNvcmlzIEFjdGlvbiBDYW0x',
        'childCount': 0,
        'umkm': false,
        'dangerousGoodsLevel': 1,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': {
          'id': 'f2fb45ef-1099-4e2d-83ce-d494cbc45f97',
          'storeId': '10001',
          'oscCode': '12345435678',
          'oscShortText': 'sadf',
          'oscLongText': 'asd',
          'activated': true
        },
        'shippingResponses': [{
          'id': 'd13e3aea-6ba6-4dcf-9bcc-c6bb395be64d',
          'deliveredByMerchant': false,
          'specialHandling': false,
          'directFlight': false,
          'ageLimit': false,
          'sizeChartRequired': false
        }],
        'masterCategoryReference': null,
        'salesCategoryReference': [{
          'salesCategoryResponse': {
            'id': '2adc487b-6b4b-4eaf-ac91-0d8c59901b60',
            'name': 'Aksesoris Action Cam',
            'categoryCode': 'AK-1000011',
            'sequence': 3,
            'shortDescription': null,
            'description': null,
            'defaultDescription': 'LQ==',
            'state': null,
            'display': true,
            'logisticAdjustment': 0,
            'warranty': false,
            'needIdentity': false,
            'activated': true,
            'viewable': false,
            'catalog': null,
            'parentCategoryId': 'e3320e42-0b29-450f-bcb6-4061742ffe82',
            'internalActivationInterval': null,
            'nameEnglish': 'Aksesoris Action Cam',
            'descriptionEnglish': null,
            'childCount': 0,
            'umkm': false,
            'dangerousGoodsLevel': 0,
            'wholesalePriceConfigEnabled': false,
            'genericTemplateEligible': false,
            'documentType': null,
            'originalSalesCategory': null
          }
        }],
        'categoryAttributes': [{
          'id': 'ae547724-a8b0-4d2d-aee0-c2377bebdbfc',
          'name': 'Tipe Produk',
          'attributeCode': 'TI-2000042',
          'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
          'searchAble': false,
          'description': 'VGlwZSBQcm9kdWs=',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Product Type',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'UHJvZHVjdCBUeXBl',
          'variantCreation': false,
          'mandatory': false,
          'basicView': true,
          'usp': true,
          'mainDefiningAttribute': true
        },
        {
          'id': '483d641c-e731-46c7-8650-a76478a4a546',
          'name': 'Kompatibilitas',
          'attributeCode': 'KO-2000044',
          'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
          'searchAble': false,
          'description': 'S29tcGF0aWJpbGl0YXM=',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Compatibility',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'S29tcGF0aWJpbGl0YXM=',
          'variantCreation': false,
          'mandatory': false,
          'basicView': true,
          'usp': true,
          'mainDefiningAttribute': true
        },
        {
          'id': '28f69725-9fd3-46af-a36d-f037dbe02243',
          'name': 'Material',
          'attributeCode': 'MA-0000006',
          'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
          'searchAble': false,
          'description': 'TWF0ZXJpYWw=',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Material',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'TWF0ZXJpYWw=',
          'variantCreation': false,
          'mandatory': false,
          'basicView': false,
          'usp': true,
          'mainDefiningAttribute': true
        },
        {
          'id': 'e783b64b-a53c-43ba-a16f-a148832098ce',
          'name': 'Dimensi Produk',
          'attributeCode': 'DI-2000028',
          'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
          'searchAble': false,
          'description': 'RGltZW5zaSBQcm9kdWs=',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Product Dimension',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'RGltZW5zaSBQcm9kdWs=',
          'variantCreation': false,
          'mandatory': false,
          'basicView': true,
          'usp': false,
          'mainDefiningAttribute': true
        },
        {
          'id': 'abc7d7d6-63c1-4fd1-8d36-b15d93a91a26',
          'name': 'Berat',
          'attributeCode': 'BE-2000032',
          'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
          'searchAble': false,
          'description': 'QmVyYXQgUHJvZHVr',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Weight',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'QmVyYXQgUHJvZHVr',
          'variantCreation': false,
          'mandatory': false,
          'basicView': true,
          'usp': false,
          'mainDefiningAttribute': true
        },
        {
          'id': '6aa628c8-f5b7-46e8-aac7-a5d95403bf6f',
          'name': 'Kelengkapan Paket',
          'attributeCode': 'KE-2000092',
          'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
          'searchAble': false,
          'description': 'S2VsZW5na2FwYW4gUGFrZXQ=',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Package Completeness',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'S2VsZW5na2FwYW4gUGFrZXQ=',
          'variantCreation': false,
          'mandatory': false,
          'basicView': true,
          'usp': false,
          'mainDefiningAttribute': true
        },
        {
          'id': '8c7cfad6-6079-4027-b384-61dc0951bdc9',
          'name': 'Lain-lain',
          'attributeCode': 'LA-2000050',
          'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
          'searchAble': false,
          'description': 'TGFpbi1sYWlu',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Miscellaneous',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'TGFpbi1sYWlu',
          'variantCreation': false,
          'mandatory': false,
          'basicView': false,
          'usp': false,
          'mainDefiningAttribute': true
        },
        {
          'id': 'cfad93be-0834-487b-ac35-7e37ab4ea1c3',
          'name': 'Warna',
          'attributeCode': 'WA-2000046',
          'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
          'searchAble': true,
          'description': 'Q29sb3I=',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Color',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'Q29sb3I=',
          'variantCreation': true,
          'mandatory': false,
          'basicView': false,
          'usp': false,
          'mainDefiningAttribute': true
        },
        {
          'id': '176cff65-5e57-4458-920d-2d120d471d22',
          'name': 'Brand',
          'attributeCode': 'BR-M036969',
          'attributeType': 'PREDEFINED_ATTRIBUTE',
          'searchAble': true,
          'description': 'QnJhbmQgKFByZWRlZmluZWQp',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Brand',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
          'variantCreation': false,
          'mandatory': false,
          'basicView': true,
          'usp': false,
          'mainDefiningAttribute': true
        },
        {
          'id': '4f39c68b-dbb8-42fa-a45a-94d92b9be3d9',
          'name': 'Tipe Garansi',
          'attributeCode': 'TI-2000081',
          'attributeType': 'PREDEFINED_ATTRIBUTE',
          'searchAble': true,
          'description': 'VGlwZSBHYXJhbnNp',
          'skuValue': true,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Warranty Type',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'V2FycmFudHkgVHlwZQ==',
          'variantCreation': false,
          'mandatory': false,
          'basicView': true,
          'usp': false,
          'mainDefiningAttribute': true
        },
        {
          'id': '08c113ee-5824-4017-8c03-04511c661ad4',
          'name': 'Lama Garansi',
          'attributeCode': 'LA-2000095',
          'attributeType': 'PREDEFINED_ATTRIBUTE',
          'searchAble': true,
          'description': 'TGFtYSBHYXJhbnNp',
          'skuValue': true,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Warranty Period',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'V2FycmFudHkgUGVyaW9k',
          'variantCreation': false,
          'mandatory': false,
          'basicView': true,
          'usp': false,
          'mainDefiningAttribute': true
        },
        {
          'id': 'db34fe92-5d51-4068-9e0b-a68f5c09224d',
          'name': 'Variasi',
          'attributeCode': 'VA-2000007',
          'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
          'searchAble': false,
          'description': 'VmFyaWFzaQ==',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Variant',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'VmFyaWFudA==',
          'variantCreation': true,
          'mandatory': false,
          'basicView': false,
          'usp': false,
          'mainDefiningAttribute': true
        },
        {
          'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
          'name': 'Family Colour',
          'attributeCode': 'FA-2000033',
          'attributeType': 'PREDEFINED_ATTRIBUTE',
          'searchAble': false,
          'description': 'Rm9yIGFkZGluZyBjb2xvdXItZmFtaWx5IGNvcnJlc3BvbmRpbmcgdG8gdGhlIGNvbG91ciBhdHRyaWI=',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Family Colour',
          'screeningMandatory': true,
          'variantCreatingUI': true,
          'descriptionEnglish': 'Rm9yIGFkZGluZyBjb2xvdXItZmFtaWx5IGNvcnJlc3BvbmRpbmcgdG8gdGhlIGNvbG91ciBhdHRyaWI=',
          'variantCreation': false,
          'mandatory': false,
          'basicView': true,
          'usp': false,
          'mainDefiningAttribute': true
        }
        ]
      }
    )
  })

  it('scoringRulesSuccess', () => {
    const productDetails = {
      body: {
        'success': true,
        'requestId': 'sachin.chippalkatti@gdn-commerce.com--8217893505892013674',
        'value': {
          'id': '6038f58de4b0d186aeee444c',
          'productSku': 'TOQ-15779-06598',
          'productCode': 'MTA-0517665',
          'businessPartnerCode': 'TOQ-15779',
          'synchronize': true,
          'productName': 'testUSP22212',
          'productType': 2,
          'categoryCode': 'AS-1000019',
          'categoryName': 'Ashok 31',
          'categoryHierarchy': 'Ashok 1 > Ashok 2 > Ashok 31',
          'brand': 'Samson',
          'description': '<p>bvjdxbcz</p>',
          'specificationDetail': '<ul><li>Brand<ul><li>Samson</li></ul></li><li>Aksesoris<ul><li>3</li></ul></li></ul>',
          'uniqueSellingPoint': '• Case Premium Bagian Belakang Dove Transparan , Kelebihan :~Bagian belakang dove.~Ada crack / Anti jatuh.~Bagian belakang transparan tampil elegant~Anti Pecah / Sobek karena pakai bahan lentur.~Penuh warna glosy di List sekelilingnya~Slim dan pas di gengam di tangan~Anti lecet karena menggunakan Kualitas bahan terbaik~Lepas pasang sangat mudah , tidak keras / kasar.',
          'productStory': null,
          'productItemResponses': [],
          'productLevel3Logistics': [
            {
              'logisticProductCode': 'GOSEND',
              'logisticProductName': 'GOSEND Instant',
              'requiredLongLat': true,
              'highlightedInformation': 'high',
              'selected': false
            },
            {
              'logisticProductCode': 'GOSEND_INSTANT_HD',
              'logisticProductName': 'GOSEND_INSTANT_HD',
              'requiredLongLat': true,
              'highlightedInformation': null,
              'selected': false
            },
            {
              'logisticProductCode': 'GOSEND_SAMEDAY',
              'logisticProductName': 'GOSEND Sameday',
              'requiredLongLat': true,
              'highlightedInformation': null,
              'selected': true
            },
            {
              'logisticProductCode': 'GRAB_INSTANT_HD',
              'logisticProductName': 'GRAB_INSTANT_HD',
              'requiredLongLat': true,
              'highlightedInformation': null,
              'selected': false
            },
            {
              'logisticProductCode': 'GRAB_SAMEDAY',
              'logisticProductName': 'GRAB Sameday',
              'requiredLongLat': true,
              'highlightedInformation': '<p>Batas autocancel<span> </span><strong>1 hari kerja</strong>. Fulfillment hanya dapat dilakukan pukul 08.00 - 15.30.</p>',
              'selected': false
            },
            {
              'logisticProductCode': 'JNE',
              'logisticProductName': 'JNE Regular',
              'requiredLongLat': false,
              'highlightedInformation': null,
              'selected': true
            },
            {
              'logisticProductCode': 'RPX_COD',
              'logisticProductName': 'RPX COD (ERP)',
              'requiredLongLat': false,
              'highlightedInformation': null,
              'selected': true
            }
          ],
          'attributes': [
            {
              'id': null,
              'attributeCode': 'BR-M0369691',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': ['abc'
              ],
              'skuValue': true,
              'attributeName': 'Detail Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M0369691',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'Full Warranty'
              ],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': true,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000095',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                '10 Tahun'
              ],
              'skuValue': true,
              'attributeName': 'Lama Garansi',
              'itemSku': null,
              'variantCreation': false,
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
              'attributeCode': 'KO-2000044',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7704'
              ],
              'skuValue': false,
              'attributeName': 'Kompatibilitas',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'MA-0000006',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '5566'
              ],
              'skuValue': false,
              'attributeName': 'Material',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'DI-2000028',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1133'
              ],
              'skuValue': false,
              'attributeName': 'Dimensi Produk',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'BE-2000032',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7986'
              ],
              'skuValue': false,
              'attributeName': 'Berat',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KE-2000092',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1630'
              ],
              'skuValue': false,
              'attributeName': 'Kelengkapan Paket',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000050',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '3097'
              ],
              'skuValue': false,
              'attributeName': 'Lain-lain',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'BR-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'PUMA'
              ],
              'skuValue': false,
              'attributeName': 'Brand',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            }
          ],
          'commonImages': [
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr5.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr6.jpg'
            }
          ],
          'url': '',
          'installationRequired': false,
          'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
          'enableEdit': true,
          'version': null,
          'wholesalePriceConfigEnabled': false,
          'productScore': {
            'MANDATORY_INFO_RULE': 15.0,
            'PRODUCT_TITLE_RULE': 0.0,
            'DESCRIPTION_RULE': 0.0,
            'USP_RULE': 5.0,
            'RECOMMENDED_ATTRIBUTE_RULE': 20.0,
            'REMAINING_ATTRIBUTE_RULE': 9.0,
            'VIDEO_URL_RULE': 0.0,
            'IMAGE_RULE': 0.0,
            'VARIANT_CREATING_RULE': 5.0,
            'EAN_UPC_RULE': 1.0,
            'TOTAL_SCORE': 55.0
          },
          'productEditable': true,
          'isSuspended': false,
          'distinctPickUpPoints': [
            {
              'pickupPointCode': null,
              'pickupPointName': null
            }
          ],
          'cogsViewable': false,
          'pristineSupportedCategory': false,
          'preOrder': {
            'isPreOrder': true,
            'preOrderType': 'WEEK',
            'preOrderValue': 10,
            'preOrderDate': null
          }
        },
        'version': 0
      }
    }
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
          }, {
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
    }
    const itemDetails = useCommonStore()
    itemDetails.itemSkuDetail = productDetails.body.value
    const itemPickupPoint = productDetailStore()
    itemPickupPoint.productItemPickupPoint.content = [{'upcCode': [], images: []}]
    const catData = flow1Store()
    catData.categoryData = catAttributes.body.value
    productDetailService.scoringRulesSuccess()
  })

  it('scoringRulesSuccess', () => {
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
            basicView: false,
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
            basicView: false,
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
            basicView: false,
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
            basicView: false,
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
            basicView: false,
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
            basicView: false,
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
          }, {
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
    }
    productDetailStore().mutateProductItemPickupPoint({
      content: [{
        'upcCode': [],
        images: [{'id': 'b3b1c096-bf79-4ad9-9566-9db4e1445d2d',
          'locationPath': '/100/MTA-0892827/puma_apiautomation_full015.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': '12c190f1d975aa2543e92725e857811d',
          'active': true,
          'originalImage': false,
          'edited': false,
          'revised': false,
          'mainImages': true,
          'commonImage': true
        }, {
          'id': '23d16ec1-05ce-41f8-ab92-1c00abdefaf9',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true,
          'commonImage': false
        }]
      }]
    })
    flow1Store().mutateCategoryData(catAttributes.body.value)
    productDetailService.scoringRulesSuccess()
  })

  it('scoringRulesSuccess', () => {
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
          }, {
            attributeCode: 'MA-0000006',
            attributeType: 'DESCRIPTIVE_ATTRIBUTE',
            basicView: true,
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
    }
    flow1Store().mutateCategoryData(catAttributes.body.value)
    productDetailService.scoringRulesSuccess()
  })

  it('scoringRulesSuccess if no rules', () => {
    useCommonStore().mutateProductScoringRules({productScoreRules: {}})
    productDetailService.scoringRulesSuccess()
  })

  it('updateProductDetailsForCreate', () => {
    const response = {
      'id': '8a648d92-85e7-47f8-912e-4f3c4c9d237b',
      'productCode': 'MTA-0433519',
      'name': 'dress',
      'length': 11.0,
      'width': 111.0,
      'weight': 111.0,
      'height': 111.0,
      'shippingWeight': 0.23,
      'description': 'PHA+ZHJlc3M8L3A+',
      'longDescription': 'PHA+ZHJlc3M8L3A+',
      'brand': 'Longview',
      'brandCode': 'BR-M036969-08411',
      'brandApprovalStatus': 'APPROVED',
      'uniqueSellingPoint': '<p>dress</p>',
      'uom': 'PC',
      'activated': false,
      'viewable': false,
      'productStory': null,
      'specificationDetail': '-',
      'url': '',
      'images': [ {
        'id': '23d16ec1-05ce-41f8-ab92-1c00abdefaf9',
        'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': null,
        'active': false,
        'mainImages': true,
        'commonImage': false
      }],
      'preOrder': {
        'isPreOrder': false,
        'preOrderType': null,
        'preOrderValue': null,
        'preOrderDate': null
      },
      'productType': 1,
      'promoSKU': false,
      'productItemResponses': [{
        'id': '09370188-2151-4883-a622-0cd33b1b4dc0',
        'generatedItemName': 'dress 12 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914691001',
        'skuCode': 'MTA-0410273-00002',
        'activated': false,
        'viewable': false,
        'hash': 'ffYFOZu7lBDg4anx9OhYi4tn4VwgYAkCdqYSJUmbEvY=',
        'images': [{
          'id': 'a83cd4d0-e3a9-4c1a-a3e3-4dd3160cceb7',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'variantCreation': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '12'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'variantCreation': true,
            'variantCreatingUI': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': null
        }],
        'dangerousGoodsLevel': 0
      }, {
        'id': '7162b115-eb6c-4682-af77-ce268f02e5dd',
        'generatedItemName': 'dress 10 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914665665',
        'skuCode': 'MTA-0410273-00001',
        'activated': false,
        'viewable': false,
        'hash': 'QfGx0AYYRGpAKNDWp3onTDfZVQ1XGrOUcITR0h07dyU=',
        'images': [{
          'id': 'f47bf716-7030-4b8c-994c-e65d4cc63312',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'variantCreation': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '10'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'variantCreation': true,
            'variantCreatingUI': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': null
        }],
        'dangerousGoodsLevel': 0
      }],
      'productAttributeResponses': [
        {
          'id': '3a2a3944-1aae-4160-9a18-3b9d813a91da',
          'attribute': {
            'id': '7d60a72f-27da-41cf-868a-816a7c09a006',
            'name': 'Aroma',
            'attributeCode': 'AR-0037110',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'TkUtMjAwMDM5NA==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Aroma descriptive',
            'descriptionEnglish': 'TkUtMjAwMDM5NA==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Aroma',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '613f34eb-b9cd-4c82-b674-252e7138f28b',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '2',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000030',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '987a8bd0-80b3-4b79-b915-9433af7155cd',
                'predefinedAllowedAttributeCode': 'WA-2000030-00005',
                'value': 'CHECK101',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000031',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '7f95ec53-2a03-4ead-8a4c-c5f28d6f768a',
          'attribute': {
            'id': '8587e4a0-fad6-49b4-a21d-1b88aa2d1a28',
            'name': 'Artist',
            'attributeCode': 'AR-0036954',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'TkUtMjAwMDM5NA==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Artist',
            'descriptionEnglish': 'TkUtMjAwMDM5NA==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Artist',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'bdfd5bff-613c-4ff7-9ec3-7a3e52f3abc7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '23',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'bddcb55c-d4d6-4dd8-b348-ea53f38ef829',
          'attribute': {
            'id': '0aba67b9-4da8-40cd-b110-6adab8d39c0f',
            'name': 'Warna_Predefined_False',
            'attributeCode': 'WA-2000032',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'V2FybmFfUHJlZGVmaW5lZF9GYWxzZQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Warna_Predefined_False',
            'descriptionEnglish': 'V2FybmFfUHJlZGVmaW5lZF9GYWxzZQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna_Predefined_False',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'd0422ef1-9272-43d5-ab48-3fe74c4d21bd',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '131b72f8-a28f-4abd-a02e-58276e3c835a',
                'predefinedAllowedAttributeCode': 'WA-2000032-00001',
                'value': 'white',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '3d90f869-eb2c-4371-b1c6-9c21afb172dc',
          'attribute': {
            'id': 'c2224665-a2d6-4afc-a372-d7fdc816343b',
            'name': 'Ukuran',
            'attributeCode': 'UH-M000151',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIEhlbG0gKE9sZCBBdHRyaWJ1dGUgdW50dWsgS2F0ZWdvcmkgTWFzdGVyIDExKQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Size',
            'descriptionEnglish': 'VWt1cmFuIEhlbG0gKE9sZCBBdHRyaWJ1dGUgdW50dWsgS2F0ZWdvcmkgTWFzdGVyIDExKSBlbmdsaXNo',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Ukuran',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'c4018173-5d8e-4c01-838d-5aaa5368dd75',
              'allowedAttributeValue': {
                'id': '85d22b9f-f21a-4e8a-81cb-fc670d8a52e1',
                'allowedAttributeCode': 'UH-M000151-00004',
                'value': 'L',
                'sequence': 40
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            },
            {
              'id': '48a5fdd3-0e36-4091-b08c-cc23d36f2438',
              'allowedAttributeValue': {
                'id': 'd4404d40-8fc8-41e1-a29d-5baad1fd0a83',
                'allowedAttributeCode': 'UH-M000151-00003',
                'value': 'M',
                'sequence': 30
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '3d90f869-eb2c-4371-b1c6-9c21afb172dc',
          'attribute': {
            'id': 'c2224665-a2d6-4afc-a372-d7fdc816343b',
            'name': 'Warna',
            'attributeCode': 'UH-M000151',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIEhlbG0gKE9sZCBBdHRyaWJ1dGUgdW50dWsgS2F0ZWdvcmkgTWFzdGVyIDExKQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Size',
            'descriptionEnglish': 'VWt1cmFuIEhlbG0gKE9sZCBBdHRyaWJ1dGUgdW50dWsgS2F0ZWdvcmkgTWFzdGVyIDExKSBlbmdsaXNo',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'c4018173-5d8e-4c01-838d-5aaa5368dd75',
              'allowedAttributeValue': {
                'id': '85d22b9f-f21a-4e8a-81cb-fc670d8a52e1',
                'allowedAttributeCode': 'UH-M000151-00004',
                'value': 'red',
                'sequence': 40
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            },
            {
              'id': '48a5fdd3-0e36-4091-b08c-cc23d36f2438',
              'allowedAttributeValue': {
                'id': 'd4404d40-8fc8-41e1-a29d-5baad1fd0a83',
                'allowedAttributeCode': 'UH-M000151-00003',
                'value': 'blue',
                'sequence': 30
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1f0e0d94-fe0b-4b55-91f8-52f6f2b932ca',
          'attribute': {
            'id': 'cfad93be-0834-487b-ac35-7e37ab4ea1c3',
            'name': 'Warna',
            'attributeCode': 'WA-2000046',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': true,
            'description': 'Q29sb3I=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'Q29sb3I=',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '4f8718bb-46b2-4c4f-a597-32e7ccc43bde',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': 'red',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '5aeba49a-60dc-4a9e-9fd8-2d58562dd835',
          'attribute': {
            'id': 'd58fcc6b-a9c0-4488-a60d-43c759b8354c',
            'name': 'Warna',
            'attributeCode': 'WA-0036753',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': true,
            'description': 'V2FybmEgKGRlc2NyaXB0aXZlKQ==',
            'skuValue': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'V2FybmE=',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '67a3f2c7-eed4-4ece-bcbf-e1c68acf3b73',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '-',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1dbbddf8-52cf-43b8-aa14-fdd511d641fe',
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Brand',
            'descriptionEnglish': 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Brand',
          'sequence': null,
          'productAttributeValues': [
            {
              'id': '5d16de11-1925-497b-ad7f-0a1306cfe4f7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '17b830ca-6803-4be2-a46b-ca86150e0b7d',
                'predefinedAllowedAttributeCode': 'BRD-02106',
                'value': 'Damage Control',
                'sequence': null
              }
            }
          ],
          'ownByProductItem': false
        }
      ],
      'productCategoryResponses': [],
      'categories': ['Fashion Wanita', 'Dress', 'Long Dress'],
      'categoriesEnglish': ['Fashion Wanita ENGLISH', 'Sepatu English', 'Sepatu Kece English'],
      'createdBy': 'ratandeep@mail.com',
      'createdDate': 1555163091944,
      'version': 0
    }
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.isExistingProduct = true
    productDetailService.updateProductDetails(response)
    productDetailService.updatePPDataForFlow2AndCopy(response)
  })
  it('updateProductDetailsForCreate', () => {
    const response = {
      'id': '8a648d92-85e7-47f8-912e-4f3c4c9d237b',
      'productCode': 'MTA-0433519',
      'name': 'dress',
      'length': 11.0,
      'width': 111.0,
      'weight': 111.0,
      'height': 111.0,
      'shippingWeight': 0.23,
      'description': 'PHA+ZHJlc3M8L3A+',
      'longDescription': 'PHA+ZHJlc3M8L3A+',
      'brand': 'Longview',
      'brandCode': 'BR-M036969-08411',
      'brandApprovalStatus': 'APPROVED',
      'uniqueSellingPoint': '<p>dress</p>',
      'uom': 'PC',
      'activated': false,
      'viewable': false,
      'productStory': null,
      'specificationDetail': '-',
      'url': '',
      'images': [ {
        'id': '23d16ec1-05ce-41f8-ab92-1c00abdefaf9',
        'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': null,
        'active': false,
        'mainImages': true,
        'commonImage': false
      }],
      'preOrder': {
        'isPreOrder': false,
        'preOrderType': null,
        'preOrderValue': null,
        'preOrderDate': null
      },
      'productType': 1,
      'promoSKU': false,
      'productItemResponses': [{
        'id': '09370188-2151-4883-a622-0cd33b1b4dc0',
        'generatedItemName': 'dress 12 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914691001',
        'skuCode': 'MTA-0410273-00002',
        'activated': false,
        'viewable': false,
        'hash': 'ffYFOZu7lBDg4anx9OhYi4tn4VwgYAkCdqYSJUmbEvY=',
        'images': [{
          'id': 'a83cd4d0-e3a9-4c1a-a3e3-4dd3160cceb7',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'variantCreation': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '12'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'variantCreation': true,
            'variantCreatingUI': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': null
        }],
        'dangerousGoodsLevel': 0
      }, {
        'id': '7162b115-eb6c-4682-af77-ce268f02e5dd',
        'generatedItemName': 'dress 10 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914665665',
        'skuCode': 'MTA-0410273-00001',
        'activated': false,
        'viewable': false,
        'hash': 'QfGx0AYYRGpAKNDWp3onTDfZVQ1XGrOUcITR0h07dyU=',
        'images': [{
          'id': 'f47bf716-7030-4b8c-994c-e65d4cc63312',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'variantCreation': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '10'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'variantCreation': true,
            'variantCreatingUI': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': null
        }],
        'dangerousGoodsLevel': 0
      }],
      'productAttributeResponses': [
        {
          'id': '3a2a3944-1aae-4160-9a18-3b9d813a91da',
          'attribute': {
            'id': '7d60a72f-27da-41cf-868a-816a7c09a006',
            'name': 'Aroma',
            'attributeCode': 'AR-0037110',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'TkUtMjAwMDM5NA==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Aroma descriptive',
            'descriptionEnglish': 'TkUtMjAwMDM5NA==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Aroma',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '613f34eb-b9cd-4c82-b674-252e7138f28b',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '2',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000030',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '987a8bd0-80b3-4b79-b915-9433af7155cd',
                'predefinedAllowedAttributeCode': 'WA-2000030-00005',
                'value': 'CHECK101',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000031',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '7f95ec53-2a03-4ead-8a4c-c5f28d6f768a',
          'attribute': {
            'id': '8587e4a0-fad6-49b4-a21d-1b88aa2d1a28',
            'name': 'Artist',
            'attributeCode': 'AR-0036954',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'TkUtMjAwMDM5NA==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Artist',
            'descriptionEnglish': 'TkUtMjAwMDM5NA==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Artist',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'bdfd5bff-613c-4ff7-9ec3-7a3e52f3abc7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '23',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'bddcb55c-d4d6-4dd8-b348-ea53f38ef829',
          'attribute': {
            'id': '0aba67b9-4da8-40cd-b110-6adab8d39c0f',
            'name': 'Warna_Predefined_False',
            'attributeCode': 'WA-2000032',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'V2FybmFfUHJlZGVmaW5lZF9GYWxzZQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Warna_Predefined_False',
            'descriptionEnglish': 'V2FybmFfUHJlZGVmaW5lZF9GYWxzZQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna_Predefined_False',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'd0422ef1-9272-43d5-ab48-3fe74c4d21bd',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '131b72f8-a28f-4abd-a02e-58276e3c835a',
                'predefinedAllowedAttributeCode': 'WA-2000032-00001',
                'value': 'white',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '3d90f869-eb2c-4371-b1c6-9c21afb172dc',
          'attribute': {
            'id': 'c2224665-a2d6-4afc-a372-d7fdc816343b',
            'name': 'Ukuran',
            'attributeCode': 'UH-M000151',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIEhlbG0gKE9sZCBBdHRyaWJ1dGUgdW50dWsgS2F0ZWdvcmkgTWFzdGVyIDExKQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Size',
            'descriptionEnglish': 'VWt1cmFuIEhlbG0gKE9sZCBBdHRyaWJ1dGUgdW50dWsgS2F0ZWdvcmkgTWFzdGVyIDExKSBlbmdsaXNo',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Ukuran',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'c4018173-5d8e-4c01-838d-5aaa5368dd75',
              'allowedAttributeValue': {
                'id': '85d22b9f-f21a-4e8a-81cb-fc670d8a52e1',
                'allowedAttributeCode': 'UH-M000151-00004',
                'value': 'L',
                'sequence': 40
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            },
            {
              'id': '48a5fdd3-0e36-4091-b08c-cc23d36f2438',
              'allowedAttributeValue': {
                'id': 'd4404d40-8fc8-41e1-a29d-5baad1fd0a83',
                'allowedAttributeCode': 'UH-M000151-00003',
                'value': 'M',
                'sequence': 30
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '3d90f869-eb2c-4371-b1c6-9c21afb172dc',
          'attribute': {
            'id': 'c2224665-a2d6-4afc-a372-d7fdc816343b',
            'name': 'Warna',
            'attributeCode': 'UH-M000151',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIEhlbG0gKE9sZCBBdHRyaWJ1dGUgdW50dWsgS2F0ZWdvcmkgTWFzdGVyIDExKQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Size',
            'descriptionEnglish': 'VWt1cmFuIEhlbG0gKE9sZCBBdHRyaWJ1dGUgdW50dWsgS2F0ZWdvcmkgTWFzdGVyIDExKSBlbmdsaXNo',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'c4018173-5d8e-4c01-838d-5aaa5368dd75',
              'allowedAttributeValue': {
                'id': '85d22b9f-f21a-4e8a-81cb-fc670d8a52e1',
                'allowedAttributeCode': 'UH-M000151-00004',
                'value': 'red',
                'sequence': 40
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            },
            {
              'id': '48a5fdd3-0e36-4091-b08c-cc23d36f2438',
              'allowedAttributeValue': {
                'id': 'd4404d40-8fc8-41e1-a29d-5baad1fd0a83',
                'allowedAttributeCode': 'UH-M000151-00003',
                'value': 'blue',
                'sequence': 30
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1f0e0d94-fe0b-4b55-91f8-52f6f2b932ca',
          'attribute': {
            'id': 'cfad93be-0834-487b-ac35-7e37ab4ea1c3',
            'name': 'Warna',
            'attributeCode': 'WA-2000046',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': true,
            'description': 'Q29sb3I=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'Q29sb3I=',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '4f8718bb-46b2-4c4f-a597-32e7ccc43bde',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': 'red',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '5aeba49a-60dc-4a9e-9fd8-2d58562dd835',
          'attribute': {
            'id': 'd58fcc6b-a9c0-4488-a60d-43c759b8354c',
            'name': 'Warna',
            'attributeCode': 'WA-0036753',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': true,
            'description': 'V2FybmEgKGRlc2NyaXB0aXZlKQ==',
            'skuValue': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'V2FybmE=',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '67a3f2c7-eed4-4ece-bcbf-e1c68acf3b73',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '-',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1dbbddf8-52cf-43b8-aa14-fdd511d641fe',
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Brand',
            'descriptionEnglish': 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Brand',
          'sequence': null,
          'productAttributeValues': [
            {
              'id': '5d16de11-1925-497b-ad7f-0a1306cfe4f7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '17b830ca-6803-4be2-a46b-ca86150e0b7d',
                'predefinedAllowedAttributeCode': 'BRD-02106',
                'value': 'Damage Control',
                'sequence': null
              }
            }
          ],
          'ownByProductItem': false
        }
      ],
      'productCategoryResponses': [],
      'categories': ['Fashion Wanita', 'Dress', 'Long Dress'],
      'categoriesEnglish': ['Fashion Wanita ENGLISH', 'Sepatu English', 'Sepatu Kece English'],
      'createdBy': 'ratandeep@mail.com',
      'createdDate': 1555163091944,
      'version': 0
    }
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.isExistingProduct = true
    productDetailService.updateProductDetails(response, true)
    productDetailService.updatePPDataForFlow2AndCopy(response)
  })

  it('getRequiredAttrData Descriptive attribute variantCreation false', () => {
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
            attributeType: 'DEFINING_ATTRIBUTE',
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
    }
    const categoryAttribute = flow1Store()
    categoryAttribute.categoryData.categoryAttributes = catAttributes
    const response = {
      'length': 11.0,
      'productAttributeResponses': [
        {
          'id': '3a2a3944-1aae-4160-9a18-3b9d813a91da',
          'attribute': {
            'id': '7d60a72f-27da-41cf-868a-816a7c09a006',
            'name': 'Aroma',
            'attributeCode': 'AR-0037110',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'TkUtMjAwMDM5NA==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Aroma descriptive',
            'descriptionEnglish': 'TkUtMjAwMDM5NA==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Aroma',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '613f34eb-b9cd-4c82-b674-252e7138f28b',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '2',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000030',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '987a8bd0-80b3-4b79-b915-9433af7155cd',
                'predefinedAllowedAttributeCode': 'WA-2000030-00005',
                'value': 'CHECK101',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000031',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '7f95ec53-2a03-4ead-8a4c-c5f28d6f768a',
          'attribute': {
            'id': '8587e4a0-fad6-49b4-a21d-1b88aa2d1a28',
            'name': 'Artist',
            'attributeCode': 'AR-0036954',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'skuValue': false,
            'allowedAttributeValues': null,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Artist',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'bdfd5bff-613c-4ff7-9ec3-7a3e52f3abc7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '23',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'bddcb55c-d4d6-4dd8-b348-ea53f38ef829',
          'attribute': {
            'id': '0aba67b9-4da8-40cd-b110-6adab8d39c0f',
            'name': 'Warna_Predefined_False',
            'attributeCode': 'WA-2000032',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna_Predefined_False',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'd0422ef1-9272-43d5-ab48-3fe74c4d21bd',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '131b72f8-a28f-4abd-a02e-58276e3c835a',
                'predefinedAllowedAttributeCode': 'WA-2000032-00001',
                'value': 'white',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '3d90f869-eb2c-4371-b1c6-9c21afb172dc',
          'attribute': {
            'id': 'c2224665-a2d6-4afc-a372-d7fdc816343b',
            'name': 'Ukuran',
            'attributeCode': 'UH-M000151',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTEE',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Ukuran',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'c4018173-5d8e-4c01-838d-5aaa5368dd75',
              'allowedAttributeValue': {
                'id': '85d22b9f-f21a-4e8a-81cb-fc670d8a52e1',
                'allowedAttributeCode': 'UH-M000151-00004',
                'value': 'L',
                'sequence': 40
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            },
            {
              'id': '48a5fdd3-0e36-4091-b08c-cc23d36f2438',
              'allowedAttributeValue': {
                'id': 'd4404d40-8fc8-41e1-a29d-5baad1fd0a83',
                'allowedAttributeCode': 'UH-M000151-00003',
                'value': 'M',
                'sequence': 30
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1f0e0d94-fe0b-4b55-91f8-52f6f2b932ca',
          'attribute': {
            'id': 'cfad93be-0834-487b-ac35-7e37ab4ea1c3',
            'name': 'Warna',
            'attributeCode': 'WA-2000046',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '4f8718bb-46b2-4c4f-a597-32e7ccc43bde',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': 'red',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '5aeba49a-60dc-4a9e-9fd8-2d58562dd835',
          'attribute': {
            'id': 'd58fcc6b-a9c0-4488-a60d-43c759b8354c',
            'name': 'Warna',
            'attributeCode': 'WA-0036753',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'skuValue': true,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '67a3f2c7-eed4-4ece-bcbf-e1c68acf3b73',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '-',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1dbbddf8-52cf-43b8-aa14-fdd511d641fe',
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': true,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Brand',
          'sequence': null,
          'productAttributeValues': [
            {
              'id': '5d16de11-1925-497b-ad7f-0a1306cfe4f7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '17b830ca-6803-4be2-a46b-ca86150e0b7d',
                'predefinedAllowedAttributeCode': 'BRD-02106',
                'value': 'Damage Control',
                'sequence': null
              }
            }
          ],
          'ownByProductItem': false
        }
      ],
      'productCategoryResponses': [{
        'id': '168acd65-d0e7-428a-a00a-e9cb17bfcf44',
        'name': 'Long Dress',
        'categoryCode': '10510'
      }],
      'categories': ['Fashion Wanita', 'Dress', 'Long Dress'],
      'categoriesEnglish': ['Fashion Wanita ENGLISH', 'Sepatu English', 'Sepatu Kece English']
    }
    const productData = flow2Store()
    productData.originalProductData = response
    productDetailService.getRequiredAttrData()
  })
  it('getRequiredAttrData Descriptive and defining attribute variantCreation true', () => {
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
            attributeType: 'DEFINING_ATTRIBUTE',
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
    }
    const categoryAttribute = flow1Store()
    categoryAttribute.categoryData.categoryAttributes = catAttributes
    const response = {
      'productAttributeResponses': [
        {
          'id': '3a2a3944-1aae-4160-9a18-3b9d813a91da',
          'attribute': {
            'id': '7d60a72f-27da-41cf-868a-816a7c09a006',
            'name': 'Aroma',
            'attributeCode': 'AR-0037110',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'TkUtMjAwMDM5NA==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Aroma descriptive',
            'descriptionEnglish': 'TkUtMjAwMDM5NA==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Aroma',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '613f34eb-b9cd-4c82-b674-252e7138f28b',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '2',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000030',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '987a8bd0-80b3-4b79-b915-9433af7155cd',
                'predefinedAllowedAttributeCode': 'WA-2000030-00005',
                'value': 'CHECK101',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000031',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '7f95ec53-2a03-4ead-8a4c-c5f28d6f768a',
          'attribute': {
            'id': '8587e4a0-fad6-49b4-a21d-1b88aa2d1a28',
            'name': 'Artist',
            'attributeCode': 'AR-0036954',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'skuValue': false,
            'allowedAttributeValues': null,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Artist',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'bdfd5bff-613c-4ff7-9ec3-7a3e52f3abc7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '23',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'bddcb55c-d4d6-4dd8-b348-ea53f38ef829',
          'attribute': {
            'id': '0aba67b9-4da8-40cd-b110-6adab8d39c0f',
            'name': 'Warna_Predefined_False',
            'attributeCode': 'WA-2000032',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna_Predefined_False',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'd0422ef1-9272-43d5-ab48-3fe74c4d21bd',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '131b72f8-a28f-4abd-a02e-58276e3c835a',
                'predefinedAllowedAttributeCode': 'WA-2000032-00001',
                'value': 'white',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '3d90f869-eb2c-4371-b1c6-9c21afb172dc',
          'attribute': {
            'id': 'c2224665-a2d6-4afc-a372-d7fdc816343b',
            'name': 'Ukuran',
            'attributeCode': 'UH-M000151',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTEE',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Ukuran',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'c4018173-5d8e-4c01-838d-5aaa5368dd75',
              'allowedAttributeValue': {
                'id': '85d22b9f-f21a-4e8a-81cb-fc670d8a52e1',
                'allowedAttributeCode': 'UH-M000151-00004',
                'value': 'L',
                'sequence': 40
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            },
            {
              'id': '48a5fdd3-0e36-4091-b08c-cc23d36f2438',
              'allowedAttributeValue': {
                'id': 'd4404d40-8fc8-41e1-a29d-5baad1fd0a83',
                'allowedAttributeCode': 'UH-M000151-00003',
                'value': 'M',
                'sequence': 30
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1f0e0d94-fe0b-4b55-91f8-52f6f2b932ca',
          'attribute': {
            'id': 'cfad93be-0834-487b-ac35-7e37ab4ea1c3',
            'name': 'Warna',
            'attributeCode': 'WA-2000046',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '4f8718bb-46b2-4c4f-a597-32e7ccc43bde',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': 'red',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '5aeba49a-60dc-4a9e-9fd8-2d58562dd835',
          'attribute': {
            'id': 'd58fcc6b-a9c0-4488-a60d-43c759b8354c',
            'name': 'Warna',
            'attributeCode': 'WA-0036753',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'skuValue': true,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '67a3f2c7-eed4-4ece-bcbf-e1c68acf3b73',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '-',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1dbbddf8-52cf-43b8-aa14-fdd511d641fe',
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': true,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Brand',
          'sequence': null,
          'productAttributeValues': [
            {
              'id': '5d16de11-1925-497b-ad7f-0a1306cfe4f7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '17b830ca-6803-4be2-a46b-ca86150e0b7d',
                'predefinedAllowedAttributeCode': 'BRD-02106',
                'value': 'Damage Control',
                'sequence': null
              }
            }
          ],
          'ownByProductItem': false
        }
      ],
      'productCategoryResponses': [{
        'id': '168acd65-d0e7-428a-a00a-e9cb17bfcf44',
        'name': 'Long Dress',
        'categoryCode': '10510'
      }],
      'categories': ['Fashion Wanita', 'Dress', 'Long Dress'],
      'categoriesEnglish': ['Fashion Wanita ENGLISH', 'Sepatu English', 'Sepatu Kece English']
    }
    const productData = flow2Store()
    productData.originalProductData = response
    productDetailService.getRequiredAttrData()
  })
  it('getRequiredAttrData else condition', () => {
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
            attributeType: 'DEFINING_ATTRIBUTE',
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
    }
    const categoryAttribute = flow1Store()
    categoryAttribute.categoryData.categoryAttributes = catAttributes
    const response = {
      'productAttributeResponses': [
        {
          'id': '3a2a3944-1aae-4160-9a18-3b9d813a91da',
          'attribute': {
            'id': '7d60a72f-27da-41cf-868a-816a7c09a006',
            'name': 'Aroma',
            'attributeCode': 'AR-0037110',
            'attributeType': 'abc',
            'searchAble': false,
            'description': 'TkUtMjAwMDM5NA==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Aroma descriptive',
            'descriptionEnglish': 'TkUtMjAwMDM5NA==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Aroma',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '613f34eb-b9cd-4c82-b674-252e7138f28b',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '2',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000030',
            'attributeType': 'abc',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '987a8bd0-80b3-4b79-b915-9433af7155cd',
                'predefinedAllowedAttributeCode': 'WA-2000030-00005',
                'value': 'CHECK101',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000031',
            'attributeType': 'abc',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '7f95ec53-2a03-4ead-8a4c-c5f28d6f768a',
          'attribute': {
            'id': '8587e4a0-fad6-49b4-a21d-1b88aa2d1a28',
            'name': 'Artist',
            'attributeCode': 'AR-0036954',
            'attributeType': 'abc',
            'skuValue': false,
            'allowedAttributeValues': null,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Artist',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'bdfd5bff-613c-4ff7-9ec3-7a3e52f3abc7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '23',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'bddcb55c-d4d6-4dd8-b348-ea53f38ef829',
          'attribute': {
            'id': '0aba67b9-4da8-40cd-b110-6adab8d39c0f',
            'name': 'Warna_Predefined_False',
            'attributeCode': 'WA-2000032',
            'attributeType': 'abc',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna_Predefined_False',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'd0422ef1-9272-43d5-ab48-3fe74c4d21bd',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '131b72f8-a28f-4abd-a02e-58276e3c835a',
                'predefinedAllowedAttributeCode': 'WA-2000032-00001',
                'value': 'white',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '3d90f869-eb2c-4371-b1c6-9c21afb172dc',
          'attribute': {
            'id': 'c2224665-a2d6-4afc-a372-d7fdc816343b',
            'name': 'Ukuran',
            'attributeCode': 'UH-M000151',
            'attributeType': 'abc',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Ukuran',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'c4018173-5d8e-4c01-838d-5aaa5368dd75',
              'allowedAttributeValue': {
                'id': '85d22b9f-f21a-4e8a-81cb-fc670d8a52e1',
                'allowedAttributeCode': 'UH-M000151-00004',
                'value': 'L',
                'sequence': 40
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            },
            {
              'id': '48a5fdd3-0e36-4091-b08c-cc23d36f2438',
              'allowedAttributeValue': {
                'id': 'd4404d40-8fc8-41e1-a29d-5baad1fd0a83',
                'allowedAttributeCode': 'UH-M000151-00003',
                'value': 'M',
                'sequence': 30
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1f0e0d94-fe0b-4b55-91f8-52f6f2b932ca',
          'attribute': {
            'id': 'cfad93be-0834-487b-ac35-7e37ab4ea1c3',
            'name': 'Warna',
            'attributeCode': 'WA-2000046',
            'attributeType': 'abc',
            'skuValue': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '4f8718bb-46b2-4c4f-a597-32e7ccc43bde',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': 'red',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '5aeba49a-60dc-4a9e-9fd8-2d58562dd835',
          'attribute': {
            'id': 'd58fcc6b-a9c0-4488-a60d-43c759b8354c',
            'name': 'Warna',
            'attributeCode': 'WA-0036753',
            'attributeType': 'abc',
            'skuValue': true,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '67a3f2c7-eed4-4ece-bcbf-e1c68acf3b73',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '-',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1dbbddf8-52cf-43b8-aa14-fdd511d641fe',
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'abc',
            'searchAble': true,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Brand',
          'sequence': null,
          'productAttributeValues': [
            {
              'id': '5d16de11-1925-497b-ad7f-0a1306cfe4f7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '17b830ca-6803-4be2-a46b-ca86150e0b7d',
                'predefinedAllowedAttributeCode': 'BRD-02106',
                'value': 'Damage Control',
                'sequence': null
              }
            }
          ],
          'ownByProductItem': false
        }
      ],
      'productCategoryResponses': [{
        'id': '168acd65-d0e7-428a-a00a-e9cb17bfcf44',
        'name': 'Long Dress',
        'categoryCode': '10510'
      }],
      'categories': ['Fashion Wanita', 'Dress', 'Long Dress'],
      'categoriesEnglish': ['Fashion Wanita ENGLISH', 'Sepatu English', 'Sepatu Kece English']
    }
    const productData = flow2Store()
    productData.originalProductData = response
    productDetailService.getRequiredAttrData()
  })
  it('calculateFlow2Scoring', () => {
    const catData = {
      categoryAttributes: [{
        attributeCode: 'BR-M036969',
        attributeType: 'DEFINING_ATTRIBUTE',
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
      }],
      shippingResponses: []
    }
    const categoryAttribute = flow1Store()
    categoryAttribute.categoryData = catData
    const response = {
      'images': [{'id': 'b3b1c096-bf79-4ad9-9566-9db4e1445d2d',
        'locationPath': '/100/MTA-0892827/puma_apiautomation_full017.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': '12c190f1d975aa2543e92725e857811d',
        'active': true,
        'originalImage': false,
        'edited': false,
        'revised': false,
        'mainImages': true,
        'commonImage': true
      }, {
        'id': '23d16ec1-05ce-41f8-ab92-1c00abdefaf9',
        'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': null,
        'active': false,
        'mainImages': true,
        'commonImage': false
      }],
      'productItemResponses': [{
        'id': '09370188-2151-4883-a622-0cd33b1b4dc0',
        'generatedItemName': 'dress 12 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914691001',
        'skuCode': 'MTA-0410273-00002',
        'activated': false,
        'viewable': false,
        'hash': 'ffYFOZu7lBDg4anx9OhYi4tn4VwgYAkCdqYSJUmbEvY=',
        'images': [{
          'id': 'a83cd4d0-e3a9-4c1a-a3e3-4dd3160cceb7',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'variantCreation': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '12'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'variantCreation': true,
            'variantCreatingUI': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': null
        }],
        'dangerousGoodsLevel': 0
      }],
      'productAttributeResponses': [
        {
          'id': '3a2a3944-1aae-4160-9a18-3b9d813a91da',
          'attribute': {
            'id': '7d60a72f-27da-41cf-868a-816a7c09a006',
            'name': 'Aroma',
            'attributeCode': 'AR-0037110',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'TkUtMjAwMDM5NA==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Aroma descriptive',
            'descriptionEnglish': 'TkUtMjAwMDM5NA==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Aroma',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '613f34eb-b9cd-4c82-b674-252e7138f28b',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '2',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000030',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '987a8bd0-80b3-4b79-b915-9433af7155cd',
                'predefinedAllowedAttributeCode': 'WA-2000030-00005',
                'value': 'CHECK101',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000031',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '7f95ec53-2a03-4ead-8a4c-c5f28d6f768a',
          'attribute': {
            'id': '8587e4a0-fad6-49b4-a21d-1b88aa2d1a28',
            'name': 'Artist',
            'attributeCode': 'AR-0036954',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'TkUtMjAwMDM5NA==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Artist',
            'descriptionEnglish': 'TkUtMjAwMDM5NA==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Artist',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'bdfd5bff-613c-4ff7-9ec3-7a3e52f3abc7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '23',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'bddcb55c-d4d6-4dd8-b348-ea53f38ef829',
          'attribute': {
            'id': '0aba67b9-4da8-40cd-b110-6adab8d39c0f',
            'name': 'Warna_Predefined_False',
            'attributeCode': 'WA-2000032',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'V2FybmFfUHJlZGVmaW5lZF9GYWxzZQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Warna_Predefined_False',
            'descriptionEnglish': 'V2FybmFfUHJlZGVmaW5lZF9GYWxzZQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna_Predefined_False',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'd0422ef1-9272-43d5-ab48-3fe74c4d21bd',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '131b72f8-a28f-4abd-a02e-58276e3c835a',
                'predefinedAllowedAttributeCode': 'WA-2000032-00001',
                'value': 'white',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '3d90f869-eb2c-4371-b1c6-9c21afb172dc',
          'attribute': {
            'id': 'c2224665-a2d6-4afc-a372-d7fdc816343b',
            'name': 'Ukuran',
            'attributeCode': 'UH-M000151',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIEhlbG0gKE9sZCBBdHRyaWJ1dGUgdW50dWsgS2F0ZWdvcmkgTWFzdGVyIDExKQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Size',
            'descriptionEnglish': 'VWt1cmFuIEhlbG0gKE9sZCBBdHRyaWJ1dGUgdW50dWsgS2F0ZWdvcmkgTWFzdGVyIDExKSBlbmdsaXNo',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Ukuran',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'c4018173-5d8e-4c01-838d-5aaa5368dd75',
              'allowedAttributeValue': {
                'id': '85d22b9f-f21a-4e8a-81cb-fc670d8a52e1',
                'allowedAttributeCode': 'UH-M000151-00004',
                'value': 'L',
                'sequence': 40
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            },
            {
              'id': '48a5fdd3-0e36-4091-b08c-cc23d36f2438',
              'allowedAttributeValue': {
                'id': 'd4404d40-8fc8-41e1-a29d-5baad1fd0a83',
                'allowedAttributeCode': 'UH-M000151-00003',
                'value': 'M',
                'sequence': 30
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1f0e0d94-fe0b-4b55-91f8-52f6f2b932ca',
          'attribute': {
            'id': 'cfad93be-0834-487b-ac35-7e37ab4ea1c3',
            'name': 'Warna',
            'attributeCode': 'WA-2000046',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': true,
            'description': 'Q29sb3I=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'Q29sb3I=',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '4f8718bb-46b2-4c4f-a597-32e7ccc43bde',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': 'red',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '5aeba49a-60dc-4a9e-9fd8-2d58562dd835',
          'attribute': {
            'id': 'd58fcc6b-a9c0-4488-a60d-43c759b8354c',
            'name': 'Warna',
            'attributeCode': 'WA-0036753',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': true,
            'description': 'V2FybmEgKGRlc2NyaXB0aXZlKQ==',
            'skuValue': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'V2FybmE=',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '67a3f2c7-eed4-4ece-bcbf-e1c68acf3b73',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '-',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1dbbddf8-52cf-43b8-aa14-fdd511d641fe',
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Brand',
            'descriptionEnglish': 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Brand',
          'sequence': null,
          'productAttributeValues': [
            {
              'id': '5d16de11-1925-497b-ad7f-0a1306cfe4f7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '17b830ca-6803-4be2-a46b-ca86150e0b7d',
                'predefinedAllowedAttributeCode': 'BRD-02106',
                'value': 'Damage Control',
                'sequence': null
              }
            }
          ],
          'ownByProductItem': false
        }
      ],
      'productCategoryResponses': [{'name': 'Apple'}],
      'categories': ['Fashion Wanita', 'Dress', 'Long Dress'],
      'categoriesEnglish': ['Fashion Wanita ENGLISH', 'Sepatu English', 'Sepatu Kece English'],
      'createdBy': 'ratandeep@mail.com',
      'createdDate': 1555163091944,
      'version': 0
    }
    const productData = flow2Store()
    productData.originalProductData = response
    productDetailService.calculateFlow2Scoring()
  })
  it('calculateVariantAttrFlow2Score matchedAtrr', () => {
    const response = {
      'productAttributeResponses': [
        {
          'id': '3a2a3944-1aae-4160-9a18-3b9d813a91da',
          'attribute': {
            'id': '7d60a72f-27da-41cf-868a-816a7c09a006',
            'name': 'Aroma',
            'attributeCode': 'BR-M036969',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': false,
            'description': 'TkUtMjAwMDM5NA==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Aroma descriptive',
            'descriptionEnglish': 'TkUtMjAwMDM5NA==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Aroma',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '613f34eb-b9cd-4c82-b674-252e7138f28b',
              'allowedAttributeValue': {value: '123'},
              'descriptiveAttributeValue': '',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        }
      ],
      'productCategoryResponses': [{
        'id': '168acd65-d0e7-428a-a00a-e9cb17bfcf44',
        'name': 'Long Dress',
        'categoryCode': '10510'
      }],
      'categories': ['Fashion Wanita', 'Dress', 'Long Dress'],
      'categoriesEnglish': ['Fashion Wanita ENGLISH', 'Sepatu English', 'Sepatu Kece English']
    }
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
            attributeType: 'DEFINING_ATTRIBUTE',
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
    }
    const flow2 = flow2Store()
    const flow1 = flow1Store()
    flow2.originalProductData = response
    flow1.categoryData = catAttributes.body.value
    productDetailService.calculateVariantAttrFlow2Score()
  })
  it('calculateVariantAttrFlow2Score', () => {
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
            attributeType: 'DEFINING_ATTRIBUTE',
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
    }
    const flow1 = flow1Store()
    flow1.categoryData = catAttributes.body.value
    const response = {
      'productAttributeResponses': [
        {
          'id': '3a2a3944-1aae-4160-9a18-3b9d813a91da',
          'attribute': {
            'id': '7d60a72f-27da-41cf-868a-816a7c09a006',
            'name': 'Aroma',
            'attributeCode': 'BR-M036969',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': false,
            'description': 'TkUtMjAwMDM5NA==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Aroma descriptive',
            'descriptionEnglish': 'TkUtMjAwMDM5NA==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Aroma',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '613f34eb-b9cd-4c82-b674-252e7138f28b',
              'allowedAttributeValue': {value: ''},
              'descriptiveAttributeValue': '',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        }
      ],
      'productCategoryResponses': [{
        'id': '168acd65-d0e7-428a-a00a-e9cb17bfcf44',
        'name': 'Long Dress',
        'categoryCode': '10510'
      }],
      'categories': ['Fashion Wanita', 'Dress', 'Long Dress'],
      'categoriesEnglish': ['Fashion Wanita ENGLISH', 'Sepatu English', 'Sepatu Kece English']
    }
    const store = flow2Store()
    store.originalProductData = response
    productDetailService.calculateVariantAttrFlow2Score()
  })
  it('calculateVariantAttrFlow2Score else', () => {
    const response = {
      'productAttributeResponses': [
        {
          'id': '3a2a3944-1aae-4160-9a18-3b9d813a91da',
          'attribute': {
            'id': '7d60a72f-27da-41cf-868a-816a7c09a006',
            'name': 'Aroma',
            'attributeCode': 'BR-M036969',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': false,
            'description': 'TkUtMjAwMDM5NA==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Aroma descriptive',
            'descriptionEnglish': 'TkUtMjAwMDM5NA==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Aroma',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '613f34eb-b9cd-4c82-b674-252e7138f28b',
              'allowedAttributeValue': {value: '123'},
              'descriptiveAttributeValue': '',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        }
      ],
      'productCategoryResponses': [{
        'id': '168acd65-d0e7-428a-a00a-e9cb17bfcf44',
        'name': 'Long Dress',
        'categoryCode': '10510'
      }],
      'categories': ['Fashion Wanita', 'Dress', 'Long Dress'],
      'categoriesEnglish': ['Fashion Wanita ENGLISH', 'Sepatu English', 'Sepatu Kece English']
    }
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
            attributeCode: 'BR-M03696',
            attributeType: 'DEFINING_ATTRIBUTE',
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
    }
    const flow1 = flow1Store()
    const flow2 = flow2Store()
    flow2.originalProductData = response
    flow1.categoryData = catAttributes.body.value
    productDetailService.calculateVariantAttrFlow2Score()
  })
  it('calcualteImageAndEanScore content and metadata', () => {
    productDetailStore().mutateProductItemPickupPoint({content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name'}],
      metadata: {
        'page': 0,
        'size': 50,
        'totalItems': 1
      }})
    productDetailService.calcualteImageAndEanScore()
  })
  it('calcualteImageAndEanScore upc code', () => {
    productDetailStore().mutateProductItemPickupPoint({content: [{'upcCode': '123'}]})
    productDetailService.calcualteImageAndEanScore()
  })
  it('calcualteImageAndEanScore upc code length 0', () => {
    productDetailStore().mutateProductItemPickupPoint({content: [{'upcCode': []}]})
    productDetailService.calcualteImageAndEanScore()
  })
  it('calcualteImageAndEanScore no content', () => {
    productDetailStore().mutateProductItemPickupPoint({content: []})
    productDetailService.calcualteImageAndEanScore()
  })
  it('calcualteImageAndEanScore duplicateUsp', () => {
    productDetailStore().mutateProductItemPickupPoint({content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', 'upcCode': '123'},
      {itemSku: 'TOQ-15100-10000-112001', itemName: 'product item name', 'upcCode': '123'}],
    metadata: {
      'page': 0,
      'size': 50,
      'totalItems': 1
    }})
    productDetailService.calcualteImageAndEanScore()
  })
  it('updateProductDetailsForCreate', () => {
    const response = {
      'id': '8a648d92-85e7-47f8-912e-4f3c4c9d237b',
      'productCode': 'MTA-0433519',
      'name': 'dress',
      'length': 11.0,
      'width': 111.0,
      'weight': 111.0,
      'height': 111.0,
      'shippingWeight': 0.23,
      'description': 'PHA+ZHJlc3M8L3A+',
      'longDescription': 'PHA+ZHJlc3M8L3A+',
      'brand': 'Longview',
      'brandCode': 'BR-M036969-08411',
      'brandApprovalStatus': 'APPROVED',
      'uniqueSellingPoint': '<p>dress</p>',
      'uom': 'PC',
      'activated': false,
      'viewable': false,
      'productStory': null,
      'specificationDetail': '-',
      'url': '',
      'images': [{'id': 'b3b1c096-bf79-4ad9-9566-9db4e1445d2d',
        'locationPath': '/100/MTA-0892827/puma_apiautomation_full018.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': '12c190f1d975aa2543e92725e857811d',
        'active': true,
        'originalImage': false,
        'edited': false,
        'revised': false,
        'mainImages': true,
        'commonImage': true
      }, {
        'id': '23d16ec1-05ce-41f8-ab92-1c00abdefaf9',
        'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
        'sequence': 0,
        'markForDelete': false,
        'hashCode': null,
        'active': false,
        'mainImages': true,
        'commonImage': false
      }],
      'preOrder': {
        'isPreOrder': false,
        'preOrderType': null,
        'preOrderValue': null,
        'preOrderDate': null
      },
      'productType': 1,
      'promoSKU': false,
      'productItemResponses': [{
        'id': '09370188-2151-4883-a622-0cd33b1b4dc0',
        'generatedItemName': 'dress 12 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914691001',
        'skuCode': 'MTA-0410273-00002',
        'activated': false,
        'viewable': false,
        'hash': 'ffYFOZu7lBDg4anx9OhYi4tn4VwgYAkCdqYSJUmbEvY=',
        'images': [{
          'id': 'a83cd4d0-e3a9-4c1a-a3e3-4dd3160cceb7',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'variantCreation': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '12'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'variantCreation': true,
            'variantCreatingUI': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': null
        }],
        'dangerousGoodsLevel': 0
      }, {
        'id': '7162b115-eb6c-4682-af77-ce268f02e5dd',
        'generatedItemName': 'dress 10 3000K',
        'itemLength': null,
        'itemWidth': null,
        'itemHeight': null,
        'itemWeight': null,
        'itemDeliveryWeight': null,
        'upcCode': '15551630914665665',
        'skuCode': 'MTA-0410273-00001',
        'activated': false,
        'viewable': false,
        'hash': 'QfGx0AYYRGpAKNDWp3onTDfZVQ1XGrOUcITR0h07dyU=',
        'images': [{
          'id': 'f47bf716-7030-4b8c-994c-e65d4cc63312',
          'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
          'sequence': 0,
          'markForDelete': false,
          'hashCode': null,
          'active': false,
          'mainImages': true
        }],
        'productItemAttributeValueResponses': [{
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': 'Longview'
        }, {
          'attribute': {
            'id': 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
            'name': 'Warna',
            'attributeCode': 'WA-0000002',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': false,
            'description': 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEp',
            'skuValue': false,
            'variantCreation': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '3000K'
        }, {
          'attribute': {
            'id': '2d4451a5-9e68-4949-bbba-d9f608e826b6',
            'name': 'Ukuran',
            'attributeCode': 'UL-M000064',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': '10'
        }, {
          'attribute': {
            'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
            'name': 'Family Colour',
            'attributeCode': 'FA-2000033',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': false,
            'description': 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
            'skuValue': false,
            'variantCreation': true,
            'variantCreatingUI': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'basicView': true
          },
          'value': null
        }],
        'dangerousGoodsLevel': 0
      }],
      'productAttributeResponses': [
        {
          'id': '3a2a3944-1aae-4160-9a18-3b9d813a91da',
          'attribute': {
            'id': '7d60a72f-27da-41cf-868a-816a7c09a006',
            'name': 'Aroma',
            'attributeCode': 'AR-0037110',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'TkUtMjAwMDM5NA==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Aroma descriptive',
            'descriptionEnglish': 'TkUtMjAwMDM5NA==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Aroma',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '613f34eb-b9cd-4c82-b674-252e7138f28b',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '2',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000030',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '987a8bd0-80b3-4b79-b915-9433af7155cd',
                'predefinedAllowedAttributeCode': 'WA-2000030-00005',
                'value': 'CHECK101',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'af4cb3cf-880a-48dd-92d5-4b657a1f3a01',
          'attribute': {
            'id': 'b33bb75b-1e4e-4258-91ee-f80e948719e7',
            'name': 'Warna',
            'attributeCode': 'WA-2000031',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'UHJlZGVmaW5lZF9XYXJuYQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '54f1d9e1-7081-4b9f-a1d1-a4c47baab64f',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '7f95ec53-2a03-4ead-8a4c-c5f28d6f768a',
          'attribute': {
            'id': '8587e4a0-fad6-49b4-a21d-1b88aa2d1a28',
            'name': 'Artist',
            'attributeCode': 'AR-0036954',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': false,
            'description': 'TkUtMjAwMDM5NA==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Artist',
            'descriptionEnglish': 'TkUtMjAwMDM5NA==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Artist',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'bdfd5bff-613c-4ff7-9ec3-7a3e52f3abc7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '23',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': 'bddcb55c-d4d6-4dd8-b348-ea53f38ef829',
          'attribute': {
            'id': '0aba67b9-4da8-40cd-b110-6adab8d39c0f',
            'name': 'Warna_Predefined_False',
            'attributeCode': 'WA-2000032',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'V2FybmFfUHJlZGVmaW5lZF9GYWxzZQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Warna_Predefined_False',
            'descriptionEnglish': 'V2FybmFfUHJlZGVmaW5lZF9GYWxzZQ==',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna_Predefined_False',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'd0422ef1-9272-43d5-ab48-3fe74c4d21bd',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '131b72f8-a28f-4abd-a02e-58276e3c835a',
                'predefinedAllowedAttributeCode': 'WA-2000032-00001',
                'value': 'white',
                'sequence': 0
              }
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '3d90f869-eb2c-4371-b1c6-9c21afb172dc',
          'attribute': {
            'id': 'c2224665-a2d6-4afc-a372-d7fdc816343b',
            'name': 'Ukuran',
            'attributeCode': 'UH-M000151',
            'attributeType': 'DEFINING_ATTRIBUTE',
            'searchAble': true,
            'description': 'VWt1cmFuIEhlbG0gKE9sZCBBdHRyaWJ1dGUgdW50dWsgS2F0ZWdvcmkgTWFzdGVyIDExKQ==',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Size',
            'descriptionEnglish': 'VWt1cmFuIEhlbG0gKE9sZCBBdHRyaWJ1dGUgdW50dWsgS2F0ZWdvcmkgTWFzdGVyIDExKSBlbmdsaXNo',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Ukuran',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': 'c4018173-5d8e-4c01-838d-5aaa5368dd75',
              'allowedAttributeValue': {
                'id': '85d22b9f-f21a-4e8a-81cb-fc670d8a52e1',
                'allowedAttributeCode': 'UH-M000151-00004',
                'value': 'L',
                'sequence': 40
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            },
            {
              'id': '48a5fdd3-0e36-4091-b08c-cc23d36f2438',
              'allowedAttributeValue': {
                'id': 'd4404d40-8fc8-41e1-a29d-5baad1fd0a83',
                'allowedAttributeCode': 'UH-M000151-00003',
                'value': 'M',
                'sequence': 30
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1f0e0d94-fe0b-4b55-91f8-52f6f2b932ca',
          'attribute': {
            'id': 'cfad93be-0834-487b-ac35-7e37ab4ea1c3',
            'name': 'Warna',
            'attributeCode': 'WA-2000046',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': true,
            'description': 'Q29sb3I=',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'Q29sb3I=',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': true,
            'mandatory': false,
            'basicView': false
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '4f8718bb-46b2-4c4f-a597-32e7ccc43bde',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': 'red',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '5aeba49a-60dc-4a9e-9fd8-2d58562dd835',
          'attribute': {
            'id': 'd58fcc6b-a9c0-4488-a60d-43c759b8354c',
            'name': 'Warna',
            'attributeCode': 'WA-0036753',
            'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
            'searchAble': true,
            'description': 'V2FybmEgKGRlc2NyaXB0aXZlKQ==',
            'skuValue': true,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Color',
            'descriptionEnglish': 'V2FybmE=',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': true,
            'basicView': true
          },
          'productAttributeName': 'Warna',
          'sequence': 0,
          'productAttributeValues': [
            {
              'id': '67a3f2c7-eed4-4ece-bcbf-e1c68acf3b73',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': '-',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }
          ],
          'ownByProductItem': false
        },
        {
          'id': '1dbbddf8-52cf-43b8-aa14-fdd511d641fe',
          'attribute': {
            'id': '176cff65-5e57-4458-920d-2d120d471d22',
            'name': 'Brand',
            'attributeCode': 'BR-M036969',
            'attributeType': 'PREDEFINED_ATTRIBUTE',
            'searchAble': true,
            'description': 'QnJhbmQgKFByZWRlZmluZWQp',
            'skuValue': false,
            'allowedAttributeValues': null,
            'predefinedAllowedAttributeValues': null,
            'nameEnglish': 'Brand',
            'descriptionEnglish': 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
            'screeningMandatory': false,
            'variantCreatingUI': false,
            'variantCreation': false,
            'mandatory': false,
            'basicView': true
          },
          'productAttributeName': 'Brand',
          'sequence': null,
          'productAttributeValues': [
            {
              'id': '5d16de11-1925-497b-ad7f-0a1306cfe4f7',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue': {
                'id': '17b830ca-6803-4be2-a46b-ca86150e0b7d',
                'predefinedAllowedAttributeCode': 'BRD-02106',
                'value': 'Damage Control',
                'sequence': null
              }
            }
          ],
          'ownByProductItem': false
        }
      ],
      'productCategoryResponses': [],
      'categories': ['Fashion Wanita', 'Dress', 'Long Dress'],
      'categoriesEnglish': ['Fashion Wanita ENGLISH', 'Sepatu English', 'Sepatu Kece English'],
      'createdBy': 'ratandeep@mail.com',
      'createdDate': 1555163091944,
      'version': 0
    }
    flow1Store().mutateIsDuplicateProduct(false)
    flow1Store().mutateIsExistingProduct(false)
    productDetailService.updateProductDetailsForCreate(response, 'callback')
  })

  it('calculateInitialScoreForPdpAndCopy', () => {
    const productDetails = {
      body: {
        'success': true,
        'requestId': 'sachin.chippalkatti@gdn-commerce.com--8217893505892013674',
        'value': {
          'id': '6038f58de4b0d186aeee444c',
          'productSku': 'TOQ-15779-06598',
          'productCode': 'MTA-0517665',
          'businessPartnerCode': 'TOQ-15779',
          'synchronize': true,
          'productName': 'testUSP22212',
          'productType': 2,
          'categoryCode': 'AS-1000019',
          'categoryName': 'Ashok 31',
          'categoryHierarchy': 'Ashok 1 > Ashok 2 > Ashok 31',
          'brand': 'Samson',
          'description': '<p>bvjdxbcz</p>',
          'specificationDetail': '<ul><li>Brand<ul><li>Samson</li></ul></li><li>Aksesoris<ul><li>3</li></ul></li></ul>',
          'uniqueSellingPoint': '• Case Premium Bagian Belakang Dove Transparan , Kelebihan :~Bagian belakang dove.~Ada crack / Anti jatuh.~Bagian belakang transparan tampil elegant~Anti Pecah / Sobek karena pakai bahan lentur.~Penuh warna glosy di List sekelilingnya~Slim dan pas di gengam di tangan~Anti lecet karena menggunakan Kualitas bahan terbaik~Lepas pasang sangat mudah , tidak keras / kasar.',
          'productStory': null,
          'productItemResponses': [],
          'productLevel3Logistics': [
            {
              'logisticProductCode': 'GOSEND',
              'logisticProductName': 'GOSEND Instant',
              'requiredLongLat': true,
              'highlightedInformation': 'high',
              'selected': false
            },
            {
              'logisticProductCode': 'GOSEND_INSTANT_HD',
              'logisticProductName': 'GOSEND_INSTANT_HD',
              'requiredLongLat': true,
              'highlightedInformation': null,
              'selected': false
            },
            {
              'logisticProductCode': 'GOSEND_SAMEDAY',
              'logisticProductName': 'GOSEND Sameday',
              'requiredLongLat': true,
              'highlightedInformation': null,
              'selected': true
            },
            {
              'logisticProductCode': 'GRAB_INSTANT_HD',
              'logisticProductName': 'GRAB_INSTANT_HD',
              'requiredLongLat': true,
              'highlightedInformation': null,
              'selected': false
            },
            {
              'logisticProductCode': 'GRAB_SAMEDAY',
              'logisticProductName': 'GRAB Sameday',
              'requiredLongLat': true,
              'highlightedInformation': '<p>Batas autocancel<span> </span><strong>1 hari kerja</strong>. Fulfillment hanya dapat dilakukan pukul 08.00 - 15.30.</p>',
              'selected': false
            },
            {
              'logisticProductCode': 'JNE',
              'logisticProductName': 'JNE Regular',
              'requiredLongLat': false,
              'highlightedInformation': null,
              'selected': true
            },
            {
              'logisticProductCode': 'RPX_COD',
              'logisticProductName': 'RPX COD (ERP)',
              'requiredLongLat': false,
              'highlightedInformation': null,
              'selected': true
            }
          ],
          'attributes': [
            {
              'id': null,
              'attributeCode': 'BR-M0369691',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': ['abc'
              ],
              'skuValue': true,
              'attributeName': 'Detail Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M0369691',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'Full Warranty'
              ],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': true,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000095',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                '10 Tahun'
              ],
              'skuValue': true,
              'attributeName': 'Lama Garansi',
              'itemSku': null,
              'variantCreation': false,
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
              'attributeCode': 'KO-2000044',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7704'
              ],
              'skuValue': false,
              'attributeName': 'Kompatibilitas',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'MA-0000006',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '5566'
              ],
              'skuValue': false,
              'attributeName': 'Material',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'DI-2000028',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1133'
              ],
              'skuValue': false,
              'attributeName': 'Dimensi Produk',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'BE-2000032',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7986'
              ],
              'skuValue': false,
              'attributeName': 'Berat',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KE-2000092',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1630'
              ],
              'skuValue': false,
              'attributeName': 'Kelengkapan Paket',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000050',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '3097'
              ],
              'skuValue': false,
              'attributeName': 'Lain-lain',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'BR-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'PUMA'
              ],
              'skuValue': false,
              'attributeName': 'Brand',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            }
          ],
          'commonImages': [
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr1.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr2.jpg'
            }
          ],
          'url': '',
          'installationRequired': false,
          'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
          'enableEdit': true,
          'version': null,
          'wholesalePriceConfigEnabled': false,
          'productScore': {
            'MANDATORY_INFO_RULE': 15.0,
            'PRODUCT_TITLE_RULE': 0.0,
            'DESCRIPTION_RULE': 0.0,
            'USP_RULE': 5.0,
            'RECOMMENDED_ATTRIBUTE_RULE': 20.0,
            'REMAINING_ATTRIBUTE_RULE': 9.0,
            'VIDEO_URL_RULE': 0.0,
            'IMAGE_RULE': 0.0,
            'VARIANT_CREATING_RULE': 5.0,
            'EAN_UPC_RULE': 1.0,
            'TOTAL_SCORE': 55.0
          },
          'productEditable': true,
          'isSuspended': false,
          'distinctPickUpPoints': [
            {
              'pickupPointCode': null,
              'pickupPointName': null
            }
          ],
          'cogsViewable': false,
          'pristineSupportedCategory': false,
          'preOrder': {
            'isPreOrder': true,
            'preOrderType': 'WEEK',
            'preOrderValue': 10,
            'preOrderDate': null
          }
        },
        'version': 0
      }
    }
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = true
    const productStore = productDetailStore()
    productStore.itemSkuDetail = productDetails.body.value
    productDetailService.isNeedCorrection = false
    expect(productDetailService.calculateInitialScoreForPdpAndCopy()).toBeUndefined()
  })
  it('calculateInitialScoreForPdpAndCopy for non duplicate product', () => {
    const productDetails = {
      body: {
        'success': true,
        'requestId': 'sachin.chippalkatti@gdn-commerce.com--8217893505892013674',
        'value': {
          'id': '6038f58de4b0d186aeee444c',
          'productSku': 'TOQ-15779-06598',
          'productCode': 'MTA-0517665',
          'businessPartnerCode': 'TOQ-15779',
          'synchronize': true,
          'productName': 'testUSP22212',
          'productType': 2,
          'categoryCode': 'AS-1000019',
          'categoryName': 'Ashok 31',
          'categoryHierarchy': 'Ashok 1 > Ashok 2 > Ashok 31',
          'brand': 'Samson',
          'description': '<p>bvjdxbcz</p>',
          'specificationDetail': '<ul><li>Brand<ul><li>Samson</li></ul></li><li>Aksesoris<ul><li>3</li></ul></li></ul>',
          'uniqueSellingPoint': '• Case Premium Bagian Belakang Dove Transparan , Kelebihan :~Bagian belakang dove.~Ada crack / Anti jatuh.~Bagian belakang transparan tampil elegant~Anti Pecah / Sobek karena pakai bahan lentur.~Penuh warna glosy di List sekelilingnya~Slim dan pas di gengam di tangan~Anti lecet karena menggunakan Kualitas bahan terbaik~Lepas pasang sangat mudah , tidak keras / kasar.',
          'productStory': null,
          'productItemResponses': [],
          'productLevel3Logistics': [
            {
              'logisticProductCode': 'GOSEND',
              'logisticProductName': 'GOSEND Instant',
              'requiredLongLat': true,
              'highlightedInformation': 'high',
              'selected': false
            },
            {
              'logisticProductCode': 'GOSEND_INSTANT_HD',
              'logisticProductName': 'GOSEND_INSTANT_HD',
              'requiredLongLat': true,
              'highlightedInformation': null,
              'selected': false
            },
            {
              'logisticProductCode': 'GOSEND_SAMEDAY',
              'logisticProductName': 'GOSEND Sameday',
              'requiredLongLat': true,
              'highlightedInformation': null,
              'selected': true
            },
            {
              'logisticProductCode': 'GRAB_INSTANT_HD',
              'logisticProductName': 'GRAB_INSTANT_HD',
              'requiredLongLat': true,
              'highlightedInformation': null,
              'selected': false
            },
            {
              'logisticProductCode': 'GRAB_SAMEDAY',
              'logisticProductName': 'GRAB Sameday',
              'requiredLongLat': true,
              'highlightedInformation': '<p>Batas autocancel<span> </span><strong>1 hari kerja</strong>. Fulfillment hanya dapat dilakukan pukul 08.00 - 15.30.</p>',
              'selected': false
            },
            {
              'logisticProductCode': 'JNE',
              'logisticProductName': 'JNE Regular',
              'requiredLongLat': false,
              'highlightedInformation': null,
              'selected': true
            },
            {
              'logisticProductCode': 'RPX_COD',
              'logisticProductName': 'RPX COD (ERP)',
              'requiredLongLat': false,
              'highlightedInformation': null,
              'selected': true
            }
          ],
          'attributes': [
            {
              'id': null,
              'attributeCode': 'BR-M0369691',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': ['abc'
              ],
              'skuValue': true,
              'attributeName': 'Detail Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M0369691',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'Full Warranty'
              ],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': true,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000095',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                '10 Tahun'
              ],
              'skuValue': true,
              'attributeName': 'Lama Garansi',
              'itemSku': null,
              'variantCreation': false,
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
              'attributeCode': 'KO-2000044',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7704'
              ],
              'skuValue': false,
              'attributeName': 'Kompatibilitas',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'MA-0000006',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '5566'
              ],
              'skuValue': false,
              'attributeName': 'Material',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'DI-2000028',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1133'
              ],
              'skuValue': false,
              'attributeName': 'Dimensi Produk',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'BE-2000032',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7986'
              ],
              'skuValue': false,
              'attributeName': 'Berat',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KE-2000092',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1630'
              ],
              'skuValue': false,
              'attributeName': 'Kelengkapan Paket',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000050',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '3097'
              ],
              'skuValue': false,
              'attributeName': 'Lain-lain',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'BR-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'PUMA'
              ],
              'skuValue': false,
              'attributeName': 'Brand',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            }
          ],
          'commonImages': [
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr1.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr2.jpg'
            }
          ],
          'url': '',
          'installationRequired': false,
          'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
          'enableEdit': true,
          'version': null,
          'wholesalePriceConfigEnabled': false,
          'productScore': {
            'MANDATORY_INFO_RULE': 15.0,
            'PRODUCT_TITLE_RULE': 0.0,
            'DESCRIPTION_RULE': 0.0,
            'USP_RULE': 5.0,
            'RECOMMENDED_ATTRIBUTE_RULE': 20.0,
            'REMAINING_ATTRIBUTE_RULE': 9.0,
            'VIDEO_URL_RULE': 0.0,
            'IMAGE_RULE': 0.0,
            'VARIANT_CREATING_RULE': 5.0,
            'EAN_UPC_RULE': 1.0,
            'TOTAL_SCORE': 55.0
          },
          'productEditable': true,
          'isSuspended': false,
          'distinctPickUpPoints': [
            {
              'pickupPointCode': null,
              'pickupPointName': null
            }
          ],
          'cogsViewable': false,
          'pristineSupportedCategory': false,
          'preOrder': {
            'isPreOrder': true,
            'preOrderType': 'WEEK',
            'preOrderValue': 10,
            'preOrderDate': null
          }
        },
        'version': 0
      }
    }
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = false
    const productStore = productDetailStore()
    productStore.itemSkuDetail = productDetails.body.value
    productDetailService.isNeedCorrection = false
    expect(productDetailService.calculateInitialScoreForPdpAndCopy()).toBeUndefined()
  })
  it('updatePPData', () => {
    const ppData = [
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 0,
        'productCode': 'MTA-48723872',
        'productSku': 'FBB-60021-00378',
        'skuCode': 'MTA-48723872-00001',
        'itemSku': 'FBB-60021-00378-00002',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'play black',
        'categoryCode': 'AL-1000036',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403675',
        'pickupPointName': 'fbb2',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 2,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': true,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': true,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 78870.0,
            'salePrice': 78870.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/104/MTA-48723872/lg_play_full01_fjzuguz9.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': false
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 0,
        'productCode': 'MTA-48723872',
        'productSku': 'FBB-60021-00378',
        'skuCode': 'MTA-48723872-00001',
        'itemSku': 'FBB-60021-00378-00002',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'play black',
        'categoryCode': 'AL-1000036',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403684',
        'pickupPointName': 'pickup 1',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 2,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': true,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 32233.0,
            'salePrice': 32233.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/104/MTA-48723872/lg_play_full01_fjzuguz9.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': false
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 0,
        'productCode': 'MTA-48723872',
        'productSku': 'FBB-60021-00378',
        'skuCode': 'MTA-48723872-00001',
        'itemSku': 'FBB-60021-00378-00002',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'play black',
        'categoryCode': 'AL-1000036',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403691',
        'pickupPointName': 'pickup 8',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 2,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': true,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 32233.0,
            'salePrice': 32233.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/104/MTA-48723872/lg_play_full01_fjzuguz9.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': false
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 0,
        'productCode': 'MTA-48723872',
        'productSku': 'FBB-60021-00378',
        'skuCode': 'MTA-48723872-00002',
        'itemSku': 'FBB-60021-00378-00001',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'play white',
        'categoryCode': 'AL-1000036',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403684',
        'pickupPointName': 'pickup 1',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 1,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': true,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 32233.0,
            'salePrice': 32233.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/104/MTA-48723872/lg_play_full01_fjzuguz9.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': false
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 0,
        'productCode': 'MTA-48723872',
        'productSku': 'FBB-60021-00378',
        'skuCode': 'MTA-48723872-00002',
        'itemSku': 'FBB-60021-00378-00001',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'play white',
        'categoryCode': 'AL-1000036',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403691',
        'pickupPointName': 'pickup 8',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 1,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': true,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 32233.0,
            'salePrice': 32233.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/104/MTA-48723872/lg_play_full01_fjzuguz9.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': false
      }
    ]
    validationObj.productItems.pickupPoints = [{
      fbbActivated: true
    }]
    const productDetailStores = productDetailStore()
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.productItemAttributes = [{name: 'Family Colour', attributeType: 'PREDEFINED_ATTRIBUTE', attributeCode: 'ATT_101'}, {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'AB-1234'}]
    productDetailStores.itemSkuDetail = {attributes: [
      {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'ABC-1234',mandatory: true, values: ['abc']},
      {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'ABC-1234',mandatory: true, values: ['abc12']},
      {attributeType: 'PREDEFINED_ATTRIBUTE', attributeCode: 'ABC-1234',mandatory: true, values: ['abc12']},
      {attributeType: 'DESCRIPTIVE_ATTRIBUTE',variantCreation: true, attributeCode: 'ABC-1234', values: ['abc']}]} 
    productDetailService.updatePPData(ppData)
    expect(validationObj.pickupPointIds).toEqual([])
  })
  it('updatePPData', () => {
    const commonStore = useCommonStore()
    commonStore.featureSwitchData.multiPickupPointEnabled = true
    commonStore.businessPartner = {
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        merchantType: 'CC'
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: true
    }
    const productDetailStores = productDetailStore()
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.productItemAttributes = [{name: 'Family Colour', attributeType: 'PREDEFINED_ATTRIBUTE', attributeCode: 'ATT_101'}, {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'AB-1234'}]
    productDetailStores.itemSkuDetail = {attributes: [
      {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'ABC-1234',mandatory: true, values: ['abc']},
      {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'ABC-1234',mandatory: true, values: ['abc12']},
      {attributeType: 'PREDEFINED_ATTRIBUTE', attributeCode: 'ABC-1234',mandatory: true, values: ['abc12']},
      {attributeType: 'DESCRIPTIVE_ATTRIBUTE',variantCreation: true, attributeCode: 'ABC-1234', values: ['abc']}]} 
    validationObj.pickupPointIds = 
    [{'cncActivated': false, 'fbbActivated': false, 'pickupPointId': 'PP-3403684', 'pickupPointName': 'pickup 1'},
     {'cncActivated': false, 'fbbActivated': false, 'pickupPointId': 'PP-3403691', 'pickupPointName': 'pickup 8'}]
    commonStore.featureSwitchData.mppForWhEnabled = true
    const ppData = [
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00001',
        'itemSku': 'FBB-60021-00415-00003',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info eee',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403674',
        'pickupPointName': 'fbb1',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 3,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': true,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': true,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00001',
        'itemSku': 'FBB-60021-00415-00003',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info eee',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403684',
        'pickupPointName': 'pickup 1',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 3,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00001',
        'itemSku': 'FBB-60021-00415-00003',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info eee',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403691',
        'pickupPointName': 'pickup 8',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 3,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00003',
        'itemSku': 'FBB-60021-00415-00002',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info www',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-34036789',
        'pickupPointName': 'fbb1',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 2,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': true,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': true,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00003',
        'itemSku': 'FBB-60021-00415-00002',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info www',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403684',
        'pickupPointName': 'pickup 1',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 2,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00003',
        'itemSku': 'FBB-60021-00415-00002',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info www',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403691',
        'pickupPointName': 'pickup 8',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 2,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00002',
        'itemSku': 'FBB-60021-00415-00001',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info qqq',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403674',
        'pickupPointName': 'fbb1',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 1,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': true,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': true,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00002',
        'itemSku': 'FBB-60021-00415-00001',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info qqq',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403684',
        'pickupPointName': 'pickup 1',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 1,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00002',
        'itemSku': 'FBB-60021-00415-00001',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info qqq',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403691',
        'pickupPointName': 'pickup 8',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 1,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      }
    ]
    validationObj.productItems[0].pickupPoints = [{
      fbbActivated: true
    }]
    flow1Stores.createNewProduct.productItemAttributes = [{name: 'Family Colour', attributeType: 'PREDEFINED_ATTRIBUTE', attributeCode: 'ATT_101'}, {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'AB-1234'}]
    productDetailStores.itemSkuDetail = {attributes: [
      {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'ABC-1234',mandatory: true, values: ['abc']},
      {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'ABC-1234',mandatory: true, values: ['abc12']},
      {attributeType: 'PREDEFINED_ATTRIBUTE', attributeCode: 'ABC-1234',mandatory: true, values: ['abc12']},
      {attributeType: 'DESCRIPTIVE_ATTRIBUTE',variantCreation: true, attributeCode: 'ABC-1234', values: ['abc']}]} 
    productDetailService.updatePPData(ppData)
    expect(validationObj.pickupPointIds).toEqual([{'cncActivated': false, 'fbbActivated': false, 'pickupPointId': 'PP-3403684', 'pickupPointName': 'pickup 1'}, {'cncActivated': false, 'fbbActivated': false, 'pickupPointId': 'PP-3403691', 'pickupPointName': 'pickup 8'}])
  })
  it('updatePPData', () => {
    const commonStore = useCommonStore()
    commonStore.featureSwitchData.multiPickupPointEnabled = true
    commonStore.featureSwitchData.mppForWhEnabled = false
    const ppData = [
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00001',
        'itemSku': 'FBB-60021-00415-00003',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info eee',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403674',
        'pickupPointName': 'fbb1',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 3,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [{wholesaleDiscount: {}}],
        'webSyncStock': true,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00001',
        'itemSku': 'FBB-60021-00415-00003',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info eee',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403684',
        'pickupPointName': 'pickup 1',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 3,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00001',
        'itemSku': 'FBB-60021-00415-00003',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info eee',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403691',
        'pickupPointName': 'pickup 8',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 3,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00003',
        'itemSku': 'FBB-60021-00415-00002',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info www',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-34036789',
        'pickupPointName': 'fbb1',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 2,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': true,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00003',
        'itemSku': 'FBB-60021-00415-00002',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info www',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403684',
        'pickupPointName': 'pickup 1',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 2,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00003',
        'itemSku': 'FBB-60021-00415-00002',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info www',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403691',
        'pickupPointName': 'pickup 8',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 2,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00002',
        'itemSku': 'FBB-60021-00415-00001',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info qqq',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403674',
        'pickupPointName': 'fbb1',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 1,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': true,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00002',
        'itemSku': 'FBB-60021-00415-00001',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info qqq',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403684',
        'pickupPointName': 'pickup 1',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 1,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00002',
        'itemSku': 'FBB-60021-00415-00001',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info qqq',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403691',
        'pickupPointName': 'pickup 8',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 1,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      }
    ]
    validationObj.pickupPointIds = 
    [{'cncActivated': false, 'fbbActivated': true, 'pickupPointId': 'PP-3403674', 'pickupPointName': 'fbb1'},
    {'cncActivated': false, 'fbbActivated': false, 'pickupPointId': 'PP-3403684', 'pickupPointName': 'pickup 1'},
    {'cncActivated': false, 'fbbActivated': false, 'pickupPointId': 'PP-3403691', 'pickupPointName': 'pickup 8'},
    {'cncActivated': false, 'fbbActivated': true, 'pickupPointId': 'PP-34036789', 'pickupPointName': 'fbb1'}]
    validationObj.productItems[0].pickupPoints = [{
      fbbActivated: false
    }]
    const productDetailStores = productDetailStore()
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.productItemAttributes = [{name: 'Family Colour', attributeType: 'PREDEFINED_ATTRIBUTE', attributeCode: 'ATT_101'}, {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'AB-1234'}]
    productDetailStores.itemSkuDetail = {attributes: [
      {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'ABC-1234',mandatory: true, values: ['abc']},
      {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'ABC-1234',mandatory: true, values: ['abc12']},
      {attributeType: 'PREDEFINED_ATTRIBUTE', attributeCode: 'ABC-1234',mandatory: true, values: ['abc12']},
      {attributeType: 'DESCRIPTIVE_ATTRIBUTE',variantCreation: true, attributeCode: 'ABC-1234', values: ['abc']}]} 
    productDetailService.updatePPData(ppData)
    expect(validationObj.pickupPointIds).toEqual(
      [{'cncActivated': false, 'fbbActivated': true, 'pickupPointId': 'PP-3403674', 'pickupPointName': 'fbb1'},
        {'cncActivated': false, 'fbbActivated': false, 'pickupPointId': 'PP-3403684', 'pickupPointName': 'pickup 1'},
        {'cncActivated': false, 'fbbActivated': false, 'pickupPointId': 'PP-3403691', 'pickupPointName': 'pickup 8'},
        {'cncActivated': false, 'fbbActivated': true, 'pickupPointId': 'PP-34036789', 'pickupPointName': 'fbb1'}])
  })
  it('updatePPData', () => {
    const commonStore = useCommonStore()
    commonStore.featureSwitchData.multiPickupPointEnabled = true
    commonStore.featureSwitchData.mppForWhEnabled = false
    const ppData = [
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00001',
        'itemSku': 'FBB-60021-00415-00003',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info eee',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403674',
        'pickupPointName': 'fbb1',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 3,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': null,
        'webSyncStock': true,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00001',
        'itemSku': 'FBB-60021-00415-00003',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info eee',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403684',
        'pickupPointName': 'pickup 1',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 3,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00001',
        'itemSku': 'FBB-60021-00415-00003',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info eee',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403691',
        'pickupPointName': 'pickup 8',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 3,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00003',
        'itemSku': 'FBB-60021-00415-00002',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info www',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-34036789',
        'pickupPointName': 'fbb1',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 2,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': true,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00003',
        'itemSku': 'FBB-60021-00415-00002',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info www',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403684',
        'pickupPointName': 'pickup 1',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 2,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00003',
        'itemSku': 'FBB-60021-00415-00002',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info www',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403691',
        'pickupPointName': 'pickup 8',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 2,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00002',
        'itemSku': 'FBB-60021-00415-00001',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info qqq',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403674',
        'pickupPointName': 'fbb1',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 1,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': true,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00002',
        'itemSku': 'FBB-60021-00415-00001',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info qqq',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403684',
        'pickupPointName': 'pickup 1',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 1,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      },
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': 1,
        'productCode': 'MTA-48724149',
        'productSku': 'FBB-60021-00415',
        'skuCode': 'MTA-48724149-00002',
        'itemSku': 'FBB-60021-00415-00001',
        'merchantSku': null,
        'merchantCode': 'FBB-60021',
        'itemName': 'edit_info qqq',
        'categoryCode': 'AK-1000178',
        'priceEditDisabledReason': [],
        'pickupPointCode': 'PP-3403691',
        'pickupPointName': 'pickup 8',
        'pickupPointCncActive': false,
        'productScore': 25.0,
        'itemNumber': 1,
        'lateFulfillment': true,
        'freeSample': false,
        'suspended': false,
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'enableEdit': false,
        'wholesalePriceActivated': null,
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': false,
        'fbbActivated': false,
        'productSyncStatus': true,
        'productType': 3,
        'promoTypes': [],
        'activePromoBundlings': [],
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 123.0,
            'salePrice': 123.0,
            'discountAmount': 0.0,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'b2bFields': {
          'managed': true,
          'basePrice': 200
        },
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }
        ],
        'categoryId': null,
        'categoryName': null,
        'categoryHierarchy': null,
        'upcCode': '',
        'images': [
          {
            'id': null,
            'mainImages': true,
            'sequence': 0,
            'locationPath': '/catalog-image/102/MTA-48724149/kitkat_edit-info_full01_lmtzynny.jpg',
            'activeLocation': true,
            'commonImage': true,
            'markForDelete': false
          }
        ],
        'rejected': false,
        'productItemWholesalePrices': [],
        'webSyncStock': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 0,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'cogs': null,
        'cogsErrorCode': null,
        'lockPriceUpdate': false,
        'priceUpdateCriteria': [],
        'priceNeedRevision': false,
        'archived': true
      }
    ]
    validationObj.pickupPointIds = 
    [{'cncActivated': false, 'fbbActivated': true, 'pickupPointId': 'PP-3403674', 'pickupPointName': 'fbb1'},
    {'cncActivated': false, 'fbbActivated': false, 'pickupPointId': 'PP-3403684', 'pickupPointName': 'pickup 1'},
    {'cncActivated': false, 'fbbActivated': false, 'pickupPointId': 'PP-3403691', 'pickupPointName': 'pickup 8'},
    {'cncActivated': false, 'fbbActivated': true, 'pickupPointId': 'PP-34036789', 'pickupPointName': 'fbb1'}]
    validationObj.productItems[0].pickupPoints = [{
      fbbActivated: false
    }]
    const productDetailStores = productDetailStore()
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.productItemAttributes = [{name: 'Family Colour', attributeType: 'PREDEFINED_ATTRIBUTE', attributeCode: 'ATT_101'}, {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'AB-1234'}]
    productDetailStores.itemSkuDetail = {attributes: [
      {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'ABC-1234',mandatory: true, values: ['abc']},
      {attributeType: 'DEFINING_ATTRIBUTE', attributeCode: 'ABC-1234',mandatory: true, values: ['abc12']},
      {attributeType: 'PREDEFINED_ATTRIBUTE', attributeCode: 'ABC-1234',mandatory: true, values: ['abc12']},
      {attributeType: 'DESCRIPTIVE_ATTRIBUTE',variantCreation: true, attributeCode: 'ABC-1234', values: ['abc']}]} 
    productDetailService.updatePPData(ppData)
    expect(validationObj.pickupPointIds).toEqual(
      [{'cncActivated': false, 'fbbActivated': true, 'pickupPointId': 'PP-3403674', 'pickupPointName': 'fbb1'},
        {'cncActivated': false, 'fbbActivated': false, 'pickupPointId': 'PP-3403684', 'pickupPointName': 'pickup 1'},
        {'cncActivated': false, 'fbbActivated': false, 'pickupPointId': 'PP-3403691', 'pickupPointName': 'pickup 8'},
        {'cncActivated': false, 'fbbActivated': true, 'pickupPointId': 'PP-34036789', 'pickupPointName': 'fbb1'}])
  })
  it('checkCampaignOrFlashsaleProduct', () => {
    productDetailService.checkCampaignOrFlashsaleProduct({priceUpdateCriteria: ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT']})
  })
  it('checkCampaignOrFlashsaleProduct', () => {
    productDetailService.checkCampaignOrFlashsaleProduct({priceUpdateCriteria: ['ZERO_PERCENTAGE_DISCOUNT']})
  })
})
