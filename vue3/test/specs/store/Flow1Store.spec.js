import { expect, vi } from 'vitest'

import {flow1Store} from '@vue3/store/module/flow1-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import {createTestingPinia} from '@pinia/testing'


import createNewProduct from '@vue3/api/flow1-api-service'
import commonMock from '@vue3/api-mock/common-mock'
import addNewProductMock from '@vue3/api-mock/add-new-product-mock.js'

import { setActivePinia, createPinia } from 'pinia'
setActivePinia(createPinia())

const catalogData = global.matchApiMockPath('/backend/master/api/catalogs/MASTER_CATALOG', commonMock)
const topCategory = global.matchApiMockPath('/backend/product-external/api/products/getCategorySuggestions', commonMock)
const shippingWeight = global.matchApiMockPath('/backend/product-external/api/generators/CA-1002975/shippingWeight', addNewProductMock)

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
      }),
      getProductData: vi.fn((productCode, successHandler, errorHandler) => {
        successHandler({
          body: {
            'success': true,
            'requestId': 'ratandeep@mail.com--4809025089960153193',
            'value': {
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
              'productCategoryResponses': [{
                'id': '168acd65-d0e7-428a-a00a-e9cb17bfcf44',
                'name': 'Long Dress',
                'categoryCode': '10510',
                'sequence': 0,
                'shortDescription': 'Long Dresssdas',
                'description': null,
                'defaultDescription': 'TG9uZyBEcmVzcyBEZXNjcmlwdGlvbiBJRA==',
                'state': '1',
                'display': true,
                'logisticAdjustment': 1,
                'warranty': false,
                'needIdentity': true,
                'activated': true,
                'viewable': false,
                'parentCategoryId': null,
                'internalActivationInterval': null,
                'wholesalePriceConfigEnabled': true
              }],
              'categories': ['Fashion Wanita', 'Dress', 'Long Dress'],
              'categoriesEnglish': ['Fashion Wanita ENGLISH', 'Sepatu English', 'Sepatu Kece English'],
              'createdBy': 'ratandeep@mail.com',
              'createdDate': 1555163091944,
              'version': 0
            }
          }
        })
        errorHandler({body: {errorMessage: 'something wrong'}})
      }),
      getAvailableBrandList: vi.fn((data, success, errorHandler) => {
        success({
          body: {
            'success': true,
            content: [{
              brandCode: 'BRD-01759',
              brandDescription: 'Memory, Storage and SIM: 4GB RAM | 64GB internal memory expandable up to 512GB | Dual SIM (nano+nano) dual-standby (4G+4G)',
              brandLogoPath: '/BRD-01759/automationnewbrand-2019-07-03-120027-logo.jpeg',
              brandName: 'AutomationNewBrand 2019-07-03_120027',
              createdBy: 'userdemo4@mailinator.com',
              createdDate: 1562135529998,
              id: 'd5ecbbf0-745a-4726-bac6-e2d6c865a638',
              profileBannerPath: '/BRD-01759/automationnewbrand-2019-07-03-120027-banner.jpg',
              storeId: '10001',
              updatedBy: 'userdemo4@mailinator.com',
              updatedDate: 1562135529998,
              version: 1
            }],
            'metadata': {
              'page': 10,
              'size': 10,
              'totalItems': 200
            }
          }
        })
        errorHandler({body: {errorMessage: 'some error'}})
      }),
      getPickupPointsDetailsByCodes: vi.fn((requestBody, successCB, errorCB) => {
        successCB({
          body: {
            content: [
              {
                'id': '62bc3d0bbd546a8a1651a0e9',
                'storeId': null,
                'createdDate': null,
                'createdBy': null,
                'updatedDate': null,
                'updatedBy': null,
                'version': 0,
                'code': 'PP-3097532',
                'name': 'Banjarnegara',
                'businessPartnerCode': 'TOQ-15779',
                'address': 'Jl. Cikutra 2 No.26, Andir, Kec. Baleendah, Kabupaten Bandung, Jawa Barat 40375, Indonesia',
                'countryCode': 'ID',
                'cityName': 'Kab. Bandung',
                'provinceCode': 'ID-9',
                'provinceName': 'Jawa Barat',
                'cityCode': null,
                'districtCode': 'ID-9-1-3',
                'districtName': 'Baleendah',
                'subDistrictCode': 'ID-9-1-3-1',
                'subDistrictName': 'Andir',
                'zipCode': '40375',
                'telephone': '08232344',
                'fax': null,
                'additionalInfo': null,
                'contactPersonName': 'abc',
                'contactEmail': 'qatestingmail@mailinator.com',
                'contactTelephone': '124235325223',
                'contactTelephoneExt': null,
                'coverageAreaSetting': 'all',
                'warehouseId': null,
                'locationId': '10054',
                'activated': true,
                'originId': 'Origin-Bandung',
                'geoLocationWebResponse': {
                  'id': null,
                  'storeId': null,
                  'createdDate': null,
                  'createdBy': null,
                  'updatedDate': null,
                  'updatedBy': null,
                  'version': null,
                  'placeId': null,
                  'latitude': -6.9968352,
                  'longitude': 107.6181912,
                  'streetAddress': null
                },
                'externalPickupPointCode': '',
                'cncActivated': false,
                'archived': false,
                'defaultAddress': false,
                'hasBusinessHours': true,
                'businessHourOption': null
              }, {
                'id': '62bc3d0bbd546a8a1651a0e9',
                'storeId': null,
                'createdDate': null,
                'createdBy': null,
                'updatedDate': null,
                'updatedBy': null,
                'version': 0,
                'code': 'PP-3097533',
                'name': 'Banjarnegara 2',
                'businessPartnerCode': 'TOQ-15779',
                'address': 'Jl. Cikutra 2 No.26, Andir, Kec. Baleendah, Kabupaten Bandung, Jawa Barat 40375, Indonesia',
                'countryCode': 'ID',
                'cityName': 'Kab. Bandung',
                'provinceCode': 'ID-9',
                'provinceName': 'Jawa Barat',
                'cityCode': null,
                'districtCode': 'ID-9-1-3',
                'districtName': 'Baleendah',
                'subDistrictCode': 'ID-9-1-3-1',
                'subDistrictName': 'Andir',
                'zipCode': '40375',
                'telephone': '08232344',
                'fax': null,
                'additionalInfo': null,
                'contactPersonName': 'abc',
                'contactEmail': 'qatestingmail@mailinator.com',
                'contactTelephone': '124235325223',
                'contactTelephoneExt': null,
                'coverageAreaSetting': 'all',
                'warehouseId': null,
                'locationId': '10054',
                'activated': true,
                'originId': 'Origin-Bandung',
                'geoLocationWebResponse': {
                  'id': null,
                  'storeId': null,
                  'createdDate': null,
                  'createdBy': null,
                  'updatedDate': null,
                  'updatedBy': null,
                  'version': null,
                  'placeId': 11235556,
                  'latitude': -6.9968352,
                  'longitude': 107.6181912,
                  'streetAddress': null
                },
                'externalPickupPointCode': '',
                'cncActivated': false,
                'archived': false,
                'defaultAddress': false,
                'hasBusinessHours': true,
                'businessHourOption': null
              }]
          }
        })
        errorCB({
          body: {
            errorMessage: 'something went wr'
          }
        })
      }),
      getSubcategoryData: vi.fn((success, errorHandler) => {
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
        errorHandler({body: {errorMessage: 'error message'}})
      }),
      getCategoryAttr: vi.fn((success, errorHandler) => {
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
                attributeImageUrl: null,
                attributeType: 'PREDEFINED_ATTRIBUTE',
                basicView: true,
                description: 'QnJhbmQgKFByZWRlZmluZWQp',
                descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
                id: '176cff65-5e57-4458-920d-2d120d471d22',
                mainAttributeFlag: false,
                mainDefiningAttribute: false,
                name: 'Brand',
                nameEnglish: 'Brand ENGLISH 1',
                screeningMandatory: false,
                searchAble: true,
                sequence: 0,
                skuValue: false,
                sizeAttribute: false,
                usp: true,
                variantCreatingUI: false,
                mandatory: true
              }, {
                attributeCode: 'SM-M0369691',
                attributeImageUrl: null,
                attributeType: 'PREDEFINED_ATTRIBUTE',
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
                sizeAttribute: false,
                usp: true,
                variantCreatingUI: false,
                mandatory: false
              }, {
                attributeCode: 'SM-M0369691',
                attributeImageUrl: null,
                attributeType: 'PREDEFINED_ATTRIBUTE',
                basicView: false,
                description: 'SmVuaXMgUmVtIG9uaW9u',
                descriptionEnglish: null,
                id: '56e6fe24-8bb3-4161-a1dc-46d678368a7c',
                mainAttributeFlag: false,
                mainDefiningAttribute: false,
                name: 'Family Colour',
                nameEnglish: null,
                screeningMandatory: false,
                searchAble: false,
                sequence: 0,
                skuValue: false,
                sizeAttribute: false,
                usp: true,
                variantCreatingUI: true,
                mandatory: false
              }, {
                attributeCode: 'SM-M036969',
                attributeImageUrl: 'attribute-image/catalog-attribute-image/40ea27f1-bff3-49b2-b0e6-28d4e3569373/apple.jpeg',
                attributeType: 'DEFINING_ATTRIBUTE',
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
                sizeAttribute: true,
                usp: true,
                variantCreatingUI: false,
                mandatory: true
              }, {
                attributeCode: 'MA-0000006',
                attributeImageUrl: null,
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
                sizeAttribute: false,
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
              warranty: false
            },
            metadata: {
              page: 0,
              size: 5,
              totalItems: 5
            }
          }
        })
        errorHandler({body: {errorMessage: 'error message'}})
      }),
      getAttrAllValue: vi.fn((attrCode, success, errorHandler) => {
        success({
          body: {
            'errorMessage': null,
            'errorCode': null,
            'success': true,
            'requestId': 'ratan@mail.com--3553756155967255051',
            'content': [
              {'id': '3388f809-e73e-4c0a-bbf7-f462625fd84c', 'predefinedAllowedAttributeCode': 'TI-2000081-DEFAULT', 'value': '-', 'sequence': 0, 'attributeCode': 'SM-M0369691'},
              {'id': '4cd609e5-0689-424c-91f0-d91327fddb6a', 'predefinedAllowedAttributeCode': 'TI-2000081-00001', 'value': 'No Warranty', 'sequence': 5},
              {'id': 'b9625790-4d67-47db-92c0-31fbced3181d', 'predefinedAllowedAttributeCode': 'TI-2000081-00002', 'value': 'Garansi Toko', 'sequence': 4},
              {'id': 'd193e09b-cabb-4b21-a8b8-0dbab43bf00e', 'predefinedAllowedAttributeCode': 'TI-2000081-00003', 'value': 'Garansi Distributor', 'sequence': 1},
              {'id': '675c812b-717b-428f-9f91-09c4f80219b3', 'predefinedAllowedAttributeCode': 'TI-2000081-00004', 'value': 'Garansi International', 'sequence': 2},
              {'id': '178e5956-6b2d-4273-b030-f8467f70e7e8', 'predefinedAllowedAttributeCode': 'TI-2000081-00005', 'value': 'Garansi Resmi', 'sequence': 3},
              {'id': '347b05bf-fbe4-4f33-a000-4fbcf07c4e6e', 'predefinedAllowedAttributeCode': 'TI-2000081-00006', 'value': 'Full Warranty', 'sequence': 0}]
          }
        })
        errorHandler({
          body: {
            errorMessage: 'something went wrinf'
          }
        })
      }),
      addProduct: vi.fn((params, reqBody, successCB, errorCB) => {
        successCB({
          body: {
            'success': true
          }
        })
        errorCB({body: {errorMessage: 'error message'}})
      }),
      saveDefaultPickupSettings: vi.fn((reqBody, merchantCode, successCB, errorHandler) => {
        successCB({
          'requestId': 'RANDOM',
          'headers': null,
          'errorMessage': null,
          'errorCode': null,
          'success': true
        })
        errorHandler({body: {errorMessage: 'some error'}})
      }),
      getBrandDetails: vi.fn((data, successCB, errorHandler) => {
        successCB({
          'requestId': 'RANDOM',
          'headers': null,
          'errorMessage': null,
          'errorCode': null,
          'success': true,
          'body': {
            content: [{
              brandRequestCode: 'ACS-123',
              brandApprovalStatus: 'APPROVED',
              predefinedAllowedAttributeCode: 'ACS-123'
            }]
          }
        })
        errorHandler({body: {errorMessage: 'some error'}})
      }),
      generateProductCode: vi.fn((successCB, errorHandler) => {
        successCB({
          'requestId': 'RANDOM',
          'headers': null,
          'errorMessage': null,
          'errorCode': null,
          'success': true,
          'body': {
            value: 'MTA-123455'
          }
        })
        errorHandler({body: {errorMessage: 'error message'}})
      }),
      validateCategory: vi.fn((categoryId, success, errorHandler) => {
        success({
          body: {
            'success': true,
            'errorCode': 'ERR-001',
            'errorMessage': 'Category is deleted'
          }
        })
        errorHandler({body: {errorMessage: 'error message'}})
      }),
      getCategoryTree: vi.fn((categoryCodes, success, errorHandler) => {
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
        errorHandler({body: {errorMessage: 'Error', success: false}})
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
      getNeedRevisionReasonHistory: vi.fn((productCode, successHandler, errorHandler) => {
        successHandler({body: {}})
        errorHandler({body: {errorMessage: 'error message'}})
      }),
      createNewProduct: vi.fn((productData, successHandler, errorHandler) => {
        successHandler({body: {}})
        errorHandler({body: {errorMessage: 'error message'}})
      }),
      getRecommendedProductsInformationFromCategory: vi.fn((data, successHandler, errorHandler) => {
        successHandler({body: {}})
        errorHandler({body: {errorMessage: 'error message'}})
      }),
      getExistingProductData: vi.fn((productSKU, successHandler, errorHandler) => {
        successHandler({body: {}})
        errorHandler({body: {errorMessage: 'error message'}})
      }),
      getTopCategory: vi.fn((successHandler, errorHandler) => {
        successHandler({body: topCategory})
        errorHandler({body: {errorMessage: 'error message'}})
      }),
      getBrandId: vi.fn((data, successHandler, errorHandler) => {
        successHandler({body: {}})
        errorHandler({body: {errorMessage: 'error message'}})
      }),
      generateBarCode: vi.fn((successHandler, errorHandler) => {
        successHandler({body: {}})
        errorHandler({body: {errorMessage: 'error message'}})
      }),
      getBrandAvailability: vi.fn((brand, success, errorHandler) => {
        success({
          body: {
            'success': true
          }
        })
        errorHandler({body: {errorMessage: 'some Error'}})
      }),
      getCalculatorPriceMarginDetails: vi.fn((reqBody, success, errorHandler) => {
        success({
          body: {
            'success': true
          }
        })
        success({
          body: {
            'success': false
          }
        })
        errorHandler({body: {errorMessage: 'some Error'}})
      }),
      uploadProductImages: vi.fn((imageData, success, failure) => {
        success({
          body: {
            success: true
          }
        })
        failure({ body: { errorMessage: 'some error' } })
      }),
      checkSellerSkuExists: vi.fn((requestBody, success, errorHandler) => {
        success({
          body: {
            success: true
          }
        })
        errorHandler({ body: { errorMessage: 'some error' } })
      })
    }
  }
})

describe('flow1-store.js', () => {
  // beforeEach(() => {
  //   createTestingPinia()
  // })
  it('mutation', async() => {
    const store = flow1Store()
    store.createNewProduct.currentStep = 1
    expect(store.getCurrentStep).toEqual(1)

    store.createNewProduct.productName = ''
    expect(store.getProductName).toEqual('')

    store.createNewProduct.subCatId = ''
    expect(store.getSubCatId).toEqual('')

    store.createNewProduct.productInfoAttributes = []
    expect(store.getProductInfoAttributes).toEqual([])

    store.createNewProduct.productSpecificationAttributes = []
    expect(store.getProductSpecificationAttributes).toEqual([])

    store.createNewProduct.productItemAttributes = []
    expect(store.getProductItemAttributes).toEqual([])

    store.createNewProduct.allAttrValues = {}
    expect(store.getAttrAllValues).toEqual({})

    store.createNewProduct.attrDataFlag = false
    expect(store.getAttrDataFlag).toEqual(false)

    store.validationObj = {}
    expect(store.getValidationObj).toEqual({})

    store.validationObj.productSpecification = {}

    store.validationObj.productItems = {}

    store.createNewProduct.basicViewFlag = true
    expect(store.createNewProduct.basicViewFlag).toEqual(true)

    store.createNewProduct.selectedTop5Cat = null
    expect(store.createNewProduct.selectedTop5Cat).toEqual(null)

    store.createNewProduct.selectedCatName = ''
    expect(store.getSelectedCatName).toEqual('')

    store.createNewProduct = {}
    expect(store.getCreateNewProductObj).toEqual({})

    store.createNewProduct.selectedCatCode = null
    expect(store.getSelectedCatCode).toEqual(null)

    store.createNewProduct.productDetailsOfSelectedTopCategory = null
    expect(store.getProductInfoOfSelectedTopCategory).toEqual(null)

    store.createNewProduct.variantList = []
    expect(store.getVariantList).toEqual([])

    store.createNewProduct.seletedAttrValues = {}
    expect(store.getSelectedAttrValues).toEqual({})

    store.createNewProduct.familyColorAttrCode = {}
    expect(store.getFamilyColorAttrCode).toEqual({})

    store.createNewProduct.selectedColorFamily = {}
    expect(store.getSelectedColorFamily).toEqual({})

    store.createNewProduct.productCode = ''
    expect(store.getProductCode).toEqual('')

    store.createNewProduct.selectedCatObj = {}
    expect(store.getSelectedCatObj).toEqual({})

    store.createNewProduct.isExistingProduct = true
    expect(store.getIsExistingProduct).toEqual(true)

    store.createNewProduct.oldProductCode = ''
    expect(store.getOldProductCode).toEqual('')

    store.createNewProduct.categoryChangeFlag = true
    expect(store.getCategoryChangeFlag).toEqual(true)

    store.wholesaleError = [true]
    expect(store.getWholesaleErrorArr).toEqual([true])

    store.isOpenWholesaleSection = true
    expect(store.getIsOpenWholesaleSection).toBe(true)

    store.showImageError = false
    expect(store.getShowImageError).toBe(false)

    store.definingObj = null
    expect(store.getDefiningAttributeValidationObj).toBe(null)

    store.mutateCurrentStep(1)
    store.mutateProductInfoAttrData({})
    store.mutateAttrDataFlag(true)
    store.mutateProductItemsValidation({})
    store.mutateBasicViewFlag(true)
    store.mutateSelectedTop5Cat({})
    store.mutateProductDetailsTopCategories({})
    store.mutateFamilyColorGroup({})
    store.mutateProductCode('PR_101')
    store.mutateSelectedCatObj({})
    store.mutateOldProductCode('OLD_P1')
    store.mutateNoWarrantyFlag(true)
    store.mutateSwitchableMode(true)
    store.mutateIsProductCreatedSuccessfully(true)
    store.mutateProductConfig({})
    store.mutateCopyNeedRevSku({})
    store.mutateShowImageError(true)
    store.mutatePreOrderData({})
    store.mutateTopCatSuggestions({})

    store.getTopCategory({success: vi.fn()})
    store.getCategoryAttr({data: {}, success: vi.fn()})
    store.getAttrAllValue({attrCode: 'ATT_123', success: vi.fn()})
    store.getRecommendedProductsInformationFromCategory({data: {}, success: vi.fn()})
    store.getBarCode({success: vi.fn()})
    store.getProductCodes({success: vi.fn()})
    await store.uploadProductImages({success: vi.fn(), imageData: {}, failure: vi.fn(), uniqueImagesLength: 1})
    store.getBrandId({data: {}, success: vi.fn(), failure: vi.fn()})
    store.createNewProducts({productData: {}, success: vi.fn(), failure: vi.fn()})
    store.getExistingProductData({data: {}, success: vi.fn()})
    store.getProductData({productCode: 'P_101', vm: {}, callBack: vi.fn(), success: vi.fn()})
    store.getNeedRevisionHistory({productCode: 'P_101', success: vi.fn()})
    store.getProductConfig({configuration: {}, success: vi.fn()})
    store.getCategoryWholesaleConfig({successCB: vi.fn(), errorCB: vi.fn()})
    store.getBrandDetails({data: {}, successCB: vi.fn(), failure: vi.fn()})
    store.getTopCatSuggestionsByPrdName({productName: 'P_101', successCB: vi.fn()})
    store.getCategoryTreeByCategoryCode({categoryCodes: 'CAT_101', successCB: vi.fn()})
    store.validateCategory({data: {}, categoryId: 'CAT_101', successCB: vi.fn()})
    store.saveDefaultPickupSettings({reqBody: {}, merchantCode: 'M_101', vm: {}})
    store.getPickupPointDetailsByCodes({requestBody: {}, successCB: vi.fn(), errorCB: vi.fn(), vm: {}})
    store.addProduct({param: {}, reqBody: {}, successCB: vi.fn(), errorCB: vi.fn()})
  })

  it('getters', () => {
    const store = flow1Store()
    store.getBrandComponentFlags
    store.getBasicViewFlag
    store.getSelectedTop5Cat
    store.getNoWarrantyFlag
    store.getCopyOrNeedRevisionPrdSku
    store.getDocumentType
    store.getPreOrderData
    store.getTopCatSuggestions

    store.createNewProduct.pasteHereFlag = ''
    store.imgUrl = 'attribute-image/catalog-attribute-image/40ea27f1-bff3-49b2-b0e6-28d4e3569373/apple.jpeg'
    expect(store.getSizeChartCatImg).toEqual('attribute-image/catalog-attribute-image/40ea27f1-bff3-49b2-b0e6-28d4e3569373/apple.jpeg')

    store.createNewProduct.selectedBrandData = {}
    expect(store.getSelectedBrandData).toEqual({})

    store.createNewProduct.isInvalidBrand = true
    expect(store.getInvalidBrandStatus).toEqual(true)

    store.createNewProduct.switchableMode = true
    expect(store.getSwitchableMode).toEqual(true)

    store.isProductCreatedSuccessfully = true
    expect(store.getProductCreatedState).toEqual(true)

    store.productConfig = 'Post-live'
    expect(store.getProductConfigState).toEqual('Post-live')

    store.createNewProduct.availableBrandsList = []
    expect(store.getAvailableBrandList).toEqual([])
  })

  it('action getSubcategoryData', () => {
    // createNewProduct.getSubcategoryData = vi.fn((successHandler, errorHandler) =>
    //   errorHandler({body: {errorMessage: 'error message'}})
    // )
    const store = flow1Store()
    store.getSubcategoryData({
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action getTopCategory', () => {
    createNewProduct.getTopCategory = vi.fn((successHandler, errorHandler) =>
      successHandler({body: topCategory})
    )
    const store = flow1Store()
    store.getTopCategory({
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action getTopCategory', () => {
    // createNewProduct.getTopCategory = vi.fn((successHandler, errorHandler) =>
    //   errorHandler({body: {errorMessage: 'error message'}})
    // )
    const store = flow1Store()
    store.getTopCategory({
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action getCategoryAttr', () => {
    // createNewProduct.getCategoryAttr = vi.fn((successHandler, errorHandler) =>
    //   errorHandler({body: {errorMessage: 'error message'}})
    // )
    const store = flow1Store()
    store.getCategoryAttr({
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action getAttrAllValue', () => {
    // createNewProduct.getAttrAllValue = vi.fn((successHandler, errorHandler) =>
    //   errorHandler({body: {errorMessage: 'error message'}})
    // )
    const store = flow1Store()
    store.getAttrAllValue({
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action getAvailableBrandList', () => {
    // createNewProduct.getAvailableBrandList = vi.fn((successHandler, errorHandler) =>
    //   errorHandler({body: {errorMessage: 'error message'}})
    // )
    const store = flow1Store()
    store.getAvailableBrandListData({
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action getBrandAvailablity', () => {
    // createNewProduct.getBrandAvailablity = vi.fn((successHandler, errorHandler) =>
    //   errorHandler({body: {errorMessage: 'error message'}})
    // )
    const store = flow1Store()
    store.getBrandAvailablity({
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action generateShippingWeight', () => {
    createNewProduct.generateShippingWeight = vi.fn((categoryCode, params, successHandler, errorHandler) =>
      successHandler({body: shippingWeight})
    )
    const store = flow1Store()
    store.generateShippingWeight({
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action generateShippingWeight', () => {
    // createNewProduct.generateShippingWeight = vi.fn((categoryCode, params, successHandler, errorHandler) =>
    //   errorHandler({body: {errorMessage: 'error message'}})
    // )
    const store = flow1Store()
    store.generateShippingWeight({
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action getRecommendedProductsInformationFromCategory', () => {
    createNewProduct.getRecommendedProductsInformationFromCategory = vi.fn((data, successHandler, errorHandler) =>
      successHandler({body: shippingWeight})
    )
    const store = flow1Store()
    store.getRecommendedProductsInformationFromCategory({
      data: {},
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action getRecommendedProductsInformationFromCategory', () => {
    // createNewProduct.getRecommendedProductsInformationFromCategory = vi.fn((data, successHandler, errorHandler) =>
    //   errorHandler({body: {errorMessage: 'error message'}})
    // )
    const store = flow1Store()
    store.getRecommendedProductsInformationFromCategory({
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action getBarCode', () => {
    createNewProduct.generateBarCode = vi.fn((successHandler, errorHandler) =>
      successHandler({body: shippingWeight})
    )
    const store = flow1Store()
    store.getBarCode({
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action getBarCode', () => {
    // createNewProduct.generateBarCode = vi.fn((successHandler, errorHandler) =>
    //   errorHandler({body: {errorMessage: 'error message'}})
    // )
    const store = flow1Store()
    store.getBarCode({
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action getPriceMarginDetailsForCalculator', () => {
    // createNewProduct.getPriceMarginDetails = vi.fn((businessPartnerCode, successHandler, errorHandler) =>
    //   errorHandler({body: {errorMessage: 'error message'}})
    // )
    const store = flow1Store()
    store.getCalculatorPriceMarginDetails({
      businessPartnerCode: '',
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action addNewColor', () => {
    createNewProduct.addNewColor = vi.fn((data, successHandler, errorHandler) => {
      successHandler({body: shippingWeight})
      errorHandler({body: {errorMessage: 'error message'}})
    })
    const store = flow1Store()
    store.addNewColor({
      data: '',
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action addNewColor', () => {
    // createNewProduct.addNewColor = vi.fn((data, successHandler, errorHandler) =>
    //   errorHandler({body: {errorMessage: 'error message'}})
    // )
    const store = flow1Store()
    store.addNewColor({
      data: '',
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action getProductCode', () => {
    createNewProduct.generateProductCode = vi.fn((successHandler, errorHandler) =>
      successHandler({body: shippingWeight})
    )
    const store = flow1Store()
    store.getProductCodes({
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action getProductCode', () => {
    // createNewProduct.generateProductCode = vi.fn((successHandler, errorHandler) =>
    //   errorHandler({body: {errorMessage: 'error message'}})
    // )
    const store = flow1Store()
    store.getProductCodes({
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action uploadProductImages', () => {
    createNewProduct.uploadProductImages = vi.fn((imageData, successHandler, errorHandler) =>
      successHandler({body: shippingWeight})
    )
    const store = flow1Store()
    store.uploadProductImages({
      imageData: '',
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action uploadProductImages', () => {
    // createNewProduct.uploadProductImages = vi.fn((imageData, successHandler, errorHandler) =>
    //   errorHandler({body: {errorMessage: 'error message'}})
    // )
    const store = flow1Store()
    store.uploadProductImages({
      imageData: '',
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action getBrandId', () => {
    createNewProduct.getBrandId = vi.fn((data, successHandler, errorHandler) =>
      successHandler({body: shippingWeight})
    )
    const store = flow1Store()
    store.getBrandId({
      data: '',
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action getBrandId', () => {
    // createNewProduct.getBrandId = vi.fn((data, successHandler, errorHandler) =>
    //   errorHandler({body: {errorMessage: 'error message'}})
    // )
    const store = flow1Store()
    store.getBrandId({
      data: '',
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action createNewProduct', () => {
    createNewProduct.createNewProduct = vi.fn((productData, successHandler, errorHandler) =>
      successHandler({body: shippingWeight})
    )
    const store = flow1Store()
    store.createNewProducts({
      productData: '',
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action createNewProduct', () => {
    // createNewProduct.createNewProduct = vi.fn((productData, successHandler, errorHandler) =>
    //   errorHandler({body: {errorMessage: 'error message'}})
    // )
    const store = flow1Store()
    store.createNewProducts({
      productData: '',
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action getExistingProductData', () => {
    createNewProduct.getExistingProductData = vi.fn((productSKU, successHandler, errorHandler) =>
      successHandler({body: shippingWeight})
    )
    const store = flow1Store()
    store.getExistingProductData({
      productSKU: '',
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action getExistingProductData', () => {
    // createNewProduct.getExistingProductData = vi.fn((productSKU, successHandler, errorHandler) =>
    //   errorHandler({body: {errorMessage: 'error message'}})
    // )
    const store = flow1Store()
    store.getExistingProductData({
      productSKU: '',
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action getProductData', () => {
    createNewProduct.getProductData = vi.fn((productCode, successHandler, errorHandler) =>
      successHandler({body: shippingWeight})
    )
    const store = flow1Store()
    store.getProductData({
      productCode: '',
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action getNeedRevisionHistory', () => {
    createNewProduct.getNeedRevisionReasonHistory = vi.fn((productCode, successHandler, errorHandler) =>
      successHandler({body: shippingWeight})
    )
    const store = flow1Store()
    store.getNeedRevisionHistory({
      productCode: '',
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action getNeedRevisionHistory', () => {
    // createNewProduct.getNeedRevisionReasonHistory = vi.fn((productCode, successHandler, errorHandler) =>
    //   errorHandler({body: {errorMessage: 'error message'}})
    // )
    const store = flow1Store()
    store.getNeedRevisionHistory({
      productCode: '',
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action getCategoryWholesaleConfig', () => {
    createNewProduct.getCategoryConfig = vi.fn((successHandler, errorHandler) =>
      successHandler({body: {value: {value: 123}}})
    )
    const store = flow1Store()
    // store.getCategoryConfig = {value: 123}
    store.getCategoryWholesaleConfig({
      successCB: vi.fn(),
      errorCB: vi.fn()
    })
    expect(store.getCategoryConfig).toMatchObject({value: 123})
  })

  it('action getCategoryWholesaleConfig', () => {
    // createNewProduct.getCategoryConfig = vi.fn((successHandler, errorHandler) =>
    //   errorHandler({body: {errorMessage: 'error message'}})
    // )
    const store = flow1Store()
    // store.getCategoryConfig = {value: 123}
    store.getCategoryWholesaleConfig({
      successCB: vi.fn(),
      errorCB: vi.fn()
    })
    expect(store.getCategoryConfig).toMatchObject({value: 123})
  })

  it('action getBrandDetails', () => {
    createNewProduct.getBrandDetails = vi.fn((data, successHandler, errorHandler) =>
      successHandler({body: shippingWeight})
    )
    const store = flow1Store()
    store.getBrandDetails({
      data: '',
      successCB: vi.fn(),
      failure: vi.fn()
    })
  })
  it('action getBrandDetails', () => {
    createNewProduct.getBrandDetails = vi.fn((data, successHandler, errorHandler) =>
      errorHandler({body: {errorMessage: 'Brand is rejected'}})
    )
    const store = flow1Store()
    store.getBrandDetails({
      data: '',
      successCB: vi.fn(),
      failure: vi.fn()
    })
  })
  it('action addProduct', () => {
    createNewProduct.addProduct = vi.fn((params, reqBody, successCB, errorCB) =>
      successCB()
    )
    const store = flow1Store()
    store.addProduct({
      params: {},
      reqBody: {},
      successCB: vi.fn(),
      failure: vi.fn()
    })
  })
  it('action addProduct', () => {
    createNewProduct.addProduct = vi.fn((params, reqBody, successCB, errorCB) =>
      errorCB({body: {errorMessage: 'Create Failed'}})
    )
    const store = flow1Store()
    store.addProduct({
      params: {},
      reqBody: {},
      successCB: vi.fn(),
      errorCB: vi.fn()
    })
  })
  it('action checkSellerSkuExists', () => {
    createNewProduct.checkSellerSkuExists = vi.fn((requestBody, success, errorHandler) => {
      success({
        body: {
          success: true,
          value: {
            existingSellerSkusAndProductDetailsMap: {
              'SKU-1': {
                itemSku: 'SKU-1'
              }
            }
          }
        }
      })
    })
    const store = flow1Store()
    store.checkSellerSkuExists({
      requestBody: {},
      successCB: vi.fn()
    })
  })
  it('action checkSellerSkuExists with undefined object', () => {
    createNewProduct.checkSellerSkuExists = vi.fn((requestBody, success, errorHandler) => {
      success({
        body: {
          success: true,
          value: {
            existingSellerSkusAndProductDetailsMap: undefined
          }
        }
      })
    })
    const store = flow1Store()
    store.checkSellerSkuExists({
      requestBody: {},
      successCB: vi.fn()
    })
  })
  it('action checkSellerSkuExists success false', () => {
    createNewProduct.checkSellerSkuExists = vi.fn((requestBody, success, errorHandler) => {
      success({
        body: {
          success: false
        }
      })
    })
    const store = flow1Store()
    store.checkSellerSkuExists({
      requestBody: {},
      successCB: vi.fn()
    })
  })
  it('action checkSellerSkuExists error', () => {
    createNewProduct.checkSellerSkuExists = vi.fn((requestBody, success, errorHandler) => {
      errorHandler({ body: { errorMessage: 'some error' } })
    })
    const store = flow1Store()
    store.checkSellerSkuExists({
      requestBody: {},
      successCB: vi.fn()
    })
  })
})
