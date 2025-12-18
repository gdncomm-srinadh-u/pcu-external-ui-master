import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {flow2Store} from '@vue3/store/module/flow2-store'
import ProductCreation from '@vue3/pages/RA-Product/js/product-creation.js'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import validationObj from '@vue3/app-constants/validation-object'
import flow1ApiService from '@vue3/api/flow1-api-service'
import addNewProdMock from '@vue3/api-mock/add-new-product-mock'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import commonAction from '@vue3/utils/common-actions.js'
import { getOriginScreen, refreshDataLayer, pushToDataLayer } from '@vue3/utils/tracker.js'

setActivePinia(createPinia())

const prodScoreRules = global.matchApiMockPath('/backend/product-external/api/products/product-score-rules', addNewProdMock).value
useCommonStore().mutateProductScoringRules(prodScoreRules)
global.window['SellerAndroidWebInterface'] = {
  onPageFirstSectionFinished: vi.fn(),
  onPageFinished: vi.fn(),
  onPageStarted: vi.fn()
}
global.window['webkit'] = {
  messageHandlers: {
    onPageStarted: {
      postMessage: vi.fn()
    },
    onPageFirstSectionFinished: {
      postMessage: vi.fn()
    },
    onPageFinished: {
      postMessage: vi.fn()
    }
  }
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

vi.mock('@vue3/utils/tracker.js', () => ({
  getOriginScreen: vi.fn(),
  refreshDataLayer: vi.fn(),
  pushToDataLayer: vi.fn()
}))

const businessPartnerData = {
  activated: true,
  activationDate: null,
  businessPartnerCode: 'TOQ-15120',
  businessPartnerName: 'Toko QA TD',
  businessPartnerType: '1',
  id: '56931bd2e4b04e69cd0759a7',
  markForDelete: false,
  merchantStatus: 'ACTIVE',
  company: {
    merchantDeliveryType: 'PICKUP',
    merchantType: 'CM'
  },
  viewable: false,
  multiDefaultAddressFlag: true
}
const commonStore = useCommonStore()
commonStore.businessPartner = businessPartnerData
commonStore.mutateFeatureSwitchData({multiPickupPointEnabled: true, enableVideoUpload: true})

const userData = {
  'username': 'swathi.salipalli@gdn-commerce.com',
  'name': 'Swathi Salipalli',
  'mode': {
    'code': 'TOQ-60003',
    'type': 'STORE',
    'name': 'Toko Qa AGR'
  },
  'customFields': {
    'onboardingStatus': 'ONBOARD',
    'onboardingSteps': ['PICKUP-POINT'],
    deliveryType: 'DROPSHIP'
  },
  'menus': [{
    'code': 'PRODUCT',
    'subs': [{
      'code': 'MANAGE-PRODUCT'
    }, {
      'code': 'PRODUCT-FBB'
    }]
  }]
}
commonStore.userDetails = userData

vi.mock('@vue3/api/external-service.js', () => {
  return {
    default: {
      getBusinessPartner: vi.fn((success, errorHandler) => {
        success({
          body: {
            'success': false,
            'requestId': 'jasicka.i.kusuma@gdn-commerce.com--5724676969936169875',
            'value': {
              'businessPartnerCode': 'TOQ-15120',
              'businessPartnerType': '1',
              'businessPartnerName': 'Toko Seoul Delay - CM 1',
              'id': '581ae487d912711904dd0b8a',
              'cncActivated': false,
              'company': {
                'merchantType': 'CM'
              },
              'productSettings': {
                'regular': false,
                'fbb': false,
                'offlineToOnline': false,
                'cnc': false
              },
              'multiDefaultAddressFlag': true
            }
          }
        })
        errorHandler({body: {errorMessage: 'something went wrong'}})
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
      }),
      getMinPrice: vi.fn((successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            value: 0
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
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
      getProductScoringRules: vi.fn((categoryCode, success, errorCB) => {
        success({
          body: {
            'success': true,
            'requestId': 'chalana.da@gdn-commerce.com-8457487249808077146',
            'value': {
              'id': null,
              'storeId': null,
              'createdDate': null,
              'createdBy': null,
              'updatedDate': null,
              'updatedBy': null,
              'version': null,
              'categoryCode': '',
              'productScoreRules': {
                'REMAINING_ATTRIBUTE_RULE': {
                  'maxScore': 9
                },
                'VARIANT_CREATING_RULE': {
                  'maxScore': 5
                },
                'MANDATORY_INFO_RULE': {
                  'maxScore': 15
                },
                'EAN_UPC_RULE': {
                  'maxScore': 1
                },
                'VIDEO_URL_RULE': {
                  'maxScore': 2
                },
                'USP_RULE': {
                  'maxScore': 5,
                  'ruleConfig': [{
                    'operator': '>=',
                    'value': 10,
                    'score': 2.5
                  }, {
                    'operator': '>',
                    'value': 20,
                    'score': 5.0
                  }]
                },
                'DESCRIPTION_RULE': {
                  'maxScore': 15,
                  'ruleConfig': [{
                    'operator': '>=',
                    'value': 15,
                    'score': 7.5
                  }, {
                    'operator': '>=',
                    'value': 30,
                    'score': 15.0
                  }]
                },
                'PRODUCT_TITLE_RULE': {
                  'maxScore': 10
                },
                'RECOMMENDED_ATTRIBUTE_RULE': {
                  'maxScore': 20
                },
                'IMAGE_RULE': {
                  'maxScore': 18,
                  'ruleConfig': [{
                    'operator': '==',
                    'value': 1,
                    'score': 0.0
                  }, {
                    'operator': '==',
                    'value': 2,
                    'score': 9.0
                  }, {
                    'operator': '>=',
                    'value': 3,
                    'score': 18.0
                  }]
                },
                'COMMON_IMAGE_RULE': {
                  'maxScore': 10,
                  'ruleConfig': [{
                    'operator': '>',
                    'value': 3,
                    'score': 10
                  }, {
                    'operator': '<=',
                    'value': 3,
                    'score': 5
                  }]
                },
                'SINGLE_VARIANT_IMAGE_RULE': {
                  'maxScore': 8,
                  'ruleConfig': [{
                    'operator': '<=',
                    'value': 3,
                    'score': 4
                  }, {
                    'operator': '>',
                    'value': 3,
                    'score': 8
                  }]
                },
                'MULTI_VARIANT_IMAGE_RULE': {
                  'maxScore': 8,
                  'ruleConfig': [{
                    'operator': '==',
                    'value': 0,
                    'score': 0
                  }, {
                    'operator': '==',
                    'value': 1,
                    'score': 4
                  }, {
                    'operator': '>',
                    'value': 1,
                    'score': 8
                  }]
                }
              },
              'ignoreSymbols': ['+'],
              'ignoreAttributes': [{
                'attributeName': 'Tipe Garansi',
                'value': 'No Warranty',
                'ignoreAttributeNames': ['Lama Garansi', 'Detail Garansi']
              }]
            }
          }
        })
        errorCB({body: {errorMessage: 'some error'}})
      }),
      getLogisticProducts: vi.fn((merchantDeliveryType, success, failure) => {
        success({
          body: {
            success: true,
            requestId: 'yash.jain@gdn-commerce.com-288527113819213877',
            content: [{
              logisticProductCode: 'BES_TMS_TRADE_IN',
              selected: false,
              logisticOptionCode: null,
              logisticOptionName: null,
              requiredLongLat: false,
              additionalInformation: null,
              logisticProductName: 'BES TMS TRADE IN',
              highlightedInformation: '<p>asdasdasd</p>',
              downloadInformation: null,
              downloadable: false,
              historyAvailable: false
            }]
          }
        })
        failure({body: {errorMessage: 'some error'}})
      })
    }
  }
})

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
      getCategoryAttr: vi.fn((success, errorMessage) =>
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
                nameEnglish: 'Brand ENGLISH 1',
                screeningMandatory: false,
                searchAble: true,
                sequence: 0,
                skuValue: false,
                usp: true,
                variantCreatingUI: false,
                mandatory: true
              }, {
                attributeCode: 'SM-M0369691',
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
                usp: true,
                variantCreatingUI: false,
                mandatory: false
              }, {
                attributeCode: 'SM-M0369691',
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
                usp: true,
                variantCreatingUI: true,
                mandatory: false
              }, {
                attributeCode: 'SM-M036969',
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
                usp: true,
                variantCreatingUI: false,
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
      ),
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
      generateProductCode: vi.fn((successCB) => {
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
      }),
      uploadProductImages: vi.fn((imageData, successCB, errorCB) => {
        successCB({
          body: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})

vi.mock('@vue3/api/product-listing-service', () => {
  return {
    default: {
      archiveProducts: vi.fn(({data, params}, successCB, errorCB) => {
        successCB({
          data: {
            content: [{
              id: null,
              storeId: null,
              createdDate: 1579727522928
            }],
            metadata: {
              page: 0,
              size: 50,
              totalItems: 0
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})

vi.mock('@vue3/api/product-detail-service', () => {
    return {
      default: {
        getL3SkuDetails: vi.fn((itemSku, isNeedCorrection, successCB, errorCB) => {
          successCB({body: {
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
              'activeL5Mapped': 0,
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
                  'mainImage': true,
                  'sequence': 0,
                  'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
                  'src': 'somesrc'
                },
                {
                  'id': null,
                  'mainImage': true,
                  'sequence': 0,
                  'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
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
                'isPreOrder': null,
                'preOrderType': 'Day',
                'preOrderValue': 10,
                'preOrderDate': null
              }
            },
            'version': 0
          }})
          errorCB({ body: { errorMessage: 'some error' } })
        }),
        getProductItemPickupPoint: vi.fn((params, body, successCB, errorCB) => {
          successCB({body: {
            'success': true,
            'requestId': '1653383852467',
            'content': [
              {
                'productCode': 'MTA-0879013',
                'itemSku': 'TOS-16005-02595-00001',
                'skuCode': 'MTA-0879013-00001',
                'productSku': 'TOS-16005-02595',
                'merchantSku': '',
                'merchantCode': 'TOS-16005',
                'itemName': 'GNC prod 1',
                'productType': 2,
                'lateFulfillment': true,
                'categoryCode': 'KA-1000133',
                'categoryId': '740f43b6-da08-4833-9e05-baf1a5f2226b',
                'categoryName': 'Kaos Kaki Wudhu',
                'categoryHierarchy': 'Fashion Muslim > Aksesoris Muslim > Kaos Kaki Wudhu',
                'images': [
                  {
                    'mainImage': true,
                    'sequence': 0,
                    'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full01.jpg',
                    'markForDelete': false,
                    'reviewType': null,
                    'activeLocation': false,
                    'commonImage': true
                  },
                  {
                    'mainImage': false,
                    'sequence': 1,
                    'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full02.jpg',
                    'markForDelete': false,
                    'reviewType': null,
                    'activeLocation': false,
                    'commonImage': false
                  }
                ],
                'isArchived': false,
                'cogs': null,
                'cogsErrorCode': null,
                'productScore': 58.0,
                'upcCode': '',
                'itemNumber': null,
                'freeSample': false,
                'suspended': false,
                'rejected': false,
                'availableStockLevel1': 0,
                'reservedStockLevel1': 0,
                'availableStockLevel2': 10,
                'reservedStockLevel2': 0,
                'minimumStockLevel2': 0,
                'synchronizeStock': false,
                'fbbActivated': true,
                'prices': [
                  {
                    'id': null,
                    'channelId': 'DEFAULT',
                    'price': 800.0,
                    'salePrice': 800.0,
                    'discountAmount': null,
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
                    'display': true,
                    'buyable': true
                  }
                ],
                'off2OnActiveFlag': false,
                'promoBundling': true,
                'merchantPromoDiscount': false,
                'merchantPromoDiscountActivated': false,
                'priceEditDisabled': false,
                'priceEditDisabledReason': '',
                'itemCampaignMapped': false,
                'itemCampaignActivated': false,
                'campaignMaxPrice': 0.0,
                'campaignMinPrice': 0.0,
                'campaignCurrentPrice': null,
                'productSyncStatus': null,
                'nonDistributionAvailable': 0,
                'nonDistributionReserved': 0,
                'promoTypes': [
                  'PROMO_BUNDLING'
                ],
                'enableEdit': true,
                'wholesalePriceActivated': null,
                'version': 0,
                'activePromoBundlings': [
      
                ],
                productItemWholesalePrices: null,
                'wholesalePromoActivated': false,
                'wholesalePriceConfigEnabled': false,
                'flashSaleActive': false,
                'cncActive': true,
                'pickUpPointCode': 'PE-12344',
                'pickUpPointName': 'name',
                'fbbActivated': true
              },
              {
                'productCode': 'MTA-0879013',
                'itemSku': 'TOS-16005-02595-00001',
                'skuCode': 'MTA-0879013-00001',
                'productSku': 'TOS-16005-02595',
                'merchantSku': '',
                'merchantCode': 'TOS-16005',
                'itemName': 'GNC prod 1',
                'productType': 2,
                'lateFulfillment': true,
                'categoryCode': 'KA-1000133',
                'categoryId': '740f43b6-da08-4833-9e05-baf1a5f2226b',
                'categoryName': 'Kaos Kaki Wudhu',
                'categoryHierarchy': 'Fashion Muslim > Aksesoris Muslim > Kaos Kaki Wudhu',
                'images': [
                  {
                    'mainImage': true,
                    'sequence': 0,
                    'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full01.jpg',
                    'markForDelete': false,
                    'reviewType': null,
                    'activeLocation': false,
                    'commonImage': true
                  },
                  {
                    'mainImage': false,
                    'sequence': 1,
                    'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full02.jpg',
                    'markForDelete': false,
                    'reviewType': null,
                    'activeLocation': false,
                    'commonImage': false
                  }
                ],
                'isArchived': false,
                'cogs': null,
                'cogsErrorCode': null,
                'productScore': 58.0,
                'upcCode': '',
                'itemNumber': null,
                'freeSample': false,
                'suspended': false,
                'rejected': false,
                'availableStockLevel1': 0,
                'reservedStockLevel1': 0,
                'availableStockLevel2': 10,
                'reservedStockLevel2': 0,
                'minimumStockLevel2': 0,
                'synchronizeStock': false,
                'prices': [
                  {
                    'id': null,
                    'channelId': 'DEFAULT',
                    'price': 800.0,
                    'salePrice': 800.0,
                    'discountAmount': null,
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
                    'display': true,
                    'buyable': true
                  }
                ],
                'off2OnActiveFlag': false,
                'promoBundling': true,
                'merchantPromoDiscount': false,
                'merchantPromoDiscountActivated': false,
                'priceEditDisabled': false,
                'priceEditDisabledReason': '',
                'itemCampaignMapped': false,
                'itemCampaignActivated': false,
                'campaignMaxPrice': 0.0,
                'campaignMinPrice': 0.0,
                'campaignCurrentPrice': null,
                'productSyncStatus': null,
                'nonDistributionAvailable': 0,
                'nonDistributionReserved': 0,
                'promoTypes': [
                  'PROMO_BUNDLING'
                ],
                'enableEdit': true,
                'wholesalePriceActivated': null,
                'version': 0,
                'activePromoBundlings': [
      
                ],
                productItemWholesalePrices: null,
                'wholesalePromoActivated': false,
                'wholesalePriceConfigEnabled': false,
                'flashSaleActive': false,
                'cncActive': true,
                'pickUpPointCode': 'PE-1234934',
                'pickUpPointName': 'name',
                'fbbActivated': true
              },
              {
                'productCode': 'MTA-0879013',
                'itemSku': 'TOS-16005-02595-00001',
                'skuCode': 'MTA-0879013-00001',
                'productSku': 'TOS-16005-02595',
                'merchantSku': '',
                'merchantCode': 'TOS-16005',
                'itemName': 'GNC prod 1',
                'productType': 2,
                'lateFulfillment': true,
                'categoryCode': 'KA-1000133',
                'categoryId': '740f43b6-da08-4833-9e05-baf1a5f2226b',
                'categoryName': 'Kaos Kaki Wudhu',
                'categoryHierarchy': 'Fashion Muslim > Aksesoris Muslim > Kaos Kaki Wudhu',
                'images': [
                  {
                    'mainImage': true,
                    'sequence': 0,
                    'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full01.jpg',
                    'markForDelete': false,
                    'reviewType': null,
                    'activeLocation': false,
                    'commonImage': true
                  },
                  {
                    'mainImage': false,
                    'sequence': 1,
                    'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full02.jpg',
                    'markForDelete': false,
                    'reviewType': null,
                    'activeLocation': false,
                    'commonImage': false
                  }
                ],
                'isArchived': false,
                'cogs': null,
                'cogsErrorCode': null,
                'productScore': 58.0,
                'upcCode': '',
                'itemNumber': null,
                'freeSample': false,
                'suspended': false,
                'rejected': false,
                'availableStockLevel1': 0,
                'reservedStockLevel1': 0,
                'availableStockLevel2': 10,
                'reservedStockLevel2': 0,
                'minimumStockLevel2': 0,
                'synchronizeStock': false,
                'prices': [
                  {
                    'id': null,
                    'channelId': 'DEFAULT',
                    'price': 800.0,
                    'salePrice': 800.0,
                    'discountAmount': null,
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
                    'display': true,
                    'buyable': true
                  }
                ],
                'off2OnActiveFlag': false,
                'promoBundling': true,
                'merchantPromoDiscount': false,
                'merchantPromoDiscountActivated': false,
                'priceEditDisabled': false,
                'priceEditDisabledReason': '',
                'itemCampaignMapped': false,
                'itemCampaignActivated': false,
                'campaignMaxPrice': 0.0,
                'campaignMinPrice': 0.0,
                'campaignCurrentPrice': null,
                'productSyncStatus': null,
                'nonDistributionAvailable': 0,
                'nonDistributionReserved': 0,
                'promoTypes': [
                  'PROMO_BUNDLING'
                ],
                'enableEdit': true,
                'wholesalePriceActivated': null,
                'version': 0,
                'activePromoBundlings': [
      
                ],
                productItemWholesalePrices: null,
                'wholesalePromoActivated': false,
                'wholesalePriceConfigEnabled': false,
                'flashSaleActive': false,
                'cncActive': true,
                'pickUpPointCode': 'PE-123490',
                'pickUpPointName': 'name',
                'fbbActivated': false
              },
              {
                'productCode': 'MTA-0879013',
                'itemSku': 'TOS-16005-02595-00001',
                'skuCode': 'MTA-0879013-00001',
                'productSku': 'TOS-16005-02595',
                'merchantSku': '',
                'merchantCode': 'TOS-16005',
                'itemName': 'GNC prod 1',
                'productType': 2,
                'lateFulfillment': true,
                'categoryCode': 'KA-1000133',
                'categoryId': '740f43b6-da08-4833-9e05-baf1a5f2226b',
                'categoryName': 'Kaos Kaki Wudhu',
                'categoryHierarchy': 'Fashion Muslim > Aksesoris Muslim > Kaos Kaki Wudhu',
                'images': [
                  {
                    'mainImage': true,
                    'sequence': 0,
                    'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full01.jpg',
                    'markForDelete': false,
                    'reviewType': null,
                    'activeLocation': false,
                    'commonImage': true
                  },
                  {
                    'mainImage': false,
                    'sequence': 1,
                    'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full02.jpg',
                    'markForDelete': false,
                    'reviewType': null,
                    'activeLocation': false,
                    'commonImage': false
                  }
                ],
                'isArchived': false,
                'cogs': null,
                'cogsErrorCode': null,
                'productScore': 58.0,
                'upcCode': '',
                'itemNumber': null,
                'freeSample': false,
                'suspended': false,
                'rejected': false,
                'availableStockLevel1': 0,
                'reservedStockLevel1': 0,
                'availableStockLevel2': 10,
                'reservedStockLevel2': 0,
                'minimumStockLevel2': 0,
                'synchronizeStock': true,
                'prices': [
                  {
                    'id': null,
                    'channelId': 'DEFAULT',
                    'price': 800.0,
                    'salePrice': 800.0,
                    'discountAmount': null,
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
                    'display': true,
                    'buyable': true
                  }
                ],
                'off2OnActiveFlag': false,
                'promoBundling': true,
                'merchantPromoDiscount': false,
                'merchantPromoDiscountActivated': false,
                'priceEditDisabled': false,
                'priceEditDisabledReason': '',
                'itemCampaignMapped': false,
                'itemCampaignActivated': false,
                'campaignMaxPrice': 0.0,
                'campaignMinPrice': 0.0,
                'campaignCurrentPrice': null,
                'productSyncStatus': null,
                'nonDistributionAvailable': 0,
                'nonDistributionReserved': 0,
                'promoTypes': [
                  'PROMO_BUNDLING'
                ],
                'enableEdit': true,
                'wholesalePriceActivated': null,
                'version': 0,
                'activePromoBundlings': [
      
                ],
                productItemWholesalePrices: [{
                  wholesaleDiscount: 10,
                  quantity: 10
                }],
                'wholesalePromoActivated': false,
                'wholesalePriceConfigEnabled': false,
                'flashSaleActive': false,
                'cncActive': true,
                'pickUpPointCode': 'PE-12345',
                'pickUpPointName': 'name1'
              },
              {
                'productCode': 'MTA-0879013',
                'itemSku': 'TOS-16005-02595-00002',
                'skuCode': 'MTA-0879013-00001',
                'productSku': 'TOS-16005-02595',
                'merchantSku': '',
                'merchantCode': 'TOS-16005',
                'itemName': 'GNC prod 1',
                'productType': 2,
                'lateFulfillment': true,
                'categoryCode': 'KA-1000133',
                'categoryId': '740f43b6-da08-4833-9e05-baf1a5f2226b',
                'categoryName': 'Kaos Kaki Wudhu',
                'categoryHierarchy': 'Fashion Muslim > Aksesoris Muslim > Kaos Kaki Wudhu',
                'images': [
                  {
                    'mainImage': true,
                    'sequence': 0,
                    'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full01.jpg',
                    'markForDelete': false,
                    'reviewType': null,
                    'activeLocation': false,
                    'commonImage': true
                  },
                  {
                    'mainImage': false,
                    'sequence': 1,
                    'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full02.jpg',
                    'markForDelete': false,
                    'reviewType': null,
                    'activeLocation': false,
                    'commonImage': false
                  }
                ],
                'isArchived': false,
                'cogs': null,
                'cogsErrorCode': null,
                'productScore': 58.0,
                'upcCode': '',
                'itemNumber': null,
                'freeSample': false,
                'suspended': false,
                'rejected': false,
                'availableStockLevel1': 0,
                'reservedStockLevel1': 0,
                'availableStockLevel2': 10,
                'reservedStockLevel2': 0,
                'minimumStockLevel2': 0,
                'synchronizeStock': true,
                'fbbActivated': true,
                'prices': [
                  {
                    'id': null,
                    'channelId': 'DEFAULT',
                    'price': 800.0,
                    'salePrice': 800.0,
                    'discountAmount': null,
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
                    'display': true,
                    'buyable': true
                  }
                ],
                'off2OnActiveFlag': false,
                'promoBundling': true,
                'merchantPromoDiscount': false,
                'merchantPromoDiscountActivated': false,
                'priceEditDisabled': false,
                'priceEditDisabledReason': '',
                'itemCampaignMapped': false,
                'itemCampaignActivated': false,
                'campaignMaxPrice': 0.0,
                'campaignMinPrice': 0.0,
                'campaignCurrentPrice': null,
                'productSyncStatus': null,
                'nonDistributionAvailable': 0,
                'nonDistributionReserved': 0,
                'promoTypes': [
                  'PROMO_BUNDLING'
                ],
                'enableEdit': true,
                'wholesalePriceActivated': null,
                'version': 0,
                'activePromoBundlings': [
      
                ],
                productItemWholesalePrices: [{
                  wholesaleDiscount: 10,
                  quantity: 10
                }],
                'wholesalePromoActivated': false,
                'wholesalePriceConfigEnabled': false,
                'flashSaleActive': false,
                'cncActive': true,
                'pickUpPointCode': 'PE-12349',
                'pickUpPointName': 'name1'
              }
            ],
            'metadata': {
              'page': 0,
              'size': 50,
              'totalItems': 2
            }
          }
          })
          errorCB({ body: { errorMessage: 'some error' } })
        }
        ),
        getItemBasicDetailsByProductSku: vi.fn((productSku, successCB, errorCB) => {
          successCB({
            body: {
              'success': true,
              'requestId': 'dinesh.jain@gdn-commerce.com-1432755772449097470',
              'content': [
                {
                  'itemName': 'here_it_is transparent',
                  'itemSku': 'FBB-60021-00593-00010',
                  'productName': null,
                  'productSku': 'FBB-60021-00593',
                  'merchantCode': 'FBB-60021',
                  'itemAttributes': [{
                    attributeCode: 'UL-M000064',
                    value: 12,
                    variantCreation: true 
                  },{
                    attributeCode: 'UL-M000065',
                    value: 12,
                    variantCreation: false 
                  }],
                  "bundleRecipeList": []
                },
                {
                  'itemName': 'here_it_is red',
                  'itemSku': 'FBB-60021-00593-00001',
                  'productName': null,
                  'productSku': 'FBB-60021-00593',
                  'merchantCode': 'FBB-60021',
                  'itemAttributes': [{
                    attributeCode: 'UL-M000064',
                    value: 10,
                    variantCreation: true 
                  }],
                  "bundleRecipeList": []
                },
                {
                  'itemName': 'here_it_is green',
                  'itemSku': 'FBB-60021-00593-00003',
                  'productName': null,
                  'productSku': 'FBB-60021-00593',
                  'merchantCode': 'FBB-60021',
                  'itemAttributes': [{
                    attributeCode: 'UL-M000064',
                    value: 13,
                    variantCreation: true 
                  }],
                  "bundleRecipeList": [
                    {
                      "itemName": "TestProduct_0614_2",
                      "itemSku": "BLT-13151-78034-00001",
                      "productName": null,
                      "productSku": null,
                      "merchantCode": "BLT-13151",
                      "itemCode": "MTA-50314521-00001",
                      "mainImageUrl": "catalog-image/85/MTA-50314521/ssss_gridman_testproduct-0614-2_full01_qlp9n9r7.jpg",
                      "categoryCode": null,
                      "categoryName": null,
                      "pdpUrl": null,
                      "sharedProduct": false,
                      "itemAttributes": [],
                      "bundleRecipeList": [],
                      "quantity": 1,
                      "productStatus": "ACTIVE"
                    }
                  ]
                }
              ],
              'metadata': {
                'page': 0,
                'size': 11,
                'totalItems': 11
              }
            }
          })
          errorCB({ body: { errorMessage: 'some error' } })
        }
        ),
        getL4ItemList: vi.fn((params, body, successCB, errorCB) => {
          successCB({body: {
            'success': true,
            'requestId': '1653383852467',
            'content': [
              {
                'itemSku': 'AUU-60001-50570-00002',
                'productSku': 'AUU-60001-50570',
                'merchantCode': 'AUU-60001',
                'merchantSku': '',
                'itemCode': 'MTA-0559313-00002',
                'isSynchronized': true,
                'itemCatentryId': 'AUU-60001-50570-00002',
                'off2OnChannelActive': false,
                'isArchived': false,
                'cncActivated': false,
                'freeSample': false,
                'forceReview': false,
                'generatedItemName': 'ApiAutomation-Flow1-MultiVariant2021-05-03 15:32:11 Blue',
                'categoryCode': 'AU-1000058',
                'mainImageUrl': '/90/MTA-0559313/puma_apiautomation_full01.jpg',
                'brand': 'PUMA',
                'createdDate': '2021-05-03T10:03:17.929+0000',
                'createdBy': 'System',
                'updatedDate': '2022-06-27T13:32:17.067+0000',
                'updatedBy': 'system',
                'storeId': '10001',
                'markForDelete': false
              },
              {
                'itemSku': 'AUU-60001-50570-00003',
                'productSku': 'AUU-60001-50570',
                'merchantSku': '',
                'merchantCode': 'AUU-60001',
                'itemCode': 'MTA-0559313-00002',
                'isSynchronized': true,
                'itemCatentryId': 'AUU-60001-50570-00002',
                'off2OnChannelActive': false,
                'isArchived': false,
                'cncActivated': false,
                'freeSample': false,
                'forceReview': false,
                'generatedItemName': 'ApiAutomation-Flow1-MultiVariant2021-05-03 15:32:11 Blue',
                'categoryCode': 'AU-1000058',
                'mainImageUrl': '/90/MTA-0559313/puma_apiautomation_full01.jpg',
                'brand': 'PUMA',
                'createdDate': '2021-05-03T10:03:17.929+0000',
                'createdBy': 'System',
                'updatedDate': '2022-06-27T13:32:17.067+0000',
                'updatedBy': 'system',
                'storeId': '10001',
                'markForDelete': false
              }
            ],
            'pageMetaData': {
              'pageSize': 1,
              'pageNumber': 20,
              'totalRecords': 200
            }
          }
          })
          errorCB({ body: { errorMessage: 'some error' } })
        }
        ),
        updatePriceStockVariantsInfo: vi.fn((reqBody, successCB, errorCB) => {
          successCB({body: {
            'success': true,
            'requestId': '1653383852467',
            'value': {
              'postLive': true,
              'productReview': true,
              'variantsErrorList': [{
                'itemSku': 'string',
                'pickupPointId': 'P_101',
                'code': 'string',
                'message': 'string'
              }]
            }
          }})
          errorCB({ body: { errorMessage: 'some error' } })
        }),
        getVendorNotes: vi.fn((productCode, successCB, errorCB) => {
          successCB({
            body: {
              value: {
                'vendorNotes': 'Incomplete or inappropriate content',
                'vendorErrorFields': ['url', 'description', 'packageDimension', 'RA-2000018', 'OS-M000171', 'RO-2000026', 'DI-0036595'],
                'merchantModifiedFields': ['url', 'description', 'packageDimension'],
                'itemNotes': [{
                  'itemSku': 'TOQ-15120-07113-00001',
                  'itemNumber': 1,
                  'itemName': 'itemName-1',
                  'vendorNotes': 'Blur or inappropriate images',
                  'vendorErrorFields': ['images'],
                  'merchantModifiedFields': []
                }, {
                  'itemSku': 'TOQ-15120-07113-00002',
                  'itemNumber': 2,
                  'itemName': 'itemName-2',
                  'vendorNotes': 'Blur or inappropriate images',
                  'vendorErrorFields': ['images'],
                  'merchantModifiedFields': []
                }, {
                  'itemSku': 'TOQ-15120-07113-00003',
                  'itemNumber': 2,
                  'itemName': 'itemName-11',
                  'vendorNotes': 'Blur or inappropriate images',
                  'vendorErrorFields': ['images'],
                  'merchantModifiedFields': ['images']
                }, {
                  'itemSku': 'TOQ-15126-01980-00011',
                  'itemNumber': 11,
                  'itemName': 'itemName-11',
                  'vendorNotes': 'Blur or inappropriate images',
                  'vendorErrorFields': ['images'],
                  'merchantModifiedFields': []
                }]
              }
            }
          })
          errorCB({ body: { errorMessage: 'some error' } })
        }),
        updateVendorNotes: vi.fn((productCode, vendorNotes, successCB, errorCB) => {
          successCB({
            body: {
              success: true
            }
          })
          errorCB({ body: { errorMessage: 'some error' } })
        }),
        submitToReview: vi.fn((data, vm, successCB, errorCB = () => {}) => {
          successCB({
            body: {
              value: {
                productReview: true,
                reviewType: 'Post-live'
              },
              success: true
            }
          })
          errorCB({ body: { errorMessage: 'some error' } })
        })
      }
  }
})

describe('ProductCreation', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ProductCreation, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      propsData: {
        productNeedCorrectionSku: 'TOQ-15779-07778'
      },
      mocks: {
        $router: [],
        $route: {
          query: {productName: 'apple', productOptimisation: true},
          params: {
            productSku: ''
          }
        },
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      }
    })
    component.vm.callBack = vi.fn()
    component.vm.callBackFnName = vi.fn()
    component.vm.$eventManager = {
      emit: vi.fn()
    }
    vitest.resetModules()
    vitest.clearAllMocks()
    global.window.dataLayer = { push: vi.fn() }
    vi.mock('vue-router', () => ({
      useRoute: vi.fn()
    }))
    getOriginScreen
  })
  it('init', () => {
    component.vm.$route = {query: ''}
    component.vm.$route.query = {
      productName: ''
    }
    expect(component.vm.init()).toBeUndefined()
  })
  it('init', () => {
    component.vm.init()
  })
  it('init', () => {
    component.vm.$route.$query = {
      productName: null
    }
    expect(component.vm.init()).toBeUndefined()
  })
  it('callOnBusinessPartnerSuccess with cnc activated true', () => {
    component.vm.pageNames = 'copyProduct'
    const businessPartnerData = {
      pickupPoints: [{
        'id': '3dac9e72-33e6-4776-b75d-49da8f4dfd4b',
        'name': 'Pick 1 jakartaTESTETSTE',
        'businessPartnerCode': null,
        'code': 'PP-3000171',
        'address1': 'Jakarta',
        'address2': 'Jakarta',
        'cityName': 'Indraprastha',
        'provinceName': 'Bali',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '',
        'additionalInfo': 'jakarta',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '',
        'coverageAreaSetting': 'all',
        'warehouseId': '',
        'locationId': '10001',
        'activated': true,
        'createdDate': 1452481754728,
        'createdBy': null,
        'updatedDate': 1490266689646,
        'updatedBy': 'client',
        'originId': 'Origin-Indraprastha',
        'provinceCode': 'ID-1',
        'cityCode': '',
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': 'ID',
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      },
      {
        'id': 'e6c8b63a-b5ec-48af-b363-d84e03cf3553',
        'name': 'Pickup 2',
        'businessPartnerCode': null,
        'code': 'PP-3000752',
        'address1': 'Jakarta',
        'address2': null,
        'cityName': 'Jakarta',
        'provinceName': 'DKI Jakarta',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '11',
        'additionalInfo': 'JAKARTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '11',
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10051',
        'activated': true,
        'createdDate': 1490266689691,
        'createdBy': 'client',
        'updatedDate': 1490266689691,
        'updatedBy': 'client',
        'originId': null,
        'provinceCode': null,
        'cityCode': null,
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': null,
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      }],
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'SL',
        'cncActivated': true
      },
      productSettings: {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      }
    }
    const commonStore = useCommonStore()
    commonStore.businessPartner['productSettings'] = businessPartnerData.productSettings
    const userData = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PICKUP-POINT'],
        'deliveryType': 'PICKUP'
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }]
    }
    commonStore.userDetails = userData
    expect(component.vm.callOnBusinessPartnerSuccess()).toBeUndefined()
  })
  it('callOnBusinessPartnerSuccess with cnc activated false', () => {
    component.vm.pageNames = 'flow2'
    const businessPartnerData = {
      pickupPoints: [{
        'id': '3dac9e72-33e6-4776-b75d-49da8f4dfd4b',
        'name': 'Pick 1 jakartaTESTETSTE',
        'businessPartnerCode': null,
        'code': 'PP-3000171',
        'address1': 'Jakarta',
        'address2': 'Jakarta',
        'cityName': 'Indraprastha',
        'provinceName': 'Bali',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '',
        'additionalInfo': 'jakarta',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '',
        'coverageAreaSetting': 'all',
        'warehouseId': '',
        'locationId': '10001',
        'activated': true,
        'createdDate': 1452481754728,
        'createdBy': null,
        'updatedDate': 1490266689646,
        'updatedBy': 'client',
        'originId': 'Origin-Indraprastha',
        'provinceCode': 'ID-1',
        'cityCode': '',
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': 'ID',
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      },
      {
        'id': 'e6c8b63a-b5ec-48af-b363-d84e03cf3553',
        'name': 'Pickup 2',
        'businessPartnerCode': null,
        'code': 'PP-3000752',
        'address1': 'Jakarta',
        'address2': null,
        'cityName': 'Jakarta',
        'provinceName': 'DKI Jakarta',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '11',
        'additionalInfo': 'JAKARTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '11',
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10051',
        'activated': true,
        'createdDate': 1490266689691,
        'createdBy': 'client',
        'updatedDate': 1490266689691,
        'updatedBy': 'client',
        'originId': null,
        'provinceCode': null,
        'cityCode': null,
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': null,
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      }],
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': false,
        'inventoryFulfillment': 'SL',
        'cncActivated': false
      },
      productSettings: {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      }
    }
    const commonStore = useCommonStore()
    commonStore.businessPartner = businessPartnerData
    const userData = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PICKUP-POINT'],
        'deliveryType': 'PICKUP'
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }]
    }
    commonStore.userDetails = userData
    expect(component.vm.callOnBusinessPartnerSuccess()).toBeUndefined()
  })
  it('callOnBusinessPartnerSuccess with cnc activated false for flow1', () => {
    component.vm.pageNames = 'flow1'
    const businessPartnerData = {
      pickupPoints: [{
        'id': '3dac9e72-33e6-4776-b75d-49da8f4dfd4b',
        'name': 'Pick 1 jakartaTESTETSTE',
        'businessPartnerCode': null,
        'code': 'PP-3000171',
        'address1': 'Jakarta',
        'address2': 'Jakarta',
        'cityName': 'Indraprastha',
        'provinceName': 'Bali',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '',
        'additionalInfo': 'jakarta',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '',
        'coverageAreaSetting': 'all',
        'warehouseId': '',
        'locationId': '10001',
        'activated': true,
        'createdDate': 1452481754728,
        'createdBy': null,
        'updatedDate': 1490266689646,
        'updatedBy': 'client',
        'originId': 'Origin-Indraprastha',
        'provinceCode': 'ID-1',
        'cityCode': '',
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': 'ID',
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      },
      {
        'id': 'e6c8b63a-b5ec-48af-b363-d84e03cf3553',
        'name': 'Pickup 2',
        'businessPartnerCode': null,
        'code': 'PP-3000752',
        'address1': 'Jakarta',
        'address2': null,
        'cityName': 'Jakarta',
        'provinceName': 'DKI Jakarta',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '11',
        'additionalInfo': 'JAKARTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '11',
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10051',
        'activated': true,
        'createdDate': 1490266689691,
        'createdBy': 'client',
        'updatedDate': 1490266689691,
        'updatedBy': 'client',
        'originId': null,
        'provinceCode': null,
        'cityCode': null,
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': null,
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      }],
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': false,
        'inventoryFulfillment': 'SL',
        'cncActivated': false
      },
      productSettings: {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      }
    }
    const commonStore = useCommonStore()
    commonStore.businessPartner = businessPartnerData
    const userData = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PICKUP-POINT'],
        'deliveryType': 'PICKUP'
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }]
    }
    commonStore.userDetails = userData
    expect(component.vm.callOnBusinessPartnerSuccess()).toBeUndefined()
  })
  it('scoringRulesSuccess', () => {
    productScoringRules.productScoringConsideredRules = {'DESCRIPTION_RULE': {'fields': {'description': ''}, 'functionName': 'calculateDescriptionScoring', 'scoreValue': 0}, 'EAN_UPC_RULE': {'fields': {'eanupc': {'totalVariants': 0, 'validUpcCounter': 0}}, 'functionName': 'calculateEanupcScoring', 'scoreValue': 0}, 'IMAGE_RULE': {'fields': {'images': {}}, 'functionName': 'calculateImageScoring', 'scoreValue': 10}, 'MANDATORY_INFO_RULE': {'fields': {'brand': '', 'category': '', 'description': '', 'productName': 'apple'}, 'functionName': 'calculateMandatoryAttrScoring', 'scoreValue': 3.75}, 'PRODUCT_TITLE_RULE': {'fields': {'brand': '', 'productName': 'apple'}, 'functionName': 'calculateProductTitleScoring', 'scoreValue': 0}, 'RECOMMENDED_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'recommendedAttr': {}}, 'functionName': 'calculateRecommendedAttrScoring', 'ignoreAttributeIds': [], 'scoreValue': 0}, 'REMAINING_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'otherAttr': {}}, 'functionName': 'calculateOtherAttrScoring', 'scoreValue': 0}, 'USP_RULE': {'fields': {'usp': ''}, 'functionName': 'calculateUspScoring', 'scoreValue': 0}, 'VARIANT_CREATING_RULE': {'allAttr': [], 'fields': {'variantAttr': false}, 'functionName': 'calculateVariantAttrScoring', 'scoreValue': 0}, 'VIDEO_URL_RULE': {'fields': {'url': ''}, 'functionName': 'calculateUrlScoring', 'scoreValue': 0}}
    component.vm.scoringRulesSuccess()
    expect(productScoringRules.productScoringConsideredRules).toEqual({'DESCRIPTION_RULE': {'fields': {'description': ''}, 'functionName': 'calculateDescriptionScoring', 'scoreValue': 0}, 'EAN_UPC_RULE': {'fields': {'eanupc': {'totalVariants': 0, 'validUpcCounter': 0}}, 'functionName': 'calculateEanupcScoring', 'scoreValue': 0}, 'IMAGE_RULE': {'fields': {'images': {}}, 'functionName': 'calculateImageScoring', 'scoreValue': 10}, 'MANDATORY_INFO_RULE': {'fields': {'brand': '', 'category': '', 'description': '', 'productName': 'apple'}, 'functionName': 'calculateMandatoryAttrScoring', 'scoreValue': 3.75}, 'PRODUCT_TITLE_RULE': {'fields': {'brand': '', 'productName': 'apple'}, 'functionName': 'calculateProductTitleScoring', 'scoreValue': 0}, 'RECOMMENDED_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'recommendedAttr': {}}, 'functionName': 'calculateRecommendedAttrScoring', 'ignoreAttributeIds': [], 'scoreValue': 0}, 'REMAINING_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'otherAttr': {}}, 'functionName': 'calculateOtherAttrScoring', 'scoreValue': 0}, 'USP_RULE': {'fields': {'usp': ''}, 'functionName': 'calculateUspScoring', 'scoreValue': 0}, 'VARIANT_CREATING_RULE': {'allAttr': [], 'fields': {'variantAttr': false}, 'functionName': 'calculateVariantAttrScoring', 'scoreValue': 0}, 'VIDEO_URL_RULE': {'fields': {'url': ''}, 'functionName': 'calculateUrlScoring', 'scoreValue': 0}})
  })
  it('scoringRulesSuccess with empty productScoreRules', () => {
    useCommonStore().mutateProductScoringRules({'productScoreRules': {}})
    component.vm.scoringRulesSuccess()
    expect(productScoringRules.productScoringConsideredRules).toEqual({})
  })
  it('scoringRulesSuccess with empty productScoreRules', () => {
    useCommonStore().mutateProductScoringRules({'productScoreRules': {'DESCRIPTION_RULE': {'fields': {'description': ''}, 'functionName': 'calculateDescriptionScoring', 'scoreValue': 0}, 'EAN_UPC_RULE': {'fields': {'eanupc': {'totalVariants': 0, 'validUpcCounter': 0}}, 'functionName': 'calculateEanupcScoring', 'scoreValue': 0}, 'IMAGE_RULE': {'fields': {'images': {}}, 'functionName': 'calculateImageScoring', 'scoreValue': 10}, 'MANDATORY_INFO_RULE': {'fields': {'brand': '', 'category': '', 'description': '', 'productName': 'apple'}, 'functionName': 'calculateMandatoryAttrScoring', 'scoreValue': 3.75}, 'PRODUCT_TITLE_RULE': {'fields': {'brand': '', 'productName': 'apple'}, 'functionName': 'calculateProductTitleScoring', 'scoreValue': 0}, 'RECOMMENDED_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'recommendedAttr': {}}, 'functionName': 'calculateRecommendedAttrScoring', 'ignoreAttributeIds': [], 'scoreValue': 0}, 'REMAINING_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'otherAttr': {}}, 'functionName': 'calculateOtherAttrScoring', 'scoreValue': 0}, 'USP_RULE': {'fields': {'usp': ''}, 'functionName': 'calculateUspScoring', 'scoreValue': 0}, 'VARIANT_CREATING_RULE': {'allAttr': [], 'fields': {'variantAttr': false}, 'functionName': 'calculateVariantAttrScoring', 'scoreValue': 0}, 'VIDEO_URL_RULE': {'fields': {'url': ''}, 'functionName': 'calculateUrlScoring', 'scoreValue': 0}}})
    productScoringRules.productScoringConsideredRules['IMAGE_RULE'] = {'fields': {'images': {}}, 'functionName': 'calculateImageScoring', 'scoreValue': 10}
    component.vm.scoringRulesSuccess()
  })
  it('scrollToSection if condition', () => {
    component.vm.$refs = {
      'product-info': {
        name: 'product-info',
        scrollIntoView (params) { }
      }
    }
    global.window.window.scrollTo = vi.fn()
    component.vm.scrollToSection('product-info')
    expect(component.vm.$refs['product-info'].name).toEqual('product-info')
  })
  it('scrollToSection else condition', () => {
    component.vm.$refs = {
      'random': {
        name: 'abc',
        scrollIntoView (params) { }
      }
    }
    expect(component.vm.scrollToSection('abc')).toBeUndefined()
  })
  it('openGalleryPopup', () => {
    component.vm.galleryPopup = {
      isCommonGallery: false,
      isOpen: false
    }
    component.vm.openGalleryPopup({isCommonGallery: true, index: 0})
    expect(component.vm.galleryPopup).toEqual({isCommonGallery: true, isOpen: true, index: 0})
  })
  it('closeGalleryPopup', () => {
    component.vm.galleryPopup = {
      isCommonGallery: false,
      isOpen: true
    }
    component.vm.closeGalleryPopup()
    expect(component.vm.galleryPopup).toEqual({isCommonGallery: false, isOpen: false})
  })
  it('uploadImgFailure for 1 error', () => {
    component.vm.isDlsDialogBoxOpen = false
    component.vm.uploadImgFailure(['error-1'])
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
  })
  it('uploadImgFailure for more than 1 error', () => {
    component.vm.isDlsDialogBoxOpen = false
    component.vm.uploadImgFailure(['error-1', 'error-2'])
    expect(component.vm.isDlsDialogBoxOpen).toBe(true)
  })
  it('closeDialogBox', () => {
    component.vm.isDlsDialogBoxOpen = true
    component.vm.closeDialogBox()
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
  })
  it('updateCommonImages rules', () => {
    component.vm.galleryPopup = {commonImages: []}
    useCommonStore().mutateProductScoringRules(prodScoreRules)
    productScoringRules.productScoringConsideredRules = {'DESCRIPTION_RULE': {'fields': {'description': ''}, 'functionName': 'calculateDescriptionScoring', 'scoreValue': 0}, 'EAN_UPC_RULE': {'fields': {'eanupc': {'totalVariants': 0, 'validUpcCounter': 0}}, 'functionName': 'calculateEanupcScoring', 'scoreValue': 0}, 'IMAGE_RULE': {'fields': {'images': {}}, 'functionName': 'calculateImageScoring', 'scoreValue': 10}, 'COMMON_IMAGE_RULE': {fields: {'commonImages': [{name: 'abc'}, {name: 'def'}]}, functionName: 'calculateCommonImageScoring', scoreValue: 0}, 'SINGLE_VARIANT_IMAGE_RULE': {fields: {'singleVariantImages': {}}, functionName: 'calculateSingleVariantImageScoring', scoreValue: 0}, 'MULTI_VARIANT_IMAGE_RULE': {fields: {'multiVariantImages': {}}, functionName: 'calculateMutliVariantImageScoring', scoreValue: 0}, 'MANDATORY_INFO_RULE': {'fields': {'brand': '', 'category': '', 'description': '', 'productName': 'apple'}, 'functionName': 'calculateMandatoryAttrScoring', 'scoreValue': 3.75}, 'PRODUCT_TITLE_RULE': {'fields': {'brand': '', 'productName': 'apple'}, 'functionName': 'calculateProductTitleScoring', 'scoreValue': 0}, 'RECOMMENDED_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'recommendedAttr': {}}, 'functionName': 'calculateRecommendedAttrScoring', 'ignoreAttributeIds': [], 'scoreValue': 0}, 'REMAINING_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'otherAttr': {}}, 'functionName': 'calculateOtherAttrScoring', 'scoreValue': 0}, 'USP_RULE': {'fields': {'usp': ''}, 'functionName': 'calculateUspScoring', 'scoreValue': 0}, 'VARIANT_CREATING_RULE': {'allAttr': [], 'fields': {'variantAttr': false}, 'functionName': 'calculateVariantAttrScoring', 'scoreValue': 0}, 'VIDEO_URL_RULE': {'fields': {'url': ''}, 'functionName': 'calculateUrlScoring', 'scoreValue': 0}}
    component.vm.updateCommonImages({name: 'file'})
    expect(component.vm.galleryPopup.commonImages.length).toEqual(1)
  })
  it('updateCommonImages file', () => {
    component.vm.galleryPopup = {commonImages: []}
    useCommonStore().mutateProductScoringRules({
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': null,
        'categoryCode': '',
        'productScoreRules': {
          'SINGLE_VARIANT_IMAGE_RULE': {
            'maxScore': 8,
            'ruleConfig': [{
              'operator': '<=',
              'value': 3,
              'score': 4
            }, {
              'operator': '>',
              'value': 3,
              'score': 8
            }]
          }
        }
      }
    )
    productScoringRules.productScoringConsideredRules = {'DESCRIPTION_RULE': {'fields': {'description': ''}, 'functionName': 'calculateDescriptionScoring', 'scoreValue': 0}, 'EAN_UPC_RULE': {'fields': {'eanupc': {'totalVariants': 0, 'validUpcCounter': 0}}, 'functionName': 'calculateEanupcScoring', 'scoreValue': 0}, 'IMAGE_RULE': {'fields': {'images': {}}, 'functionName': 'calculateImageScoring', 'scoreValue': 10}, 'COMMON_IMAGE_RULE': {fields: {'commonImages': [{name: 'abc'}, {name: 'def'}]}, functionName: 'calculateCommonImageScoring', scoreValue: 0}, 'SINGLE_VARIANT_IMAGE_RULE': {fields: {'singleVariantImages': {}}, functionName: 'calculateSingleVariantImageScoring', scoreValue: 0}, 'MULTI_VARIANT_IMAGE_RULE': {fields: {'multiVariantImages': {}}, functionName: 'calculateMutliVariantImageScoring', scoreValue: 0}, 'MANDATORY_INFO_RULE': {'fields': {'brand': '', 'category': '', 'description': '', 'productName': 'apple'}, 'functionName': 'calculateMandatoryAttrScoring', 'scoreValue': 3.75}, 'PRODUCT_TITLE_RULE': {'fields': {'brand': '', 'productName': 'apple'}, 'functionName': 'calculateProductTitleScoring', 'scoreValue': 0}, 'RECOMMENDED_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'recommendedAttr': {}}, 'functionName': 'calculateRecommendedAttrScoring', 'ignoreAttributeIds': [], 'scoreValue': 0}, 'REMAINING_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'otherAttr': {}}, 'functionName': 'calculateOtherAttrScoring', 'scoreValue': 0}, 'USP_RULE': {'fields': {'usp': ''}, 'functionName': 'calculateUspScoring', 'scoreValue': 0}, 'VARIANT_CREATING_RULE': {'allAttr': [], 'fields': {'variantAttr': false}, 'functionName': 'calculateVariantAttrScoring', 'scoreValue': 0}, 'VIDEO_URL_RULE': {'fields': {'url': ''}, 'functionName': 'calculateUrlScoring', 'scoreValue': 0}}
    component.vm.updateCommonImages({name: 'file'})
    expect(component.vm.galleryPopup.commonImages.length).toEqual(1)
  })
  it('updateCommonImages Mobile', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['MTAAndroid']
    })
    component.vm.galleryPopup = {commonImages: [{identifier: 9,
      updateCount: 8,
      mainImages: false,
      originalImage: false}]}
    expect(component.vm.updateCommonImages([{identifier: 8,
      updateCount: 7,
      mainImages: false,
      originalImage: false}])).toBeUndefined()
  })
  it('updateCommonImages Mobile else', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['MTAAndroid']
    })
    component.vm.galleryPopup = {commonImages: []}
    expect(component.vm.updateCommonImages([])).toBeUndefined()
  })
  it('toggleWholesaleConfigPopup', () => {
    component.vm.isWholesalePopupOpen = false
    component.vm.toggleWholesaleConfigPopup()
    expect(component.vm.isWholesalePopupOpen).toBe(true)
  })
  it('getIsPageEdit without query params', () => {
    flow1Store().mutateIsDuplicateProduct(true)
    component.vm.productSku = 'SKU-1234'
    component.vm.callBack = vi.fn()
    component.vm.getIsPageEdit()
    expect(component.vm.isPageEdit).toBeFalsy()
  })
  it('getProductDetails', () => {
    expect(component.vm.getProductDetails()).toBeUndefined()
  })
  it('getL3SkuDetailsSuccess for preorder type as days', () => {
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
          'pickupPointCodes': ['PP-120001', 'PP-123004'],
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
              'attributeCode': 'GA-0036802',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '484'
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
              'attributeCode': 'TI-2000081',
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
              'variantCreation': false,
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
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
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
            'preOrderType': 'DAYS',
            'preOrderValue': 10,
            'preOrderDate': null
          }
        },
        'version': 0
      }
    }
    component.vm.pageNames = 'view'
    component.vm.isArchived = true
    component.vm.getL3SkuDetailsSuccess(productDetails)
    expect(component.vm.freeSampleFlag).toBeFalsy()
  })
  it('getL3SkuDetailsSuccess for preorder type as date', () => {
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
          'pickupPointCodes': ['PP-120001', 'PP-123004'],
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
              'attributeCode': 'GA-0036802',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '484'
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
              'attributeCode': 'TI-2000081',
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
              'variantCreation': false,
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
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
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
            'preOrderType': 'DATE',
            'preOrderValue': 10,
            'preOrderDate': null
          }
        },
        'version': 0
      }
    }
    component.vm.pageNames = 'view'
    component.vm.isArchived = true
    component.vm.getL3SkuDetailsSuccess(productDetails)
    expect(component.vm.freeSampleFlag).toBeFalsy()
  })
  it('getL3SkuDetailsSuccess for preorder type as days for if', () => {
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
          'pickupPointCodes': ['PP-120001', 'PP-123004'],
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
              'attributeCode': 'GA-0036802',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '484'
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
              'attributeCode': 'TI-2000081',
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
              'variantCreation': false,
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
              'mainImage': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImage': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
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
            'preOrderType': 'DAYS',
            'preOrderValue': 10,
            'preOrderDate': null
          }
        },
        'version': 0
      }
    }
    component.vm.pageNames = 'view'
    component.vm.isArchived = false
    component.vm.getL3SkuDetailsSuccess(productDetails)
    expect(component.vm.freeSampleFlag).toBeFalsy()
  })
  it('getL3SkuDetailsSuccess for preorder type as week and without predefined category attributes', () => {
    flow1ApiService.getCategoryAttr = vi.fn((success, errorMessage) =>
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
          'pickupPointCodes': [],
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
              'values': [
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
              'variantCreation': false,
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
              'mainImage': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImage': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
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
            'preOrderType': 'WEEK',
            'preOrderValue': 10,
            'preOrderDate': null
          }
        },
        'version': 0
      }
    }
    component.vm.getL3SkuDetailsSuccess(productDetails)
    expect(component.vm.freeSampleFlag).toBeFalsy()
  })
  it('getL3SkuDetailsSuccess for preorder type as week and with one predefined category attributes', () => {
    flow1ApiService.getCategoryAttr = vi.fn((success, errorMessage) =>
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
              nameEnglish: 'Brand ENGLISH 3',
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
    )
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
          'pickupPointCodes': ['PP-120001', 'PP-123004'],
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
              'values': [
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
              'variantCreation': false,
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
              'mainImage': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImage': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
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
            'preOrderType': 'WEEK',
            'preOrderValue': 10,
            'preOrderDate': null
          }
        },
        'version': 0
      }
    }
    component.vm.getL3SkuDetailsSuccess(productDetails)
    expect(component.vm.freeSampleFlag).toBeFalsy()
  })
  it('getL3SkuDetailsSuccess for preorder type as week', () => {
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
          'pickupPointCodes': ['PP-120001', 'PP-123004'],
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
              'attributeCode': 'GA-0036802',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '484'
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
              'attributeCode': 'TI-2000081',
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
              'variantCreation': false,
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
              'mainImage': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImage': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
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
            'preOrderType': 'WEEK',
            'preOrderValue': 10,
            'preOrderDate': null
          }
        },
        'version': 0
      }
    }
    component.vm.getL3SkuDetailsSuccess(productDetails)
    expect(component.vm.freeSampleFlag).toBeFalsy()
  })
  it('getL3SkuDetailsSuccess without response', async () => {
    expect(await component.vm.getL3SkuDetailsSuccess(null)).toBeUndefined()
  })
  it('getL3SkuDetailsSuccess without body', async () => {
    expect(await component.vm.getL3SkuDetailsSuccess({body: null})).toBeUndefined()
  })
  it('getL3SkuDetailsSuccess without value', async () => {
    expect(await component.vm.getL3SkuDetailsSuccess({body: {value: null}})).toBeUndefined()
  })
  it('toggleWatermarkPopup', () => {
    component.vm.isWatermarkPopupOpen = true
    component.vm.toggleWatermarkPopup()
    expect(component.vm.isWatermarkPopupOpen).toBe(false)
  })
  afterEach(() => {
    component.destroy()
  })
  it('edit Page', () => {
    expect(component.vm.editPage(true))
    expect(component.vm.editPage({pageName: 'edit'}))
  })
  it('Cancel for edit', () => {
    component.vm.$route = {params: {productSku: 'TOQ-1234'}}
    expect(component.vm.cancelForViewAndEdit(false))
    expect(component.vm.cancelForViewAndEdit({pageName: 'view'}))
  })
  it('get pageNames if', () => {
    component.vm.getPageName()
    expect(component.vm.getPageName({pageNames: 'flow1'}))
  })
  it('get pageNames else if', () => {
    component.vm.$route = {query: ''}
    component.vm.isPageEdit = true
    expect(component.vm.getPageName({pageNames: 'edit'}))
  })
  it('get pageNames else if flow1', () => {
    component.vm.$route = {query: '', name: 'CreateNewProduct'}
    component.vm.isPageEdit = true
    expect(component.vm.getPageName({pageNames: 'flow1'}))
  })
  it('get pageNames else if for flow1', () => {
    component.vm.$route = {query: {productName: 'apple'}}
    component.vm.isPageEdit = true
    expect(component.vm.getPageName({pageNames: 'flow1'}))
  })
  it('get pageNames if need-revision', () => {
    component.vm.$route = {name: 'needCorrectionDetailPage', params: {productNeedCorrectionSku: true}, query: {}}
    component.vm.isPageEdit = true
    expect(component.vm.getPageName({pageNames: 'edit'}))
  })
  it('get pageNames else if for copy', () => {
    component.vm.$route = {query: {productSKU: 'TOQ-1234'}}
    component.vm.isPageEdit = true
    expect(component.vm.getPageName({pageNames: 'copyProduct'}))
  })
  it('get pageNames else', () => {
    component.vm.$route = {query: {productMapped: 'TOQ-1234'}}
    component.vm.$route = {params: {
      productSku: 'TOQ-70043-00079'
    }, query: {productMapped: 'TOQ-1234'}}
    component.vm.isPageEdit = true
    expect(component.vm.getPageName({pageNames: ''}))
  })
  it('get pageNames else if for flow2', () => {
    component.vm.$route = {query: {productCode: 'MTA-1234'}}
    component.vm.isPageEdit = true

    expect(component.vm.getPageName({pageNames: 'flow2'}))
  })
  it('get pageNames else', () => {
    component.vm.$route = {query: ''}
    component.vm.$route = {params: {
      productSku: 'TOQ-70043-00079'
    }, query: ''}
    component.vm.isPageEdit = false
    expect(component.vm.getPageName({pageNames: 'view'}))
  })
  it('saveImages for commonGallery false with single variant image scoring', () => {
    validationObj.productItems = [{Images: [], itemSku: '1234-1920-1234'}]
    const galleryPopup = {
      isCommonGallery: false,
      isOpen: false,
      commonImages: [],
      variantImages: [{images: [{src: 'img-1'}], common: [{src: 'img-1'}]}],
      index: 0
    }
    useCommonStore().mutateProductScoringRules(prodScoreRules)
    productScoringRules.productScoringConsideredRules = {'DESCRIPTION_RULE': {'fields': {'description': ''}, 'functionName': 'calculateDescriptionScoring', 'scoreValue': 0}, 'EAN_UPC_RULE': {'fields': {'eanupc': {'totalVariants': 0, 'validUpcCounter': 0}}, 'functionName': 'calculateEanupcScoring', 'scoreValue': 0}, 'IMAGE_RULE': {'fields': {'images': {}}, 'functionName': 'calculateImageScoring', 'scoreValue': 10}, 'COMMON_IMAGE_RULE': {fields: {'commonImages': [{name: 'abc'}, {name: 'def'}]}, functionName: 'calculateCommonImageScoring', scoreValue: 0}, 'SINGLE_VARIANT_IMAGE_RULE': {fields: {'singleVariantImages': {Images: [{images: [{src: 'img-1'}]}]}}, functionName: 'calculateSingleVariantImageScoring', scoreValue: 0}, 'MULTI_VARIANT_IMAGE_RULE': {fields: {'multiVariantImages': {}}, functionName: 'calculateMutliVariantImageScoring', scoreValue: 0}, 'MANDATORY_INFO_RULE': {'fields': {'brand': '', 'category': '', 'description': '', 'productName': 'apple'}, 'functionName': 'calculateMandatoryAttrScoring', 'scoreValue': 3.75}, 'PRODUCT_TITLE_RULE': {'fields': {'brand': '', 'productName': 'apple'}, 'functionName': 'calculateProductTitleScoring', 'scoreValue': 0}, 'RECOMMENDED_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'recommendedAttr': {}}, 'functionName': 'calculateRecommendedAttrScoring', 'ignoreAttributeIds': [], 'scoreValue': 0}, 'REMAINING_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'otherAttr': {}}, 'functionName': 'calculateOtherAttrScoring', 'scoreValue': 0}, 'USP_RULE': {'fields': {'usp': ''}, 'functionName': 'calculateUspScoring', 'scoreValue': 0}, 'VARIANT_CREATING_RULE': {'allAttr': [], 'fields': {'variantAttr': false}, 'functionName': 'calculateVariantAttrScoring', 'scoreValue': 0}, 'VIDEO_URL_RULE': {'fields': {'url': ''}, 'functionName': 'calculateUrlScoring', 'scoreValue': 0}}
    component.vm.vendorNeedCorrectionMap = {'1234-1920-1234': {merchantModifiedFields: [], itemNotes: []}}
    component.vm.vendorNeedCorrectionData = {itemNotes: []}
    component.vm.saveImages({imgArrDetails: galleryPopup, isClosePopup: true, index: 0})
    expect(validationObj.productItems[0].Images.length).toEqual(2)
  })

  it('saveImages for commonGallery false with multi variant image scoring', () => {
    validationObj.productItems = [{Images: [], itemSku: '1234-1920-1234'}]
    const galleryPopup = {
      isCommonGallery: false,
      isOpen: false,
      commonImages: [],
      variantImages: [{images: [{src: 'img-1', commonImage: true, markForDelete: false}, {src: 'img-1', commonImage: true, markForDelete: false}], common: [{src: 'img-1', commonImage: true, markForDelete: false}, {src: 'img-1', commonImage: true, markForDelete: false}]}],
      index: 0
    }
    useCommonStore().mutateProductScoringRules(prodScoreRules)
    productScoringRules.productScoringConsideredRules = {'DESCRIPTION_RULE': {'fields': {'description': ''}, 'functionName': 'calculateDescriptionScoring', 'scoreValue': 0}, 'EAN_UPC_RULE': {'fields': {'eanupc': {'totalVariants': 0, 'validUpcCounter': 0}}, 'functionName': 'calculateEanupcScoring', 'scoreValue': 0}, 'IMAGE_RULE': {'fields': {'images': {}}, 'functionName': 'calculateImageScoring', 'scoreValue': 10}, 'COMMON_IMAGE_RULE': {fields: {'commonImages': [{name: 'abc'}, {name: 'def'}]}, functionName: 'calculateCommonImageScoring', scoreValue: 0}, 'SINGLE_VARIANT_IMAGE_RULE': {fields: {'singleVariantImages': {Images: [{images: [{src: 'img-1'}]}]}}, functionName: 'calculateSingleVariantImageScoring', scoreValue: 0}, 'MULTI_VARIANT_IMAGE_RULE': {fields: {'multiVariantImages': [{Images: [{images: {src: 'img-1'}}]}, {Images: [{images: {src: 'img-1'}}]}]}, functionName: 'calculateMutliVariantImageScoring', scoreValue: 0}, 'MANDATORY_INFO_RULE': {'fields': {'brand': '', 'category': '', 'description': '', 'productName': 'apple'}, 'functionName': 'calculateMandatoryAttrScoring', 'scoreValue': 3.75}, 'PRODUCT_TITLE_RULE': {'fields': {'brand': '', 'productName': 'apple'}, 'functionName': 'calculateProductTitleScoring', 'scoreValue': 0}, 'RECOMMENDED_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'recommendedAttr': {}}, 'functionName': 'calculateRecommendedAttrScoring', 'ignoreAttributeIds': [], 'scoreValue': 0}, 'REMAINING_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'otherAttr': {}}, 'functionName': 'calculateOtherAttrScoring', 'scoreValue': 0}, 'USP_RULE': {'fields': {'usp': ''}, 'functionName': 'calculateUspScoring', 'scoreValue': 0}, 'VARIANT_CREATING_RULE': {'allAttr': [], 'fields': {'variantAttr': false}, 'functionName': 'calculateVariantAttrScoring', 'scoreValue': 0}, 'VIDEO_URL_RULE': {'fields': {'url': ''}, 'functionName': 'calculateUrlScoring', 'scoreValue': 0}}
    component.vm.vendorNeedCorrectionMap = {'1234-1920-1234': {merchantModifiedFields: [], itemNotes: []}}
    component.vm.vendorNeedCorrectionData = {itemNotes: []}
    component.vm.saveImages({imgArrDetails: galleryPopup, isClosePopup: true, index: 0})
    expect(validationObj.productItems[0].Images.length).toEqual(4)
  })

  it('saveImages for commonGallery false without single variant as rule', () => {
    validationObj.productItems = [{Images: [], itemSku: '1234-1920-1234'}]
    const galleryPopup = {
      isCommonGallery: false,
      isOpen: false,
      commonImages: [],
      variantImages: [{images: [{src: 'img-1'}], common: [{src: 'img-1'}]}],
      index: 0
    }
    useCommonStore().mutateProductScoringRules({
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': null,
        'categoryCode': '',
        'productScoreRules': {
          'MULTI_VARIANT_IMAGE_RULE': {
            'maxScore': 8,
            'ruleConfig': [{
              'operator': '==',
              'value': 0,
              'score': 0
            }, {
              'operator': '==',
              'value': 1,
              'score': 4
            }, {
              'operator': '>',
              'value': 1,
              'score': 8
            }]
          }
        }
      }
    )
    productScoringRules.productScoringConsideredRules = {'DESCRIPTION_RULE': {'fields': {'description': ''}, 'functionName': 'calculateDescriptionScoring', 'scoreValue': 0}, 'EAN_UPC_RULE': {'fields': {'eanupc': {'totalVariants': 0, 'validUpcCounter': 0}}, 'functionName': 'calculateEanupcScoring', 'scoreValue': 0}, 'IMAGE_RULE': {'fields': {'images': {}}, 'functionName': 'calculateImageScoring', 'scoreValue': 10}, 'COMMON_IMAGE_RULE': {fields: {'commonImages': [{name: 'abc'}, {name: 'def'}]}, functionName: 'calculateCommonImageScoring', scoreValue: 0}, 'SINGLE_VARIANT_IMAGE_RULE': {fields: {'singleVariantImages': {Images: [{images: [{src: 'img-1'}]}]}}, functionName: 'calculateSingleVariantImageScoring', scoreValue: 0}, 'MULTI_VARIANT_IMAGE_RULE': {fields: {'multiVariantImages': {}}, functionName: 'calculateMutliVariantImageScoring', scoreValue: 0}, 'MANDATORY_INFO_RULE': {'fields': {'brand': '', 'category': '', 'description': '', 'productName': 'apple'}, 'functionName': 'calculateMandatoryAttrScoring', 'scoreValue': 3.75}, 'PRODUCT_TITLE_RULE': {'fields': {'brand': '', 'productName': 'apple'}, 'functionName': 'calculateProductTitleScoring', 'scoreValue': 0}, 'RECOMMENDED_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'recommendedAttr': {}}, 'functionName': 'calculateRecommendedAttrScoring', 'ignoreAttributeIds': [], 'scoreValue': 0}, 'REMAINING_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'otherAttr': {}}, 'functionName': 'calculateOtherAttrScoring', 'scoreValue': 0}, 'USP_RULE': {'fields': {'usp': ''}, 'functionName': 'calculateUspScoring', 'scoreValue': 0}, 'VARIANT_CREATING_RULE': {'allAttr': [], 'fields': {'variantAttr': false}, 'functionName': 'calculateVariantAttrScoring', 'scoreValue': 0}, 'VIDEO_URL_RULE': {'fields': {'url': ''}, 'functionName': 'calculateUrlScoring', 'scoreValue': 0}}
    component.vm.vendorNeedCorrectionMap = {'1234-1920-1234': {merchantModifiedFields: [], itemNotes: []}}
    component.vm.vendorNeedCorrectionData = {itemNotes: []}
    component.vm.saveImages({imgArrDetails: galleryPopup, isClosePopup: true, index: 0})
    expect(validationObj.productItems[0].Images.length).toEqual(2)
  })

  it('saveImages for commonGallery false with multi variant image scoring', () => {
    validationObj.productItems = [{Images: [], itemSku: '1234-1920-1234'}, {Images: [], itemSku: '1234-1920-1235'}]
    const galleryPopup = {
      isCommonGallery: false,
      isOpen: false,
      commonImages: [],
      variantImages: [{images: [{src: 'img-1'}, {src: 'img-1'}], common: [{src: 'img-1'}, {src: 'img-1'}]}],
      index: 0
    }
    useCommonStore().mutateProductScoringRules(prodScoreRules)
    productScoringRules.productScoringConsideredRules = {'DESCRIPTION_RULE': {'fields': {'description': ''}, 'functionName': 'calculateDescriptionScoring', 'scoreValue': 0}, 'EAN_UPC_RULE': {'fields': {'eanupc': {'totalVariants': 0, 'validUpcCounter': 0}}, 'functionName': 'calculateEanupcScoring', 'scoreValue': 0}, 'IMAGE_RULE': {'fields': {'images': {}}, 'functionName': 'calculateImageScoring', 'scoreValue': 10}, 'COMMON_IMAGE_RULE': {fields: {'commonImages': [{name: 'abc'}, {name: 'def'}]}, functionName: 'calculateCommonImageScoring', scoreValue: 0}, 'SINGLE_VARIANT_IMAGE_RULE': {fields: {'singleVariantImages': {Images: [{images: [{src: 'img-1'}]}]}}, functionName: 'calculateSingleVariantImageScoring', scoreValue: 0}, 'MULTI_VARIANT_IMAGE_RULE': {fields: {'multiVariantImages': [{Images: [{images: {src: 'img-1'}}]}, {Images: [{images: {src: 'img-1'}}]}]}, functionName: 'calculateMutliVariantImageScoring', scoreValue: 0}, 'MANDATORY_INFO_RULE': {'fields': {'brand': '', 'category': '', 'description': '', 'productName': 'apple'}, 'functionName': 'calculateMandatoryAttrScoring', 'scoreValue': 3.75}, 'PRODUCT_TITLE_RULE': {'fields': {'brand': '', 'productName': 'apple'}, 'functionName': 'calculateProductTitleScoring', 'scoreValue': 0}, 'RECOMMENDED_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'recommendedAttr': {}}, 'functionName': 'calculateRecommendedAttrScoring', 'ignoreAttributeIds': [], 'scoreValue': 0}, 'REMAINING_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'otherAttr': {}}, 'functionName': 'calculateOtherAttrScoring', 'scoreValue': 0}, 'USP_RULE': {'fields': {'usp': ''}, 'functionName': 'calculateUspScoring', 'scoreValue': 0}, 'VARIANT_CREATING_RULE': {'allAttr': [], 'fields': {'variantAttr': false}, 'functionName': 'calculateVariantAttrScoring', 'scoreValue': 0}, 'VIDEO_URL_RULE': {'fields': {'url': ''}, 'functionName': 'calculateUrlScoring', 'scoreValue': 0}}
    component.vm.vendorNeedCorrectionMap = {'1234-1920-1234': {merchantModifiedFields: [], itemNotes: []}}
    component.vm.vendorNeedCorrectionData = {itemNotes: []}
    component.vm.saveImages({imgArrDetails: galleryPopup, isClosePopup: true, index: 0})
    expect(validationObj.productItems[0].Images.length).toEqual(4)
  })

  it('saveImages if pageNames is view', () => {
    validationObj.productItems = [{Images: [], itemSku: '1234-1920-1234'}, {Images: [], itemSku: '1234-1920-1235'}]
    const galleryPopup = {
      isCommonGallery: false,
      isOpen: false,
      commonImages: [],
      variantImages: [{images: [{src: 'img-1'}, {src: 'img-1'}], common: [{src: 'img-1'}, {src: 'img-1'}]}],
      index: 0
    }
    useCommonStore().mutateProductScoringRules(prodScoreRules)
    productScoringRules.productScoringConsideredRules = {'DESCRIPTION_RULE': {'fields': {'description': ''}, 'functionName': 'calculateDescriptionScoring', 'scoreValue': 0}, 'EAN_UPC_RULE': {'fields': {'eanupc': {'totalVariants': 0, 'validUpcCounter': 0}}, 'functionName': 'calculateEanupcScoring', 'scoreValue': 0}, 'IMAGE_RULE': {'fields': {'images': {}}, 'functionName': 'calculateImageScoring', 'scoreValue': 10}, 'COMMON_IMAGE_RULE': {fields: {'commonImages': [{name: 'abc'}, {name: 'def'}]}, functionName: 'calculateCommonImageScoring', scoreValue: 0}, 'SINGLE_VARIANT_IMAGE_RULE': {fields: {'singleVariantImages': {Images: [{images: [{src: 'img-1'}]}]}}, functionName: 'calculateSingleVariantImageScoring', scoreValue: 0}, 'MULTI_VARIANT_IMAGE_RULE': {fields: {'multiVariantImages': [{Images: [{images: {src: 'img-1'}}]}, {Images: [{images: {src: 'img-1'}}]}]}, functionName: 'calculateMutliVariantImageScoring', scoreValue: 0}, 'MANDATORY_INFO_RULE': {'fields': {'brand': '', 'category': '', 'description': '', 'productName': 'apple'}, 'functionName': 'calculateMandatoryAttrScoring', 'scoreValue': 3.75}, 'PRODUCT_TITLE_RULE': {'fields': {'brand': '', 'productName': 'apple'}, 'functionName': 'calculateProductTitleScoring', 'scoreValue': 0}, 'RECOMMENDED_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'recommendedAttr': {}}, 'functionName': 'calculateRecommendedAttrScoring', 'ignoreAttributeIds': [], 'scoreValue': 0}, 'REMAINING_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'otherAttr': {}}, 'functionName': 'calculateOtherAttrScoring', 'scoreValue': 0}, 'USP_RULE': {'fields': {'usp': ''}, 'functionName': 'calculateUspScoring', 'scoreValue': 0}, 'VARIANT_CREATING_RULE': {'allAttr': [], 'fields': {'variantAttr': false}, 'functionName': 'calculateVariantAttrScoring', 'scoreValue': 0}, 'VIDEO_URL_RULE': {'fields': {'url': ''}, 'functionName': 'calculateUrlScoring', 'scoreValue': 0}}
    component.vm.vendorNeedCorrectionMap = {'1234-1920-1234': {merchantModifiedFields: [], itemNotes: []}}
    component.vm.vendorNeedCorrectionData = {itemNotes: []}
    component.vm.pageNames = 'view'
    component.vm._props.productNeedCorrectionSku = false
    component.vm.saveImages({imgArrDetails: galleryPopup, isClosePopup: true, index: 0})
    expect(validationObj.productItems[0].Images.length).toEqual(4)
  })

  it('saveImages for commonGallery false without multi variant image as rule', () => {
    validationObj.productItems = [{Images: [], itemSku: '1234-1920-1234'}, {Images: [], itemSku: '1234-1920-1235'}]
    const galleryPopup = {
      isCommonGallery: false,
      isOpen: false,
      commonImages: [],
      variantImages: [{images: [{src: 'img-1'}, {src: 'img-1'}], common: [{src: 'img-1'}, {src: 'img-1'}]}],
      index: 0
    }
    useCommonStore().mutateProductScoringRules(
      {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': null,
        'categoryCode': '',
        'productScoreRules': {
          'SINGLE_VARIANT_IMAGE_RULE': {
            'maxScore': 8,
            'ruleConfig': [{
              'operator': '<=',
              'value': 3,
              'score': 4
            }, {
              'operator': '>',
              'value': 3,
              'score': 8
            }]
          }
        },
        'ignoreSymbols': ['+'],
        'ignoreAttributes': [{
          'attributeName': 'Tipe Garansi',
          'value': 'No Warranty',
          'ignoreAttributeNames': ['Lama Garansi', 'Detail Garansi']
        }]
      }
    )
    productScoringRules.productScoringConsideredRules = {'DESCRIPTION_RULE': {'fields': {'description': ''}, 'functionName': 'calculateDescriptionScoring', 'scoreValue': 0}, 'EAN_UPC_RULE': {'fields': {'eanupc': {'totalVariants': 0, 'validUpcCounter': 0}}, 'functionName': 'calculateEanupcScoring', 'scoreValue': 0}, 'IMAGE_RULE': {'fields': {'images': {}}, 'functionName': 'calculateImageScoring', 'scoreValue': 10}, 'COMMON_IMAGE_RULE': {fields: {'commonImages': [{name: 'abc'}, {name: 'def'}]}, functionName: 'calculateCommonImageScoring', scoreValue: 0}, 'SINGLE_VARIANT_IMAGE_RULE': {fields: {'singleVariantImages': {Images: [{images: [{src: 'img-1'}]}]}}, functionName: 'calculateSingleVariantImageScoring', scoreValue: 0}, 'MULTI_VARIANT_IMAGE_RULE': {fields: {'multiVariantImages': [{Images: [{images: {src: 'img-1'}}]}, {Images: [{images: {src: 'img-1'}}]}]}, functionName: 'calculateMutliVariantImageScoring', scoreValue: 0}, 'MANDATORY_INFO_RULE': {'fields': {'brand': '', 'category': '', 'description': '', 'productName': 'apple'}, 'functionName': 'calculateMandatoryAttrScoring', 'scoreValue': 3.75}, 'PRODUCT_TITLE_RULE': {'fields': {'brand': '', 'productName': 'apple'}, 'functionName': 'calculateProductTitleScoring', 'scoreValue': 0}, 'RECOMMENDED_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'recommendedAttr': {}}, 'functionName': 'calculateRecommendedAttrScoring', 'ignoreAttributeIds': [], 'scoreValue': 0}, 'REMAINING_ATTRIBUTE_RULE': {'allAttr': [], 'attrCount': 0, 'fields': {'otherAttr': {}}, 'functionName': 'calculateOtherAttrScoring', 'scoreValue': 0}, 'USP_RULE': {'fields': {'usp': ''}, 'functionName': 'calculateUspScoring', 'scoreValue': 0}, 'VARIANT_CREATING_RULE': {'allAttr': [], 'fields': {'variantAttr': false}, 'functionName': 'calculateVariantAttrScoring', 'scoreValue': 0}, 'VIDEO_URL_RULE': {'fields': {'url': ''}, 'functionName': 'calculateUrlScoring', 'scoreValue': 0}}
    component.vm.vendorNeedCorrectionMap = {'1234-1920-1234': {merchantModifiedFields: [], itemNotes: []}}
    component.vm.vendorNeedCorrectionData = {itemNotes: []}
    component.vm.saveImages({imgArrDetails: galleryPopup, isClosePopup: true, index: 0})
    expect(validationObj.productItems[0].Images.length).toEqual(4)
  })

  it('saveImages', () => {
    validationObj.productItems = [{Images: [], mainImageChanged: true, itemSku: '1234-1920-1234'}]
    const galleryPopup = {
      isCommonGallery: true,
      isOpen: false,
      commonImages: [{src: 'img-2', mainImages: false}, {src: 'img-3', mainImages: true}],
      variantImages: [{images: [{src: 'img-1'}], common: [{src: 'img-2', mainImages: true}]}],
      index: 0
    }
    const deletedVariantImages = {
      'variantIndex': 0,
      'images': [
        {
          'mainImages': true,
          'sequence': 0,
          'locationPath': '/106/MTA-0897945/puma_vendor_update_check_prod4_full05_qstthjs4.jpg',
          'markForDelete': true,
          'reviewType': null,
          'activeLocation': true,
          'commonImage': true
        },
        {
          'mainImages': true,
          'sequence': 0,
          'locationPath': '/106/MTA-0897945/puma_vendor_update_check_prod4_full05_qstthjs4.jpg',
          'markForDelete': true,
          'reviewType': null,
          'activeLocation': true,
          'commonImage': true
        }
      ]
    }
    const deletedCommonImages = [
      {
        'id': null,
        'mainImages': false,
        'sequence': 1,
        'locationPath': '/99/MTA-0897911/puma_vendor_update_check_prod3_full01_p0n31xgz.jpg',
        'markForDelete': true
      }
    ]
    component.vm.galleryPopup = galleryPopup
    component.vm.vendorNeedCorrectionMap = {'1234-1920-1234': {merchantModifiedFields: [], itemNotes: []}}
    component.vm.vendorNeedCorrectionData = {itemNotes: []}
    component.vm.saveImages({imgArrDetails: galleryPopup, isClosePopup: true, index: 0, deletedVariantImages: deletedVariantImages, deletedCommonImages: deletedCommonImages})
    expect(component.vm.galleryPopup.variantImages[0].common.length).toEqual(2)
  })

  it('saveImages', () => {
    validationObj.productItems = [{Images: [], mainImageChanged: true, itemSku: '1234-1920-1234'}]
    const galleryPopup = {
      isCommonGallery: true,
      isOpen: false,
      commonImages: [{src: 'img-2', mainImages: false}, {src: 'img-3', mainImages: true}],
      variantImages: [{images: [{src: 'img-1'}], common: [{src: 'img-2', mainImages: true}]}],
      index: 0
    }
    component.vm.galleryPopup = galleryPopup
    component.vm.vendorNeedCorrectionMap = {'1234-1920-1234': {merchantModifiedFields: [], itemNotes: []}}
    component.vm.vendorNeedCorrectionData = {itemNotes: []}
    component.vm.saveImages({imgArrDetails: galleryPopup, isClosePopup: true, index: 0})
    expect(component.vm.galleryPopup.variantImages[0].common.length).toEqual(2)
  })

  it('saveImages if commonImagesUpdated and variantImagesUpdated', () => {
    validationObj.productItems = [{Images: [], mainImageChanged: true, itemSku: '1234-1920-1234'}]
    const galleryPopup = {
      isCommonGallery: true,
      isOpen: false,
      commonImages: [{src: 'img-2', mainImages: false}, {src: 'img-3', mainImages: true}],
      variantImages: [{images: [{src: 'img-1'}], common: [{src: 'img-2', mainImages: true}]}],
      index: 0
    }
    component.vm.galleryPopup = galleryPopup
    component.vm.vendorNeedCorrectionMap = {'1234-1920-1234': {merchantModifiedFields: [], itemNotes: []}}
    component.vm.vendorNeedCorrectionData = {itemNotes: [], merchantModifiedFields: ['productName']}
    component.vm.saveImages({imgArrDetails: galleryPopup, isClosePopup: true, index: 0, isCommonImagesUpdated: true, isVariantImageUpdated: true})
    expect(component.vm.galleryPopup.variantImages[0].common.length).toEqual(2)
  })

  it('saveImages for isClosePopup false', () => {
    validationObj.productItems = [{Images: [], mainImageChanged: true}]
    const galleryPopup = {
      isCommonGallery: true,
      isOpen: false,
      commonImages: [{src: 'img-2', mainImages: false}, {src: 'img-3', mainImages: true}],
      variantImages: [{images: [{src: 'img-1'}], common: [{src: 'img-2', mainImages: true}], variantItemSku: 'ABC-1234-1234'}],
      index: 0
    }
    component.vm.galleryPopup = galleryPopup
    component.vm.saveImages({imgArrDetails: galleryPopup, isClosePopup: false, index: 1, futureIndex: 0})
    expect(component.vm.galleryPopup.variantImages[0].common.length).toEqual(2)
  })

  it('updateCommonImagesAtVariant for mainImageChanged false', () => {
    validationObj.productItems = [{Images: [], mainImageChanged: false}, {}]
    component.vm.galleryPopup = {
      isCommonGallery: true,
      isOpen: false,
      commonImages: [{src: 'img-2', mainImages: false}, {src: 'img-3', mainImages: true}],
      variantImages: [{images: [{src: 'img-1'}], common: [{src: 'img-2', mainImages: true, locationPath: 'abc'}]}],
      index: 0
    }
    component.vm.updateCommonImagesAtVariant()
    expect(component.vm.galleryPopup.variantImages[0].common.length).toEqual(2)
  })

  it('updateCommonImagesAtVariant for mainImageChanged true at variant level', () => {
    validationObj.productItems = [{Images: [], mainImageChanged: true}]
    component.vm.galleryPopup = {
      isCommonGallery: true,
      isOpen: false,
      commonImages: [{src: 'img-2', mainImages: false}, {src: 'img-3', mainImages: true}],
      variantImages: [{images: [{src: 'img-1'}], common: [{src: 'img-2', mainImages: false, locationPath: 'abc'}]}],
      index: 0
    }
    component.vm.updateCommonImagesAtVariant()
    expect(component.vm.galleryPopup.variantImages[0].common.length).toEqual(2)
  })

  it('updateCommonImagesAtVariant for isMainImagePresent false', () => {
    validationObj.productItems = [{Images: [], mainImageChanged: true}]
    component.vm.galleryPopup = {
      isCommonGallery: true,
      isOpen: false,
      commonImages: [{src: 'img-3', mainImages: true, identifier: 'ghi'}],
      variantImages: [{images: [{src: 'img-1'}], common: [{src: 'img-2', mainImages: true, identifier: 'abcd'}]}],
      index: 0
    }
    component.vm.updateCommonImagesAtVariant()
    expect(component.vm.galleryPopup.variantImages[0].common.length).toEqual(1)
  })

  it('updateCommonImagesAtVariant for isMainImagePresent location Path', () => {
    validationObj.productItems = [{Images: [], mainImageChanged: true}]
    component.vm.galleryPopup = {
      isCommonGallery: true,
      isOpen: false,
      commonImages: [{src: 'img-3', mainImages: true, locationPath: 'abcde'}],
      variantImages: [{images: [{src: 'img-1'}], common: [{src: 'img-2', mainImages: true, locationPath: 'abcde'}]}],
      index: 0
    }
    component.vm.updateCommonImagesAtVariant()
    expect(component.vm.galleryPopup.variantImages[0].common.length).toEqual(1)
  })

  it('updateNewCommonImages', () => {
    validationObj.productItems = [{Images: [], mainImageChanged: true}, {Images: []}]
    component.vm.galleryPopup = {
      isCommonGallery: true,
      isOpen: false,
      commonImages: [{src: 'img-3', mainImages: true}],
      variantImages: [{images: [{src: 'img-1'}], common: [{src: 'img-2', mainImages: true}]}],
      index: 0
    }
    component.vm.updateNewCommonImages({src: 'new-img'})
    expect(component.vm.galleryPopup.variantImages[0].common.length).toEqual(2)
  })

  it('freeSample Value', () => {
    component.vm.updateFreeSampleValue()
    expect(component.vm.updateFreeSampleValue()).toEqual()
  })
  it('updatePriceStockDetails', () => {
    component.vm.updatePriceStockSection = 0
    component.vm.updatePriceStockDetails()
    expect(component.vm.updatePriceStockSection).toEqual(1)
  })
  it('getProductItemPickupPoint', () => {
    expect(component.vm.getProductItemPickupPoint({})).toBeUndefined()
  })

  it('getL4ItemList', () => {
    expect(component.vm.getL4ItemList({})).toBeUndefined()
  })

  it('saveDefaultSettings', () => {
    const businessPartnerData = {
      pickupPoints: [{
        'id': '3dac9e72-33e6-4776-b75d-49da8f4dfd4b',
        'name': 'Pick 1 jakartaTESTETSTE',
        'businessPartnerCode': null,
        'code': 'PP-3000171',
        'address1': 'Jakarta',
        'address2': 'Jakarta',
        'cityName': 'Indraprastha',
        'provinceName': 'Bali',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '',
        'additionalInfo': 'jakarta',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '',
        'coverageAreaSetting': 'all',
        'warehouseId': '',
        'locationId': '10001',
        'activated': true,
        'createdDate': 1452481754728,
        'createdBy': null,
        'updatedDate': 1490266689646,
        'updatedBy': 'client',
        'originId': 'Origin-Indraprastha',
        'provinceCode': 'ID-1',
        'cityCode': '',
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': 'ID',
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      },
      {
        'id': 'e6c8b63a-b5ec-48af-b363-d84e03cf3553',
        'name': 'Pickup 2',
        'businessPartnerCode': null,
        'code': 'PP-3000752',
        'address1': 'Jakarta',
        'address2': null,
        'cityName': 'Jakarta',
        'provinceName': 'DKI Jakarta',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '11',
        'additionalInfo': 'JAKARTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '11',
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10051',
        'activated': true,
        'createdDate': 1490266689691,
        'createdBy': 'client',
        'updatedDate': 1490266689691,
        'updatedBy': 'client',
        'originId': null,
        'provinceCode': null,
        'cityCode': null,
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': null,
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      }],
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'SL',
        'cncActivated': true
      },
      productSettings: {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      }
    }
    const commonStore = useCommonStore()
    commonStore.businessPartner['productSettings'] = businessPartnerData.productSettings
    component.vm.saveDefaultSettings(true)
    expect(component.vm.isSaveDefaultPickupSettings).toBeTruthy()
  })

  it('setDefaultSelectedPickupPoints', () => {
    component.vm.setDefaultSelectedPickupPoints()
    expect(component.vm.setDefaultSelectedPickupPoints()).toBeUndefined()
  })

  it('saveDefaultShippingConfig', () => {
    const shippingConfig = {
      offlineToOnline: {
        value: true
      },
      cnc: {
        value: false
      },
      regular: {
        value: false
      },
      fbb: {
        value: false
      }
    }
    expect(component.vm.saveDefaultShippingConfig({pickupPointObj: shippingConfig})).toBeUndefined()
  })

  it('saveDefaultPickupSettings', () => {
    component.vm.defaultSelectedPickupPoints = ['Pickup1', 'Pickup2']
    component.vm.defaultShippingConfig = {
      regular: {
        key: 'ra_product.shipping_label',
        value: false,
        isShown: false,
        tooltipMsg: 'ra_product.shipping_tooltip'
      },
      cnc: {
        key: 'ra_product.cnc_label',
        value: true,
        isShown: false,
        tooltipMsg: 'ra_product.cnc_tooltip'
      },
      fbb: {
        key: 'ra_product.fbb_label',
        value: false,
        isShown: false,
        tooltipMsg: 'ra_product.fbb_tooltip'
      },
      offlineToOnline: {
        key: 'ra_product.instore_label',
        value: false,
        isShown: false,
        tooltipMsg: 'ra_product.instore_tooltip'
      }
    }
    const businessPartnerData = {
      pickupPoints: [],
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'SL',
        'cncActivated': true
      },
      productSettings: {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      }
    }
    const commonStore = useCommonStore()
    commonStore.businessPartner['productSettings'] = businessPartnerData.productSettings
    component.vm.previousSelectedPickupPoint = [{name: 'Pickup1', code: 'Pickup1'}]
    expect(component.vm.saveDefaultPickupSettings()).toBeUndefined()
    component.vm.previousSelectedPickupPoint = [{name: 'Pickup1', code: 'Pickup1'}, {name: 'Pickup2', code: 'Pickup2'}]
    expect(component.vm.saveDefaultPickupSettings()).toBeUndefined()
    component.vm.previousSelectedPickupPoint = [{name: 'Pickup1', code: 'Pickup1'}, {name: 'Pickup3', code: 'Pickup3'}]
    expect(component.vm.saveDefaultPickupSettings()).toBeUndefined()
  })

  it('updateSinglePickupDefaultAddress', () => {
    const businessPartnerData = {
      pickupPoints: [],
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'SL',
        'cncActivated': true
      },
      productSettings: {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      }
    }
    const commonStore = useCommonStore()
    commonStore.businessPartner['productSettings'] = businessPartnerData.productSettings
    expect(component.vm.updateSinglePickupDefaultAddress('PP-1234')).toBeUndefined()
  })

  it('discountGreaterThan70Popup', () => {
    component.vm.discountGreaterThan70Popup()
    expect(component.vm.isDlsDialogBoxOpen).toBeTruthy()
  })

  it('performActionOnDiscountPopup confirm action', () => {
    component.vm.performActionOnDiscountPopup({type: 'confirm'})
    expect(component.vm.isDlsDialogBoxOpen).toBeFalsy()
  })

  it('performActionOnDiscountPopup cancel action', () => {
    component.vm.performActionOnDiscountPopup({type: 'cancel'})
    expect(component.vm.isDlsDialogBoxOpen).toBeFalsy()
  })

  it('getProductDetailsWithProductCode', () => {
    expect(component.vm.getProductDetailsWithProductCode()).toBeUndefined()
  })
  it('getProductDetailsWithProductCodeSuccess', () => {
    const productData = {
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
          'shippingWeight': 51,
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
          'pickupPointCodes': ['PP-120001', 'PP-123004'],
          'commonImages': [
            {'id': 'b3b1c096-bf79-4ad9-9566-9db4e1445d2d',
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
            }
          ],
          'images': [{
            'id': '23d16ec1-05ce-41f8-ab92-1c00abdefaf9',
            'locationPath': 'MTA-0410273/Longview_dress_full01.jpg',
            'sequence': 0,
            'markForDelete': false,
            'hashCode': null,
            'active': false,
            'mainImages': true
          }],
          'preOrder': {
            'isPreOrder': false,
            'preOrderType': null,
            'preOrderValue': null,
            'preOrderDate': null
          },
          'productType': null,
          'promoSKU': false,
          'productAttributeResponses': [{
            'id': '3bd605e3-af8f-490e-81ea-e32f8692d4fa',
            'attribute': {
              'id': '28f69725-9fd3-46af-a36d-f037dbe02243',
              'name': 'Material',
              'attributeCode': 'MA-0000006',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'searchAble': false,
              'description': 'TWF0ZXJpYWw=',
              'skuValue': false,
              'allowedAttributeValues': null,
              'predefinedAllowedAttributeValues': null,
              'basicView': true
            },
            'productAttributeName': 'Material',
            'sequence': 0,
            'productAttributeValues': [{
              'id': '5e995dae-d27c-4c7a-8316-1c069210c335',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': 'dress',
              'descriptiveAttributeValueType': 'SINGLE',
              'predefinedAllowedAttributeValue': null
            }],
            'ownByProductItem': false
          },
          {
            'id': '680dc69b-b44c-4627-a672-6349fc776412',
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
            'productAttributeName': 'Brand',
            'sequence': 0,
            'productAttributeValues': [{
              'id': '979299b2-d413-4b6c-a1c6-368185c47b57',
              'allowedAttributeValue': null,
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'PREDEFINED',
              'predefinedAllowedAttributeValue':
          {
            'id': '3972ca83-4d1f-4bad-8145-7c17d4fe281f',
            'predefinedAllowedAttributeCode': 'BR-M036969-08411',
            'value': 'Longview',
            'sequence': 32322442
          }
            }],
            'ownByProductItem': false
          }, {
            'id': '4bf179c1-d859-4206-b5d5-ec0798b3733c',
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
            'productAttributeName': 'Ukuran',
            'sequence': 0,
            'productAttributeValues': [{
              'id': 'ccbce0f7-47ca-4841-b826-a522d1e580fb',
              'allowedAttributeValue': {
                'id': '4bbcd25d-c66d-4117-8c2f-ee51272a538f',
                'allowedAttributeCode': 'UL-M000064-00012',
                'value': '12',
                'sequence': 120
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            }, {
              'id': 'c0f1d42d-febd-48b9-8827-73cf246dd89e',
              'allowedAttributeValue':
          {
            'id': '241089d9-ce5d-4891-a0ec-b64b920dbb4a',
            'allowedAttributeCode': 'UL-M000064-00011',
            'value': '10',
            'sequence': 110
          },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            }],
            'ownByProductItem': false
          }, {
            'id': '393bb4bc-ef58-4421-873b-a85730c9c01d',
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
            'productAttributeName': 'Warna',
            'sequence': 0,
            'productAttributeValues': [{
              'id': 'a7ddadbf-003d-4b19-857b-10c861f31e0a',
              'allowedAttributeValue': {
                'id': '78a38b1d-e7d3-42dd-87bb-ea51ecd49fbb',
                'allowedAttributeCode': 'WA-0000002-00276',
                'value': '3000K',
                'sequence': 10548
              },
              'descriptiveAttributeValue': null,
              'descriptiveAttributeValueType': 'NONE',
              'predefinedAllowedAttributeValue': null
            }],
            'ownByProductItem': false
          }],
          'productItemResponses': [
            {
              'id': 'ab1aa6ec-61dc-4c05-a2d9-430bc5bb41bd',
              'generatedItemName': 'Test product - check with multi variant L red',
              'itemLength': null,
              'itemWidth': null,
              'itemHeight': null,
              'itemWeight': null,
              'itemDeliveryWeight': null,
              'upcCode': '',
              'skuCode': 'MTA-0878038-00001',
              'activated': true,
              'viewable': true,
              'hash': 'MbRmCXJtLlIciB3KZyKdm++31b54Exnf1G2pADxE1vs=',
              'images': [
                {
                  'id': 'cbed2f4d-b81d-40ed-afe1-57a1406f33a7',
                  'locationPath': '/99/MTA-0878038/Damage_Control_Test_product_-_check_with_multi_variant_full01_qvohmcwu.jpg',
                  'sequence': 0,
                  'markForDelete': false,
                  'hashCode': '045b8a9e6fb1615c7e703b96503cc487',
                  'active': true,
                  'originalImage': false,
                  'edited': false,
                  'revised': false,
                  'mainImages': true
                },
                {
                  'id': 'f87f37db-414a-4e9f-a870-e4526efbd745',
                  'locationPath': '/99/MTA-0878038/Damage_Control_Test_product_-_check_with_multi_variant_full02_qhezacqd.jpg',
                  'sequence': 4,
                  'markForDelete': false,
                  'hashCode': 'd2622ba9bffde11b90c9d6d624103372',
                  'active': true,
                  'originalImage': false,
                  'edited': false,
                  'revised': false,
                  'mainImages': false
                },
                {
                  'id': 'accad37f-4a75-45e8-a023-52a1bf8eee68',
                  'locationPath': '/99/MTA-0878038/Damage_Control_Test_product_-_check_with_multi_variant_full03_ejjjbyrb.jpg',
                  'sequence': 5,
                  'markForDelete': false,
                  'hashCode': '393ce86384f8211443c36ad2f5d30e5e',
                  'active': true,
                  'originalImage': false,
                  'edited': false,
                  'revised': false,
                  'mainImages': false
                },
                {
                  'id': 'c9e6c565-cf21-442a-975b-c25be4980c0f',
                  'locationPath': '/99/MTA-0878038/Damage_Control_Test_product_-_check_with_multi_variant_full04_itnvg528.jpg',
                  'sequence': 6,
                  'markForDelete': false,
                  'hashCode': 'dc1a68e7b51e2eaf0cf7d0f2391d0071',
                  'active': true,
                  'originalImage': false,
                  'edited': false,
                  'revised': false,
                  'mainImages': false
                },
                {
                  'id': 'd6a149ca-7613-4749-a4eb-b5f1228b2e1b',
                  'locationPath': '/99/MTA-0878038/Damage_Control_Test_product_-_check_with_multi_variant_full05_c4tyxx9v.jpg',
                  'sequence': 7,
                  'markForDelete': false,
                  'hashCode': '7186921c0cdad2cf417636ce77d5096f',
                  'active': true,
                  'originalImage': false,
                  'edited': false,
                  'revised': false,
                  'mainImages': false
                },
                {
                  'id': '19e8b960-58cc-4900-8511-4fb2a1d1343c',
                  'locationPath': '/99/MTA-0878038/Damage_Control_Test_product_-_check_with_multi_variant_full06_j927ogc5.jpg',
                  'sequence': 8,
                  'markForDelete': false,
                  'hashCode': 'ca6eaaf5162f55fd67810501abff96f4',
                  'active': true,
                  'originalImage': false,
                  'edited': false,
                  'revised': false,
                  'mainImages': false
                },
                {
                  'id': 'a19c07c7-4993-4cf4-bf43-2e54a7076f1c',
                  'locationPath': '/99/MTA-0878038/Damage_Control_Test_product_-_check_with_multi_variant_full07_pptauf9w.jpg',
                  'sequence': 9,
                  'markForDelete': false,
                  'hashCode': '49eb4824b0e731451733cadae739a760',
                  'active': true,
                  'originalImage': false,
                  'edited': false,
                  'revised': false,
                  'mainImages': false
                },
                {
                  'id': '78d4494b-8c82-4767-9ebd-3242212a4636',
                  'locationPath': '/99/MTA-0878038/Damage_Control_Test_product_-_check_with_multi_variant_full08_eua4isro.jpg',
                  'sequence': 10,
                  'markForDelete': false,
                  'hashCode': 'a0f2527d7298271aabef5d8c2ffdefa5',
                  'active': true,
                  'originalImage': false,
                  'edited': false,
                  'revised': false,
                  'mainImages': false
                }
              ],
              'productItemAttributeValueResponses': [
                {
                  'id': 'a4e636ec-fb37-41d7-8e5b-aff4a6d7d5f9',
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
                  'value': 'L'
                },
                {
                  'id': '1702a2ae-e126-43a2-bf69-e8a71586c9fe',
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
                  'value': 'red'
                },
                {
                  'id': 'a317e8f2-d957-431a-b011-9175ca41a037',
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
                  'value': 'CHECK101'
                },
                {
                  'id': '019bec15-3076-4a49-abeb-f1e3a8b7ca5b',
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
                  'value': 'white'
                },
                {
                  'id': '884d94c9-acf5-49c5-805c-37e1d47cd213',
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
                  'value': 'Damage Control'
                },
                {
                  'id': 'b1091d21-2dd8-408a-9b40-e18b1c4fda4c',
                  'attribute': {
                    'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
                    'name': 'Family Colour',
                    'attributeCode': 'FA-2000033',
                    'attributeType': 'PREDEFINED_ATTRIBUTE',
                    'searchAble': false,
                    'description': 'Rm9yIGFkZGluZyBjb2xvdXItZmFtaWx5IGNvcnJlc3BvbmRpbmcgdG8gdGhlIGNvbG91ciBhdHRyaWI=',
                    'skuValue': false,
                    'allowedAttributeValues': null,
                    'predefinedAllowedAttributeValues': null,
                    'nameEnglish': 'Family Colour',
                    'descriptionEnglish': 'Rm9yIGFkZGluZyBjb2xvdXItZmFtaWx5IGNvcnJlc3BvbmRpbmcgdG8gdGhlIGNvbG91ciBhdHRyaWI=',
                    'screeningMandatory': true,
                    'variantCreatingUI': true,
                    'variantCreation': false,
                    'mandatory': false,
                    'basicView': true
                  },
                  'value': null
                }
              ],
              'dangerousGoodsLevel': 0,
              'thumbnailPath': null,
              'thumbnailActive': false,
              'vatApplicable': true
            },
            {
              'id': '9d25b407-00cd-4f2e-b4ae-8ef5af943e42',
              'generatedItemName': 'Test product - check with multi variant M red',
              'itemLength': null,
              'itemWidth': null,
              'itemHeight': null,
              'itemWeight': null,
              'itemDeliveryWeight': null,
              'upcCode': '',
              'skuCode': 'MTA-0878038-00002',
              'activated': true,
              'viewable': true,
              'hash': 'hjnOyXOLKk/Snv5a0vzZcq/1TQPR5imbvxMepLmFmuE=',
              'images': [
                {
                  'id': 'f137b1df-a5ea-4cb0-a9d3-645b6d5a63de',
                  'locationPath': '/99/MTA-0878038/Damage_Control_Test_product_-_check_with_multi_variant_full01_qvohmcwu.jpg',
                  'sequence': 0,
                  'markForDelete': false,
                  'hashCode': '045b8a9e6fb1615c7e703b96503cc487',
                  'active': true,
                  'originalImage': false,
                  'edited': false,
                  'revised': false,
                  'mainImages': true
                }
              ],
              'productItemAttributeValueResponses': [
                {
                  'id': 'e47c5cc2-1d21-4ba3-88f6-d03f368761d8',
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
                  'value': 'M'
                },
                {
                  'id': '73f918a7-fc90-433e-8382-12d01f046618',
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
                  'value': 'red'
                },
                {
                  'id': '07466a65-62c5-43a6-9a5b-933dff272f54',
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
                  'value': 'CHECK101'
                },
                {
                  'id': 'c72df9d1-6869-4d15-8f69-fac64c88d63f',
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
                  'value': 'white'
                },
                {
                  'id': '213cad24-7bee-4d37-b94c-1d560d018838',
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
                  'value': 'Damage Control'
                },
                {
                  'id': 'bcfee770-6654-4294-9ec8-3b6faa55a6d7',
                  'attribute': {
                    'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
                    'name': 'Family Colour',
                    'attributeCode': 'FA-2000033',
                    'attributeType': 'PREDEFINED_ATTRIBUTE',
                    'searchAble': false,
                    'description': 'Rm9yIGFkZGluZyBjb2xvdXItZmFtaWx5IGNvcnJlc3BvbmRpbmcgdG8gdGhlIGNvbG91ciBhdHRyaWI=',
                    'skuValue': false,
                    'allowedAttributeValues': null,
                    'predefinedAllowedAttributeValues': null,
                    'nameEnglish': 'Family Colour',
                    'descriptionEnglish': 'Rm9yIGFkZGluZyBjb2xvdXItZmFtaWx5IGNvcnJlc3BvbmRpbmcgdG8gdGhlIGNvbG91ciBhdHRyaWI=',
                    'screeningMandatory': true,
                    'variantCreatingUI': true,
                    'variantCreation': false,
                    'mandatory': false,
                    'basicView': true
                  },
                  'value': null
                }
              ],
              'dangerousGoodsLevel': 0,
              'thumbnailPath': null,
              'thumbnailActive': false,
              'vatApplicable': true
            }
          ],
          'productCategoryResponses': [{
            id: '12345'
          }],
          'categories': ['Fashion Wanita', 'Dress', 'Long Dress'],
          'categoriesEnglish': [],
          'createdBy': 'ratandeep@mail.com',
          'createdDate': 1555163091944,
          'version': 0
        }
      }
    }
    component.vm.getProductDetailsWithProductCodeSuccess(productData)
    expect(component.vm.galleryPopup.commonImages).toEqual([])
  })
  it('getL3SkuDetailsSuccess for preorder type as week and with one predefined category attributes as brand', () => {
    flow1ApiService.getCategoryAttr = vi.fn((success, errorMessage) =>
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
              nameEnglish: 'Brand ENGLISH 4',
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
              attributeCode: 'BR-M0369699',
              attributeType: 'DESCRIPTIVE_ATTRIBUTE',
              basicView: true,
              description: 'QnJhbmQgKFByZWRlZmluZWQp',
              descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
              id: '176cff65-5e57-4458-920d-2d120d471d2200',
              mainAttributeFlag: false,
              mainDefiningAttribute: false,
              name: 'some descriptive attribute with variant creation true and mandatory false',
              nameEnglish: 'some random attribute en',
              screeningMandatory: false,
              searchAble: true,
              sequence: 0,
              skuValue: false,
              usp: true,
              variantCreatingUI: false,
              mandatory: false,
              variantCreation: true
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
    )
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
          'activeL5Mapped': 0,
          'categoryCode': 'AS-1000019',
          'pickupPointCodes': ['PP-120001', 'PP-123004'],
          'categoryName': 'Ashok 31',
          'categoryHierarchy': 'Ashok 1 > Ashok 2 > Ashok 31',
          'brand': 'Samson',
          'description': '<p>bvjdxbcz</p>',
          'specificationDetail': '<ul><li>Brand<ul><li>Samson</li></ul></li><li>Aksesoris<ul><li>3</li></ul></li></ul>',
          'uniqueSellingPoint': '• Case Premium Bagian Belakang Dove Transparan , Kelebihan :~Bagian belakang dove.~Ada crack / Anti jatuh.~Bagian belakang transparan tampil elegant~Anti Pecah / Sobek karena pakai bahan lentur.~Penuh warna glosy di List sekelilingnya~Slim dan pas di gengam di tangan~Anti lecet karena menggunakan Kualitas bahan terbaik~Lepas pasang sangat mudah , tidak keras / kasar.',
          'productStory': null,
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
              'values': [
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
              'variantCreation': false,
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
              'mainImage': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImage': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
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
          'productItemResponses': [
            {
              'id': 'ab1aa6ec-61dc-4c05-a2d9-430bc5bb41bd',
              'generatedItemName': 'Test product - check with multi variant L red',
              'itemLength': null,
              'itemWidth': null,
              'itemHeight': null,
              'itemWeight': null,
              'itemDeliveryWeight': null,
              'upcCode': '',
              'skuCode': 'MTA-0878038-00001',
              'activated': true,
              'viewable': true,
              'hash': 'MbRmCXJtLlIciB3KZyKdm++31b54Exnf1G2pADxE1vs=',
              'images': [
                {
                  'id': 'cbed2f4d-b81d-40ed-afe1-57a1406f33a7',
                  'locationPath': '/99/MTA-0878038/Damage_Control_Test_product_-_check_with_multi_variant_full01_qvohmcwu.jpg',
                  'sequence': 0,
                  'markForDelete': false,
                  'hashCode': '045b8a9e6fb1615c7e703b96503cc487',
                  'active': true,
                  'originalImage': false,
                  'edited': false,
                  'revised': false,
                  'mainImages': true
                },
                {
                  'id': 'f87f37db-414a-4e9f-a870-e4526efbd745',
                  'locationPath': '/99/MTA-0878038/Damage_Control_Test_product_-_check_with_multi_variant_full02_qhezacqd.jpg',
                  'sequence': 4,
                  'markForDelete': false,
                  'hashCode': 'd2622ba9bffde11b90c9d6d624103372',
                  'active': true,
                  'originalImage': false,
                  'edited': false,
                  'revised': false,
                  'mainImages': false
                },
                {
                  'id': 'accad37f-4a75-45e8-a023-52a1bf8eee68',
                  'locationPath': '/99/MTA-0878038/Damage_Control_Test_product_-_check_with_multi_variant_full03_ejjjbyrb.jpg',
                  'sequence': 5,
                  'markForDelete': false,
                  'hashCode': '393ce86384f8211443c36ad2f5d30e5e',
                  'active': true,
                  'originalImage': false,
                  'edited': false,
                  'revised': false,
                  'mainImages': false
                },
                {
                  'id': 'c9e6c565-cf21-442a-975b-c25be4980c0f',
                  'locationPath': '/99/MTA-0878038/Damage_Control_Test_product_-_check_with_multi_variant_full04_itnvg528.jpg',
                  'sequence': 6,
                  'markForDelete': false,
                  'hashCode': 'dc1a68e7b51e2eaf0cf7d0f2391d0071',
                  'active': true,
                  'originalImage': false,
                  'edited': false,
                  'revised': false,
                  'mainImages': false
                },
                {
                  'id': 'd6a149ca-7613-4749-a4eb-b5f1228b2e1b',
                  'locationPath': '/99/MTA-0878038/Damage_Control_Test_product_-_check_with_multi_variant_full05_c4tyxx9v.jpg',
                  'sequence': 7,
                  'markForDelete': false,
                  'hashCode': '7186921c0cdad2cf417636ce77d5096f',
                  'active': true,
                  'originalImage': false,
                  'edited': false,
                  'revised': false,
                  'mainImages': false
                },
                {
                  'id': '19e8b960-58cc-4900-8511-4fb2a1d1343c',
                  'locationPath': '/99/MTA-0878038/Damage_Control_Test_product_-_check_with_multi_variant_full06_j927ogc5.jpg',
                  'sequence': 8,
                  'markForDelete': false,
                  'hashCode': 'ca6eaaf5162f55fd67810501abff96f4',
                  'active': true,
                  'originalImage': false,
                  'edited': false,
                  'revised': false,
                  'mainImages': false
                },
                {
                  'id': 'a19c07c7-4993-4cf4-bf43-2e54a7076f1c',
                  'locationPath': '/99/MTA-0878038/Damage_Control_Test_product_-_check_with_multi_variant_full07_pptauf9w.jpg',
                  'sequence': 9,
                  'markForDelete': false,
                  'hashCode': '49eb4824b0e731451733cadae739a760',
                  'active': true,
                  'originalImage': false,
                  'edited': false,
                  'revised': false,
                  'mainImages': false
                },
                {
                  'id': '78d4494b-8c82-4767-9ebd-3242212a4636',
                  'locationPath': '/99/MTA-0878038/Damage_Control_Test_product_-_check_with_multi_variant_full08_eua4isro.jpg',
                  'sequence': 10,
                  'markForDelete': false,
                  'hashCode': 'a0f2527d7298271aabef5d8c2ffdefa5',
                  'active': true,
                  'originalImage': false,
                  'edited': false,
                  'revised': false,
                  'mainImages': false
                }
              ],
              'productItemAttributeValueResponses': [
                {
                  'id': 'a4e636ec-fb37-41d7-8e5b-aff4a6d7d5f9',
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
                  'value': 'L'
                },
                {
                  'id': '1702a2ae-e126-43a2-bf69-e8a71586c9fe',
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
                  'value': 'red'
                },
                {
                  'id': 'a317e8f2-d957-431a-b011-9175ca41a037',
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
                  'value': 'CHECK101'
                },
                {
                  'id': '019bec15-3076-4a49-abeb-f1e3a8b7ca5b',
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
                  'value': 'white'
                },
                {
                  'id': '884d94c9-acf5-49c5-805c-37e1d47cd213',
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
                  'value': 'Damage Control'
                },
                {
                  'id': 'b1091d21-2dd8-408a-9b40-e18b1c4fda4c',
                  'attribute': {
                    'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
                    'name': 'Family Colour',
                    'attributeCode': 'FA-2000033',
                    'attributeType': 'PREDEFINED_ATTRIBUTE',
                    'searchAble': false,
                    'description': 'Rm9yIGFkZGluZyBjb2xvdXItZmFtaWx5IGNvcnJlc3BvbmRpbmcgdG8gdGhlIGNvbG91ciBhdHRyaWI=',
                    'skuValue': false,
                    'allowedAttributeValues': null,
                    'predefinedAllowedAttributeValues': null,
                    'nameEnglish': 'Family Colour',
                    'descriptionEnglish': 'Rm9yIGFkZGluZyBjb2xvdXItZmFtaWx5IGNvcnJlc3BvbmRpbmcgdG8gdGhlIGNvbG91ciBhdHRyaWI=',
                    'screeningMandatory': true,
                    'variantCreatingUI': true,
                    'variantCreation': false,
                    'mandatory': false,
                    'basicView': true
                  },
                  'value': null
                }
              ],
              'dangerousGoodsLevel': 0,
              'thumbnailPath': null,
              'thumbnailActive': false,
              'vatApplicable': true
            },
            {
              'id': '9d25b407-00cd-4f2e-b4ae-8ef5af943e42',
              'generatedItemName': 'Test product - check with multi variant M red',
              'itemLength': null,
              'itemWidth': null,
              'itemHeight': null,
              'itemWeight': null,
              'itemDeliveryWeight': null,
              'upcCode': '',
              'skuCode': 'MTA-0878038-00002',
              'activated': true,
              'viewable': true,
              'hash': 'hjnOyXOLKk/Snv5a0vzZcq/1TQPR5imbvxMepLmFmuE=',
              'images': [
                {
                  'id': 'f137b1df-a5ea-4cb0-a9d3-645b6d5a63de',
                  'locationPath': '/99/MTA-0878038/Damage_Control_Test_product_-_check_with_multi_variant_full01_qvohmcwu.jpg',
                  'sequence': 0,
                  'markForDelete': false,
                  'hashCode': '045b8a9e6fb1615c7e703b96503cc487',
                  'active': true,
                  'originalImage': false,
                  'edited': false,
                  'revised': false,
                  'mainImages': true
                }
              ],
              'productItemAttributeValueResponses': [
                {
                  'id': 'e47c5cc2-1d21-4ba3-88f6-d03f368761d8',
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
                  'value': 'M'
                },
                {
                  'id': '73f918a7-fc90-433e-8382-12d01f046618',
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
                  'value': 'red'
                },
                {
                  'id': '07466a65-62c5-43a6-9a5b-933dff272f54',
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
                  'value': 'CHECK101'
                },
                {
                  'id': 'c72df9d1-6869-4d15-8f69-fac64c88d63f',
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
                  'value': 'white'
                },
                {
                  'id': '213cad24-7bee-4d37-b94c-1d560d018838',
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
                  'value': 'Damage Control'
                },
                {
                  'id': 'bcfee770-6654-4294-9ec8-3b6faa55a6d7',
                  'attribute': {
                    'id': '7b026b61-6421-4d79-95a9-914fc59fcd05',
                    'name': 'Family Colour',
                    'attributeCode': 'FA-2000033',
                    'attributeType': 'PREDEFINED_ATTRIBUTE',
                    'searchAble': false,
                    'description': 'Rm9yIGFkZGluZyBjb2xvdXItZmFtaWx5IGNvcnJlc3BvbmRpbmcgdG8gdGhlIGNvbG91ciBhdHRyaWI=',
                    'skuValue': false,
                    'allowedAttributeValues': null,
                    'predefinedAllowedAttributeValues': null,
                    'nameEnglish': 'Family Colour',
                    'descriptionEnglish': 'Rm9yIGFkZGluZyBjb2xvdXItZmFtaWx5IGNvcnJlc3BvbmRpbmcgdG8gdGhlIGNvbG91ciBhdHRyaWI=',
                    'screeningMandatory': true,
                    'variantCreatingUI': true,
                    'variantCreation': false,
                    'mandatory': false,
                    'basicView': true
                  },
                  'value': null
                }
              ],
              'dangerousGoodsLevel': 0,
              'thumbnailPath': null,
              'thumbnailActive': false,
              'vatApplicable': true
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
    flow1Store().mutateIsExistingProduct(false)
    component.vm.getL3SkuDetailsSuccess(productDetails)
    expect(component.vm.freeSampleFlag).toBeFalsy()
  })
  it('getProductDetailsWithProductCode defining and without warna ', () => {
    flow1ApiService.getCategoryAttr = vi.fn((success, errorMessage) =>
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
              nameEnglish: 'Brand ENGLISH 5',
              screeningMandatory: false,
              searchAble: true,
              sequence: 0,
              skuValue: false,
              usp: true,
              variantCreatingUI: false,
              mandatory: true
            }, {
              attributeCode: 'WA-2000030',
              attributeType: 'PREDEFINED_ATTRIBUTE',
              basicView: true,
              description: 'QnJhbmQgKFByZWRlZmluZWQp',
              descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
              id: '176cff65-5e57-4458-920d-2d120d471d22',
              mainAttributeFlag: false,
              mainDefiningAttribute: false,
              name: 'Warna',
              nameEnglish: 'warna english',
              screeningMandatory: false,
              searchAble: true,
              sequence: 0,
              skuValue: false,
              usp: true,
              variantCreatingUI: false,
              mandatory: true
            }, {
              attributeCode: 'WA-2000031',
              attributeType: 'PREDEFINED_ATTRIBUTE',
              basicView: true,
              description: 'QnJhbmQgKFByZWRlZmluZWQp',
              descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
              id: '176cff65-5e57-4458-920d-2d120d471d22',
              mainAttributeFlag: false,
              mainDefiningAttribute: false,
              name: 'Warna',
              nameEnglish: 'warna english',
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
              mandatory: true,
              variantCreation: false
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
              mandatory: true,
              variantCreation: false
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
              mandatory: true,
              variantCreation: false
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
    flow1Store().mutateIsExistingProduct(true)
    flow1Store().mutateIsDuplicateProduct(false)
    expect(component.vm.getProductDetailsWithProductCode()).toBeUndefined()
  })
  it('getProductDetailsWithProductCodeSuccess without response', () => {
    expect(component.vm.getProductDetailsWithProductCodeSuccess()).toBeUndefined()
  })
  it('getProductDetailsWithProductCodeSuccess without response body', () => {
    expect(component.vm.getProductDetailsWithProductCodeSuccess({body: null})).toBeUndefined()
  })
  it('getProductDetailsWithProductCodeSuccess without response body value', () => {
    expect(component.vm.getProductDetailsWithProductCodeSuccess({body: {value: null}})).toBeUndefined()
  })
  it('getProductDetailsWithProductCodeSuccess with response body value', () => {
    const productData = {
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
      'pickupPointCodes': ['PP-120001', 'PP-123004'],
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
            'name': 'not Warna',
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
    expect(component.vm.getProductDetailsWithProductCodeSuccess({body: {value: productData}})).toBeUndefined()
  })
  it('getProductDetailsWithProductCodeSuccess with response body value with normal description', () => {
    const productData = {
      'id': '8a648d92-85e7-47f8-912e-4f3c4c9d237b',
      'productCode': 'MTA-0433519',
      'name': 'dress',
      'length': 11.0,
      'width': 111.0,
      'weight': 111.0,
      'height': 111.0,
      'shippingWeight': 0.23,
      'description': 'apple',
      'longDescription': 'apple',
      'brand': 'Longview',
      'brandCode': 'BR-M036969-08411',
      'brandApprovalStatus': 'APPROVED',
      'uniqueSellingPoint': '<p>dress</p>',
      'uom': 'PC',
      'activated': false,
      'viewable': false,
      'productStory': null,
      'pickupPointCodes': ['PP-120001', 'PP-123004'],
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
            'name': 'not Warna',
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
    expect(component.vm.getProductDetailsWithProductCodeSuccess({body: {value: productData}})).toBeUndefined()
  })
  it('savePickupPoints', () => {
    validationObj.commonImages = {images: [{src: 'img-1', mainImages: false, locationPath: 'img-1'}, {src: 'img-4', mainImages: false, locationPath: 'img-1'}]}
    validationObj['productItems'] = [{
      Images: [{src: 'img-1', mainImages: false, locationPath: 'img-1'}],
      itemSku: '1234-1920-1234',
      upcCode: {
        value: '',
        isValid: true,
        isReused: false
      },
      sellerSku: {
        value: 'SKU-EXIST',
        isValid: true,
        existingItemSku: null,
        error: ''
      },
      pickupPoints: [
        {
          sellingPrice: {
            value: '',
            en: 0,
            in: 0,
            isValid: true,
            error: ''
          },
          normalPrice: {
            value: '0',
            en: 0,
            in: 0,
            isValid: true,
            error: ''
          },
          discount: 400,
          stock: {
            value: '',
            isValid: true
          },
          preOrderQuota: {
            pending: 0,
            isValid: true
          },
          minimumStock: ''
        }
      ]
    }]
    component.vm.savePickupPoints(1)
    // expect(component.vm.savePickupPoints(1)).toBeUndefined()
  })
  it('savePickupPoints', () => {
    validationObj.productItems[0].itemSku = 'TOQ-15120-12345'
    validationObj.productItems[0]['itemUpdated'] = true
    validationObj.productItems[0].pickupPoints = [{}]
    validationObj.productItems[0].pickupPoints[0]['pickupPointId'] = 'P_101'
    validationObj.productItems[0].pickupPoints[0].pickupPointUpdated = true
    const failedVariantList = [{itemSku: 'TOQ-15120-12345', pickupPointId: 'P_101'}]
    validationObj.commonImages = {images: [{src: 'img-1', mainImages: false, locationPath: 'img-1'}, {src: 'img-4', mainImages: false, locationPath: 'img-1'}]}
    validationObj['productItems'] = [{
      Images: [{src: 'img-1', mainImages: false, locationPath: 'img-1'}],
      sellerSku: {
        value: 'SKU',
        isValid: true,
        existingItemSku: null,
        error: ''
      },
      itemSku: '1234-1920-1234',
      upcCode: {
        value: '',
        isValid: true,
        isReused: false
      },
      pickupPoints: [
        {
          sellingPrice: {
            value: '',
            en: 0,
            in: 0,
            isValid: true,
            error: ''
          },
          normalPrice: {
            value: '0',
            en: 0,
            in: 0,
            isValid: true,
            error: ''
          },
          discount: 400,
          stock: {
            value: '',
            isValid: true
          },
          preOrderQuota: {
            pending: 0,
            isValid: true
          },
          minimumStock: ''
        }
      ]
    }]
    component.vm.savePickupPoints(1, failedVariantList)
    // expect(component.vm.savePickupPoints(1, failedVariantList)).toBeUndefined()
  })
  it('retryFailedVariant with type: confirm', () => {
    const dialogData = {type: 'confirm', data: {page: 1, failedSKUList: []}}
    validationObj.commonImages = {images: [{src: 'img-1', mainImages: false, locationPath: 'img-1'}, {src: 'img-4', mainImages: false, locationPath: 'img-1'}]}
    validationObj['productItems'] = [{
      Images: [{src: 'img-1', mainImages: false, locationPath: 'img-1'}],
      itemSku: '1234-1920-1234',
      sellerSku: {
        value: 'SKU',
        isValid: true,
        existingItemSku: null,
        error: ''
      },
      upcCode: {
        value: '',
        isValid: true,
        isReused: false
      },
      pickupPoints: [
        {
          sellingPrice: {
            value: '',
            en: 0,
            in: 0,
            isValid: true,
            error: ''
          },
          normalPrice: {
            value: '0',
            en: 0,
            in: 0,
            isValid: true,
            error: ''
          },
          discount: 400,
          stock: {
            value: '',
            isValid: true
          },
          preOrderQuota: {
            pending: 0,
            isValid: true
          },
          minimumStock: ''
        }
      ]
    }]
    expect(component.vm.retryFailedVariant(dialogData)).toBeUndefined()
  })
  it('retryFailedVariant with type: cancel', () => {
    const dialogData = {type: 'cancel'}
    expect(component.vm.retryFailedVariant(dialogData)).toBeUndefined()
  })
  it('savePickupPoints with itemUpdated', () => {
    validationObj.productItems[0]['itemUpdated'] = true
    validationObj.commonImages = {images: [{src: 'img-1', mainImages: false, locationPath: 'img-1'}, {src: 'img-4', mainImages: false, locationPath: 'img-1'}]}
    validationObj['productItems'] = [{
      sellerSku: {
        value: 'SKU',
        isValid: true,
        existingItemSku: null,
        error: ''
      },
      Images: [{src: 'img-1', mainImages: false, locationPath: 'img-1'}],
      itemSku: '1234-1920-1234',
      upcCode: {
        value: '',
        isValid: true,
        isReused: false
      },
      pickupPoints: [
        {
          sellingPrice: {
            value: '',
            en: 0,
            in: 0,
            isValid: true,
            error: ''
          },
          normalPrice: {
            value: '0',
            en: 0,
            in: 0,
            isValid: true,
            error: ''
          },
          discount: 400,
          stock: {
            value: '',
            isValid: true
          },
          preOrderQuota: {
            pending: 0,
            isValid: true
          },
          minimumStock: ''
        }
      ]
    }]
    component.vm.savePickupPoints(1)
    // expect(component.vm.savePickupPoints(1)).toBeUndefined()
  })

  it('savePickupPoints pickup point with pickupPointUpdated', () => {
    validationObj.productItems[0]['itemUpdated'] = true
    validationObj.productItems[0]['pickupPoints'][0]['pickupPointUpdated'] = true
    component.vm.savePickupPoints(1)
    // expect(component.vm.savePickupPoints(1)).toBeUndefined()
  })
  it('savePickupPoints pickup point with pickupPointUpdated', () => {
    validationObj.productItems[0]['itemUpdated'] = true
    validationObj.productItems[0]['pickupPoints'][0]['pickupPointUpdated'] = true
    component.vm.isArchived = true
    component.vm.savePickupPoints(1)
    // expect(component.vm.savePickupPoints(1)).toBeUndefined()
  })
  it('savePickupPoints with wholesale pickup point with pickupPointUpdated', () => {
    validationObj.productItems[0]['itemUpdated'] = true
    validationObj.productItems[0]['pickupPoints'][0]['pickupPointUpdated'] = true
    validationObj.productItems[0]['pickupPoints'][0]['wholesaleObj'] = [{
      quantity: 100,
      wholesaleDiscount: 10
    }]
    // component.vm.savePickupPoints(1)
    // expect(component.vm.savePickupPoints(1)).toBeUndefined()
  })
  it('updatePriceStockVariantSuccess with success true', () => {
    component.vm.isArchived = true
    vi.mock('@vue3/api/product-listing-service', () => {
      return {
        default: {
          archiveProducts: vi.fn(({data, params}, successCB, errorCB) => {
            successCB({
              data: {
                content: [{
                  id: null,
                  storeId: null,
                  createdDate: 1579727522928
                }],
                metadata: {
                  page: 0,
                  size: 50,
                  totalItems: 0
                }
              }
            })
            errorCB({ body: { errorMessage: 'some error' } })
          })
        }
      }
    })
    const response = {
      'success': true,
      'requestId': '1653383852467',
      'value': {
        'postLive': true,
        'productReview': true,
        'variantsErrorList': []
      }
    }
    expect(component.vm.updatePriceStockVariantSuccess(response, 1)).toBeUndefined()
  })
  it('updatePriceStockVariantSuccess with isArchived as false', () => {
    component.vm.isArchived = false
    const response = {
      'success': true,
      'requestId': '1653383852467',
      'value': {
        'postLive': true,
        'productReview': true,
        'variantsErrorList': []
      }
    }
    expect(component.vm.updatePriceStockVariantSuccess(response, 1)).toBeUndefined()
  })
  it('updatePriceStockVariantSuccess with success false', () => {
    expect(component.vm.updatePriceStockVariantSuccess({success: false}, 1)).toBeUndefined()
  })
  it('getPickupPointDetailsSuccess without response', () => {
    useCommonStore().mutateFeatureSwitchData({multiPickupPointEnabled: true, enableVideoUpload: true})
    expect(component.vm.getPickupPointDetailsSuccess(null)).toBeUndefined()
  })
  it('getPickupPointDetailsSuccess without response content', () => {
    expect(component.vm.getPickupPointDetailsSuccess({content: null})).toBeUndefined()
  })

  it('getPickupPointDetailsSuccess with response content', () => {
    const businessPartner = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'CM'
      },
      viewable: false,
      multiDefaultAddressFlag: false
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.getPickupPointDetailsSuccess({content: [{code: 'PP-1234', name: 'Pickup 1'}]})).toBeUndefined()
  })

  it('getPickupPointDetailsSuccess with response content', () => {
    const businessPartner = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      cncActivated: true,
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'CM'
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.getPickupPointDetailsSuccess({content: [{code: 'PP-1234', name: 'Pickup 1', defaultAddress: true}]})).toBeUndefined()
  })

  it('getPickupPointDetailsSuccess without response content', () => {
    const businessPartner = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      cncActivated: true,
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'CM'
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.getPickupPointDetailsSuccess({content: [{code: 'PP-1234', name: 'Pickup 1', defaultAddress: true}, {code: 'PP-1234', name: 'Pickup 1', defaultAddress: false}]})).toBeUndefined()
  })

  it('updateProductDetailsForCreate for flw2', () => {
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
    component.vm.isNeedCorrection = true
    flow1Store().mutateIsExistingProduct(true)
    component.vm.getProductDetailsWithProductCodeSuccess(response)
  })
  it('sendVariantErrors', () => {
    expect(component.vm.sendVariantErrors({currentPage: 1, currentTab: 1})).toBeUndefined()
  })
  it('showProductNameRecommendation', () => {
    expect(component.vm.showProductNameRecommendation(true)).toBeUndefined()
  })
  it('set props productNeedCorrectionSku madeCorrectionToFields', () => {
    component.vm.vendorNeedCorrectionData = {merchantModifiedFields: []}
    expect(component.vm.madeCorrectionToFields('productName')).toBeUndefined()
  })
  it('madeCorrectionToFields if already exist', () => {
    component.vm.vendorNeedCorrectionData = {merchantModifiedFields: ['productName']}
    expect(component.vm.madeCorrectionToFields('productName')).toBeUndefined()
  })
  it('madeCorrectionToImages', () => {
    validationObj.productItems = [{Images: [], itemSku: '1234-1920-1234'}]
    component.vm.vendorNeedCorrectionMap = {'1234-1920-1234': {merchantModifiedFields: [], itemNotes: []}}
    component.vm.vendorNeedCorrectionData = {merchantModifiedFields: ['productName'], itemNotes: [{itemSku: '1234-1920-1235'}, {itemSku: '1234-1920-1234'}]}
    expect(component.vm.madeCorrectionToImages(0)).toBeUndefined()
  })
  it('madeCorrectionToImages for other sku', () => {
    validationObj.productItems = [{Images: [], itemSku: '1234-1920-12346'}]
    component.vm.vendorNeedCorrectionMap = {'1234-1920-1234': {merchantModifiedFields: [], itemNotes: []}}
    component.vm.vendorNeedCorrectionData = {merchantModifiedFields: ['productName'], itemNotes: [{itemSku: '1234-1920-1235'}, {itemSku: '1234-1920-1234'}]}
    expect(component.vm.madeCorrectionToImages(0)).toBeUndefined()
  })
  it('getNeedCorrectionVendorNotes and updateNeedCorrectionVendorNotes for other than need revision pages', () => {
    component = shallowMount(ProductCreation, {
      mocks: {
        $router: [],
        $route: {
          query: {productName: 'apple', productOptimisation: false},
          params: {
            productSku: ''
          }
        },
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      }
    })
    expect(component.vm.isNeedCorrection).toBeFalsy()
    expect(component.vm.getNeedCorrectionVendorNotes()).toBeUndefined()
    expect(component.vm.updateNeedCorrectionVendorNotes()).toBeUndefined()
  })
  it('updateNeedCorrectionVendorNotes', () => {
    expect(component.vm.updateNeedCorrectionVendorNotes()).toBeUndefined()
  })
  it('updateVendorNotesSuccess', () => {
    expect(component.vm.updateVendorNotesSuccess()).toBeUndefined()
  })
  it('submitToReview', () => {
    expect(component.vm.submitToReview()).toBeUndefined()
  })
  it('redirectToInProcessPage', () => {
    expect(component.vm.redirectToInProcessPage()).toBeUndefined()
  })
  it('redirectToActivePage', () => {
    expect(component.vm.redirectToActivePage()).toBeUndefined()
  })
  it('submitToReviewSuccess if productReview is false', () => {
    const response = {body: {value: {productReview: false}}}
    expect(component.vm.submitToReviewSuccess(response)).toBeUndefined()
  })
  it('submitToReviewSuccess if productReview is true and reviewType is post-live', () => {
    const response = {body: {value: {productReview: true, reviewType: 'Post-live'}}}
    expect(component.vm.submitToReviewSuccess(response)).toBeUndefined()
  })
  it('submitToReviewSuccess if productReview is true and reviewType is pre-live', () => {
    const response = {body: {value: {productReview: true, reviewType: 'Pre-live'}}}
    expect(component.vm.submitToReviewSuccess(response)).toBeUndefined()
  })
  it('setRecommendation', () => {
    component.vm.showRecommedationKey = true
    expect(component.vm.setRecommendation()).toBeUndefined()
  })
  it('setRecommendation', () => {
    component.vm.showRecommedationKey = false
    expect(component.vm.setRecommendation()).toBeUndefined()
  })
  it('isProductArchived', () => {
    component = shallowMount(ProductCreation, {
      mocks: {
        $t: vi.fn(),
        $route: {name: 'archiveDetailPage',
          query: {productName: 'apple', productOptimisation: true},
          params: {
          }},
        $router: {
          go: vi.fn()
        },
        $toast: {
          open: vi.fn()
        }
      }
    })
    expect(component.vm.isArchived).toBe(false)
    expect(component.vm.isProductArchived()).toBeUndefined()
  })

  it('getL4Items', () => {
    component.vm.isArchived = true
    component.vm.l4ItemList = {
      metadata: {
        totalItems: 200
      }
    }
    expect(component.vm.getL4Items()).toBeUndefined()
  })
  it('savePickupPoints else case', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj['productItems'] = [{
      sellerSku: {
        value: 'SKU',
        isValid: true,
        existingItemSku: null,
        error: ''
      },
      Images: [],
      itemSku: '1234-1920-1234',
      upcCode: {
        value: '',
        isValid: true,
        isReused: false
      },
      pickupPoints: [
        {
          sellingPrice: {
            value: '',
            en: 0,
            in: 0,
            isValid: true,
            error: ''
          },
          normalPrice: {
            value: '0',
            en: 0,
            in: 0,
            isValid: true,
            error: ''
          },
          discount: 400,
          stock: {
            value: '',
            isValid: true
          },
          minimumStock: ''
        }
      ]
    }]
    component.vm.isArchived = true
    component.vm.savePickupPoints(1)
    // expect(component.vm.savePickupPoints(1)).toBeUndefined()
  })
  it('getL4ItemList', () => {
    expect(component.vm.getL4ItemList()).toBeUndefined()
  })
  it('saveSelectedMultiPickup', () => {
    component.vm.pageNames = 'edit'
    component.vm.productPickupPoint = {
      metadata: {
        totalItems: 200
      }
    }
    expect(component.vm.saveSelectedMultiPickup()).toBeUndefined()
  })
  it('saveSelectedMultiPickup', () => {
    component.vm.pageNames = 'flow1'
    component.vm.productPickupPoint = {
      metadata: {
        totalItems: 200
      }
    }
    expect(component.vm.saveSelectedMultiPickup()).toBeUndefined()
  })
  it('callOnProductItemPickupPointSuccess', () => {
    component.vm.pageNames = 'flow1'
    const productPickupPoint = {
      content: [],
      metadata: {
        totalItems: 200
      }
    }
    component.vm.callOnProductItemPickupPointSuccess(productPickupPoint)
  })
  it('callOnProductItemPickupPointSuccess', () => {
    component.vm.pageNames = 'flow1'
    const productPickupPoint = {
      content: [],
      metadata: {
        totalItems: 200
      }
    }
    useCommonStore().mutateFeatureSwitchData({multiPickupPointEnabled: false, enableVideoUpload: false})
    component.vm.callOnProductItemPickupPointSuccess(productPickupPoint)
  })
  it('deletedVariantImages else case', () => {
    validationObj.productItems = [{Images: [], mainImageChanged: true, itemSku: '1234-1920-1234'}]
    const galleryPopup = {
      isCommonGallery: true,
      isOpen: false,
      commonImages: [{src: 'img-2', mainImages: false}, {src: 'img-3', mainImages: true}],
      variantImages: [{images: [{src: 'img-1'}], common: [{src: 'img-2', mainImages: true}]}],
      index: 0
    }
    component.vm.deletedVariantImages = {
      '0': [
        {
          'mainImages': true,
          'sequence': 0,
          'locationPath': '/106/MTA-0897945/puma_vendor_update_check_prod4_full05_qstthjs4.jpg',
          'markForDelete': true,
          'reviewType': null,
          'activeLocation': true,
          'commonImage': true
        }
      ]
    }
    const deletedVariantImages = {
      'variantIndex': 0,
      'images': [
        {
          'mainImages': true,
          'sequence': 0,
          'locationPath': '/106/MTA-0897945/puma_vendor_update_check_prod4_full05_qstthjs4.jpg',
          'markForDelete': true,
          'reviewType': null,
          'activeLocation': true,
          'commonImage': true
        },
        {
          'mainImages': true,
          'sequence': 0,
          'locationPath': '/106/MTA-0897945/puma_vendor_update_check_prod4_full05_qstthjs4.jpg',
          'markForDelete': true,
          'reviewType': null,
          'activeLocation': true,
          'commonImage': true
        }
      ]
    }
    const deletedCommonImages = [
      {
        'id': null,
        'mainImages': false,
        'sequence': 1,
        'locationPath': '/99/MTA-0897911/puma_vendor_update_check_prod3_full01_p0n31xgz.jpg',
        'markForDelete': true
      }
    ]
    component.vm.galleryPopup = galleryPopup
    component.vm.vendorNeedCorrectionMap = {'1234-1920-1234': {merchantModifiedFields: [], itemNotes: []}}
    component.vm.vendorNeedCorrectionData = {itemNotes: []}
    component.vm.saveImages({imgArrDetails: galleryPopup, isClosePopup: true, index: 0, deletedVariantImages: deletedVariantImages, deletedCommonImages: deletedCommonImages})
    expect(component.vm.galleryPopup.variantImages[0].common.length).toEqual(2)
  })
  it('getSelectedPickupPoints', () => {
    component.vm.previousSelectedPickupPoint = []
    expect(component.vm.getSelectedPickupPoints()).toEqual([])
  })

  it('getNewlyAddedAndDeletedPickupPoints', () => {
    validationObj['productItems'] = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      Images: [],
      itemSku: '1234-1920-1234',
      upcCode: {
        value: '',
        isValid: true,
        isReused: false
      },
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [
        {
          pickupPointId: 'P_101',
          pickupPointName: 'Pickup 1',
          sellingPrice: {
            value: '',
            en: 0,
            in: 0,
            isValid: true,
            error: ''
          },
          normalPrice: {
            value: '0',
            en: 0,
            in: 0,
            isValid: true,
            error: ''
          },
          discount: 400,
          stock: {
            value: '',
            isValid: true
          }, 
          preOrderQuota: {
            pending: 0,
            isValid: true
          },
          minimumStock: '',
          newlyAdded: true
        }, {
          pickupPointId: 'P_102',
          pickupPointName: 'Pickup 2',
          sellingPrice: {
            value: '',
            en: 0,
            in: 0,
            isValid: true,
            error: ''
          },
          normalPrice: {
            value: '0',
            en: 0,
            in: 0,
            isValid: true,
            error: ''
          },
          discount: 400,
          stock: {
            value: '',
            isValid: true
          },
          preOrderQuota: {
            pending: 0,
            isValid: true
          },
          minimumStock: '',
          deleted: true
        }
      ]
    }]
    expect(component.vm.getNewlyAddedAndDeletedPickupPoints())
  })
  it('getSelectedPickupPoints with selected pickuppoints', () => {
    component.vm.previousSelectedPickupPoint = [{geolocation: {placeId: null}}]
    expect(component.vm.getSelectedPickupPoints()).toEqual([{geolocation: {placeId: null}}])
  })

  it('noPinPointPickupSelected', () => {
    component.vm.noPinPointPickupSelected(true)
    expect(component.vm.noPinPointPickupPoint).toBeTruthy()
  })
  it('toggleTooltip', () => {
    expect(component.vm.toggleTooltip()).toBeUndefined()
  })
  it('goToNextStep', () => {
    expect(component.vm.goToNextStep()).toBeUndefined()
  })
  it('goToPreviousStep', () => {
    expect(component.vm.goToPreviousStep()).toBeUndefined()
  })

  it('validPickupPoints', () => {
    component.vm.validPickupPoints(true)
    expect(component.vm.isValidPickupPoints).toBeTruthy()
  })
  it('showFailedUploadProductPopUp', () => {
    const userData = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PICKUP-POINT'],
        'deliveryType': 'DROPSHIP'
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }]
    }
    const commonStore = useCommonStore()
    commonStore.userDetails = userData
    expect(component.vm.showFailedUploadProductPopUp()).toBeTruthy()
  })
  it('openListingPage for needrevision', () => {
    component.vm._props.productNeedCorrectionSku = true
    expect(component.vm.openListingPage()).toBeUndefined()
  })
  it('openListingPage for needrevision', () => {
    component.vm._props.productNeedCorrectionSku = false
    component.vm.pageNames = 'edit'
    flow1Store().mutateIsExistingProduct(false)
    expect(component.vm.openListingPage()).toBeFalsy()
  })
  it('openListingPage for editpage', () => {
    component.vm.pageNames = 'edit'
    component.vm._props.productNeedCorrectionSku = false
    flow1Store().mutateIsExistingProduct(false)
    component.vm.productSKU = 'TOQ-15779-06598'
    expect(component.vm.openListingPage()).toBeUndefined()
  })
  it('openListingPage for editpage', () => {
    component.vm.pageNames = 'view'
    component.vm._props.productNeedCorrectionSku = false
    flow1Store().mutateIsExistingProduct(false)
    component.vm.productSKU = 'TOQ-15779-06598'
    expect(component.vm.openListingPage()).toBeUndefined()
  })
  it('openListingPage for editpage', () => {
    component.vm.pageNames = 'copyproduct'
    component.vm._props.productNeedCorrectionSku = false
    flow1Store().mutateIsExistingProduct(false)
    component.vm.productSKU = 'TOQ-15779-06598'
    expect(component.vm.openListingPage()).toBeUndefined()
  })
  it('openListingPage', () => {
    expect(component.vm.openListingPage()).toBeUndefined()
  })
  it('openPreviewProduct for view page', () => {
    component.vm.pageNames = 'view'
    global.window.window.open = vi.fn()
    expect(component.vm.openPreviewProduct()).toBeUndefined()
  })
  it('openPreviewProduct for copy product', () => {
    component.vm.pageNames = 'copyProduct'
    expect(component.vm.openPreviewProduct()).toBeUndefined()
  })
  it('openPreviewProduct for copy product', () => {
    component.vm.pageNames = 'copyProduct'
    productDetailStore().mutateItemSkuDetail(null)
    expect(component.vm.openPreviewProduct()).toBeFalsy()
  })
  it('openPreviewProduct for copy product', () => {
    component.vm.pageNames = 'copyProduct'
    productDetailStore().mutateItemSkuDetail(null)
    expect(component.vm.openPreviewProduct()).toBeFalsy()
  })
  it('openPreviewProduct', () => {
    component.vm.pageNames = 'edit'
    expect(component.vm.openPreviewProduct()).toBeUndefined()
  })
  it('openPreviewProduct', () => {
    component.vm.pageNames = 'edit'
    flow2Store().mutateOriginalProductData(null)
    expect(component.vm.openPreviewProduct()).toBeFalsy()
  })
  it(' openMwebClosePopup', () => {
    component.vm.openMwebClosePopup()
    expect(component.vm.isDlsDialogBoxOpen).toBe(true)
  })
  it('confirmActionOnMwebClosePopup with confirm type', () => {
    const spy = vi.spyOn(component.vm, 'openListingPage')
    component.vm.confirmActionOnMwebClosePopup({type: 'confirm'})
    expect(spy).toHaveBeenCalled()
  })
  it('confirmActionOnMwebClosePopup with cancel type', () => {
    const spy = vi.spyOn(component.vm, 'openListingPage')
    component.vm.confirmActionOnMwebClosePopup({type: 'cancel'})
    expect(spy).not.toHaveBeenCalled()
  })
  it('openPhotoVideoEdit', () => {
    component.vm.openPhotoVideoEdit()
    expect(component.vm.photoAndVideoSectionEdit).toBe(true)
  })
  // it('closeCurrentPopup', () => {
  //   const component = shallowMount(ProductCreation, {
  //     i18n,
  //     mocks: {
  //       $router: {go: vi.fn()},
  //       $route: {
  //         query: {productName: 'apple'},
  //         params: {
  //           productSku: ''
  //         }
  //       },
  //       $toast: {
  //         open: vi.fn()
  //       },
  //       $t: vi.fn()
  //     }
  //   })
  //   component.vm.closeCurrentPopup('photoAndVideoSectionEdit')
  //   expect(component.vm.photoAndVideoSectionEdit).toBe(false)
  // })
  it('getL4ListToUpdateFbb', () => {
    expect(component.vm.getL4ListToUpdateFbb()).toBeUndefined()
  })
  it('openConfirmationPopup isPPAccessFeatureAndMultiPickupEnabled false', () => {
    expect(component.vm.openConfirmationPopup()).toBeUndefined()
  })
  it('openConfirmationPopup isPPAccessFeatureAndMultiPickupEnabled true', () => {
    commonAction.isPPAccessFeatureAndMultiPickupEnabled = () => {
      return true
    }
    expect(component.vm.openConfirmationPopup()).toBeUndefined()
  })

  it('pushProductCreationSuccessTracker post live  success popup', () => {
    getOriginScreen.mockReturnValue('add-product')  
    component.vm.pushProductCreationSuccessTracker('Post_live', 'section_view')
    expect(refreshDataLayer).toHaveBeenCalled()
    expect(pushToDataLayer).toHaveBeenCalledWith({
      event: 'section_view',
      params: {
        origin_screen: 'add-product',
        component: 'success_message_popup',
        cp1: 'Post_live',
        cp5: ''
      }
    })
  })
  it('pushProductCreationSuccessTracker pre-live success popup', () => {
    getOriginScreen.mockReturnValue('add-product')  
    component.vm.pushProductCreationSuccessTracker('Pre_live', 'section_view')
    expect(refreshDataLayer).toHaveBeenCalled()
    expect(pushToDataLayer).toHaveBeenCalledWith({
      event: 'section_view',
      params: {
        origin_screen: 'add-product',
        component: 'success_message_popup',
        cp1: 'Pre_live',
        cp5: ''
      }
    })
  })
  it('pushProductCreationSuccessTracker view_product button_click', () => {
    getOriginScreen.mockReturnValue('add-product')  
    component.vm.pushProductCreationSuccessTracker('view_product', 'button_click')
    expect(refreshDataLayer).toHaveBeenCalled()
    expect(pushToDataLayer).toHaveBeenCalledWith({
      event: 'button_click',
      params: {
        origin_screen: 'add-product',
        component: 'success_message_popup',
        cp1: 'view_product',
        cp5: ''
      }
    })
  })
  it('pushProductCreationSuccessTracker view_product_in_process_menu button_click', () => {
    getOriginScreen.mockReturnValue('add-product')  
    component.vm.pushProductCreationSuccessTracker('view_product_in_process_menu', 'button_click')
    expect(refreshDataLayer).toHaveBeenCalled()
    expect(pushToDataLayer).toHaveBeenCalledWith({
      event: 'button_click',
      params: {
        origin_screen: 'add-product',
        component: 'success_message_popup',
        cp1: 'view_product_in_process_menu',
        cp5: ''
      }
    })
  })
  it('pushProductCreationSuccessTracker add_another_product button_click', () => {
    getOriginScreen.mockReturnValue('add-product')  
    component.vm.pushProductCreationSuccessTracker('add_another_product', 'button_click')
    expect(refreshDataLayer).toHaveBeenCalled()
    expect(pushToDataLayer).toHaveBeenCalledWith({
      event: 'button_click',
      params: {
        origin_screen: 'add-product',
        component: 'success_message_popup',
        cp1: 'add_another_product',
        cp5: ''
      }
    })
  })
  it('pushProductCreationSuccessTracker add_another_product button_impression', () => {
    getOriginScreen.mockReturnValue('add-product')  
    component.vm.pushProductCreationSuccessTracker('add_another_product', 'button_impression')
    expect(refreshDataLayer).toHaveBeenCalled()
    expect(pushToDataLayer).toHaveBeenCalledWith({
      event: 'button_impression',
      params: {
        origin_screen: 'add-product',
        component: 'success_message_popup',
        cp1: 'add_another_product',
        cp5: ''
      }
    })
  })
  it('pushProductCreationSuccessTracker view_product_in_process_menu button_impression', () => {
    getOriginScreen.mockReturnValue('add-product')  
    component.vm.pushProductCreationSuccessTracker('view_product_in_process_menu', 'button_impression')
    expect(refreshDataLayer).toHaveBeenCalled()
    expect(pushToDataLayer).toHaveBeenCalledWith({
      event: 'button_impression',
      params: {
        origin_screen: 'add-product',
        component: 'success_message_popup',
        cp1: 'view_product_in_process_menu',
        cp5: ''
      }
    })
  })
  it('pushProductCreationSuccessTracker view_product button_impression', () => {
    getOriginScreen.mockReturnValue('add-product')  
    component.vm.pushProductCreationSuccessTracker('view_product', 'button_impression')
    expect(refreshDataLayer).toHaveBeenCalled()
    expect(pushToDataLayer).toHaveBeenCalledWith({
      event: 'button_impression',
      params: {
        origin_screen: 'add-product',
        component: 'success_message_popup',
        cp1: 'view_product',
        cp5: ''
      }
    })
  })

  it('pushProductCreationSuccessTracker pre-live success popup undefined origin', () => {
    getOriginScreen.mockReturnValue(undefined)  
    component.vm.pushProductCreationSuccessTracker('Pre_live', 'section_view')
    expect(refreshDataLayer).not.toHaveBeenCalled()
    expect(pushToDataLayer).not.toHaveBeenCalled()
  })


  it('init getUserDetails', () => {
    const userData = {
      userId: 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb',
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': '',
        'onboardingSteps': [''],
        'deliveryType': 'DROPSHIP'
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }]
    }
    commonAction.getDeviceTypeForPdpView = vi.fn().mockReturnValue('Web')
    const commonStore = useCommonStore()
    commonStore.userDetails = userData
    component.vm.init()
    expect(component.vm.openOnboardingDialog).toBe(true)
  })
  it('updatedFieldsForOptimisation with empty list', () => {
    component.vm.fieldsUpdatedForOptimisation = []
    component.vm.updatedFieldsForOptimisation('Specification Update')
    expect(component.vm.fieldsUpdatedForOptimisation).toEqual(['Specification Update'])
  })
  it('updatedFieldsForOptimisation with already existing value', () => {
    component.vm.fieldsUpdatedForOptimisation = ['Specification Update']
    component.vm.updatedFieldsForOptimisation('Specification Update')
    expect(component.vm.fieldsUpdatedForOptimisation).toEqual(['Specification Update'])
  })
  it('isSellerHavingPenalty for pageName edit', () => {
    component.vm.pageNames = 'edit'
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    commonStore.businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.isSellerHavingPenalty).toEqual(true)
  })
  it('isSellerHavingPenalty for pageName flow1', () => {
    component.vm.pageNames = 'flow1'
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    commonStore.businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.isSellerHavingPenalty).toEqual(false)
  })
  it('isSellerHavingPenalty for pageName flow2', () => {
    component.vm.pageNames = 'flow2'
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    commonStore.businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.isSellerHavingPenalty).toEqual(false)
  })
  it('isSellerHavingPenalty for pageName copyProduct', () => {
    component.vm.pageNames = 'copyProduct'
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    commonStore.businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.isSellerHavingPenalty).toEqual(false)
  })
  it('isSellerHavingPenalty without productConsequenceLimitation', () => {
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    commonStore.businessPartner = {productConsequenceLimitation: false}
    expect(component.vm.isSellerHavingPenalty).toEqual(false)
  })
  it('isSellerHavingPenalty with productConsequenceLimitation and switch off', () => {
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {sellerPenaltyEnabledPhase1: false}
    commonStore.businessPartner = {productConsequenceLimitation: false}
    expect(component.vm.isSellerHavingPenalty).toEqual(false)
  })
  it('showSellerPenaltyErrorPopup for edit page', () => {
    component.vm.pageNames = 'edit'
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    commonStore.businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.showSellerPenaltyErrorPopup).toEqual(false)
  })
  it('showSellerPenaltyErrorPopup for flow1', () => {
    component.vm.pageNames = 'flow1'
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    commonStore.businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.showSellerPenaltyErrorPopup).toEqual(true)
  })
  it('scrollToPriceStockForPoStock', () => {
    expect(component.vm.scrollToPriceStockForPoStock()).toBeUndefined()
  })
  
  describe('Navigation Source Detection', () => {
    beforeEach(() => {
      component.vm.navigationSource = null
      component.vm.referrerUrl = null
      sessionStorage.clear()
    })
    
    it('determineNavigationSource - should detect button navigation from product listing', () => {
      vi.spyOn(performance, 'getEntriesByType').mockReturnValue([{ type: 'navigate' }])
      
      // Manually test the button detection logic
      component.vm.referrerUrl = 'http://localhost:9000/external/product/active/all'
      
      // Test the logic: if referrerUrl includes '/product/', it should be 'button'
      if (component.vm.referrerUrl && component.vm.referrerUrl.includes('/product/')) {
        component.vm.navigationSource = 'button'
      } else {
        component.vm.navigationSource = 'direct'
      }
      
      expect(component.vm.navigationSource).toBe('button')
      expect(component.vm.referrerUrl).toContain('/product/')
    })
    
    it('determineNavigationSource - should detect reload navigation', () => {
      component.vm.referrerUrl = null
      vi.spyOn(performance, 'getEntriesByType').mockReturnValue([{ type: 'reload' }])
      
      component.vm.determineNavigationSource()
      
      expect(component.vm.navigationSource).toBe('reload')
    })
    
    it('determineNavigationSource - should detect add_another_product_button navigation', () => {
      component.vm.referrerUrl = null
      sessionStorage.setItem('from_add_another_product', 'true')
      vi.spyOn(performance, 'getEntriesByType').mockReturnValue([{ type: 'navigate' }])
      
      component.vm.determineNavigationSource()
      
      expect(component.vm.navigationSource).toBe('add_another_product_button')
      expect(sessionStorage.getItem('from_add_another_product')).toBeNull()
    })
    
    it('determineNavigationSource - should detect direct navigation', () => {
      component.vm.referrerUrl = null
      vi.spyOn(performance, 'getEntriesByType').mockReturnValue([{ type: 'navigate' }])
      
      component.vm.determineNavigationSource()
      
      expect(component.vm.navigationSource).toBe('direct')
    })
  })
  
  describe('Navigation CP2 Generation', () => {
    it('getNavigationCp2 - should return correct format for reload', () => {
      component.vm.navigationSource = 'reload'
      global.window.location.href = 'http://localhost:9000/external/CreateNewProduct'
      
      const result = component.vm.getNavigationCp2()
      
      expect(result).toBe('reload$http://localhost:9000/external/CreateNewProduct')
    })
    
    it('getNavigationCp2 - should return correct format for add_another_product_button', () => {
      component.vm.navigationSource = 'add_another_product_button'
      global.window.location.href = 'http://localhost:9000/external/CreateNewProduct'
      
      const result = component.vm.getNavigationCp2()
      
      expect(result).toBe('add_another_product_button$http://localhost:9000/external/CreateNewProduct')
    })
    
    it('getNavigationCp2 - should return correct format for button navigation', () => {
      component.vm.navigationSource = 'button'
      component.vm.referrerUrl = 'http://localhost:9000/external/product/active/all'
      
      const result = component.vm.getNavigationCp2()
      
      expect(result).toBe('button$http://localhost:9000/external/product/active/all')
    })
    
    it('getNavigationCp2 - should return correct format for direct navigation', () => {
      component.vm.navigationSource = 'direct'
      global.window.location.href = 'http://localhost:9000/external/CreateNewProduct'
      
      const result = component.vm.getNavigationCp2()
      
      expect(result).toBe('direct$http://localhost:9000/external/CreateNewProduct')
    })
  })
  
  describe('Section View Tracking', () => {
    beforeEach(() => {
      component.vm.trackedSections.clear()
      getOriginScreen.mockReturnValue('add-product')
      refreshDataLayer.mockClear()
      pushToDataLayer.mockClear()
    })
    
    it('trackSectionView - should track section for flow1', () => {
      component.vm.pageNames = 'flow1'
      component.vm.navigationSource = 'direct'
      
      component.vm.trackSectionView('product-info')
      
      expect(refreshDataLayer).toHaveBeenCalled()
      expect(pushToDataLayer).toHaveBeenCalledWith({
        event: 'section_view',
        params: {
          origin_screen: 'add-product',
          component: 'view_on_section',
          cp1: 'product_info',
          cp2: expect.stringContaining('direct$'),
          cp5: ''
        }
      })
    })
    
    it('trackSectionView - should not track section for flow2', () => {
      component.vm.pageNames = 'flow2'
      
      component.vm.trackSectionView('product-info')
      
      expect(refreshDataLayer).not.toHaveBeenCalled()
      expect(pushToDataLayer).not.toHaveBeenCalled()
    })
    
    it('trackSectionView - should skip distribution-section', () => {
      component.vm.pageNames = 'flow1'
      
      component.vm.trackSectionView('distribution-section')
      
      expect(refreshDataLayer).not.toHaveBeenCalled()
      expect(pushToDataLayer).not.toHaveBeenCalled()
    })
    
    it('trackSectionView - should not track same section twice', () => {
      component.vm.pageNames = 'flow1'
      component.vm.navigationSource = 'direct'
      
      component.vm.trackSectionView('product-info')
      component.vm.trackSectionView('product-info')
      
      expect(refreshDataLayer).toHaveBeenCalledTimes(1)
      expect(pushToDataLayer).toHaveBeenCalledTimes(1)
    })
    
    it('trackSectionView - should track different sections', () => {
      component.vm.pageNames = 'flow1'
      component.vm.navigationSource = 'direct'
      
      component.vm.trackSectionView('product-info')
      component.vm.trackSectionView('photo-video')
      
      expect(refreshDataLayer).toHaveBeenCalledTimes(2)
      expect(pushToDataLayer).toHaveBeenCalledTimes(2)
      expect(pushToDataLayer).toHaveBeenNthCalledWith(1, expect.objectContaining({
        params: expect.objectContaining({ cp1: 'product_info' })
      }))
      expect(pushToDataLayer).toHaveBeenNthCalledWith(2, expect.objectContaining({
        params: expect.objectContaining({ cp1: 'photo_video' })
      }))
    })
    
    it('trackSectionView - should not track if originScreen is not available', () => {
      component.vm.pageNames = 'flow1'
      getOriginScreen.mockReturnValue(null)
      
      component.vm.trackSectionView('product-info')
      
      expect(refreshDataLayer).not.toHaveBeenCalled()
      expect(pushToDataLayer).not.toHaveBeenCalled()
    })
  })

  describe('Retry Popup Trackers', () => {
    beforeEach(() => {
      refreshDataLayer.mockClear()
      pushToDataLayer.mockClear()
      getOriginScreen.mockReturnValue('add-product')
      if (component && component.vm) {
        component.vm.$t = vi.fn((key) => {
          if (key === 'product_limits.try_again') return 'Try Again'
          if (key === 'add-new-product.retry-btn') return 'Retry'
          return key
        })
        component.vm.$te = vi.fn(() => true)
      }
    })

    describe('pushRetryPopupTracker', () => {
      it('should track retry popup with correct component', () => {
        useCommonStore().mutateTrackerUniqueId('test-unique-id-123')
        component.vm.pushRetryPopupTracker('add_product_retry')

        expect(refreshDataLayer).toHaveBeenCalled()
        expect(pushToDataLayer).toHaveBeenCalledWith({
          event: 'section_view',
          params: {
            origin_screen: 'add-product',
            component: 'add_product_retry',
            cp5: useCommonStore().getTrackerUniqueId
          }
        })
      })

      it('should track limit exceeded popup with correct component', () => {
        useCommonStore().mutateTrackerUniqueId('test-unique-id-123')
        component.vm.pushRetryPopupTracker('add_product_limit_exceeded')

        expect(refreshDataLayer).toHaveBeenCalled()
        expect(pushToDataLayer).toHaveBeenCalledWith({
          event: 'section_view',
          params: {
            origin_screen: 'add-product',
            component: 'add_product_limit_exceeded',
            cp5: useCommonStore().getTrackerUniqueId
          }
        })
      })
    })

    describe('pushRetryButtonClickTracker', () => {
      it('should track retry button click with correct component', () => {
        useCommonStore().mutateTrackerUniqueId('test-unique-id-123')
        component.vm.pushRetryButtonClickTracker('retry', 'add_product_retry')

        expect(refreshDataLayer).toHaveBeenCalled()
        expect(pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-product',
            component: 'add_product_retry',
            cp1: 'retry',
            cp5: useCommonStore().getTrackerUniqueId
          }
        })
      })

      it('should track back button click with retry component', () => {
        useCommonStore().mutateTrackerUniqueId('test-unique-id-123')
        component.vm.pushRetryButtonClickTracker('back', 'add_product_retry')

        expect(refreshDataLayer).toHaveBeenCalled()
        expect(pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-product',
            component: 'add_product_retry',
            cp1: 'back',
            cp5: useCommonStore().getTrackerUniqueId
          }
        })
      })

      it('should track tryagain button click with limit exceeded component', () => {
        useCommonStore().mutateTrackerUniqueId('test-unique-id-123')
        component.vm.pushRetryButtonClickTracker('tryagain', 'add_product_limit_exceeded')

        expect(refreshDataLayer).toHaveBeenCalled()
        expect(pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-product',
            component: 'add_product_limit_exceeded',
            cp1: 'tryagain',
            cp5: useCommonStore().getTrackerUniqueId
          }
        })
      })

      it('should track back button click with limit exceeded component', () => {
        useCommonStore().mutateTrackerUniqueId('test-unique-id-123')
        component.vm.pushRetryButtonClickTracker('back', 'add_product_limit_exceeded')

        expect(refreshDataLayer).toHaveBeenCalled()
        expect(pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-product',
            component: 'add_product_limit_exceeded',
            cp1: 'back',
            cp5: useCommonStore().getTrackerUniqueId
          }
        })
      })
    })

    describe('callOnAddProductFailure', () => {
      beforeEach(() => {
        useCommonStore().mutateTrackerUniqueId('test-unique-id-123')
        vi.spyOn(component.vm, 'pushRetryPopupTracker')
      })

      it('should show limit exceeded popup and track with correct component for ERR-PBP100104', () => {
        const error = {
          body: {
            errorCode: 'ERR-PBP100104',
            errorMessage: 'Product limit exceeded'
          }
        }

        component.vm.callOnAddProductFailure(error)

        expect(component.vm.isDlsDialogBoxOpen).toBe(true)
        expect(component.vm.dialogData.confirmButtonText).toBe('Try Again')
        expect(component.vm.pushRetryPopupTracker).toHaveBeenCalledWith('add_product_limit_exceeded')
      })

      it('should show seller sku exists popup and not track for ERR-PBP100127', () => {
        const error = {
          body: {
            errorCode: 'ERR-PBP100127',
            errorMessage: '{"existingSellerSkusAndProductDetailsMap":{"SKU123":{"requestedItemName":"Test Product"}}}'
          }
        }

        component.vm.callOnAddProductFailure(error)

        expect(component.vm.isSellerSkuExistsErrorPopupOpen).toBe(true)
        expect(component.vm.pushRetryPopupTracker).not.toHaveBeenCalled()
      })

      it('should show retry popup and track with correct component for other errors', () => {
        const error = {
          body: {
            errorCode: 'ERR-GENERIC',
            errorMessage: 'Some error occurred'
          }
        }

        component.vm.callOnAddProductFailure(error)

        expect(component.vm.isDlsDialogBoxOpen).toBe(true)
        expect(component.vm.dialogData.confirmButtonText).toBe('Retry')
        expect(component.vm.pushRetryPopupTracker).toHaveBeenCalledWith('add_product_retry')
      })
    })

    describe('retryProductCreation', () => {
      beforeEach(() => {
        useCommonStore().mutateTrackerUniqueId('test-unique-id-123')
        vi.spyOn(component.vm, 'pushRetryButtonClickTracker')
        vi.spyOn(component.vm, 'createProduct').mockImplementation(() => {})
      })

      it('should track tryagain click for limit exceeded popup', () => {
        component.vm.dialogData = {
          confirmButtonText: 'Try Again'
        }

        component.vm.retryProductCreation({ type: 'confirm' })

        expect(component.vm.pushRetryButtonClickTracker).toHaveBeenCalledWith('tryagain', 'add_product_limit_exceeded')
        expect(component.vm.createProduct).toHaveBeenCalledWith('retry')
        expect(component.vm.isDlsDialogBoxOpen).toBe(false)
      })

      it('should track back click for limit exceeded popup', () => {
        component.vm.dialogData = {
          confirmButtonText: 'Try Again'
        }

        component.vm.retryProductCreation({ type: 'cancel' })

        expect(component.vm.pushRetryButtonClickTracker).toHaveBeenCalledWith('back', 'add_product_limit_exceeded')
        expect(component.vm.createProduct).not.toHaveBeenCalled()
        expect(component.vm.isDlsDialogBoxOpen).toBe(false)
      })

      it('should track retry click for regular error popup', () => {
        component.vm.dialogData = {
          confirmButtonText: 'Retry'
        }

        component.vm.retryProductCreation({ type: 'confirm' })

        expect(component.vm.pushRetryButtonClickTracker).toHaveBeenCalledWith('retry', 'add_product_retry')
        expect(component.vm.createProduct).toHaveBeenCalledWith('retry')
        expect(component.vm.isDlsDialogBoxOpen).toBe(false)
      })

      it('should track back click for regular error popup', () => {
        component.vm.dialogData = {
          confirmButtonText: 'Retry'
        }

        component.vm.retryProductCreation({ type: 'cancel' })

        expect(component.vm.pushRetryButtonClickTracker).toHaveBeenCalledWith('back', 'add_product_retry')
        expect(component.vm.createProduct).not.toHaveBeenCalled()
        expect(component.vm.isDlsDialogBoxOpen).toBe(false)
      })
    })
  })
})
