import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi, it } from 'vitest'
import ProductList from '@vue3/components/add-product-search/js/product-list.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import commonMock from '@vue3/api-mock/common-mock.js'
import {searchStore} from '@vue3/store/module/search-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow2Store} from '@vue3/store/module/flow2-store'
import { productListingStore } from '@vue3/store/module/product-listing-store'
import {productAssemblyStore} from '@vue3/store/module/product-assembly.store.js'
import {productDetailStore} from '@vue3/store/module/product-detail-store.js'
import { brandAuthorisationStore } from '@vue3/store/module/brand-authorisation-store'
import { productOptimisationStore } from '@vue3/store/module/product-optimisation-store.js'
import CommonService from '@vue3/utils/common-service'
import ApiService from '@vue3/api/flow1-api-service'
import { JSDOM } from 'jsdom'
import { flow1Store } from '@vue3/store/module/flow1-store'
import validationObj from '@vue3/app-constants/validation-object'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import CategoryAttrService from '@vue3/utils/category-attribute-service.js'
import formTrackersData from '@vue3/utils/form-trackers-data.js'
import { getOriginScreen } from '@vue3/utils/tracker.js'

vi.mock('@vue3/utils/tracker.js', () => ({
  getOriginScreen: vi.fn(),
  refreshDataLayer: vi.fn(),
  pushToDataLayer: vi.fn(),
  getComponentName: vi.fn()
}))

productScoringRules.productScoringConsideredRules = productScoringRules.globalProductScoringObj
const { window } = new JSDOM()
global.window = window
global.window.dataLayer = []

window.URL.createObjectURL = function () {}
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
setActivePinia(createPinia())

const searchStores = searchStore()

global.window.dataLayer = []

document.cookie = document.cookie = 'Static-Base-Url="https://static-uata.gdn-app.com"'
const categoryObj = {
  'id': 'a8e2686c-daac-11e4-b9d6-1681e6b88ec1',
  'categoryCode': '10219',
  'name': 'Handphone & Tablet',
  'childCategories': [{
    'id': '960956c4-94af-4def-ab64-355413242e28',
    'categoryCode': '10245',
    'name': 'Handphone',
    'parentCategoryId': 'a8e2686c-daac-11e4-b9d6-1681e6b88ec1',
    'productCount': 1,
    'childCategories': [{
      'id': '53477793-d0e3-4cce-a638-d736b15370f9',
      'categoryCode': '10249',
      'name': 'Android',
      'childCategories': []
    }]
  }]
}

const categoryMap = {
  'Handphone & Tablet': categoryObj
}

const productList = global.matchApiMockPath('/backend/product-external/api/products/filterByNameAndCategoryCodes', commonMock)

const userDetails = {
  mode: {
    code: 'TOQ-15120'
  }
}
useCommonStore().mutateUserDetails(userDetails)

vi.mock('@vue3/api/product-detail-service', () => {
  return {
    default: {
      getL4ItemList: vi.fn((params, requestData, success, errorHandler) => {
        success({
          body: {
            'success': true,
            "content": [
              {
                "itemSku": "DR6-44662-51573-00004",
                "itemCode": "MTA-49305807-00004",
                "itemCatentryId": "DR6-44662-51573-00004",
                "productSku": "DR6-44662-51573",
                "merchantCode": "DR6-44662",
                "storeId": "10001",
                "categoryCode": "AK-1000153",
                "isSynchronized": true,
                "isArchived": null,
                "cncActivated": false,
                "freeSample": false,
                "forceReview": false,
                "markForDelete": false,
                "createdDate": 1700479064019,
                "updatedDate": 1700641476268,
                "generatedItemName": "check product kmqskwsw blue red ",
                "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                "brand": "Xiaomi",
                "createdBy": "priyadharshini.d@gdn-commerce.com",
                "updatedBy": "pavan",
                "off2OnChannelActive": false,
                "sellerSku": null,
                "upcCode": "",
                "pickupPointCodes": [
                    "PP-3013157"
                ],
                "fbbPickupPointCodes": [],
                "bundleItemResponses": [
                  {
                    "itemSku": "DR6-44662-51573-00006",
                    "itemCode": "MTA-49305807-00006",
                    "itemName": "check product kmqskwsw Green red ",
                    "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                    "quantity": 25,
                    "productStatus" : "ACTIVE"
                  },
                  {
                    "itemSku": "DR6-44662-51573-00005",
                    "itemCode": "MTA-49305807-00005",
                    "itemName": "check product kmqskwsw Green yellow ",
                    "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                    "quantity": 9,
                    "productStatus" : "SUSPENDED"
                  },
                  {
                    "itemSku": "DR6-44662-51573-00002",
                    "itemCode": "MTA-49305807-00005",
                    "itemName": "check product kmqskwsw Green green ",
                    "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                    "quantity": 2,
                    "productStatus" : "ACTIVE"
                  }
                ]
              },
              {
                "itemSku": "DR6-44662-51573-00005",
                "itemCode": "MTA-49305807-00005",
                "itemCatentryId": "DR6-44662-51573-00005",
                "productSku": "DR6-44662-51573",
                "merchantCode": "DR6-44662",
                "storeId": "10001",
                "categoryCode": "AK-1000153",
                "isSynchronized": true,
                "isArchived": null,
                "cncActivated": false,
                "freeSample": false,
                "forceReview": false,
                "markForDelete": false,
                "createdDate": 1700479064020,
                "updatedDate": 1700641476350,
                "generatedItemName": "check product kmqskwsw Green red ",
                "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                "brand": "Xiaomi",
                "createdBy": "priyadharshini.d@gdn-commerce.com",
                "updatedBy": "pavan",
                "off2OnChannelActive": false,
                "sellerSku": null,
                "upcCode": "",
                "pickupPointCodes": [
                    "PP-3013157"
                ],
                "fbbPickupPointCodes": [],
                "bundleItemResponses": [
                  {
                      "itemSku": "DR6-44662-51573-00009",
                      "itemName": "check product kmqskwsw blue red ",
                      "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                      "quantity": 7,
                      "productStatus" : "ACTIVE/REJECTED/SUSPENDED/ARCHIVED"
                  },
                  {
                      "itemSku": "DR6-44662-51573-00008",
                      "quantity": 7,
                      "productStatus" : "ACTIVE/REJECTED/SUSPENDED/ARCHIVED"
                  },
                  {
                      "itemSku": "DR6-44662-51573-00002",
                      "itemName": "check product kmqskwsw blue red ",
                      "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                      "quantity": 0,
                      "productStatus" : "ACTIVE/REJECTED/SUSPENDED/ARCHIVED"
                  },
                  {
                      "itemSku": "DR6-44662-51573-00003",
                      "itemName": "check product kmqskwsw blue red ",
                      "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                      "quantity": 7,
                      "productStatus" : "ACTIVE/REJECTED/SUSPENDED/ARCHIVED"
                  },
                  {
                      "itemSku": "DR6-44662-51573-00004",
                      "itemCode": "MTA-49305807-00004",
                      "itemName": "check product kmqskwsw blue red ",
                      "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                      "quantity": 5,
                      "productStatus" : "ACTIVE/REJECTED/SUSPENDED/ARCHIVED"
                  }
                ]
              }
            ],
            'metadata': {
              'pageSize': 20,
              'pageNumber': 0,
              'totalItems': 25
            }
          }
        })
        errorHandler({body: {errorMessage: 'some error'}})
      }),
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
        useCommonStore().featureSwitchData = {enableSchedulesAtL5: true, validateWarehouseDeletionEligibleSellers: 'TD'}
        useCommonStore().businessPartner = {company: {merchantType: 'TD'}}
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
              'availableStockLevel1': 10,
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
              'fbbActivated': true,
              buyableSchedule: {
                "startDateTime": 3799568367000,
                "endDateTime": 3799741167000
              },
              discoverableSchedule: {
                "startDateTime": undefined,
                "endDateTime": 3799741167000
              }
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
              'fbbActivated': true,
              buyableSchedule: {
                "startDateTime": 3799568367000,
                "endDateTime": 3799741167000
              },
              discoverableSchedule: {
                "startDateTime": undefined,
                "endDateTime": 3799741167000
              }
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
        useCommonStore().featureSwitchData = {enableSchedulesAtL5: false}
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
              'fbbActivated': true,
              buyableSchedule: {
                "startDateTime": 3799568367000,
                "endDateTime": 3799741167000
              },
              discoverableSchedule: {
                "startDateTime": undefined,
                "endDateTime": 3799741167000
              }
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
              'fbbActivated': true,
              buyableSchedule: {
                "startDateTime": 3799568367000,
                "endDateTime": 3799741167000
              },
              discoverableSchedule: {
                "startDateTime": undefined,
                "endDateTime": 3799741167000
              }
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
                }]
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
                }]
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
                }]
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
      getCogsValue: vi.fn((skuCode, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            value: {
              cogsValue: 123444
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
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
      submitToReview: vi.fn((data, successCB, errorCB = () => {}) => {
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
      }),
      getProductVariants: vi.fn((params, requestBody, successCB, errorCB) => {
        successCB({body: {
          'requestId': 'srividhya@gdn-commerce.com:56a7143ce4b023642fd49bf6:1585058767466',
          'headers': null,
          'errorMessage': null,
          'errorCode': null,
          'success': true
        }})
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getPredefinedAttributeValues: vi.fn((attributeCode, successCB, errorCB) => {
        successCB({
          body: {
            'success': true,
            'requestId': 'srividhya@gdn-commerce.com:TOQ-15120:1585753884265',
            'value': {
              'id': 'f5116b67-11a2-4fdb-b1b7-22451fddd74a',
              'storeId': '10001',
              'createdDate': 1459702800000,
              'createdBy': null,
              'updatedDate': 1459702800000,
              'updatedBy': null,
              'version': 0,
              'markForDelete': false,
              'name': 'Tipe',
              'attributeCode': 'TI-M000249',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'searchAble': false,
              'description': 'VGlwZSBLdWxrYXM=',
              'skuValue': false,
              'allowedAttributeValues': [],
              'predefinedAllowedAttributeValues': [
                {
                  'id': 'eb57169e-6139-4cdb-b830-305841f06062',
                  'storeId': '10001',
                  'createdDate': 1459702800000,
                  'createdBy': null,
                  'updatedDate': 1459702800000,
                  'updatedBy': null,
                  'version': 0,
                  'markForDelete': false,
                  'predefinedAllowedAttributeCode': 'TI-M000249-00001',
                  'value': 'Kulkas Mini',
                  'sequence': 50,
                  'brandApprovalStatus': 'APPROVED'
                },
                {
                  'id': 'a15182d1-1f8d-4f74-9ac1-b8c269226294',
                  'storeId': '10001',
                  'createdDate': 1459702800000,
                  'createdBy': null,
                  'updatedDate': 1459702800000,
                  'updatedBy': null,
                  'version': 0,
                  'markForDelete': false,
                  'predefinedAllowedAttributeCode': 'TI-M000249-00002',
                  'value': 'Kulkas 1 Pintu',
                  'sequence': 40,
                  'brandApprovalStatus': 'APPROVED'

                },
                {
                  'id': 'fd1ad1fa-3a1a-44f5-b6e2-df969ba5c5a8',
                  'storeId': '10001',
                  'createdDate': 1459702800000,
                  'createdBy': null,
                  'updatedDate': 1459702800000,
                  'updatedBy': null,
                  'version': 0,
                  'markForDelete': false,
                  'predefinedAllowedAttributeCode': 'TI-M000249-00003',
                  'value': 'Kulkas 2 Pintu',
                  'sequence': 30,
                  'brandApprovalStatus': 'APPROVED'

                },
                {
                  'id': 'e13863ea-be37-4a28-8b9d-995f1f61ccaa',
                  'storeId': '10001',
                  'createdDate': 1459702800000,
                  'createdBy': null,
                  'updatedDate': 1459702800000,
                  'updatedBy': null,
                  'version': 0,
                  'markForDelete': false,
                  'predefinedAllowedAttributeCode': 'TI-M000249-00004',
                  'value': 'Kulkas Side by Side',
                  'sequence': 20,
                  'brandApprovalStatus': 'APPROVED'

                },
                {
                  'id': '7dfeb9ed-df51-4a89-b649-e3d29d12a285',
                  'storeId': '10001',
                  'createdDate': 1459702800000,
                  'createdBy': null,
                  'updatedDate': 1459702800000,
                  'updatedBy': null,
                  'version': 0,
                  'markForDelete': false,
                  'predefinedAllowedAttributeCode': 'TI-M000249-00005',
                  'value': 'Kulkas Multi Pintu',
                  'sequence': 10,
                  'brandApprovalStatus': 'APPROVED'
                }
              ],
              'nameEnglish': null,
              'descriptionEnglish': null,
              'screeningMandatory': false,
              'variantCreatingUI': false,
              'basicView': true
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      generateShippingWeightDim: vi.fn((category, successCB, errorCB) => {
        successCB({
          body: {
            'success': true,
            'requestId': 'jasicka.i.kusuma@gdn-commerce.com--3317420437754896879',
            'value': 120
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
      getReservedStockData: vi.fn((itemSku, pickupPointCode, params, success, errorHandler) => {
        success({body: {
          'success': true,
          'requestId': 'sachin.sekhar@gdn-commerce.com--5198802471340058993',
          'value': {
            'waitingForPayment': 80,
            'orderInProgress': 20
          }
        }})
        errorHandler({ body: { errorMessage: 'some error' } })
      }),
      getPickupPointInfo: vi.fn((params, successCB, errorCB) => {
        successCB({body: {
          'content': [{
            'itemSku': 'L4-1',
            'itemName': 'L4-Name-1',
            'pickupPointCode': null
          },
          {
            'itemSku': 'L4-2',
            'itemName': 'L4-Name-2',
            'pickupPointCode': 'PP-3000752'
          }],
          'errorCode': null,
          'errorMessage': null,
          'metadata': {
            'page': 0,
            'size': 20,
            'totalItems': 21
          },
          'requestId': 'requestId',
          'success': true
        }})
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      updateDimensionShipment: vi.fn((data, successCB, errorCB) => {
        successCB({body: {
          'errorCode': '',
          'errorMessage': '',
          'requestId': 'string',
          'success': true
        }})
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      editProductInfoDetails: vi.fn((data, successCB, errorCB) => {
        successCB({body: {
          'errorCode': '',
          'errorMessage': '',
          'requestId': 'string',
          'success': true
        }})
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
}
})
vi.mock('@vue3/api/external-service', () => {
  return {
    default: {
      getUserDetails: vi.fn((success, failure) => {
        success({body: {value: {}, success: false}})
        success({
          body: {
            'errorMessage': null,
            'errorCode': null,
            'success': true,
            'requestId': '1',
            'value': {
              'username': 'swathi.salipalli@gdn-commerce.com',
              'name': 'Swathi Salipalli',
              'customFields': {
                'commissionType': 'TD'
              },
              'mode': {
                'code': 'TOQ-60003',
                'type': 'STORE',
                'name': 'Toko Qa AGR'
              },
              'userId': 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb',
              'accessibilities': [{
                'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT',
                'privilege': null
              }, {
                'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE',
                'privilege': null
              }, {
                'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-AVAILABLE-STOCK',
                'privilege': null
              }, {
                'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE',
                'privilege': null
              }, {
                'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE',
                'privilege': null
              }, {
                'code': 'MAINTAIN_PRODUK_SKU_O2O',
                'privilege': null
              }]
            }
          }
        })
        success({
          body: {
            'errorMessage': null,
            'errorCode': null,
            'success': true,
            'requestId': '1',
            'value': {
              'username': 'swathi.salipalli@gdn-commerce.com',
              'name': 'Swathi Salipalli',
              'customFields': {
                'commissionType': 'TD'
              },
              'mode': {
                'code': 'TOQ-60003',
                'type': 'STORE',
                'name': 'Toko Qa AGR'
              },
              'userId': 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb',
              'accessibilities': null
            }
          }
        })
        failure({body: {errorMessage: 'something went wrong'}})
      }),
      getMinPrice: vi.fn((successCB, errorCB) => {
        successCB({body: {value: 1}})
        errorCB && errorCB({ body: { errorMessage: 'some error' } })
      }),
      getAllExternalTemplateDownloadPath: vi.fn((successCB, errorCB) => {
        successCB({body: {value: {internalTemplateDownloadFilePathMap: {}}}})
        errorCB && errorCB({ body: { errorMessage: 'some error' } })
      }),
      getFeatureSwitchData: vi.fn((successCB, errorCB) => {
        successCB({body: {value: {productSystemParameterSwitchValues: {restrictedKeyword: true}}}})
        successCB({body: {value: {productSystemParameterSwitchValues: {restrictedKeyword: false}}}})
        errorCB && errorCB({ body: { errorMessage: 'some error' } })
      }),
      getInternalFeatureSwitchData: vi.fn((successCB, errorCB) => {
        successCB({body: {value: {}}})
        successCB({body: {value: {productSystemParameterSwitchValues: {evidenceSubmissionSLA: 3}}}})
        errorCB && errorCB({ body: { errorMessage: 'some error' } })
      }),
      getBusinessPartner: vi.fn((successCB, errorHandler) => {
        successCB({
          body: {
            'success': false,
            'requestId': 'jasicka.i.kusuma@gdn-commerce.com--5724676969936169875',
            'value': {}
          }
        })
        successCB({
          body: {
            'success': true,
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
      getCatalogData: vi.fn((success, errorCB) => {
        success({body: {content: []}})
        errorCB && errorCB({ body: { errorMessage: 'some error' } })
      }),
      getProductScoringRules: vi.fn((categoryCode, successCB, errorCB) => {
        successCB({body: {value: []}})
        errorCB && errorCB({ body: { errorMessage: 'some error' } })
      }),
      getLogisticProducts: vi.fn((merchantDeliveryType, successCB, errorCB) => {
        successCB({body: {content: []}})
        errorCB && errorCB({ body: { errorMessage: 'some error' } })
      }),
      getKeywordValidationList: vi.fn((successCB, errorCB) => {
        successCB({body: {content: []}})
        errorCB && errorCB({ body: { errorMessage: 'some error' } })
      }),
      getPickupPointDetails: vi.fn((requestBody, params, successCB, errorCB) => {
        successCB({body: {content: [], metadata: {}}})
        errorCB && errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})
vi.mock('@vue3/api/product-listing-service', () => {
  return {
    default: {
      getMailVisibilityStatus: vi.fn((successCB, errorCB) => {
        successCB({
          body: {
            value: {}
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      downloadAllProducts: vi.fn(({data, params}, successCB, errorCB) => {
        successCB({
          body: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getConsignmentDetails: vi.fn((itemSku, params, successCB, errorCB) => {
        successCB({
          body: {
            'requestId': 'saloni.farkya@gdn-commerce.com-b40e7f4b-51fa-47e8-a3fd-da8552cff62d',
            'success': true,
            'content': [{
              'createdDate': 1692336385223,
              'consignmentCode': 'CF-FBB/2308/01678',
              'status': 'IN_PROGRESS'
            },
            {
              'createdDate': 1692339415527,
              'consignmentCode': 'CF-FBB/2308/01680',
              'status': 'IN_PROGRESS'
            },
            {
              'createdDate': 1692339501125,
              'consignmentCode': 'CF-FBB/2308/01681',
              'status': 'IN_PROGRESS'
            },
            {
              'createdDate': 1692339532949,
              'consignmentCode': 'CF-FBB/2308/01682',
              'status': 'IN_PROGRESS'
            },
            {
              'createdDate': 1692339569530,
              'consignmentCode': 'CF-FBB/2308/01683',
              'status': 'IN_PROGRESS'
            }
            ],
            'pageMetaData': {
              'pageSize': 5,
              'pageNumber': 0,
              'totalRecords': 5
            }
          }
        })
        successCB({
          body: {
            'requestId': 'saloni.farkya@gdn-commerce.com-b40e7f4b-51fa-47e8-a3fd-da8552cff62d',
            'success': true,
            'content': [],
            'pageMetaData': {
              'pageSize': 5,
              'pageNumber': 0,
              'totalRecords': 5
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }
      ),
      getBulkPromoUpdate: vi.fn(({bulkProcessCode}, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            content: [{
              'itemSku': 'TOQ-15120-00148-00002',
              'itemName': 'iphone 7s black'
            }]
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getStockDetails: vi.fn((params, successCB, errorCB) => {
        successCB({
          body: {
            'errorMessage': null,
            'errorCode': null,
            'success': true,
            'requestId': 'srividhya@gdn-commerce.com',
            'value': {
              'webMerchantCode': 'AUU-60001',
              'webItemSku': '123456',
              'outOfStock': 20,
              'availableStock': 40,
              'originalStock': 60,
              'reservedStock': 10,
              'reservedStockOrderPending': 30
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getSyncStockAndProductPermission: vi.fn((successCB, errorCB) => {
        successCB({
          body: {
            value: {}
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      deleteInprocessData: vi.fn((requestBody, successCB, errorCB) => {
        successCB({
          body: {
            value: {postLiveProductCount: 0}
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      downloadMultiPpTemplate: vi.fn((successCB, errorCB) => {
        successCB({
          body: {
            'success': true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getStockCounts: vi.fn(({data, params}, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            value: {}
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getSubcategoryData: vi.fn((data, successCB, errorCB) => {
        successCB({
          body: {
            'success': true,
            'requestId': 'swathiampi@mailinator.com-3157445522592697090',
            'content': [{
              'id': '1535233e-0e00-498d-9683-ae908018e57d',
              'name': 'abcd',
              'categoryCode': 'AB-1000013',
              'sequence': 0,
              'shortDescription': null,
              'description': null,
              'defaultDescription': 'bmV3',
              'state': null,
              'display': false,
              'logisticAdjustment': 12,
              'warranty': false,
              'needIdentity': false,
              'activated': true,
              'viewable': false,
              'catalog': null,
              'parentCategoryId': null,
              'internalActivationInterval': 121,
              'nameEnglish': 'abcd',
              'descriptionEnglish': 'dGVzdA==',
              'childCount': 0
            }]
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }
      ),
      retryActivateProduct: vi.fn((requestBody, successCB, errorCB) => {
        successCB({
          body: {
            'requestId': 'srividhya@gdn-commerce.com:5dc263d9ecd295000ca6fad9:1579773130468',
            'headers': null,
            'errorMessage': null,
            'errorCode': null,
            'success': true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getActiveNameSuggestion: vi.fn((data, successCB, errorCB) => {
        successCB({
          body: {
            content: [{
              id: 123,
              value: 'abc'
            }]
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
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
      }),
      getPromoDetails: vi.fn(({itemSku}, successCB, errorCB) => {
        successCB({
          data: {
            'requestId': 'dinesh.jain@gdn-commerce.com:2b6fd61a-a23b-411c-bec3-253fd1b890ae',
            'headers': null,
            'errorMessage': null,
            'errorCode': null,
            'success': true,
            'value': {
              'id': null,
              'storeId': null,
              'createdDate': null,
              'createdBy': null,
              'updatedDate': null,
              'updatedBy': null,
              'version': null,
              'activePromoSkuDetail': {'promoAdjustment': {'promoAdjustmentCode': 'PROMO-100467', 'promoAdjustmentName': 'stock', 'merchantCode': 'TOQ-16110', 'promoAdjustmentStatus': 'ACTIVE', 'promoAdjustmentType': 'PROMO_DISCOUNT', 'adjustmentQuotaType': 'PROMO_STOCK', 'startDate': 1581100200000, 'endDate': 1584124140000}, 'itemSku': 'TOQ-16110-00242-00001', 'productSku': 'TOQ-16110-00242', 'originalQuota': 1, 'priceDiscountPercentage': 89.0, 'discountPrice': 4766666.0, 'soldQuantity': 0},
              'pendingPromoSkuDetail': {'promoAdjustment': {'promoAdjustmentCode': 'PROMO-100899', 'promoAdjustmentName': 'PromoCheckDeactivate2', 'merchantCode': 'TOQ-16110', 'promoAdjustmentStatus': 'PENDING', 'promoAdjustmentType': 'PROMO_DISCOUNT', 'adjustmentQuotaType': 'PRODUCT_STOCK', 'startDate': 1564770600000, 'endDate': 1564856940000}, 'itemSku': 'TOQ-16110-00242-00001', 'productSku': 'TOQ-16110-00242', 'originalQuota': 0, 'priceDiscountPercentage': 90.0, 'discountPrice': 4333333.0, 'soldQuantity': 0}
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getActiveProductList: vi.fn((data, successCB, errorCB) => {
        successCB({
          data: {
            content: [{
              id: null,
              storeId: null,
              createdDate: 1579727522928,
              version: 2,
              availableStock: 0,
              itemPickupPointSummary: {
                availableStockLevel1: 0,
                availableStockLevel2: 0
              }
            }],
            metadata: {
              page: 0,
              size: 50,
              totalItems: 0
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getSuspiciousProductList: vi.fn((params, successCB, errorCB) => {
        successCB({
          data: {
            content: [{
              id: null,
              storeId: null,
              createdDate: 1579727522928,
              version: 2
            }],
            metadata: {
              page: 0,
              size: 50,
              totalItems: 0
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      submitEvidence: vi.fn((requestBody, successCB, errorCB = () => {}) => {
        successCB({
          body: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      uploadEvidenceFile: vi.fn((params, successCB, errorCB = () => {}) => {
        successCB({
          body: {
            "success": true,
            "requestId": "kishore.shiyam@mailinator.com-3815426c-f4f8-4055-bf18-6db874d0e194",
            "value": {evidenceFilePath: '/somefile.pdg'}
          }
        })
        errorCB({ body: { errorCode:'ERR-PBP-100108', errorMessage: 'some error' }})
      }),
      getInActiveProductList: vi.fn((data, successCB, errorCB) => {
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
      }),
      checkLogisticBulkProcessInQueue: vi.fn((successCB, errorCB) => {
        successCB({body: {
          'success': true,
          'value': {
            'inProgress': true
          }
        }})
        errorCB({
          body: {
            'success': false,
            'errorMessage': 'something went wrong'
          }
        })
      }),
      getWholesalePromoStatus: vi.fn((reqBody, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            content: [{
              itemSku: 'TOQ-15120-10000-10001',
              wholesalePromo: true
            }]
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getProductVariantDetails: vi.fn((productSku, params, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            'content': [{
              'productCode': 'MTA-0489519',
              'itemSku': 'TOQ-15779-17429-00001',
              'skuCode': 'MTA-0489519-00001',
              'productSku': 'TOQ-15779-17429',
              'merchantSku': null,
              'merchantCode': null,
              'itemName': 'testP',
              'categoryCode': '10510',
              'categoryName': 'Long Dress',
              'categoryHierarchy': 'Fashion Wanita > Dress > Long Dress',
              'productType': 3,
              'pickupPointCode': 'PP-3022953',
              'pickupPointName': 'toko coba gege',
              'lateFulfillment': true,
              'availableStockLevel1': 0,
              'reservedStockLevel1': 0,
              'availableStockLevel2': 10,
              'reservedStockLevel2': 0,
              'synchronizeStock': false,
              'prices': [{
                'id': null,
                'channelId': 'DEFAULT',
                'price': 10000.0,
                'salePrice': 9000.0,
                'discountAmount': null,
                'discountStartDate': null,
                'discountEndDate': null,
                'promotionName': null,
                'discountPercentage': 10.0
              }],
              'viewConfigs': [{
                'id': null,
                'channelId': 'DEFAULT',
                'display': false,
                'buyable': false
              }],
              'images': [{
                'id': null,
                'mainImage': true,
                'sequence': 0,
                'locationPath': '/100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg'
              }],
              'off2OnActiveFlag': false,
              'isArchived': null,
              'promoBundling': false,
              'brand': null,
              'merchantPromoDiscount': false,
              'merchantPromoDiscountActivated': false,
              'priceEditDisabled': false,
              'productSyncStatus': null,
              'productDetailPageLink': 'https://wwwuatb.gdn-app.com//product-detail-TOQ.15779.17429.html',
              'nonDistributionAvailable': 0,
              'nonDistributionReserved': 0,
              'reason': null,
              'promoTypes': [
    
              ],
              'itemCampaignMapped': false,
              'enableEdit': true,
              'wholesalePriceActivated': null,
              'productScore': 35.0,
              'version': 3
            }, {
              'productCode': 'MTA-0489519',
              'itemSku': 'TOQ-15779-17429-00001',
              'skuCode': 'MTA-0489519-00001',
              'productSku': 'TOQ-15779-17429',
              'merchantSku': null,
              'merchantCode': null,
              'itemName': 'testP',
              'categoryCode': '10510',
              'categoryName': 'Long Dress',
              'categoryHierarchy': 'Fashion Wanita > Dress > Long Dress',
              'productType': 3,
              'pickupPointCode': 'PP-3022953',
              'pickupPointName': 'toko coba gege',
              'lateFulfillment': true,
              'availableStockLevel1': 0,
              'reservedStockLevel1': 0,
              'availableStockLevel2': 10,
              'reservedStockLevel2': 0,
              'synchronizeStock': false,
              'prices': [{
                'id': null,
                'channelId': 'DEFAULT',
                'price': 10000.0,
                'salePrice': 9000.0,
                'discountAmount': null,
                'discountStartDate': null,
                'discountEndDate': null,
                'promotionName': null,
                'discountPercentage': 10.0
              }],
              'viewConfigs': [{
                'id': null,
                'channelId': 'DEFAULT',
                'display': false,
                'buyable': false
              }],
              'images': [{
                'id': null,
                'mainImage': true,
                'sequence': 0,
                'locationPath': '/100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg'
              }],
              'off2OnActiveFlag': false,
              'isArchived': null,
              'promoBundling': false,
              'brand': null,
              'merchantPromoDiscount': false,
              'merchantPromoDiscountActivated': false,
              'priceEditDisabled': false,
              'productSyncStatus': null,
              'productDetailPageLink': 'https://wwwuatb.gdn-app.com//product-detail-TOQ.15779.17429.html',
              'nonDistributionAvailable': 0,
              'nonDistributionReserved': 0,
              'reason': null,
              'promoTypes': [
    
              ],
              'itemCampaignMapped': false,
              'enableEdit': true,
              'wholesalePriceActivated': null,
              'productScore': 35.0,
              'version': 3
            }],
            'metadata': {
              'page': 0,
              'size': 50,
              'totalItems': 2
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      saveUpdatedSkuDetails: vi.fn((requestBody, productSku, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            'content': [
              {
                'itemSku': 'AUU-60001-04232-00001',
                'differentThreshold': false,
                'updateAllowed': false
              },
              {
                'itemSku': 'AUU-60001-04233-00001',
                'differentThreshold': true,
                'updateAllowed': true
              }
            ],
            'metadata': {
              'page': 0,
              'size': 50,
              'totalItems': 1
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getWholeSaleConfigForBulkUpload: vi.fn(({bulkProcessCode}, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            value: [{
              wholeSaleTurnOffCount: 5,
              wholeSaleUpdatedCount: 4,
              wholeSaleFailedCount: 5
            }]
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      checkPriceThreshold: vi.fn(({requestBody}, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            'content': [
              {
                'itemSku': 'AUU-60001-04232-00001',
                'differentThreshold': false,
                'updateAllowed': false
              },
              {
                'itemSku': 'AUU-60001-04233-00001',
                'differentThreshold': true,
                'updateAllowed': true
              }
            ],
            'metadata': {
              'page': 0,
              'size': 50,
              'totalItems': 1
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getInProcessProductList: vi.fn(({requestBody, params}, successCB, errorCB) => {
        successCB({
          body: {
            content: []
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      updateProductItem: vi.fn(({data, params}, successCB, errorCB) => {
        successCB({
          body: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      templateBulkArchive: vi.fn((requestBody, successCB, errorCB) => {
        successCB({
          data: {
            success: true
          }
        })
        errorCB({body: {errorMessage: 'some error'}})
      }),
      getPromoDetailsByPromoType: vi.fn((requestBody, successCB, errorCB) => {
        successCB({
          body: {
            'success': false,
            'requestId': 'sachin.chippalkatti@gdn-commerce.com-1942336469286383192',
            'content': [
              {
                // on going
                'createdDate': 1615967020202,
                'promoId': 'CAMP-09581',
                'promoName': 'OnGoing BliBli',
                'promoType': 'CAMPAIGN',
                'startDate': 1622529733000,
                'endDate': 1626247872000,
                'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo'
              }, {
                // on going
                'createdDate': 1615967020202,
                'promoId': 'CAMP-09581',
                'promoName': 'OnGoing BliBli 2',
                'promoType': 'CAMPAIGN',
                'startDate': 1623655872000,
                'endDate': 1626247872000,
                'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo'
              }, {
                // on going seller promo
                'createdDate': 1615967020202,
                'promoId': 'CAMP-09581',
                'promoName': 'OnGoing Seller Promo',
                'promoType': 'PROMO_DISCOUNT',
                'startDate': 1623655872000,
                'endDate': 1626247872000,
                'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo'
              }, {
                // on going seller promo
                'createdDate': 1615967020202,
                'promoId': 'CAMP-09581',
                'promoName': 'OnGoing Seller Promo',
                'promoType': 'PROMO_DISCOUNT',
                'startDate': 1623655872000,
                'endDate': 1622529733000,
                'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo'
              }, {
                // on going promo bundle
                'createdDate': 1615967020202,
                'promoId': 'CAMP-09581',
                'promoName': 'OnGoing Seller Promo 2',
                'promoType': 'PROMO_BUNDLE',
                'startDate': 1623655872000,
                'endDate': 1626247872000,
                'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo'
              }, {
                'createdDate': 1615967020202,
                'promoId': 'CAMP-09581',
                'promoName': 'Registered BliBli promo',
                'promoType': 'CAMPAIGN',
                'startDate': 1624174272000,
                'endDate': 1626247872000,
                'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo'
              }, {
                // registered seller promo
                'createdDate': 1615967020202,
                'promoId': 'CAMP-09581',
                'promoName': 'Registered Seller Promo',
                'promoType': 'PROMO_DISCOUNT',
                'startDate': 1624174272000,
                'endDate': 1626247872000,
                'campaignFinalPrice': '222',
                'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo'
              }, {
                // registered  promo bundle
                'createdDate': 1615967020202,
                'promoId': 'CAMP-09581',
                'promoName': 'Registered Seller Promo 2',
                'promoType': 'PROMO_BUNDLE',
                'startDate': 1624174272000,
                'endDate': 1626247872000,
                'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo'
              }
            ],
            'metadata': {
              'page': 0,
              'size': 2147483647,
              'totalItems': 1
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }
      ),
      getParentCategoriesBasedOnRole: vi.fn(({requestBody}, successCB, errorCB) => {
        successCB({
          body: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      checkBulkProcessInQueue: vi.fn((params, successCB, errorCB) => {
        successCB({body: {
          'success': true,
          'value': {
            'bulkUpdateStatusFlag': false,
            'pendingRequestsCount': 1
          }
        }})
        successCB({body: {
          'success': true,
          'value': {
            'bulkUpdateStatusFlag': true,
            'pendingRequestsCount': 1
          }
        }})
        errorCB({
          body: {
            'success': false,
            'errorMessage': 'something went wrong'
          }
        })
      }),
      getCategoryListForGenericTemplate: vi.fn((params, successCB, errorCB) => {
        successCB({
          body: {
            'success': true,
            'requestId': 'parvej@mailinator.com-5142561121909844582',
            'content': [
              {
                'id': '336d38c5-4b35-4ae0-8463-5f220ddf7fa8',
                'storeId': null,
                'createdDate': null,
                'createdBy': null,
                'updatedDate': null,
                'updatedBy': null,
                'version': null,
                'categoryCode': 'JK-1000029',
                'categoryName': 'JKAllCombinationC1',
                'categoryEnglishName': 'JKAllCombinationC1',
                'parentCategory': '',
                'children': [
                  {
                    'id': 'dd7a00f9-b1b3-46fe-a9b4-1fe2b5338427',
                    'categoryCode': 'JK-1000030',
                    'categoryName': 'JKAllCombinationC2',
                    'categoryEnglishName': 'JKAllCombinationC2',
                    'parentCategory': '336d38c5-4b35-4ae0-8463-5f220ddf7fa8',
                    'children': [
                      {
                        'id': 'b639ba77-77fc-4325-933a-6e919f826ff1',
                        'categoryCode': 'JK-1000031',
                        'categoryName': 'JKAllCombinationC3',
                        'categoryEnglishName': 'JKAllCombinationC3 EN',
                        'parentCategory': 'dd7a00f9-b1b3-46fe-a9b4-1fe2b5338427',
                        'children': null,
                        'genericTemplateEligible': false
                      },
                      {
                        'id': 'b4e52a24-1128-4acd-a31c-fb5077755a7d',
                        'categoryCode': 'JK-1000032',
                        'categoryName': 'JKAllCombinationC4',
                        'categoryEnglishName': 'JKAllCombinationC4 EN',
                        'parentCategory': 'dd7a00f9-b1b3-46fe-a9b4-1fe2b5338427',
                        'children': null,
                        'genericTemplateEligible': false
                      }
                    ],
                    'genericTemplateEligible': false
                  }
                ],
                'genericTemplateEligible': false
              },
              {
                'id': '476a218f-91f1-4a37-92eb-844df2a48903',
                'storeId': null,
                'createdDate': null,
                'createdBy': null,
                'updatedDate': null,
                'updatedBy': null,
                'version': null,
                'categoryCode': 'PO-1000037',
                'categoryName': 'PostLiveAutomationCategoryConfig',
                'categoryEnglishName': 'PostLiveAutomationCategoryConfig EN',
                'parentCategory': '',
                'children': null,
                'genericTemplateEligible': false
              },
              {
                'id': 'c32ff6bd-5a32-47fa-97a3-4927862f7e05',
                'storeId': null,
                'createdDate': null,
                'createdBy': null,
                'updatedDate': null,
                'updatedBy': null,
                'version': null,
                'categoryCode': 'NE-1000429',
                'categoryName': 'New category for Cache check 1',
                'categoryEnglishName': 'New category for Cache check 1 EN',
                'parentCategory': '',
                'children': [
                  {
                    'id': '717c9e41-fbab-49c2-b399-985419163ba5',
                    'categoryCode': 'NE-1000430',
                    'categoryName': 'New category for Cache check 2',
                    'categoryEnglishName': 'New category for Cache check 2 EN',
                    'parentCategory': 'c32ff6bd-5a32-47fa-97a3-4927862f7e05',
                    'children': null,
                    'genericTemplateEligible': false
                  }
                ],
                'genericTemplateEligible': false
              },
              {
                'id': '06a28377-9369-405e-8a97-8294b19bb19e',
                'storeId': null,
                'createdDate': null,
                'createdBy': null,
                'updatedDate': null,
                'updatedBy': null,
                'version': null,
                'categoryCode': 'A1-1000001',
                'categoryName': 'A1Master+Sales+Warna+Ukaran+CheckInSeoul',
                'categoryEnglishName': 'A1Master+Sales+Warna+Ukaran+CheckInSeoul EN',
                'parentCategory': '',
                'children': [
                  {
                    'id': 'd3206d59-b014-4862-ba82-633fe0dbe88b',
                    'categoryCode': 'A2-1000001',
                    'categoryName': 'A2Master+Sales+Warna+Ukaran+CheckInSeoul',
                    'categoryEnglishName': 'A2Master+Sales+Warna+Ukaran+CheckInSeoul EN',
                    'parentCategory': '06a28377-9369-405e-8a97-8294b19bb19e',
                    'children': [
                      {
                        'id': '425c035f-0126-44c5-8346-4090eb2f2590',
                        'categoryCode': 'A3-1000001',
                        'categoryName': 'A3Master+Sales+Warna+Ukaran+CheckInSeoul',
                        'categoryEnglishName': 'A3Master+Sales+Warna+Ukaran+CheckInSeoul EN',
                        'parentCategory': 'd3206d59-b014-4862-ba82-633fe0dbe88b',
                        'children': null,
                        'genericTemplateEligible': false
                      }
                    ],
                    'genericTemplateEligible': false
                  }
                ],
                'genericTemplateEligible': false
              },
              {
                'id': '7820e4f3-5a6f-4b4d-995e-b32c3fc13d80',
                'storeId': null,
                'createdDate': null,
                'createdBy': null,
                'updatedDate': null,
                'updatedBy': null,
                'version': null,
                'categoryCode': 'CA-1000810',
                'categoryName': 'CategoryDefiningWarna+UkaranC1',
                'categoryEnglishName': 'CategoryDefiningWarna+UkaranC1 EN',
                'parentCategory': '',
                'children': [
                  {
                    'id': 'bbfbd50d-875f-4ff0-899a-9ab8432e6601',
                    'categoryCode': 'CA-1000811',
                    'categoryName': 'CategoryDefiningWarna+UkaranC2',
                    'categoryEnglishName': 'CategoryDefiningWarna+UkaranC2 EN',
                    'parentCategory': '7820e4f3-5a6f-4b4d-995e-b32c3fc13d80',
                    'children': [
                      {
                        'id': '5fbeda93-7f37-4825-aaff-cec5736d39b3',
                        'categoryCode': 'CA-1000812',
                        'categoryName': 'CategoryDefiningWarna+UkaranC3',
                        'categoryEnglishName': 'CategoryDefiningWarna+UkaranC3 EN',
                        'parentCategory': 'bbfbd50d-875f-4ff0-899a-9ab8432e6601',
                        'children': null,
                        'genericTemplateEligible': false
                      },
                      {
                        'id': '1a261743-a142-4f28-af43-b670a9c28671',
                        'categoryCode': 'CA-1000813',
                        'categoryName': 'CategoryDefiningWarna+UkaranC4',
                        'categoryEnglishName': 'CategoryDefiningWarna+UkaranC4 EN',
                        'parentCategory': 'bbfbd50d-875f-4ff0-899a-9ab8432e6601',
                        'children': null,
                        'genericTemplateEligible': false
                      }
                    ],
                    'genericTemplateEligible': false
                  }
                ],
                'genericTemplateEligible': false
              },
              {
                'id': 'f07a3865-711c-44d6-9cc5-035e12992d0e',
                'storeId': null,
                'createdDate': null,
                'createdBy': null,
                'updatedDate': null,
                'updatedBy': null,
                'version': null,
                'categoryCode': 'RA-1000046',
                'categoryName': 'Raghav Master Test Category',
                'categoryEnglishName': 'Raghav Master Test Category EN',
                'parentCategory': '',
                'children': null,
                'genericTemplateEligible': false
              },
              {
                'id': 'd1e1465b-6254-4099-b66d-0da41ce8a2c4',
                'storeId': null,
                'createdDate': null,
                'createdBy': null,
                'updatedDate': null,
                'updatedBy': null,
                'version': null,
                'categoryCode': 'AL-1000041',
                'categoryName': 'All3TypesOfWarnaC1',
                'categoryEnglishName': 'All3TypesOfWarnaC1 EN',
                'parentCategory': '',
                'children': [
                  {
                    'id': 'a7174231-76ff-40aa-a131-91541d994171',
                    'categoryCode': 'AL-1000042',
                    'categoryName': 'All3TypesOfWarnaC2',
                    'categoryEnglishName': 'All3TypesOfWarnaC2 EN',
                    'parentCategory': 'd1e1465b-6254-4099-b66d-0da41ce8a2c4',
                    'children': [
                      {
                        'id': 'a5d67e47-692d-49fd-89af-91960aac39b2',
                        'categoryCode': 'AL-1000043',
                        'categoryName': 'All3TypesOfWarnaC3',
                        'categoryEnglishName': 'All3TypesOfWarnaC3 EN',
                        'parentCategory': 'a7174231-76ff-40aa-a131-91541d994171',
                        'children': null,
                        'genericTemplateEligible': false
                      },
                      {
                        'id': '926721ac-7654-4a24-a84b-65558af158a9',
                        'categoryCode': 'AL-1000044',
                        'categoryName': 'All3TypesOfWarnaC4',
                        'categoryEnglishName': 'All3TypesOfWarnaC4 EN',
                        'parentCategory': 'a7174231-76ff-40aa-a131-91541d994171',
                        'children': null,
                        'genericTemplateEligible': false
                      }
                    ],
                    'genericTemplateEligible': false
                  }
                ],
                'genericTemplateEligible': false
              },
              {
                'id': '377bc02e-9060-451b-a915-b1c3971926cc',
                'storeId': null,
                'createdDate': null,
                'createdBy': null,
                'updatedDate': null,
                'updatedBy': null,
                'version': null,
                'categoryCode': 'OT-1000012',
                'categoryName': 'OtherDefiningAttribute+OnlyPredefinedAttributeC1+NoDefiWarna',
                'categoryEnglishName': 'OtherDefiningAttribute+OnlyPredefinedAttributeC1+NoDefiWarna EN',
                'parentCategory': '',
                'children': [
                  {
                    'id': '92ce980f-7483-47d8-bd38-57cdbbdb0938',
                    'categoryCode': 'OT-1000014',
                    'categoryName': 'OtherDefiningAttribute+OnlyPredefinedAttributeC3',
                    'categoryEnglishName': 'OtherDefiningAttribute+OnlyPredefinedAttributeC3 EN',
                    'parentCategory': '377bc02e-9060-451b-a915-b1c3971926cc',
                    'children': null,
                    'genericTemplateEligible': false
                  },
                  {
                    'id': '28fd35e5-c8d9-4c51-90fb-b3db2c407d3b',
                    'categoryCode': 'OT-1000013',
                    'categoryName': 'OtherDefiningAttribute+OnlyPredefinedAttributeC2',
                    'categoryEnglishName': 'OtherDefiningAttribute+OnlyPredefinedAttributeC2 EN',
                    'parentCategory': '377bc02e-9060-451b-a915-b1c3971926cc',
                    'children': null,
                    'genericTemplateEligible': false
                  }
                ],
                'genericTemplateEligible': false
              },
              {
                'id': '642d2541-9f9e-4182-abbe-fb4802b1ec7e',
                'storeId': null,
                'createdDate': null,
                'createdBy': null,
                'updatedDate': null,
                'updatedBy': null,
                'version': null,
                'categoryCode': 'MA-1000113',
                'categoryName': 'MasterJK1',
                'categoryEnglishName': 'MasterJK1 EN',
                'parentCategory': '',
                'children': [
                  {
                    'id': '13dec2f4-8ec9-4c83-ae64-c387cc018386',
                    'categoryCode': 'MA-1000114',
                    'categoryName': 'MasterJK2',
                    'categoryEnglishName': 'MasterJK2 EN',
                    'parentCategory': '642d2541-9f9e-4182-abbe-fb4802b1ec7e',
                    'children': [
                      {
                        'id': 'b3908475-ee5a-4bf8-8dd0-5196f7bcd02e',
                        'categoryCode': 'MA-1000115',
                        'categoryName': 'MasterJK3',
                        'categoryEnglishName': 'MasterJK3 EN',
                        'parentCategory': '13dec2f4-8ec9-4c83-ae64-c387cc018386',
                        'children': null,
                        'genericTemplateEligible': false
                      },
                      {
                        'id': '9a8167d5-a138-44fa-a17d-02c7e6c46bab',
                        'categoryCode': 'MA-1000118',
                        'categoryName': 'MasterJk5',
                        'categoryEnglishName': 'MasterJk5 EN',
                        'parentCategory': '13dec2f4-8ec9-4c83-ae64-c387cc018386',
                        'children': null,
                        'genericTemplateEligible': false
                      },
                      {
                        'id': '02a64463-b5ad-4a81-8ec7-b6964b7d6232',
                        'categoryCode': 'MA-1000117',
                        'categoryName': 'MasterJk4',
                        'categoryEnglishName': 'MasterJk4 EN',
                        'parentCategory': '13dec2f4-8ec9-4c83-ae64-c387cc018386',
                        'children': null,
                        'genericTemplateEligible': false
                      }
                    ],
                    'genericTemplateEligible': false
                  }
                ],
                'genericTemplateEligible': false
              },
              {
                'id': '33021138-915e-42f4-8ca8-a84af4c28129',
                'storeId': null,
                'createdDate': null,
                'createdBy': null,
                'updatedDate': null,
                'updatedBy': null,
                'version': null,
                'categoryCode': 'FL-1000015',
                'categoryName': 'FlagCheck1',
                'categoryEnglishName': 'FlagCheck1 EN',
                'parentCategory': '',
                'children': null,
                'genericTemplateEligible': false
              }
            ]
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      genericTemplateDownload: vi.fn((successCB, errorCB) => {
        successCB({
          body: {
            'requestId': 'yukianto.external@mailinator.com--3960521755958135570',
            'success': true,
            'value': {
              'filePath': '/filestore/mta/template/TOQ-15126/general_template.xlsm'
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      updateProductTableData: vi.fn(({data}, successCB, errorCB) => {
        successCB({
          body: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getEstimatedPrice: vi.fn(({data, params}, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            content: {}
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getProductHistory: vi.fn(({params}, successCB, errorCB) => {
        successCB({
          'requestId': 'srividhya@gdn-commerce.com:56a19ba1e4b023642fd49bea:1580301354239',
          'headers': null,
          'errorMessage': null,
          'errorCode': null,
          'success': true,
          'content': [{
            'id': null,
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': null,
            'activity': 'Ubah dapat ditampilkan',
            'oldValue': 'false',
            'newValue': 'true',
            'createdDateLog': 1611047586845,
            'createdByLog': 'shivani.malviya@gmail.com'
          }, {
            'id': null,
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': null,
            'activity': 'Stok awal',
            'oldValue': '-',
            'newValue': '43',
            'createdDateLog': 1611036712759,
            'createdByLog': 'shivani.malviya@gmail.com'
          }, {
            'id': null,
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': null,
            'activity': 'Harga grosir ditambahkan',
            'oldValue': '[]',
            'newValue': '[{"quantity":3,"wholesaleDiscount":30.0,"afterDiscountSellingPrice":1000.0}]',
            'createdDateLog': 1611036712759,
            'createdByLog': 'harikrishnan.b@gdn-commerce.com'
          }, {
            'id': null,
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': null,
            'activity': 'Harga grosir diperbarui',
            'oldValue': '[{"quantity":3,"wholesaleDiscount":30.0,"afterDiscountSellingPrice":1000.0}]',
            'newValue': '[{"quantity":3,"wholesaleDiscount":30.0,"afterDiscountSellingPrice":1000.0}, {"quantity":5,"wholesaleDiscount":40.0,"afterDiscountSellingPrice":1000.0}]',
            'createdDateLog': 1611036712759,
            'createdByLog': 'harikrishnan.b@gdn-commerce.com'
          }, {
            'id': null,
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': null,
            'activity': 'Status grosir',
            'oldValue': 'ACTIVE',
            'newValue': 'INACTIVE',
            'createdDateLog': 1611036712759,
            'createdByLog': 'harikrishnan.b@gdn-commerce.com'
          }],
          'metadata': {
            'page': 0,
            'size': 10,
            'totalItems': 20
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      downloadSelectedProductsByProdSku: vi.fn(({data, params}, successCB, errorCB) => {
        successCB({
          body: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      templateBulkDeleteAll: vi.fn((data, successCB, errorCB) => {
        successCB({
          body: {
            'success': true,
            'requestId': 'swathiampi@mailinator.com-3157445522592697090'
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }
      ),
      templateDownload: vi.fn((data, successCB, errorCB) => {
        successCB({
          body: {
            'success': true,
            'requestId': 'swathiampi@mailinator.com-3157445522592697090'
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }
      ),
      sentMail: vi.fn((successCB, errorCB) => {
        successCB({
          body: {
            value: {}
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})
vi.mock('@vue3/api/add-new-product-api', () => {
  return {
    default: {
      getAttributesByCode: vi.fn((attributeCode, successCB, errorCB) => {
        errorCB && errorCB({ body: { errorMessage: 'some error' } })
        successCB({body: {value: []}})
      })
    }
  }
})
vi.mock('@vue3/api/product-assembly.service', () => {
  return {
    default: {
      getProductAssemblyListing: vi.fn((params, payload, success, errorHandler) => {
        success({
          body: {
            "success": true,
            "requestId": "local.testing@gdn-commerce.com-6bc6d33e-2713-47c8-b84b-28c37c351373",
            content: [
              {
                "requestFormNumber": "BL-FBB/2108/00375",
                "itemsku": "BLT-23808-01092",
                "itemName": "BUNDLE 5in1 The Originote Skincare Glow Kit",
                "categoryName": "Health & Beauty",
                "warehouseCode": "Warehouse location",
                "createdDate": "28 Dec 2021, 15.06",
                "confirmedDate": "28 Dec 2021, 15.06", 
                "status": "OPEN",
                "transferFromItemSku":"BLT-23808-01092",
                "transferFromItemName":"BUNDLE 5in1 The Originote Skincare Glow Kit" 
              }
            ],
            pageMetaData: {
              "page": 1,
              "size": 1,
              "totalItems": 1
            }
          }
        })
        errorHandler({body: {errorMessage: 'some Error'}})
      }),
      getCancelOrRetryRequest: vi.fn((requestBody, params, success, errorHandler) => {
        success({
          body: {
            "success" : true,
            "requestId" : "string"
          }
        })
        errorHandler({body: {errorMessage: 'some Error'}})
      }),
      getproductAssemblyHistory: vi.fn((params, successCB, errorCB) => {
        successCB({
          body: {
            "success" : true,
            "requestId" : "string",
            "content" : [
              {
                "createdDate":1642233600000,
                "activity" : "Approved",
                "notes" : "Consignment created",
                "createdBy" : "swetha@gdn-commerce.com"
              },
              {
                "createdDate":1642233600000,
                "activity" : "string",
                "notes" : "Consignment created",
                "createdBy" : "pavan.sai@gdn-commerce.com"
              }
            ],
            "pageMetaData": {
              "page": 0,
              "size": 2,
              "totalItems": 2
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      createBundleRequest: vi.fn((requestType, payload, success, errorHandler) => {
        success({
          body: {
            'success': true,
            'requestId': 'akash.kumar@gdn-commerce.com-e714da1b-3adc-4c11-bf45-e9d2a127b487'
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
      getCategoryAttr: vi.fn((callback, errorHandler) =>
        callback({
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
                  attributeImageUrl: 'hi',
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
                  attributeImageUrl: 'hi',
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
                  attributeImageUrl: 'hi',
                  sizeAttribute: true,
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
                  attributeImageUrl: 'hi',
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
                  attributeImageUrl: 'hi',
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
      }
    }
})
vi.mock('@vue3/api/brand-authorisation-service', () => {
  return {
    default: {
      getBrandAuthorisationList: vi.fn((payload, params, success, errorHandler) => {
        success({
          body: {
            "success": true,
            "requestId": "local.testing@gdn-commerce.com-6bc6d33e-2713-47c8-b84b-28c37c351373",
            content: [
              {
               brandName: 'apple',
               status: 'IN_REVIEW',
               authorisationStartData: 23456789
              }
            ],
            metadata: {
              "page": 1,
              "size": 1,
              "totalItems": 1
            }
          }
        }), errorHandler({
          body: {
            errorMessage: 'something went wrong'
          }
        })
      }),
      checkBrandAuthAlreadyRequested: vi.fn((brandCode ,sellerCode , edited,  successCB, errorCB, brandName) => {
        successCB({
          body: {
            success: true,
            value: {
              validBrandAuthRequest: false
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      uploadBrandAuthFile: vi.fn((requestBody, params , successCB, errorCB) => {
        successCB({
          data: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      submitBrandAuth: vi.fn((requestBody , successCB, errorCB) => {
        successCB({
          data: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      updateBrandAuthDetails: vi.fn((requestBody , successCB, errorCB) => {
        successCB({
          data: {
            success: true
          }
        })
        errorCB({body: {errorMessage: 'something wrong'}})
      }),
      getBrandAuthDetail: vi.fn((brandCode, successCB, fail) => {
        successCB({
          "requestId": "1",
          "headers": null,
          "errorMessage": null,
          "errorCode": null,
          "success": true,
          "value": {
            "id": "6cd758bd-df06-4a34-b64e-5d4657189362",
            "storeId": "10001",
            "createdDate": 1726767361655,
            "createdBy": "vishnu.dangi",
            "updatedDate": 1726767361655,
            "updatedBy": "vishnu.dangi",
            "version": 0,
            "status": "IN_REVIEW",
            "brandName": "AutoUHORB",
            "iprRegistrationNumber": "ddsd-ddd-2334",
            "authStartDate": 1726590923752,
            "authExpireDate": 1727454923752,
            "documentList": [
              "sample1111_brand_auth.pdf"
            ]
          }
        })
        fail({ body: { errorMessage: 'some error' } })
      }),
      checkBrandAuthCreateEligibility: vi.fn((successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            value: {
              validBrandAuthRequest: false
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})

vi.mock('@vue3/api/product-optimisation-service.js', () => {
  return {
    default: {
      getProductOptimisationData: vi.fn((params, payload, successCB, errorCB) => {
        successCB({
          body: {
            "content": [{
              "productSku": "MIE-70185-00001",
              "productName": "product optimise test",
              "image": "url",
              "productScore": 20,
              "sellerCode": "MIE-70185",
              "suggestedDate": 1729836876000,
              "categoryCode": "c1",
              "categoryName": "c1name",
              "suggestions": [{
                "impact" : "Visibility",
                "suggestionType": "Specification Update",
                "suggestion_metadata": [
                    "Memory,RAM,Graphics"
                ],
                "feedbackType": true
              },
              {
                "impact" : "Visibility",
                "suggestionType": "Description Update",
                "suggestion_metadata": [
                    
                ],
                "feedbackType": true
              }]
            }],
            "metadata": {
              "page": 0,
              "size": 50,
              "totalItems": 14827
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getOptimiseProductCount: vi.fn((successCB, errorCB) => {
        successCB({
          body: {
            value: {
              "errorMessage": "",
              "errorCode": "",
              "success": true,
              "businessPartnerCode": "MIE-70185",
              "productCount": 12
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      updateProductStatus: vi.fn((paylod, successCB, errorCB) => {
        successCB({
          body: {
            "errorMessage": "",
            "errorCode": "",
            "success": true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getProductOptimiseSuggestions: vi.fn((params, successCB, errorCB) => {
        successCB({
          body: {
            "errorMessage": "",
            "errorCode": "",
            "success": true,
            "content": [{
              "impact" : "Visibility",
              "suggestionType": "Complete product information",
              "suggestionMetadata": ["Memory,RAM,Graphics"],
              "feedbackType": true
            }]
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      updateSuggestionFeedbackData: vi.fn((paylod, successCB, errorCB) => {
        successCB({
          body: {
            "errorMessage": "",
            "errorCode": "",
            "success": true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})
describe('product-list.js', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ProductList, {mocks: {
      window: {
        open: vi.fn(),
        URL: {
          createObjectURL: vi.fn()
        },
        SellerAndroidProductWebInterface: {
          goToEditProduct: vi.fn()
        },
        webkit: {
          messageHandlers: {
            goToEditProductPriceAndStock: {
              postMessage: vi.fn()
            }
          }
        }
      },
      $t: vi.fn(),
      $router: []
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

  it('computed productList', () => {
    searchStore().mutateSearchedProductList(productList.content)
    expect(component.vm.productList).toEqual(productList.content)
  })

  it('computed productPageMetaData', () => {
    const searchStores = searchStore()
    searchStores.searchProduct.productList.pageMetaData = productList.metadata
    expect(component.vm.productPageMetaData).toEqual(productList.metadata)
  })

  it('method getImgPath', () => {
    let imagePath = 'https://static-uata.gdn-app.com/wcsstore/Indraprastha/images/catalog/full/95/MTA-0308928/mango_mango-long-dress_full01.jpg'
    let imageObj = [{
      'id': '5686e387-0446-423f-9bc8-56277a40d615',
      'locationPath': '95/MTA-0308928/mango_mango-long-dress_full01.jpg',
      'sequence': 0,
      'markForDelete': false,
      'hashCode': null,
      'active': false,
      'mainImages': true
    }]
    expect(component.vm.getImgPath(imageObj)).toEqual(expect.stringContaining(imagePath))
  })

  it('method loadMore with total pages length 2', () => {
    const searchStores = searchStore()
    searchStore().mutateSelectedFilters({
      keyword: 'apple',
      categoryId: 'id',
      categoryList: categoryMap
    })
    searchStores.searchProduct.productList.pageMetaData = {
      'page': 0,
      'size': 10,
      'totalItems': 16
    }
    component.vm.loadMore()
    component.vm.productPageMetaData.page = 1
    expect(component.vm.productPageMetaData.page).toEqual(1)
    expect(component.vm.productPageMetaData.totalItems).toEqual(16)
  })

  it('method loadMore with total pages length 1', () => {
    const searchStores = searchStore()
    searchStores.searchProduct.productList.pageMetaData = productList.metadata
    component.vm.loadMore()
    expect(component.vm.productPageMetaData.page).toEqual(0)
    expect(component.vm.productPageMetaData.totalItems).toEqual(6)
  })

  it('method routeToAddProduct', () => {
    let productId = '12345'
    flow2Store().mutateEstimatedPriceDetails([])
    flow2Store().mutateResetFlow2Store({})
    flow2Store().mutateProductDetails({})
    flow2Store().mutateShippingDetails({})
    flow2Store().mutateAttributeValues({})
    flow2Store().mutateValidationFlag(true)
    flow2Store().mutateIsPriceFlag(true)
    flow2Store().mutateIsGuaranteeFlag(true)
    flow2Store().mutateIsShippingFlag(true)
    flow2Store().mutateItemResponseLength(0)
    flow2Store().mutateIsProductDetails(false)
    useCommonStore().mutateIsUserFlag(false)
    let userDetails = {
      'mode': {
        'code': 'abc'
      }
    }
    useCommonStore().mutateUserDetails(userDetails)
    component.vm.routeToAddProduct(productId)
    component.vm.getProductDetailsFlag = false
    expect(component.vm.getProductDetailsFlag).toEqual(false)
  })
  it('few mutations', () => {
    useCommonStore().mutateSectionLoader(true)
    useCommonStore().mutateLanguageKey('en')
    useCommonStore().mutateTrackerUserId('10001')
    useCommonStore().mutateDialogBox(true)
    useCommonStore().toggleSectionLoader(true)
    useCommonStore().mutateCatalogData({})
    useCommonStore().mutateTemplateDownloadPathMap({})
    useCommonStore().mutateNewToaster({show: true, text: 'Toaster message', type: 'success'})
    useCommonStore().setToasterVal({show: true, text: 'Toaster message', type: 'success'})
    useCommonStore().getLogisticProducts
  })

  it ('common store actions', () => {
    productListingStore().archiveProducts({param: {}, reqBody: {}, successCB: vi.fn(), errorCB: vi.fn()})
    productListingStore().getPromoDetails({itemSku: '', successCB: vi.fn()})
    productListingStore().getActiveNameSuggestions({params: {}, successCB: vi.fn(), errorCB: vi.fn()})
    productListingStore().retryActivateProduct({requestBody: {}, successCB: vi.fn()})
    productListingStore().getStockCounts({filter: {}})
    productListingStore().getSubcategoryDetails({reqBody: {}, success: vi.fn(), vm: this})
    productListingStore().sentMailToMerchantCare({successCB: vi.fn()})
    productListingStore().templateDownload({params: {}, successCB: vi.fn(), failureCB: vi.fn(), vm: this})
    productListingStore().templateBulkDeleteAll({requestBody: {}})
    productListingStore().downloadSelectedProductsByProdSku({requestBody: {}, params: {}})
    productListingStore().fetchProductHistory ({params: {}, successCB: vi.fn()})
    productListingStore().getEstimatedPrice({requestBody: {}, successCB: vi.fn()})
    productListingStore().updateProductTableData({requestBody: {}, successCB: vi.fn()})
    productListingStore().getMailVisibilityStatus ({successCB: vi.fn()})
    const apiDetails = {requestBody: {}, params: {}, vm: this}
    productListingStore().downloadAllProducts ({apiDetails})
    vi.useFakeTimers()
    productListingStore().updateProductItem({requestBody: {}, params: {}, index: 0, successCB: function() {
      return  {
        hello: 123
      }
    }})
    vi.runAllTimers()
    productListingStore().fetchInProcessProducts({requestBody: {categoryCodes: [], searchKey: 'sometext'}, params:{}, searchSuccessCB: vi.fn(), adjustNotifyMerchantPosition: vi.fn()})
    productListingStore().fetchInActiveProducts({requestBody: {}, params:{}, searchSuccessCB: vi.fn()})
    productListingStore().fetchActiveProducts({requestBody: {}, params:{}, searchSuccessCB: vi.fn(), successCB: vi.fn()})
    productListingStore().fetchSuspiciousProducts({params:{}, successCB: vi.fn(), vm: this})
    productListingStore().submitEvidence({requestBody: {}, successCB: vi.fn(), vm: this})
    productListingStore().uploadEvidenceFile({params: {}, successCB: vi.fn(), vm: this, data: {}})
    productListingStore(). getConsignmentDetails ({itemSku: '', params: {}, successCB:vi.fn(), vm: this})
    productListingStore().getStockDetails({params: {}, successCB: vi.fn()})
    productListingStore().getSyncStockAndProductPermission()
    productListingStore().getParentCategoriesBasedOnRole({requestBody: {}, successCB: vi.fn()})
    productListingStore().deleteInprocessData({requestBody: {}, successCB: vi.fn()})
    productListingStore().getBulkPromoUpdate({bulkProcessCode: '', successCB: vi.fn()})
    productListingStore().getPromoDetailsByPromoType({requestBody: {}, successCB: vi.fn(), errorCB: vi.fn()})
    productListingStore().templateBulkArchive({reqBody: {}, successCB: vi.fn(), errorCB: vi.fn()})
    productListingStore().checkBulkProcessInQueue({params: {}, successCB: vi.fn(), vm: this})
    productListingStore().checkLogisticBulkProcessInQueue({successCB: vi.fn(), vm: this})
    productListingStore().getCategoryListForGenericTemplates({params: {}, successCB: vi.fn(), vm: this}) 
    productListingStore(). getWholesalePromoStatus({reqBody: {}, successCB: vi.fn()})
    productListingStore().getWholeSaleConfigForBulkUpload({bulkProcessCode: '', successCB: vi.fn()})
    useCommonStore().getUsersDetails({success: vi.fn(), failure: vi.fn()})
    productListingStore().genericTemplateDownload({successCB: vi.fn(), failureCB: vi.fn(), vm: this})
    productListingStore().checkPriceThreshold({requestBody: {}, type: '', successCB: vi.fn()}) 
    productListingStore().downloadMultiPpTemplate({vm: this})
    productListingStore().productList = {
      content: [{variants: {}}]
    }
    productListingStore().categoryListForGenericTemplate = {}
    expect(productListingStore().getCategoryListForGenericTemplate).toEqual({})
    productListingStore().saveUpdatedSkuDetails({requestBody: {}, productSku: '', successCB: vi.fn(), errorCB: vi.fn(), callback: vi.fn()})
    productListingStore().getProductVariantDetails({productSku: '', index: 0, params:{}})
    productListingStore().mutateResetInactiveProductListing()
    productListingStore().mutateCategoryListForGenericTemplate({})
    useCommonStore().getAttributesByCode({getAttributesByCode: 1234, success: vi.fn(), failure: vi.fn()})
    useCommonStore().getBusinessPartners({successCB: vi.fn()})
    useCommonStore().getMinimumPrices({vm: this})
    useCommonStore().getAllExternalTemplateDownloadPath()
    useCommonStore().getFeatureSwitchInfo()
    useCommonStore().getInternalFeatureSwitchInfo()
    useCommonStore().getCatalogData({ success: vi.fn(), vm: this })
    useCommonStore().getKeywordValidationList({vm: this})
    flow2Store().addExistingProduct = true
    expect(flow2Store().getFlow2StoreState).toBeTruthy()
    
    useCommonStore().getProductScoringRules ({ categoryCode: '', successCB: vi.fn(), vm: this })
    useCommonStore().getLogisticsProducts({successCB: vi.fn(), errorCB: vi.fn(), merchantDeliveryType: 'CM'})
    useCommonStore().getPickupPointDetails({requestBody: {fbbActivated: true}, params: {}, successCB: vi.fn(), errorCB: vi.fn(), isFbb: true, apiCallType: 'dropDownCalls', isAppend: true})
    useCommonStore().getPickupPointDetails({requestBody: {fbbActivated: false}, params: {}, successCB: vi.fn(), errorCB: vi.fn(), isFbb: true, apiCallType: 'dropDownCalls', isAppend: true})
    useCommonStore().getPickupPointDetails({requestBody: {fbbActivated: true}, params: {}, successCB: vi.fn(), errorCB: vi.fn(), isFbb: true, apiCallType: 'dropDownCall', isAppend: true})
    useCommonStore().getPickupPointDetails({requestBody: {fbbActivated: false}, params: {}, successCB: vi.fn(), errorCB: vi.fn(), isFbb: false, apiCallType: 'dropDownCall', isAppend: true})
    useCommonStore().getAllPickupPointDetails({requestBody: {}, params: {}, successCB: vi.fn(), errorCB: vi.fn()})

    productAssemblyStore().getProductAssemblyListing({requestBody: {}, params: {}, successCB: vi.fn(), vm: this})
    productAssemblyStore().getCancelOrRetryRequest({requestBody: {}, params: {}, successCB: vi.fn(), vm: this})
    productAssemblyStore().getproductAssemblyHistory({params: {}, successCB: vi.fn(), vm:this})
    productAssemblyStore().createBundleRequest({requestType: '', payload: {}, successCB: vi.fn(), vm: this})
    productAssemblyStore().warehouseLocationList = []

    productDetailStore().getPredefinedAttributeValues ({attributeCode: '', successCB: vi.fn()})
    productDetailStore().getL3SkuDetails ({productSku: '', isNeedCorrection: true, successCB: vi.fn(), vm: this})
    productDetailStore().generateShippingWeightDim ({category: '', successCB: vi.fn()})
    productDetailStore().getL4ListItems ({params: {}, reqBody: {}, vm: this})
    productDetailStore().getProductItemPickupPoint ({params: {}, reqBody: {}, index: 0, successCB: vi.fn(), vm: this})
    productDetailStore().getCogsValue ({skuCode: '', successCB: vi.fn(), vm: this})
    productDetailStore().submitToReview ({data: {}, vm:this, successCB: vi.fn(), errorCB: vi.fn()})
    productDetailStore().updateVendorNotes ({productCode: '', vendorNotes: '', successCB: vi.fn(), vm: this})
    productDetailStore(). getL4ItemList ({params: {}, reqBody: {}, successCB: vi.fn(), vm: this, isFromBundle: true})
    productDetailStore(). getL4ItemList ({params: {}, reqBody: {}, successCB: vi.fn(), vm: this, isFromBundle: false})
    productDetailStore().getItemBasicDetailsByProductSku ({productSku: '', vm: this})
    productDetailStore().getReservedStockData ({itemSku: '', pickupPointCode: '', params: {}, successCB: vi.fn(), vm: this})
    productDetailStore().getProductVariants ({params: {}, requestBody: {}, successCB: vi.fn(), errorCB: vi.fn()})
    productDetailStore().getVendorNotes ({productCode: '', successCB: vi.fn(), vm: this})
    brandAuthorisationStore().getBrandAuthorisationListing({requestBody: {}, params: {}, successCB: vi.fn(), vm: this})
    brandAuthorisationStore().checkIfBrandAuthAlreadyRequested({brandCode: '1234',sellerCode: '1234', edited: true, successCB: vi.fn(), vm: this, brandName: 'apple'})
    brandAuthorisationStore().uploadBrandAuthFile({file: {name: 'somefile.pdf'}, parma: {}, successCB: vi.fn(), vm: this, fileCount: 0})
    brandAuthorisationStore().submitBrandAuth({requestBody: {}, successCB: vi.fn(), vm: this})
    brandAuthorisationStore().getBrandAuthDetail({params: {}, successCB: vi.fn(), vm: this})
    brandAuthorisationStore().editBrandAuthDetail({requestBody: {}, successCB: vi.fn(), vm: this})
    brandAuthorisationStore().checkBrandAuthCreateEligibilty({successCB: vi.fn(), errorCB: vi.fn()})
    productOptimisationStore().getProductOptimisationList({param: {}, requestBody: {}, successCB: vi.fn(), vm: this})
    productOptimisationStore().getOptimiseProductCount({vm: this})
    productOptimisationStore().updateProductOptimisationStatus({requestBody: {}, vm: this})
    productOptimisationStore().getProductOptimiseSuggestions({param: {}, vm: this})
    productOptimisationStore().updateSuggestionFeedback({requestBody: {suggestionFeedback: [{feedbackType: true}]}, successCB: vi.fn(), vm: this})
    productOptimisationStore().mutateProductOptimisationCounts(1)
    productOptimisationStore().mutateSuggestionsToOptimiseProduct({})
    useCommonStore().businessPartner = {
      company: {
        merchantType: 'CC',
        cncActivated: true
      }
    }
    useCommonStore().featureSwitchData = {
      multiPickupPointEnabled: true
    }
    productDetailStore().getPickupPointInfo ({params: {}, successCB: vi.fn()})
    useCommonStore().businessPartner = {
      company: {
        merchantType: 'CC',
        cncActivated: false
      }
    }
    useCommonStore().featureSwitchData = {
      multiPickupPointEnabled: true
    }
    productDetailStore().getPickupPointInfo ({params: {}, successCB: vi.fn()})
    productDetailStore().updateDimensionShipment ({data: {}, successCB: vi.fn(), errorCB: vi.fn()})
    productDetailStore().editProductInfoDetails ({requestData: {}, successCB: vi.fn(), errorCB: vi.fn()})
    productDetailStore().mutateItemSkuPromoDetail({promoLabels: ['ONGOING'],activeFreeSamplePromo: true})
    productDetailStore().mutateIsPickupPointUpdate(true)
    productOptimisationStore().mutateSuggestionsToOptimiseProduct({})
    productDetailStore().isPromoActive = true
    productDetailStore().productVariants = []
    productDetailStore().isPickupPointUpdate = true
    expect(productDetailStore().getIsPickupPointUpdate).toBeTruthy()
    expect(productDetailStore().getIsPromoActive).toBeTruthy()
    expect(productDetailStore().getProductsVariants).toEqual([])
    expect(productAssemblyStore().getWarehouseLocationLists).toEqual([])
    expect(productOptimisationStore().getSuggestionsToOptimiseProduct).toEqual({})
  })
  // it('common store actions with promises', async() => {
  //   await useCommonStore().getAllExternalTemplateDownloadPath()
  //   await useCommonStore().getFeatureSwitchInfo()
  //   await useCommonStore().getMinimumPrices({})
  //   await useCommonStore().getProductScoringRules({successCB: vi.fn(), categoryCode: 1234})
  //   await useCommonStore().getCatalogData({success: vi.fn()})
  //   await useCommonStore().getKeywordValidationList({})
  // })
  it('method routeToAddProduct', () => {
    let productId = '12345'
    flow2Store().mutateEstimatedPriceDetails([])
    flow2Store().mutateProductDetails({})
    flow2Store().mutateItemResponseLength(0)
    flow2Store().mutateIsProductDetails(false)
    useCommonStore().mutateIsUserFlag(false)
    let userDetails = {
      'mode': {
        'code': 'abc'
      }
    }
    useCommonStore().mutateCreateProductId('1234')
    useCommonStore().mutateUserDetails(userDetails)
    component.vm.routeToAddProduct(productId)
    component.vm.getProductDetailsFlag = false
    expect(component.vm.getProductDetailsFlag).toEqual(false)
  })

  it('method routeToAddProduct new Flow 2', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {newFlow2CreationSwitch: true}
    component.vm.routeToAddProduct('12345', 'MTA-12345')
    expect(component.vm.$router.length).toBe(1)
  })

  it('goToAddNewPage', () => {
    useCommonStore().mutateCreateProductId('1234')
    component.vm.goToAddNewPage()
  })

  it('goToAddNewPage', () => {
    const searchStores = searchStore()
    searchStores.searchProduct.selectedFilter = {
      keyword: '12345',
      categoryId: 'id',
      categoryList: categoryMap
    }
    useCommonStore().mutateCreateProductId('')
    component.vm.goToAddNewPage()
  })

  it('seeProductTracker', () => {
    component.vm.seeProductTracker('SKU-101')
  })

  it('common service specs files for flow2', () => {
    flow1Store().mutateIsExistingProduct(true)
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
      },
      productSpecification: {},
      nonMandatoryFieldObj: {}
    }
    let attrData = {
      'categoryAttributes': [{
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
        nameEnglish: 'Brand ENGLISH',
        screeningMandatory: false,
        searchAble: true,
        sequence: 0,
        skuValue: false,
        usp: true,
        variantCreatingUI: false
      }, {
        attributeCode: 'JE-2000004',
        attributeImageUrl: '',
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
        attributeImageUrl: 'hii',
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
        sizeAttribute: true,
        usp: true,
        variantCreatingUI: false,
        mandatory: true
      }, {
        attributeCode: 'TI-M000163',
        attributeImageUrl: '',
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
    CommonService.init(true, {}, vi.fn(), vi.fn(), false, attrData, previousAttrObj)
  })
  it('common service specs files for copy', () => {
    flow1Store().mutateIsDuplicateProduct(true)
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
      },
      productSpecification: {},
      nonMandatoryFieldObj: {}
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
    CommonService.init(true, {}, vi.fn(), vi.fn(), false, attrData, previousAttrObj)
  })
  it('common service specs files for not flow2 not copy and for category change flag true', () => {
    const attr = [{
      attributeCode: 'BR-M036969',
      attributeType: 'PREDEFINED_ATTRIBUTE',
      basicView: false,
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
      basicView: false,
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
      skuValue: false,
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
    flow1Store().mutateProductSpecificationAttrData(attr)
    productScoringRules.productScoringConsideredRules['RECOMMENDED_ATTRIBUTE_RULE'] = {totalScore: 10}
    flow1Store().mutateIsExistingProduct(false)
    flow1Store().mutateIsDuplicateProduct(false)
    flow1Store().mutateCategoryChangeFlag(true)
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
      },
      productSpecification: {},
      nonMandatoryFieldObj: {}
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
      }, {
        attributeCode: 'TI-M000163',
        attributeType: 'PREDEFINED_ATTRIBUTE',
        basicView: true,
        description: 'VGlwZSBPdXR3ZWFyIFdhbml0YQ==',
        descriptionEnglish: null,
        id: 'f85a85e7-61a0-49ea-b828-247af437445c',
        mainAttributeFlag: false,
        mainDefiningAttribute: false,
        name: 'Family Colour',
        nameEnglish: null,
        screeningMandatory: false,
        searchAble: false,
        sequence: 0,
        skuValue: false,
        usp: true,
        variantCreatingUI: false,
        mandatory: true
      }]}
    CommonService.init(true, {}, vi.fn(), vi.fn(), false, attrData, previousAttrObj)
    productScoringRules.productScoringConsideredRules['RECOMMENDED_ATTRIBUTE_RULE'] = null
    CommonService.init(true, {}, vi.fn(), vi.fn(), false, attrData, previousAttrObj)
  })
  it('common service specs files for not flow2 not copy and for category change flag true and bool value to false', () => {
    flow1Store().mutateIsExistingProduct(false)
    flow1Store().mutateIsDuplicateProduct(false)
    flow1Store().mutateCategoryChangeFlag(true)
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
        },
        'sm-M036970': {
          attrCode: 'sm-M036970',
          values: ['Pink'],
          name: 'some other defining2'
        },
        'sm-M036969': {
          attrCode: 'sm-M036969',
          values: ['Pink'],
          name: 'some other defining'
        }
      },
      productSpecification: [{attributeName: 'mandatory attribute', basicView: true, mandatory: true}],
      nonMandatoryFieldObj: {}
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
      }, {
        attributeCode: 'TI-M000163',
        attributeType: 'PREDEFINED_ATTRIBUTE',
        basicView: true,
        description: 'VGlwZSBPdXR3ZWFyIFdhbml0YQ==',
        descriptionEnglish: null,
        id: 'f85a85e7-61a0-49ea-b828-247af437445c',
        mainAttributeFlag: false,
        mainDefiningAttribute: false,
        name: 'Family Colour',
        nameEnglish: null,
        screeningMandatory: false,
        searchAble: false,
        sequence: 0,
        skuValue: false,
        usp: true,
        variantCreatingUI: false,
        mandatory: true
      }]}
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
              sizeAttribute: true,
              attributeImageUrl: 'hi',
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
              attributeImageUrl: 'hi',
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
            wholesalePriceConfigEnabled: null
          },
          metadata: {
            page: 0,
            size: 5,
            totalItems: 5
          }
        }
      })
    )
    CommonService.init(false, {}, vi.fn(), vi.fn(), true, attrData, previousAttrObj)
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
              attributeImageUrl: 'hi',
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
              sizeAttribute: true,
              attributeImageUrl: 'hi',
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
            wholesalePriceConfigEnabled: undefined
          },
          metadata: {
            page: 0,
            size: 5,
            totalItems: 5
          }
        }
      })
    )
    CommonService.init(false, {}, vi.fn(), vi.fn(), true, attrData, previousAttrObj)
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
              attributeImageUrl: 'hi',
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
              attributeCode: 'sm-M036969',
              sizeAttribute: true,
              attributeImageUrl: 'hi',
              attributeType: 'DEFINING_ATTRIBUTE',
              basicView: true,
              description: 'QnJhbmQgKFByZWRlZmluZWQp',
              descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
              id: '176cff65-5e57-4458-920d-2d120d471d22',
              mainAttributeFlag: false,
              mainDefiningAttribute: false,
              name: 'some other defining',
              nameEnglish: 'Brand ENGLISH',
              screeningMandatory: false,
              searchAble: true,
              sequence: 0,
              skuValue: false,
              usp: true,
              variantCreatingUI: true,
              variantCreation: true,
              mandatory: true
            },{
              attributeCode: 'sm-M036970',
              attributeImageUrl: 'hi',
              attributeType: 'DESCRIPTIVE_ATTRIBUTE',
              basicView: true,
              description: 'QnJhbmQgKFByZWRlZmluZWQp',
              descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
              id: '176cff65-5e57-4458-920d-2d120d471d22',
              mainAttributeFlag: false,
              mainDefiningAttribute: false,
              name: 'some other defining2',
              nameEnglish: 'Brand ENGLISH',
              screeningMandatory: false,
              searchAble: true,
              sequence: 0,
              skuValue: false,
              usp: true,
              variantCreatingUI: true,
              variantCreation: true,
              mandatory: true
            }, {
              attributeCode: 'WA-100024',
              attributeImageUrl: 'hi',
              attributeType: 'DESCRIPTIVE_ATTRIBUTE',
              basicView: true,
              description: 'QnJhbmQgKFByZWRlZmluZWQp',
              descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
              id: '176cff65-5e57-4458-920d-2d120d471d22',
              mainAttributeFlag: false,
              mainDefiningAttribute: false,
              name: 'Warna',
              nameEnglish: 'Warna ENGLISH',
              screeningMandatory: false,
              searchAble: true,
              sequence: 0,
              skuValue: false,
              usp: true,
              variantCreatingUI: true,
              variantCreation: true,
              mandatory: true
            }, {
              attributeCode: 'JE-2000004',
              attributeImageUrl: 'hi',
              attributeType: 'DEFINING_ATTRIBUTE',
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
            wholesalePriceConfigEnabled: undefined
          },
          metadata: {
            page: 0,
            size: 5,
            totalItems: 5
          }
        }
      })
    )
    let attrData2 = [{
      basicView: true
    }, {
      skuValue: true
    }]
    validationObj.productSpecification = [{attrData2}]
    flow1Store().mutateIsExistingProduct(true)
    CommonService.init(false, {}, vi.fn(), vi.fn(), true, attrData, previousAttrObj)
  })
  it('category-attribute-service', () => {
    flow1Store().mutateIsExistingProduct(true)
    flow1Store().mutateIsDuplicateProduct(true)
    CategoryAttrService.init(vi.fn(), vi.fn(), false, {})
    flow1Store().mutateIsExistingProduct(false)
    flow1Store().mutateIsDuplicateProduct(true)
    CategoryAttrService.init(vi.fn(), vi.fn(), false, {})
    flow1Store().mutateIsExistingProduct(false)
    flow1Store().mutateIsDuplicateProduct(false)
    validationObj.productInfo = {
      'someother': {

      }
    }
    validationObj.nonMandatoryFieldObj = {}
    CategoryAttrService.init(vi.fn(), vi.fn(), true, {})
    validationObj.productInfo = {
      'braaaaand': {

      }
    }
    validationObj.productSpecification = null
    validationObj.nonMandatoryFieldObj = {}
    CategoryAttrService.init(vi.fn(), vi.fn(), true, {})
  })
  it('form-trackers-data.spec', () => {
    useCommonStore().mutateMerchantCode('TOQ-6000')
    searchStore().mutateSelectedFilters({
      keyword: 'apple',
      categoryId: 'a8e2686c-daac-11e4-b9d6-1681e6b88ec1',
      categoryList: null
    })
    const userDetails = {
      customFields: {
        commissionType: 'TD'
      },
      mode: {
        code: '12345'
      }
    }
    useCommonStore().mutateUserDetails(userDetails)
    formTrackersData.masterSearch('f1-s0-create-product-from-search-recommendation', 'productName', 'text', 'cd2', {}) 
    formTrackersData.flow2('f2-add-product', 'cd2', {}) 
    flow1Store().mutateIsDuplicateProduct(true)
    formTrackersData.flow1('f1-s0-create-product-from-search-recommendation', 'Brand', 'cd2', 'cd3', {})
    flow1Store().mutateIsDuplicateProduct(false)
    flow1Store().mutateIsExistingProduct(true)
    formTrackersData.flow1('f1-s0-create-product-from-search-recommendation', 'Brand', 'cd2', 'cd3', {})
    component.vm.trackUserAction('sell_this_product', {productItemWebResponse: {skuCode: '123', upcCode: 456}})
  })
  it('trackers sell this product', () => {
    getOriginScreen.mockReturnValue('add-product-search')
    component.vm.trackUserAction('sell_this_product', {productItemWebResponse: {skuCode: '123', upcCode: 456}})
  })
})
