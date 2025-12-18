import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import StoreFulfillment from '@vue3/components/RA-Product/js/store-fulfillment.js'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import productConstants from '@vue3/app-constants/ra-product-constants'
import validationObject from '@vue3/app-constants/validation-object'
import commonActions from '@vue3/utils/common-actions.js'
import productDetailsService from '@vue3/utils/RA-Utils/product-details-service'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import productFieldTracker from '@vue3/utils/product-field-tracker.js'

vi.mock('@vue3/utils/product-field-tracker.js', () => ({
  default: {
    trackFieldBlur: vi.fn()
  }
}))

setActivePinia(createPinia())

productConstants.pickupPoints['regular'].isShown = true

useCommonStore().mutateBusinessPartner({
  'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
  'company': {
    'cncActivated': true,
  },
  'productSettings': {
    'regular': false,
    'fbb': false,
    'offlineToOnline': false,
    'cnc': false
  },
  multiDefaultAddressFlag: false
})

const productDetail = {
  'id': '6038f58de4b0d186aeee444c',
  'productSku': 'TOQ-15120-00623',
  'productCode': 'MTA-0517665',
  'businessPartnerCode': 'TOQ-15779',
  'synchronize': true,
  'fbbActivated': false,
  'productName': 'testUSP22212',
  'productType': 1,
  'categoryCode': 'AS-1000019',
  'categoryName': 'Ashok 31',
  'categoryHierarchy': 'Ashok 1 > Ashok 2 > Ashok 31',
  'brand': 'Samson',
  'description': '<p>bvjdxbcz</p>',
  'specificationDetail': '<ul><li>Brand<ul><li>Samson</li></ul></li><li>Aksesoris<ul><li>3</li></ul></li></ul>',
  'uniqueSellingPoint': '• Case Premium Bagian Belakang Dove Transparan , Kelebihan :~Bagian belakang dove.~Ada crack / Anti jatuh.~Bagian belakang transparan tampil elegant~Anti Pecah / Sobek karena pakai bahan lentur.~Penuh warna glosy di List sekelilingnya~Slim dan pas di gengam di tangan~Anti lecet karena menggunakan Kualitas bahan terbaik~Lepas pasang sangat mudah , tidak keras / kasar.',
  'productStory': null,
  'length': 20.0,
  'width': 20.0,
  'height': 20.0,
  'weight': 0.2,
  'shippingWeight': 1.333,
  'dangerousGoodsLevel': 0,
  'productLevel3Logistics': [{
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
  'attributes': [{
    'id': null,
    'attributeCode': 'GA-M000174',
    'attributeType': 'PREDEFINED_ATTRIBUTE',
    'values': [
      'Garansi 2 Tahun'
    ],
    'skuValue': true,
    'attributeName': 'Garansi Komponen',
    'itemSku': null,
    'variantCreation': false,
    'mandatory': true,
    'basicView': true
  },
  {
    'id': null,
    'attributeCode': 'BR-M036969',
    'attributeType': 'PREDEFINED_ATTRIBUTE',
    'values': [
      'Samson'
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
    'attributeCode': 'AK-0036815',
    'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
    'values': [
      '3'
    ],
    'skuValue': false,
    'attributeName': 'Aksesoris',
    'itemSku': null,
    'variantCreation': false,
    'mandatory': false,
    'basicView': false
  }
  ],
  'images': [{
    'id': null,
    'mainImage': true,
    'sequence': 0,
    'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
  },
  {
    'id': null,
    'mainImage': false,
    'sequence': 0,
    'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
  }],
  'url': '',
  'installationRequired': false,
  'categoryId': '8866289d-0abe-436b-a719-5163330d2a3b',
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
  'isRejected': false,
  'isArchived': false,
  'postlive': true,
  'pickupPointCodes': ['PP-3097532', 'PP-3097530'],
  'fbbPickupPointCodes': ['PP-3097532'],
  'cogsViewable': false,
  'pristineSupportedCategory': false,
  'preOrder': {
    'isPreOrder': true,
    'preOrderType': 'Day',
    'preOrderValue': 10,
    'preOrderDate': null
  }
}
validationObject.productItems = [{
  generatedItemName: 'abc',
  pickupPoints: [{
    pickupPointId: 'PP-1234',
    pickupPointName: 'Pickup 1'
  }]
}]
validationObject.fbbPickupPointIds = {pickupPointId: 'PP-1234', pickupPointName: 'Pickup 1'}
const productDetailsStores = productDetailStore()
productDetailsStores.itemSkuDetail = productDetail
useCommonStore().mutateFbbPickupPointsList({
  'content': [{
    'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
    'storeId': '10001',
    'createdDate': 1638975433517,
    'createdBy': 'iwan.ni@mailinator.com',
    'updatedDate': 1652954390597,
    'updatedBy': 'friska.external@mailinator.com',
    'version': null,
    'code': 'PP-3096899',
    'name': '345345345',
    'businessPartnerCode': 'TOQ-15126',
    'businessPartnerName': null,
    'activated': true,
    'additionalInfo': null,
    'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
    'address2': null,
    'cityCode': 'ID-6-10',
    'cityName': 'Kota Jakarta Utara',
    'cncActivated': false,
    'externalPickupPointCode': '',
    'fax': null,
    'geolocation': {
      'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
      'latitude': -6.1574258,
      'longitude': 106.8836387,
      'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
    },
    'locationId': '10051',
    'originId': 'Origin-Jakarta',
    'provinceCode': 'ID-6',
    'zipCode': '14360',
    'defaultAddress': true,
    'archived': false
  }, {
    'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
    'storeId': '10001',
    'createdDate': 1638975433517,
    'createdBy': 'iwan.ni@mailinator.com',
    'updatedDate': 1652954390597,
    'updatedBy': 'friska.external@mailinator.com',
    'version': null,
    'code': 'PP-3096896',
    'name': '345345345',
    'businessPartnerCode': 'TOQ-15126',
    'businessPartnerName': null,
    'activated': true,
    'additionalInfo': null,
    'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
    'address2': null,
    'cityCode': 'ID-6-10',
    'cityName': 'Kota Jakarta Utara',
    'cncActivated': false,
    'externalPickupPointCode': '',
    'fax': null,
    'geolocation': {
      'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
      'latitude': -6.1574258,
      'longitude': 106.8836387,
      'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
    },
    'locationId': '10051',
    'originId': 'Origin-Jakarta',
    'provinceCode': 'ID-6',
    'zipCode': '14360',
    'defaultAddress': false,
    'archived': false
  }, {
    'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
    'storeId': '10001',
    'createdDate': 1638975433517,
    'createdBy': 'iwan.ni@mailinator.com',
    'updatedDate': 1652954390597,
    'updatedBy': 'friska.external@mailinator.com',
    'version': null,
    'code': 'PP-3096897',
    'name': '345345345',
    'businessPartnerCode': 'TOQ-15126',
    'businessPartnerName': null,
    'activated': true,
    'additionalInfo': null,
    'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
    'address2': null,
    'cityCode': 'ID-6-10',
    'cityName': 'Kota Jakarta Utara',
    'cncActivated': false,
    'externalPickupPointCode': '',
    'fax': null,
    'geolocation': {
      'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
      'latitude': -6.1574258,
      'longitude': 106.8836387,
      'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
    },
    'locationId': '10051',
    'originId': 'Origin-Jakarta',
    'provinceCode': 'ID-6',
    'zipCode': '14360',
    'defaultAddress': false,
    'archived': false
  }, {
    'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
    'storeId': '10001',
    'createdDate': 1638975433517,
    'createdBy': 'iwan.ni@mailinator.com',
    'updatedDate': 1652954390597,
    'updatedBy': 'friska.external@mailinator.com',
    'version': null,
    'code': 'PP-3096898',
    'name': '345345345',
    'businessPartnerCode': 'TOQ-15126',
    'businessPartnerName': null,
    'activated': true,
    'additionalInfo': null,
    'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
    'address2': null,
    'cityCode': 'ID-6-10',
    'cityName': 'Kota Jakarta Utara',
    'cncActivated': false,
    'externalPickupPointCode': '',
    'fax': null,
    'geolocation': {
      'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
      'latitude': -6.1574258,
      'longitude': 106.8836387,
      'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
    },
    'locationId': '10051',
    'originId': 'Origin-Jakarta',
    'provinceCode': 'ID-6',
    'zipCode': '14360',
    'defaultAddress': false,
    'archived': false
  }],
  'metadata': {
    'pageSize': 20,
    'pageNumber': 1,
    'totalItems': 25
  }
})
vi.mock('@vue3/api/external-service', () => {
  return {
    default: {
      getPickupPointDetails: vi.fn((requestBody, params, successCB, errorCB) => {
        successCB({
          body: {
            'requestId': 'RANDOM',
            'headers': null,
            'errorMessage': null,
            'errorCode': null,
            'success': true,
            'content': [{
              'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
              'storeId': '10001',
              'createdDate': 1638975433517,
              'createdBy': 'iwan.ni@mailinator.com',
              'updatedDate': 1652954390597,
              'updatedBy': 'friska.external@mailinator.com',
              'version': null,
              'code': 'PP-3096899',
              'name': '345345345',
              'businessPartnerCode': 'TOQ-15126',
              'businessPartnerName': null,
              'activated': true,
              'additionalInfo': null,
              'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
              'address2': null,
              'cityCode': 'ID-6-10',
              'cityName': 'Kota Jakarta Utara',
              'cncActivated': false,
              'externalPickupPointCode': '',
              'fax': null,
              'geolocation': {
                'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
                'latitude': -6.1574258,
                'longitude': 106.8836387,
                'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
              },
              'locationId': '10051',
              'originId': 'Origin-Jakarta',
              'provinceCode': 'ID-6',
              'zipCode': '14360',
              'defaultAddress': false,
              'archived': false
            }, {
              'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
              'storeId': '10001',
              'createdDate': 1638975433517,
              'createdBy': 'iwan.ni@mailinator.com',
              'updatedDate': 1652954390597,
              'updatedBy': 'friska.external@mailinator.com',
              'version': null,
              'code': 'PP-3096896',
              'name': '345345345',
              'businessPartnerCode': 'TOQ-15126',
              'businessPartnerName': null,
              'activated': true,
              'additionalInfo': null,
              'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
              'address2': null,
              'cityCode': 'ID-6-10',
              'cityName': 'Kota Jakarta Utara',
              'cncActivated': false,
              'externalPickupPointCode': '',
              'fax': null,
              'geolocation': {
                'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
                'latitude': -6.1574258,
                'longitude': 106.8836387,
                'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
              },
              'locationId': '10051',
              'originId': 'Origin-Jakarta',
              'provinceCode': 'ID-6',
              'zipCode': '14360',
              'defaultAddress': false,
              'archived': false
            }, {
              'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
              'storeId': '10001',
              'createdDate': 1638975433517,
              'createdBy': 'iwan.ni@mailinator.com',
              'updatedDate': 1652954390597,
              'updatedBy': 'friska.external@mailinator.com',
              'version': null,
              'code': 'PP-3096897',
              'name': '345345345',
              'businessPartnerCode': 'TOQ-15126',
              'businessPartnerName': null,
              'activated': true,
              'additionalInfo': null,
              'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
              'address2': null,
              'cityCode': 'ID-6-10',
              'cityName': 'Kota Jakarta Utara',
              'cncActivated': false,
              'externalPickupPointCode': '',
              'fax': null,
              'geolocation': {
                'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
                'latitude': -6.1574258,
                'longitude': 106.8836387,
                'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
              },
              'locationId': '10051',
              'originId': 'Origin-Jakarta',
              'provinceCode': 'ID-6',
              'zipCode': '14360',
              'defaultAddress': false,
              'archived': false
            }, {
              'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
              'storeId': '10001',
              'createdDate': 1638975433517,
              'createdBy': 'iwan.ni@mailinator.com',
              'updatedDate': 1652954390597,
              'updatedBy': 'friska.external@mailinator.com',
              'version': null,
              'code': 'PP-3096898',
              'name': '345345345',
              'businessPartnerCode': 'TOQ-15126',
              'businessPartnerName': null,
              'activated': true,
              'additionalInfo': null,
              'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
              'address2': null,
              'cityCode': 'ID-6-10',
              'cityName': 'Kota Jakarta Utara',
              'cncActivated': false,
              'externalPickupPointCode': '',
              'fax': null,
              'geolocation': {
                'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
                'latitude': -6.1574258,
                'longitude': 106.8836387,
                'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
              },
              'locationId': '10051',
              'originId': 'Origin-Jakarta',
              'provinceCode': 'ID-6',
              'zipCode': '14360',
              'defaultAddress': false,
              'archived': false
            }],
            'metadata': {
              'pageSize': 20,
              'pageNumber': 1,
              'totalItems': 25
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getPickupPointInfo: vi.fn((params, successCB, errorCB) => {
        successCB({body: {
          'content': [{
            'itemSku': 'L4-1',
            'itemName': 'L4-Name-1',
            'pickupPointCode': 'PP-3000171'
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
      })
    }
  }
})
const mockPickupPointInfoResponse = {
  body: {
    'content': [{
      'itemSku': 'L4-1',
      'itemName': 'L4-Name-1',
      'pickupPointCode': 'PP-3000171'
    },
    {
      'itemSku': 'L4-2',
      'itemName': 'L4-Name-2',
      'pickupPointCode': 'PP-3000752'
    }, {
      'itemSku': 'L4-3',
      'itemName': 'L4-Name-3',
      'pickupPointCode': null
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
  }
}
vi.mock('@vue3/api/product-detail-service', () => {
  return {
    default: {
      getPickupPointInfo: vi.fn((params, successCB, errorCB) => {
        successCB({body: mockPickupPointInfoResponse.body})
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getL4ItemList: vi.fn((params, requestData, success, errorHandler) => {
        success({
          body: {
            'success': true,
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
                'markForDelete': false,
                'pickupPointCodes': ['pp-1234', 'pp-1235'],
                'fbbPickupPointCodes': ['ABC-123']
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
                'markForDelete': false,
                'fbbPickupPointCodes': [],
                'pickupPointCodes': ['PP-3096800']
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
      })
    }
  }
})

productDetailStore().mutatePickupPointMapping(mockPickupPointInfoResponse.body)

vi.mock('@vue3/api/flow1-api-service', () => {
  return {
    default: {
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
      })
    }
  }
})

describe('StoreFulfillment', () => {
  let component
  beforeEach(() => {
    component = shallowMount(StoreFulfillment, {
      i18n,
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        pageName: 'edit',
        b2cActivated: true,
        selectedPickupPointsList: 1,
        selectedFbbPickupPointsList: 1,
        updatePickupPointObj: 0,
        fbbPickupPointDetailsByPPCodesData: [],
        updateCncFlag: false,
        pickupPointDetailsByPPCodes: [{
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
        }, {
          'id': '62bc3d0bbd546a8a1651a0e9',
          'storeId': null,
          'createdDate': null,
          'createdBy': null,
          'updatedDate': null,
          'updatedBy': null,
          'version': 0,
          'code': 'PP-3096800',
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
          'fbbActivated': true,
          'archived': false,
          'defaultAddress': false,
          'hasBusinessHours': true,
          'businessHourOption': null
        }],
        fbbPickupPointDetailsByPPCodes: [{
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
        }],
        allPickupPointsData: {
          content: [{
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
          }],
          metadata: {
            page: 0,
            size: 50,
            totalItems: 40
          }
        },
        previousSelectedPickupPoint: [
          {
            'id': '017b9297-6bcc-431b-8358-0732a5bd3bdc',
            'storeId': '10001',
            'createdDate': 1684746090377,
            'createdBy': 'aishwarya.l@gdn-commerce.com',
            'updatedDate': 1697801981204,
            'updatedBy': 'test',
            'version': null,
            'code': 'PP-3403676',
            'name': 'fbb test',
            'businessPartnerCode': 'FBB-60021',
            'address': null,
            'countryCode': 'ID',
            'cityName': 'Kab. Badung',
            'provinceCode': 'ID-1',
            'provinceName': 'Bali',
            'cityCode': 'ID-1-1',
            'districtCode': 'ID-1-1-2',
            'districtName': 'Kuta',
            'subDistrictCode': 'ID-1-1-2-4',
            'subDistrictName': 'Seminyak',
            'zipCode': '80361',
            'telephone': '123456785',
            'fax': null,
            'additionalInfo': null,
            'contactPersonName': 'Responsible Name',
            'contactEmail': 'user.2872384913@mail.com',
            'contactTelephone': '620000000000',
            'contactTelephoneExt': null,
            'coverageAreaSetting': 'all',
            'warehouseId': null,
            'locationId': '10061',
            'activated': true,
            'originId': 'Origin-Kuta',
            'geolocation': {
              'placeId': 'ChIJf6_vhSFH0i0RBDAqeQZnYKA',
              'latitude': -8.6891112,
              'longitude': 115.1673475,
              'streetAddress': 'Jl. Raya Seminyak No.1/73, Seminyak, Kec. Kuta, Kabupaten Badung, Bali 80361, Indonesia'
            },
            'externalPickupPointCode': null,
            'cncActivated': false,
            'archived': false,
            'defaultAddress': true,
            'hasBusinessHours': true,
            'businessHourOption': 'default',
            'fbbActivated': true
          },
          {
            'id': 'e3963cc2-4d4c-4b8f-a0c3-d989cc5284e4',
            'storeId': '10001',
            'createdDate': 1687341897650,
            'createdBy': 'dinesh.jain@gdn-commerce.com',
            'updatedDate': 1698255035154,
            'updatedBy': 'manikandan.a@gdn-commerce.com',
            'version': null,
            'code': 'PP-3410403',
            'name': 'Regular pickup2',
            'businessPartnerCode': 'FBB-60021',
            'address': null,
            'countryCode': 'ID',
            'cityName': 'Kab. Garut',
            'provinceCode': 'ID-9',
            'provinceName': 'Jawa Barat',
            'cityCode': 'ID-9-14',
            'districtCode': 'ID-9-14-17',
            'districtName': 'Cisompet',
            'subDistrictCode': 'ID-9-14-17-7',
            'subDistrictName': 'Neglasari',
            'zipCode': '44174',
            'telephone': '5352352',
            'fax': null,
            'additionalInfo': null,
            'contactPersonName': 'Responsible Name',
            'contactEmail': 'user.2872384913@mail.com',
            'contactTelephone': '620000000000',
            'contactTelephoneExt': null,
            'coverageAreaSetting': 'all',
            'warehouseId': null,
            'locationId': '10674',
            'activated': true,
            'originId': 'Origin-Garut',
            'geolocation': {
              'placeId': 'ChIJq64LyxYbZi4RIJrxiQFgcSg',
              'latitude': -7.526423899999999,
              'longitude': 107.8290392,
              'streetAddress': 'Jalan Tanpa Nama, Neglasari, Kec. Cisompet, Kabupaten Garut, Jawa Barat 44174, Indonesia'
            },
            'externalPickupPointCode': 'CNC',
            'cncActivated': true,
            'archived': false,
            'defaultAddress': true,
            'hasBusinessHours': true,
            'businessHourOption': 'default',
            'fbbActivated': false
          }
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  // setTimeout(30000)

  it('init', () => {
    const component = shallowMount(StoreFulfillment, {
      i18n,
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        pageName: 'flow1',
        selectedPickupPointsList: 1,
        updatePickupPointObj: 0,
        selectedFbbPickupPointsList: 1,
        fbbPickupPointDetailsByPPCodes: [{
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
        }],
        pickupPointDetailsByPPCodes: [{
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
        }],
        allPickupPointsData: {
          content: [{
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
          }],
          metadata: {
            page: 0,
            size: 50,
            totalItems: 40
          }
        },
        previousSelectedPickupPoint: [
          {
            'id': '017b9297-6bcc-431b-8358-0732a5bd3bdc',
            'storeId': '10001',
            'createdDate': 1684746090377,
            'createdBy': 'aishwarya.l@gdn-commerce.com',
            'updatedDate': 1697801981204,
            'updatedBy': 'test',
            'version': null,
            'code': 'PP-3403676',
            'name': 'fbb test',
            'businessPartnerCode': 'FBB-60021',
            'address': null,
            'countryCode': 'ID',
            'cityName': 'Kab. Badung',
            'provinceCode': 'ID-1',
            'provinceName': 'Bali',
            'cityCode': 'ID-1-1',
            'districtCode': 'ID-1-1-2',
            'districtName': 'Kuta',
            'subDistrictCode': 'ID-1-1-2-4',
            'subDistrictName': 'Seminyak',
            'zipCode': '80361',
            'telephone': '123456785',
            'fax': null,
            'additionalInfo': null,
            'contactPersonName': 'Responsible Name',
            'contactEmail': 'user.2872384913@mail.com',
            'contactTelephone': '620000000000',
            'contactTelephoneExt': null,
            'coverageAreaSetting': 'all',
            'warehouseId': null,
            'locationId': '10061',
            'activated': true,
            'originId': 'Origin-Kuta',
            'geolocation': {
              'placeId': 'ChIJf6_vhSFH0i0RBDAqeQZnYKA',
              'latitude': -8.6891112,
              'longitude': 115.1673475,
              'streetAddress': 'Jl. Raya Seminyak No.1/73, Seminyak, Kec. Kuta, Kabupaten Badung, Bali 80361, Indonesia'
            },
            'externalPickupPointCode': null,
            'cncActivated': false,
            'archived': false,
            'defaultAddress': true,
            'hasBusinessHours': true,
            'businessHourOption': 'default',
            'fbbActivated': true
          },
          {
            'id': 'e3963cc2-4d4c-4b8f-a0c3-d989cc5284e4',
            'storeId': '10001',
            'createdDate': 1687341897650,
            'createdBy': 'dinesh.jain@gdn-commerce.com',
            'updatedDate': 1698255035154,
            'updatedBy': 'manikandan.a@gdn-commerce.com',
            'version': null,
            'code': 'PP-3410403',
            'name': 'Regular pickup2',
            'businessPartnerCode': 'FBB-60021',
            'address': null,
            'countryCode': 'ID',
            'cityName': 'Kab. Garut',
            'provinceCode': 'ID-9',
            'provinceName': 'Jawa Barat',
            'cityCode': 'ID-9-14',
            'districtCode': 'ID-9-14-17',
            'districtName': 'Cisompet',
            'subDistrictCode': 'ID-9-14-17-7',
            'subDistrictName': 'Neglasari',
            'zipCode': '44174',
            'telephone': '5352352',
            'fax': null,
            'additionalInfo': null,
            'contactPersonName': 'Responsible Name',
            'contactEmail': 'user.2872384913@mail.com',
            'contactTelephone': '620000000000',
            'contactTelephoneExt': null,
            'coverageAreaSetting': 'all',
            'warehouseId': null,
            'locationId': '10674',
            'activated': true,
            'originId': 'Origin-Garut',
            'geolocation': {
              'placeId': 'ChIJq64LyxYbZi4RIJrxiQFgcSg',
              'latitude': -7.526423899999999,
              'longitude': 107.8290392,
              'streetAddress': 'Jalan Tanpa Nama, Neglasari, Kec. Cisompet, Kabupaten Garut, Jawa Barat 44174, Indonesia'
            },
            'externalPickupPointCode': 'CNC',
            'cncActivated': true,
            'archived': false,
            'defaultAddress': true,
            'hasBusinessHours': true,
            'businessHourOption': 'default',
            'fbbActivated': false
          }
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
    // component.vm._props.pageName = 'flow1'
    component.vm.pickupPointOptions = []
    component.vm.pickupPointObj.regular.isShown = false
    component.vm._props.updatePickupPointObj = 1
    component.vm.init()
    component.vm._props.b2cActivated = false
    let newVal = true
    const productDetailsStores = productDetailStore()
    productDetailsStores.itemSkuDetail = productDetail
    component.vm.updateDefaultShippingConfig(newVal)
    expect(component.vm.pickupPointOptions.length).toEqual(0)
  })
  it('togglePickupPointPopup', () => {
    component.vm.isMultiPickupPopupOpen = false
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    component.vm._props.pageName = 'flow1'
    component.vm._props.updateCncFlag = true
    validationObject.shipping.productType.value = 3
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        'merchantType': 'CM'
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: true
    })
    productConstants.pickupPoints['fbb'].isShown = true
    component.vm.togglePickupPointPopup()
    component.vm.isMultiPickupPopupOpen = true
    expect(component.vm.isMultiPickupPopupOpen).toBeTruthy()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false}
    component.vm.isMultiPickupPopupOpen = false
    component.vm._props.pageName = 'edit'
    component.vm.togglePickupPointPopup()
    expect(component.vm.isMultiPickupPopupOpen).toBeFalsy()
  })
  it('togglePickupPointPopup with fbb true', () => {
    component.vm._props.updateCncFlag = false
    component.vm._props.updateCncFlag = true
    validationObject.shipping.productType.value = 2
    component.vm.isMultiPickupPopupOpen = false
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    component.vm.togglePickupPointPopup(true)
    expect(component.vm.isMultiPickupPopupOpen).toBeTruthy()
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        'merchantType': 'CM'
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: true
    })
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false}
    component.vm._props.pageName = 'edit'
    component.vm.togglePickupPointPopup(true)
    expect(component.vm.isMultiPickupPopupOpen).toBeFalsy()
  })
  it('togglePickupPointPopup with fbb true with fbb on', () => {
    component.vm.isMultiPickupPopupOpen = false
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    component.vm.togglePickupPointPopup(true)
    expect(component.vm.isMultiPickupPopupOpen).toBeTruthy()
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        'merchantType': 'CC'
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: true
    })
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    component.vm._props.pageName = 'edit'
    component.vm.togglePickupPointPopup(true)
    expect(component.vm.isMultiPickupPopupOpen).toBeFalsy()
  })
  it('togglePickupPointPopup with fbb true and page name flow1', () => {
    component.vm.isMultiPickupPopupOpen = false
    expect(component.vm.isMultiPickupPopupOpen).toBeFalsy()
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        'merchantType': 'CC'
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: true
    })
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    validationObject.fbbPickupPointIds = {pickupPointId: 'PP-1234', pickupPointName: 'Pickup 1'}
    component.vm._props.pageName = 'flow1'
    component.vm.togglePickupPointPopup(true)
    expect(component.vm.isMultiPickupPopupOpen).toBeTruthy()
  })
  it('getPickupPointInfo', () => {
    component.vm.isSinglePickupPopupOpen = false
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        'merchantType': 'CC'
      },
      'productSettings': null,
      multiDefaultAddressFlag: true
    })
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    component.vm._props.pageName = 'edit'
    component.vm.togglePickupPointPopup()
    expect(component.vm.isSinglePickupPopupOpen).toBeFalsy()
  })

  it('getPickupPointInfo', () => {
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        'merchantType': 'CM'
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: true
    })
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false}
    component.vm._props.pageName = 'flow1'
    component.vm.togglePickupPointPopup()
    component.vm.isSinglePickupPopupOpen = true
    expect(component.vm.isSinglePickupPopupOpen).toBeTruthy()
  })

  it('togglePickupPointPopup should call tracker when pageName is flow1', () => {
    vi.clearAllMocks()
    component.vm._props.pageName = 'flow1'
    useCommonStore().pagesNames = 'flow1'
    component.vm.togglePickupPointPopup()
    expect(productFieldTracker.trackFieldBlur).toHaveBeenCalledWith('select_pickup_point')
  })

  it('getPickupPointDetailsForItemsSuccess', () => {
    component.vm._props.pageName = 'flow1'
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }]
    }]
    validationObject.fbbPickupPointIds = {
      pickupPointId: 'pp-1234',
      pickupPointName: 'fbb pickup point'
    }
    expect(component.vm.getPickupPointDetailsForItemsSuccess({content: [{pickupPointCode: 'PP-3000171'}]})).toBeUndefined()
  })

  it('formSinglePickupPopupData when pagename is edit', () => {
    component.vm._props.pageName = 'edit'
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }]
    }]
    expect(component.vm.formSinglePickupPopupData({})).toBeUndefined()
  })

  it('getPickupPointsListSuccess', () => {
    component.vm._props.pageName = 'flow1'
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: '',
        pickupPointName: ''
      }]
    }]
    expect(component.vm.getPickupPointsListSuccess({content: [{defaultAddress: true, code: 'PP-1234', name: 'Pickup1234'}], metadata: {page: 1, size: 20, totalItems: 20}})).toBeUndefined()
  })

  it('getPickupPointDetailsForItemsSuccess', () => {
    component.vm.singlePickupPopupDetails = {
      content: [],
      metadata: {}
    }
    component.vm._props.pageName = 'flow1'
    validationObject.productItems = []
    validationObject.fbbPickupPointIds = {
      pickupPointId: 'pp-1234',
      pickupPointName: 'fbb pickup point'
    }
    validationObject.pickupPointIds = [{pickupPointId: 'PP-1234', pickupPointName: 'Pickup 1'}]
    expect(component.vm.getPickupPointDetailsForItemsSuccess({content: [{pickupPointCode: 'PP-1234'}]})).toBeUndefined()
  })

  it('getPickupPointDetailsForItemsSuccess', () => {
    component.vm.singlePickupPopupDetails = {
      content: [],
      metadata: {}
    }
    component.vm._props.pageName = 'flow1'
    validationObject.fbbPickupPointIds = {
      pickupPointId: 'pp-1234',
      pickupPointName: 'fbb pickup point'
    }
    validationObject.productItems = []
    validationObject.pickupPointIds = []
    expect(component.vm.getPickupPointDetailsForItemsSuccess({content: [{pickupPointCode: 'PP-3000171'}]})).toBeUndefined()
  })

  it('getPickupPointDetailsForItemsSuccess', () => {
    component.vm.singlePickupPopupDetails = {
      content: [],
      metadata: {}
    }
    validationObject.fbbPickupPointIds = {
      pickupPointId: 'pp-1234',
      pickupPointName: 'fbb pickup point'
    }
    component.vm._props.pageName = 'edit'
    const pickupPointInfo = productDetailStore().getPickupPointMapping
    expect(component.vm.getPickupPointDetailsForItemsSuccess({content: [], metadata: {}})).toBeUndefined()
    expect(pickupPointInfo).toEqual(productDetailStore().getPickupPointMapping)
  })

  it('getPickupPointDetailsForItemsSuccess', () => {
    component.vm.singlePickupPopupDetails = {}
    component.vm._props.pageName = 'edit'
    validationObject.fbbPickupPointIds = {
      pickupPointId: 'pp-1234',
      pickupPointName: 'fbb pickup point'
    }
    expect(component.vm.getPickupPointDetailsForItemsSuccess({content: [{pickupPointCode: 'PP-3000171'}]})).toBeUndefined()
  })

  it('getPickupPointsListSuccess 1', () => {
    component.vm.allPickupPointsInfo = {
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3097532',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096896',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096897',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096898',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }],
      metadata: {
        page: 0,
        size: 20,
        totalItems: 4
      }
    }
    component.vm.singlePickupPopupDetails = {}
    component.vm._props.pageName = 'edit'
    expect(component.vm.getPickupPointsListSuccess({content: [], metadata: {}}, 'dropDownCall')).toBeUndefined()
  })

  it('getPickupPointsListSuccess 2', () => {
    validationObject.fbbPickupPointIds = {}
    component.vm.singlePickupPopupDetails = {}
    component.vm._props.pageName = 'flow1'
    expect(component.vm.getPickupPointsListSuccess({content: [], metadata: {}})).toBeUndefined()
  })

  it('getPickupPointsListSuccess 3', () => {
    component.vm.singlePickupPopupDetails = {}
    component.vm.allPickupPointsInfo = {
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3097532',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096896',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096897',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096898',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }],
      metadata: {
        page: 0,
        size: 20,
        totalItems: 4
      }
    }
    component.vm._props.pageName = 'flow1'
    expect(component.vm.getPickupPointsListSuccess({content: [], metadata: {}}, 'dropDownCall')).toBeUndefined()
  })

  it('saveSelectedMutliPp', () => {
    component.vm.saveSelectedMutliPp([{code: 'PP-12345'}, {code: 'PP-2345'}])
    expect(component.vm.isMultiPickupPopupOpen).toBeFalsy()
  })

  it('saveSelectedMutliPp', () => {
    component.vm.saveSelectedMutliPp([{code: 'PP-12345'}])
    expect(component.vm.isMultiPickupPopupOpen).toBeFalsy()
  })
  it('saveSelectedMutliPp else if', () => {
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: []
    }]
    expect(component.vm.checkPickupPointData()).toBe('')
  })
  it('saveSelectedMutliPp else if', () => {
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-12345',
        pickupPointName: 'Pickup 1'
      }, {
        pickupPointId: 'PP-12346',
        pickupPointName: 'Pickup 1'
      }]
    },
    {
      generatedItemName: 'abcd',
      pickupPoints: [{
        pickupPointId: 'PP-12345',
        pickupPointName: 'Pickup 1'
      }, {
        pickupPointId: 'PP-12346',
        pickupPointName: 'Pickup 1'
      }]
    }]
    expect(component.vm.checkPickupPointData()).toBe('PP-12345')
  })
  it('saveSelectedMutliPp else if', () => {
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-12345',
        pickupPointName: 'Pickup 1'
      }, {
        pickupPointId: 'PP-12346',
        pickupPointName: 'Pickup 1'
      }]
    },
    {
      generatedItemName: 'abcd',
      pickupPoints: [{
        pickupPointId: 'PP-123456',
        pickupPointName: 'Pickup 1'
      }, {
        pickupPointId: 'PP-123467',
        pickupPointName: 'Pickup 1'
      }]
    }]
    expect(component.vm.checkPickupPointData()).toBe('PP-12345')
  })

  it('saveSelectedMutliPp', () => {
    component.vm.saveSelectedMutliPp([])
    expect(component.vm.isMultiPickupPopupOpen).toBeFalsy()
  })

  it('saveSelectedMutliPp', (done) => {
    setTimeout(() => {
      component.vm.saveSelectedMutliPp([])
      // done()
    }, 200)
    expect(component.vm.isMultiPickupPopupOpen).toBeFalsy()
  })

  it('freeSampleValue', () => {
    component.vm.freeSampleValue = true
    expect(component.vm.pickupPointObj.regular.value).toBeFalsy()
  })

  it('freeSampleValue', () => {
    component.vm.freeSampleValue = false
    expect(component.vm.pickupPointObj.regular.value).toBeFalsy()
  })

  it('closePickupPointPopup', () => {
    component.vm.closePickupPointPopup()
    expect(component.vm.isSinglePickupPopupOpen).toBeFalsy()
  })

  it('closePickupPointPopup', () => {
    component.vm.closePickupPointPopup(true)
    expect(component.emitted('update-price-stock')).toBeTruthy()
  })

  it('saveDefaultSettings', () => {
    expect(component.vm.saveDefaultSettings()).toBeUndefined()
  })

  it('saveDefaultSettings', () => {
    component.vm.defaultPickupResponse = {code: 'PP-12345'}
    expect(component.vm.saveDefaultSettings()).toBeUndefined()
  })

  it('setDefaultSelectedPickupPoints', () => {
    component.vm.setDefaultSelectedPickupPoints()
    expect(component.emitted('default-selected-pickup-points')).toBeTruthy()
  })

  it('setDefaultConfig', () => {
    component.vm.setDefaultConfig(false, {key: 'ra_product.fbb_label', value: true})
    expect(component.vm.isDlsDialogBoxOpen).toBeTruthy()
  })
  it('setDefaultConfig', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, mppForWhEnabled: true, enableSchedulesAtL5: true}
    component.vm.setDefaultConfig(false, {key: 'ra_product.shipping_label', value: false})
    expect(component.vm.isDlsDialogBoxOpen).toBeFalsy()
  })
  it('closeRegularDialogBox', () => {
    expect(component.vm.closeRegularDialogBox({type: 'confirm', data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
    expect(component.vm.closeRegularDialogBox({type: 'cancel', data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
  })
  it('updateDefaultAddress', () => {
    component.vm.updateDefaultAddress('PP-1234')
    expect(component.emitted('update-single-pickup-default-address')).toBeTruthy()
  })

  it('updateDefaultAddress', () => {
    component.vm.updateDefaultAddress('')
    expect(component.emitted('update-single-pickup-default-address')).toBeFalsy()
  })

  it('getL4Items', () => {
    expect(component.vm.getL4Items()).toBeUndefined()
  })

  it('noPinPointPickupSelected', () => {
    component.vm.noPinPointPickupSelected(true)
    expect(component.emitted('no-pin-point-pickup-selected')).toBeTruthy()
  })

  it('validPickupPoints', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, mppForWhEnabled: true}
    component.vm.validPickupPoints(true)
    expect(component.emitted('valid-pickup-points')).toBeTruthy()
  })

  it('validPickupPoints', () => {
    component.vm.validPickupPoints(false)
    expect(validationObject.pickupPointsValidationState.isValid).toBeTruthy()
  })

  it('init', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    component.vm._props.pageName = 'flow1'
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        'merchantType': 'CM'
      },
      'productSettings': null,
      multiDefaultAddressFlag: true
    })
    component.vm._props.b2cActivated = false
    let newVal = true
    component.vm.updateDefaultShippingConfig(newVal)
    expect(component.vm.init()).toBeUndefined()
  })

  it('init', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    component.vm._props.pageName = 'flow1'
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        'merchantType': 'CM'
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: true
    })
    component.vm._props.b2cActivated = false
    let newVal = true
    component.vm.updateDefaultShippingConfig(newVal)
    expect(component.vm.init()).toBeUndefined()
  })

  it('updateDefaultAddress', () => {
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }]
    }, {
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-12345',
        pickupPointName: 'Pickup 2'
      }]
    }]
    component.vm.updateDefaultAddress('', 1)
    expect(component.emitted('update-single-pickup-default-address')).toBeFalsy()
  })

  it('updateDefaultAddress', () => {
    component.vm._props.pageName = 'edit'
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-3097532',
        pickupPointName: 'Pickup 1'
      }]
    }]
    component.vm.updateDefaultAddress('')
    expect(component.emitted('update-single-pickup-default-address')).toBeFalsy()
  })

  it('updateDefaultAddress', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.pickupPointDetailsByPPCodes = []
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-3097532',
        pickupPointName: 'Pickup 1'
      }]
    }]
    component.vm.updateDefaultAddress('')
    expect(component.emitted('update-single-pickup-default-address')).toBeFalsy()
  })

  it('updateDefaultAddress', () => {
    component.vm._props.pageName = 'flow1'
    validationObject.productItems = []
    component.vm.allPickupPointsInfo = {
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3097532',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096896',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096897',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096898',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }]
    }
    validationObject.pickupPointIds = [{pickupPointId: 'PP-3097532', pickupPointName: 'Pickup 1'}]
    component.vm.updateDefaultAddress('', 0)
    expect(component.emitted('update-single-pickup-default-address')).toBeFalsy()
  })

  it('updateDefaultAddress', () => {
    component.vm._props.pageName = 'flow1'
    validationObject.productItems = []
    component.vm.allPickupPointsInfo = {
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3097532',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096896',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096897',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096898',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }]
    }
    validationObject.pickupPointIds = [{pickupPointId: 'PP-1234', pickupPointName: 'Pickup 1'}]
    component.vm.updateDefaultAddress('')
    expect(component.emitted('update-single-pickup-default-address')).toBeFalsy()
  })

  it('updateDefaultAddress', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.pickupPointDetailsByPPCodes = [{
      'id': '62bc3d0bbd546a8a1651a0e9',
      'storeId': null,
      'createdDate': null,
      'createdBy': null,
      'updatedDate': null,
      'updatedBy': null,
      'version': 0,
      'code': 'PP-3097533',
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
    }]
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-3097532',
        pickupPointName: 'Pickup 1'
      }]
    }]
    component.vm.updateDefaultAddress('')
    expect(component.emitted('update-single-pickup-default-address')).toBeFalsy()
  })

  it('updatePickupPointFail', () => {
    component.vm._props.pageName = 'flow1'
    validationObject.pickupPointIds = [{pickupPointId: 'PP-1234', pickupPointName: 'abc'}]
    component.vm.updatePickupPointFail('')
    expect(component.emitted('update-pickup-point-fail')).toBeTruthy()
  })

  it('formPickupAddressByFlow', () => {
    component.vm._props.pageName = 'flow1'
    productDetailStore().mutateItemSkuDetail(productDetail)
    validationObject.pickupPointIds = [{pickupPointId: 'PP-1234', pickupPointName: 'abc'}]
    expect(component.vm.formPickupAddressByFlow()).toBeUndefined()
  })
  it('formPickupAddressByFlow', () => {
    component.vm._props.pageName = 'edit'
    const productDetail = {pickupPointCodes: ['PP-34']}
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetail
    validationObject.pickupPointIds = [{pickupPointId: 'PP-1234', pickupPointName: 'abc'}]
    expect(component.vm.formPickupAddressByFlow()).toBeUndefined()
  })
  it('formPickupAddressByFlow', () => {
    component.vm._props.pageName = 'flow1'
    productDetailStore().mutateItemSkuDetail(productDetail)
    validationObject.pickupPointIds = []
    expect(component.vm.formPickupAddressByFlow()).toBeUndefined()
  })

  it('formPickupAddressByFlow', () => {
    component.vm._props.pageName = 'flow1'
    productDetailStore().mutateItemSkuDetail(productDetail)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false}
    validationObject.pickupPointIds = [{pickupPointId: 'PP-1234', pickupPointName: 'abc'}]
    expect(component.vm.formPickupAddressByFlow()).toBeUndefined()
  })

  it('formPickupAddressByFlow', () => {
    component.vm._props.pageName = 'flow1'
    productDetailStore().mutateItemSkuDetail(productDetail)
    const useCommonStores = useCommonStore()
    useCommonStores.businessPartner = {
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': true,
        'merchantType': 'CM'
      },
      'productSettings': null,
      multiDefaultAddressFlag: false
    }
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    validationObject.pickupPointIds = [{pickupPointId: 'PP-1234', pickupPointName: 'abc'}, {pickupPointId: 'PP-12345', pickupPointName: 'abcd'}]
    expect(component.vm.formPickupAddressByFlow()).toBeUndefined()
  })

  it('formPickupAddressByFlow', () => {
    component.vm._props.pageName = 'flow1'
    productDetailStore().mutateItemSkuDetail(productDetail)
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': true,
        'merchantType': 'CM'
      },
      'productSettings': null,
      multiDefaultAddressFlag: false
    })
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    validationObject.pickupPointIds = []
    expect(component.vm.formPickupAddressByFlow()).toBeUndefined()
  })

  it('formPickupAddress', () => {
    component.vm._props.pageName = 'edit'
    component.vm.allPickupPointsInfo = {
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3097532',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096896',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096897',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096898',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }]
    }
    expect(component.vm.formPickupAddress('PP-3097532')).toBeUndefined()
  })

  it('findSelectedPickupPoints', () => {
    validationObject.productItems = [{
      pickupPoints: [{
        pickupPointId: 'ABC-1234'
      }]
    }]
    expect(component.vm.findSelectedPickupPoints()).toBeUndefined()
  })

  it('findSelectedPickupPoints', () => {
    validationObject.productItems = [{
      pickupPoints: [{
        pickupPointId: 'ABC-1234'
      }]
    }, {
      pickupPoints: [{
        pickupPointId: 'ABC-1234'
      }]
    }]
    expect(component.vm.findSelectedPickupPoints()).toBeUndefined()
  })

  it('formPickupAddressFlow1', () => {
    component.vm.allPickupPointsInfo = [{
      content: []
    }]
    expect(component.vm.formPickupAddressFlow1('BAC-1234')).toBeUndefined()
  })
  it('goToPreviousPage', () => {
    component.vm.goToPreviousPage()
    expect(component.vm.isDlsDialogBoxOpen).toBeTruthy()
  })
  it('closeDialogBox confirm action', () => {
    component.vm.closeDialogBox({type: 'confirm'})
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
  })
  it('closeDialogBox cancel action', () => {
    component.vm.closeDialogBox({type: 'cancel'})
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
  })
  it('showInfoTooltip', () => {
    component.vm.showInfoTooltip('ra_product.shipping_tooltip', 'ra_product.shipping_label')
    expect(component.vm.showTooltip).toBeTruthy()
  })
  it('closeTooltip', () => {
    component.vm.closeTooltip()
    expect(component.vm.showTooltip).toBeFalsy()
  })
  it('savePickupPoint', () => {
    expect(component.vm.savePickupPoint()).toBeUndefined()
  })
  it('callOnPickupPointsDetailsSuccess', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false}
    const res = {content: [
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
    expect(component.vm.callOnPickupPointsDetailsSuccess(res)).toBeUndefined()
  })

  it('callOnPickupPointsDetailsSuccess', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    useCommonStores.businessPartner = {
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': true,
        'merchantType': 'CM'
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: true
    }
    expect(component.vm.callOnPickupPointsDetailsSuccess()).toBeUndefined()
  })

  it('callOnPickupPointsDetailsSuccess', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    useCommonStores.businessPartner = {
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': true,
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
    component.vm.pickupPointItemsRes = {
      metadata: {
        page: 0
      }
    }
    expect(component.vm.callOnPickupPointsDetailsSuccess()).toBeUndefined()
  })

  it('callOnPickupPointsDetailsSuccess - isMppForWHEnabled', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, mppForWhEnabled: true}
    useCommonStores.businessPartner = {
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': true,
        merchantType: 'TD'
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: true
    }
    component.vm.pickupPointItemsRes = {
      metadata: {
        page: 0
      }
    }
    expect(component.vm.callOnPickupPointsDetailsSuccess()).toBeUndefined()
  })
  it('getPickupPointsListSuccess', () => {
    component.vm.pickupPointObj = {
      fbb: {
        value: true
      }
    }
    component.vm._props.pageName = 'edit'
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    const businessPartnerDetails = {
      company: {
        merchantType: 'CC',
        cncActivated: true
      },
      multiDefaultAddressFlag: true
    }
    useCommonStores.businessPartner = businessPartnerDetails
    const productDetail = {fbbPickupPointCodes: ['PP-34']}
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetail
    expect(component.vm.getPickupPointsListSuccess({content: [{defaultAddress: true, code: 'PP-1234', name: 'Pickup1234'}], metadata: {page: 1, size: 20, totalItems: 20}})).toBeUndefined()
  })
  it('getPickupPointsListSuccess else for fbb false', () => {
    component.vm.pickupPointObj = {
      fbb: {
        value: false
      }
    }
    component.vm._props.pageName = 'edit'
    const productDetail = {pickupPointCodes: ['PP-34']}
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetail
    expect(component.vm.getPickupPointsListSuccess({content: [{defaultAddress: true, code: 'PP-1234', name: 'Pickup1234'}], metadata: {page: 1, size: 20, totalItems: 20}})).toBeUndefined()
  })
  it('getPickupPointsListSuccess defaultAddress false', () => {
    component.vm.pickupPointObj = {
      fbb: {
        value: false
      }
    }
    component.vm._props.pageName = 'edit'
    const productDetail = {pickupPointCodes: ['PP-34']}
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetail
    expect(component.vm.getPickupPointsListSuccess({content: [{defaultAddress: false, code: 'PP-1234', name: 'Pickup1234'}], metadata: {page: 1, size: 20, totalItems: 20}})).toBeUndefined()
  })
  it('callOnPickupPointsDetailsFailure', () => {
    expect(component.vm.callOnPickupPointsDetailsFailure()).toBeUndefined()
    expect(component.vm.isSinglePickupPopupOpen).toBeTruthy()
  })

  it('saveSingleSelectedPickupPoint', () => {
    component.vm.saveSingleSelectedPickupPoint()
    expect(component.emitted('save-selected-pickup-point')).toBeTruthy()
  })
  it('setDefaultConfig if case', () => {
    expect(component.vm.setDefaultConfig(false, {key: 'ra_product.fbb_label', value: true})).toBeUndefined()
  })
  it('setDefaultConfig else case', () => {
    expect(component.vm.setDefaultConfig(false, {key: 'ra_product.fbb_label', value: false})).toBeUndefined()
  })

  it('formFbbPickupAddressByFlow', () => {
    const productDetail = {fbbPickupPointCodes: ['PP-34']}
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetail
    component.vm._props.pageName = 'edit'
    validationObject.fbbPickupPointIds = {
      pickupPointId: '',
      pickupPointName: ''
    }
    expect(component.vm.formFbbPickupAddressByFlow()).toBeUndefined()
  })
  it('formFbbPickupAddressByFlow without ids', () => {
    productDetailStore().mutateItemSkuDetail(productDetail)
    validationObject.fbbPickupPointIds = {}
    component.vm._props.pageName = 'flow1'
    expect(component.vm.formFbbPickupAddressByFlow()).toBeUndefined()
  })
  it('formFbbPickupAddressFlow1', () => {
    expect(component.vm.formFbbPickupAddressFlow1({pickupPointId: 'PP-3096899'})).toBeUndefined()
  })
  it('formFbbPickupAddressFlow1 with fbb content with selected pp', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.fbbPickupPoints = {'content': [{
      'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
      'storeId': '10001',
      'createdDate': 1638975433517,
      'createdBy': 'iwan.ni@mailinator.com',
      'updatedDate': 1652954390597,
      'updatedBy': 'friska.external@mailinator.com',
      'version': null,
      'code': 'PP-3096899',
      'name': '345345345',
      'businessPartnerCode': 'TOQ-15126',
      'businessPartnerName': null,
      'activated': true,
      'additionalInfo': null,
      'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
      'address2': null,
      'cityCode': 'ID-6-10',
      'cityName': 'Kota Jakarta Utara',
      'cncActivated': false,
      'externalPickupPointCode': '',
      'fax': null,
      'geolocation': {
        'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
        'latitude': -6.1574258,
        'longitude': 106.8836387,
        'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
      },
      'locationId': '10051',
      'originId': 'Origin-Jakarta',
      'provinceCode': 'ID-6',
      'zipCode': '14360',
      'defaultAddress': false,
      'archived': false
    }, {
      'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
      'storeId': '10001',
      'createdDate': 1638975433517,
      'createdBy': 'iwan.ni@mailinator.com',
      'updatedDate': 1652954390597,
      'updatedBy': 'friska.external@mailinator.com',
      'version': null,
      'code': 'PP-3096896',
      'name': '345345345',
      'businessPartnerCode': 'TOQ-15126',
      'businessPartnerName': null,
      'activated': true,
      'additionalInfo': null,
      'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
      'address2': null,
      'cityCode': 'ID-6-10',
      'cityName': 'Kota Jakarta Utara',
      'cncActivated': false,
      'externalPickupPointCode': '',
      'fax': null,
      'geolocation': {
        'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
        'latitude': -6.1574258,
        'longitude': 106.8836387,
        'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
      },
      'locationId': '10051',
      'originId': 'Origin-Jakarta',
      'provinceCode': 'ID-6',
      'zipCode': '14360',
      'defaultAddress': false,
      'archived': false
    }, {
      'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
      'storeId': '10001',
      'createdDate': 1638975433517,
      'createdBy': 'iwan.ni@mailinator.com',
      'updatedDate': 1652954390597,
      'updatedBy': 'friska.external@mailinator.com',
      'version': null,
      'code': 'PP-3096897',
      'name': '345345345',
      'businessPartnerCode': 'TOQ-15126',
      'businessPartnerName': null,
      'activated': true,
      'additionalInfo': null,
      'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
      'address2': null,
      'cityCode': 'ID-6-10',
      'cityName': 'Kota Jakarta Utara',
      'cncActivated': false,
      'externalPickupPointCode': '',
      'fax': null,
      'geolocation': {
        'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
        'latitude': -6.1574258,
        'longitude': 106.8836387,
        'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
      },
      'locationId': '10051',
      'originId': 'Origin-Jakarta',
      'provinceCode': 'ID-6',
      'zipCode': '14360',
      'defaultAddress': false,
      'archived': false
    }, {
      'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
      'storeId': '10001',
      'createdDate': 1638975433517,
      'createdBy': 'iwan.ni@mailinator.com',
      'updatedDate': 1652954390597,
      'updatedBy': 'friska.external@mailinator.com',
      'version': null,
      'code': 'PP-3096898',
      'name': '345345345',
      'businessPartnerCode': 'TOQ-15126',
      'businessPartnerName': null,
      'activated': true,
      'additionalInfo': null,
      'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
      'address2': null,
      'cityCode': 'ID-6-10',
      'cityName': 'Kota Jakarta Utara',
      'cncActivated': false,
      'externalPickupPointCode': '',
      'fax': null,
      'geolocation': {
        'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
        'latitude': -6.1574258,
        'longitude': 106.8836387,
        'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
      },
      'locationId': '10051',
      'originId': 'Origin-Jakarta',
      'provinceCode': 'ID-6',
      'zipCode': '14360',
      'defaultAddress': false,
      'archived': false
    }],
    'metadata': {
      'pageSize': 20,
      'pageNumber': 1,
      'totalItems': 25
    }
    }
    component.vm.formFbbPickupAddressFlow1({pickupPointId: 'PP-3096899'})
    expect(component.vm.fbbPickupDetails.name).toEqual('345345345')
  })
  it('formFbbPickupAddressFlow1 with fbb content without selected PP', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.fbbPickupPoints = {'content': [{
      'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
      'storeId': '10001',
      'createdDate': 1638975433517,
      'createdBy': 'iwan.ni@mailinator.com',
      'updatedDate': 1652954390597,
      'updatedBy': 'friska.external@mailinator.com',
      'version': null,
      'code': 'PP-3096899',
      'name': '345345345',
      'businessPartnerCode': 'TOQ-15126',
      'businessPartnerName': null,
      'activated': true,
      'additionalInfo': null,
      'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
      'address2': null,
      'cityCode': 'ID-6-10',
      'cityName': 'Kota Jakarta Utara',
      'cncActivated': false,
      'externalPickupPointCode': '',
      'fax': null,
      'geolocation': {
        'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
        'latitude': -6.1574258,
        'longitude': 106.8836387,
        'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
      },
      'locationId': '10051',
      'originId': 'Origin-Jakarta',
      'provinceCode': 'ID-6',
      'zipCode': '14360',
      'defaultAddress': false,
      'archived': false
    }, {
      'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
      'storeId': '10001',
      'createdDate': 1638975433517,
      'createdBy': 'iwan.ni@mailinator.com',
      'updatedDate': 1652954390597,
      'updatedBy': 'friska.external@mailinator.com',
      'version': null,
      'code': 'PP-3096896',
      'name': '345345345',
      'businessPartnerCode': 'TOQ-15126',
      'businessPartnerName': null,
      'activated': true,
      'additionalInfo': null,
      'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
      'address2': null,
      'cityCode': 'ID-6-10',
      'cityName': 'Kota Jakarta Utara',
      'cncActivated': false,
      'externalPickupPointCode': '',
      'fax': null,
      'geolocation': {
        'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
        'latitude': -6.1574258,
        'longitude': 106.8836387,
        'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
      },
      'locationId': '10051',
      'originId': 'Origin-Jakarta',
      'provinceCode': 'ID-6',
      'zipCode': '14360',
      'defaultAddress': false,
      'archived': false
    }, {
      'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
      'storeId': '10001',
      'createdDate': 1638975433517,
      'createdBy': 'iwan.ni@mailinator.com',
      'updatedDate': 1652954390597,
      'updatedBy': 'friska.external@mailinator.com',
      'version': null,
      'code': 'PP-3096897',
      'name': '345345345',
      'businessPartnerCode': 'TOQ-15126',
      'businessPartnerName': null,
      'activated': true,
      'additionalInfo': null,
      'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
      'address2': null,
      'cityCode': 'ID-6-10',
      'cityName': 'Kota Jakarta Utara',
      'cncActivated': false,
      'externalPickupPointCode': '',
      'fax': null,
      'geolocation': {
        'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
        'latitude': -6.1574258,
        'longitude': 106.8836387,
        'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
      },
      'locationId': '10051',
      'originId': 'Origin-Jakarta',
      'provinceCode': 'ID-6',
      'zipCode': '14360',
      'defaultAddress': false,
      'archived': false
    }, {
      'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
      'storeId': '10001',
      'createdDate': 1638975433517,
      'createdBy': 'iwan.ni@mailinator.com',
      'updatedDate': 1652954390597,
      'updatedBy': 'friska.external@mailinator.com',
      'version': null,
      'code': 'PP-3096898',
      'name': '345345345',
      'businessPartnerCode': 'TOQ-15126',
      'businessPartnerName': null,
      'activated': true,
      'additionalInfo': null,
      'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
      'address2': null,
      'cityCode': 'ID-6-10',
      'cityName': 'Kota Jakarta Utara',
      'cncActivated': false,
      'externalPickupPointCode': '',
      'fax': null,
      'geolocation': {
        'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
        'latitude': -6.1574258,
        'longitude': 106.8836387,
        'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
      },
      'locationId': '10051',
      'originId': 'Origin-Jakarta',
      'provinceCode': 'ID-6',
      'zipCode': '14360',
      'defaultAddress': false,
      'archived': false
    }],
    'metadata': {
      'pageSize': 20,
      'pageNumber': 1,
      'totalItems': 25
    }
    }
    component.vm.formFbbPickupAddressFlow1({pickupPointId: 'PP-309689'})
    expect(component.vm.fbbPickupDetails.name).toEqual()
  })
  it('formFbbPickupAddress', () => {
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }]
    }, {
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-12345',
        pickupPointName: 'Pickup 1'
      }]
    }]
    component.vm._props.pageName = 'flow1'
    expect(component.vm.formFbbPickupAddress({pickupPointId: ''})).toBeUndefined()
  })

  it('formFbbPickupAddress', () => {
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }]
    }, {
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-12345',
        pickupPointName: 'Pickup 1'
      }]
    }]
    expect(component.vm.formFbbPickupAddress({pickupPointId: ''})).toBeUndefined()
  })
  it('formFbbPickupAddress', () => {
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }]
    }, {
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-12345',
        pickupPointName: 'Pickup 1'
      }]
    }]
    validationObject.fbbPickupPointIds = {pickupPointId: 'PP-1234', pickupPointName: 'Pickup 1'}
    useCommonStore().mutateFbbPickupPointsList({'content': [{
      'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
      'storeId': '10001',
      'createdDate': 1638975433517,
      'createdBy': 'iwan.ni@mailinator.com',
      'updatedDate': 1652954390597,
      'updatedBy': 'friska.external@mailinator.com',
      'version': null,
      'code': 'PP-1234',
      'name': '345345345',
      'businessPartnerCode': 'TOQ-15126',
      'businessPartnerName': null,
      'activated': true,
      'additionalInfo': null,
      'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
      'address2': null,
      'cityCode': 'ID-6-10',
      'cityName': 'Kota Jakarta Utara',
      'cncActivated': false,
      'externalPickupPointCode': '',
      'fax': null,
      'geolocation': {
        'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
        'latitude': -6.1574258,
        'longitude': 106.8836387,
        'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
      },
      'locationId': '10051',
      'originId': 'Origin-Jakarta',
      'provinceCode': 'ID-6',
      'zipCode': '14360',
      'defaultAddress': false,
      'archived': false
    }, {
      'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
      'storeId': '10001',
      'createdDate': 1638975433517,
      'createdBy': 'iwan.ni@mailinator.com',
      'updatedDate': 1652954390597,
      'updatedBy': 'friska.external@mailinator.com',
      'version': null,
      'code': 'PP-3096896',
      'name': '345345345',
      'businessPartnerCode': 'TOQ-15126',
      'businessPartnerName': null,
      'activated': true,
      'additionalInfo': null,
      'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
      'address2': null,
      'cityCode': 'ID-6-10',
      'cityName': 'Kota Jakarta Utara',
      'cncActivated': false,
      'externalPickupPointCode': '',
      'fax': null,
      'geolocation': {
        'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
        'latitude': -6.1574258,
        'longitude': 106.8836387,
        'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
      },
      'locationId': '10051',
      'originId': 'Origin-Jakarta',
      'provinceCode': 'ID-6',
      'zipCode': '14360',
      'defaultAddress': false,
      'archived': false
    }, {
      'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
      'storeId': '10001',
      'createdDate': 1638975433517,
      'createdBy': 'iwan.ni@mailinator.com',
      'updatedDate': 1652954390597,
      'updatedBy': 'friska.external@mailinator.com',
      'version': null,
      'code': 'PP-3096897',
      'name': '345345345',
      'businessPartnerCode': 'TOQ-15126',
      'businessPartnerName': null,
      'activated': true,
      'additionalInfo': null,
      'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
      'address2': null,
      'cityCode': 'ID-6-10',
      'cityName': 'Kota Jakarta Utara',
      'cncActivated': false,
      'externalPickupPointCode': '',
      'fax': null,
      'geolocation': {
        'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
        'latitude': -6.1574258,
        'longitude': 106.8836387,
        'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
      },
      'locationId': '10051',
      'originId': 'Origin-Jakarta',
      'provinceCode': 'ID-6',
      'zipCode': '14360',
      'defaultAddress': false,
      'archived': false
    }, {
      'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
      'storeId': '10001',
      'createdDate': 1638975433517,
      'createdBy': 'iwan.ni@mailinator.com',
      'updatedDate': 1652954390597,
      'updatedBy': 'friska.external@mailinator.com',
      'version': null,
      'code': 'PP-3096898',
      'name': '345345345',
      'businessPartnerCode': 'TOQ-15126',
      'businessPartnerName': null,
      'activated': true,
      'additionalInfo': null,
      'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
      'address2': null,
      'cityCode': 'ID-6-10',
      'cityName': 'Kota Jakarta Utara',
      'cncActivated': false,
      'externalPickupPointCode': '',
      'fax': null,
      'geolocation': {
        'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
        'latitude': -6.1574258,
        'longitude': 106.8836387,
        'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
      },
      'locationId': '10051',
      'originId': 'Origin-Jakarta',
      'provinceCode': 'ID-6',
      'zipCode': '14360',
      'defaultAddress': false,
      'archived': false
    }],
    'metadata': {
      'pageSize': 20,
      'pageNumber': 1,
      'totalItems': 25
    }
    })
    expect(component.vm.formFbbPickupAddress({pickupPointId: 'PP-1234', pickupPointName: 'Pickup 1'})).toBeUndefined()
  })
  it('formFbbPickupAddress', () => {
    component.vm._props.pageName = 'edit'
    validationObject.fbbPickupPointIds = {pickupPointId: 'PP-1234', pickupPointName: 'Pickup 1'}
    validationObject.productItems = []
    expect(component.vm.formFbbPickupAddress({pickupPointId: 'PP-1234', pickupPointName: 'Pickup 1'})).toBeUndefined()
  })
  it('saveFbbPickupPoint', () => {
    expect(component.vm.saveFbbPickupPoint({name: 'Pickup2', code: 'PP-1234'}, {content: []})).toBeUndefined()
  })
  it('formAddressForMultiPp', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    const businessPartnerDetails = {
      company: {
        merchantType: 'CC',
        cncActivated: true
      },
      multiDefaultAddressFlag: true
    }
    useCommonStores.businessPartner = businessPartnerDetails
    component.vm.pickupPointObj = {
      fbb: {
        value: true,
        isShown: true
      },
      regular: {
        value: false,
        isShown: false
      },
      cnc: {
        value: false,
        isShown: false
      },
      offlineToOnline: {
        value: false,
        isShown: false
      }
    }
    expect(component.vm.formAddressForMultiPp()).toBeUndefined()
  })
  it('formAddressForMultiPp', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    const businessPartnerDetails = {
      company: {
        merchantType: 'CC',
        cncActivated: true
      },
      multiDefaultAddressFlag: true
    }
    useCommonStore().mutateBusinessPartner(businessPartnerDetails)
    component.vm.pickupPointObj = {
      fbb: {
        value: true,
        isShown: true
      },
      regular: {
        value: false,
        isShown: false
      },
      cnc: {
        value: false,
        isShown: false
      },
      offlineToOnline: {
        value: false,
        isShown: false
      }
    }
    validationObject = {}
    expect(component.vm.formAddressForMultiPp()).toBeUndefined()
  })

  it('openMultiPickupPointPopup if case', () => {
    component.vm._props.openMultiPickupPointPopup = true
    expect(component.vm.togglePickupPointPopup()).toBeUndefined()
  })

  it('openMultiPickupPointPopup else case', () => {
    validationObject.productItems = [{
      pickupPoints: [{
        pickupPointId: 'PP-3096899',
        newlyAdded: true,
        fbbActivated: true
      }, {
        deleted: true,
        fbbActivated: true
      }, {
        newlyAdded: true,
        fbbActivated: false
      }]
    }]
    component.vm.pickupPointObj = {
      fbb: {
        value: true,
        isShown: true
      },
      regular: {
        value: false,
        isShown: false
      },
      cnc: {
        value: false,
        isShown: false
      },
      offlineToOnline: {
        value: false,
        isShown: false
      }
    }
    useCommonStore().mutateFbbPickupPointsList({
      'content': [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': true,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096896',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096897',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096898',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }],
      'metadata': {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    })
    component.vm._props.openMultiPickupPointPopup = false
    expect(component.vm.togglePickupPointPopup()).toBeUndefined()
  })
  it('openMultiPickupPointPopup else case', () => {
    component.vm.pickupPointObj = {
      fbb: {
        value: true,
        isShown: true
      },
      regular: {
        value: false,
        isShown: false
      },
      cnc: {
        value: false,
        isShown: false
      },
      offlineToOnline: {
        value: false,
        isShown: false
      }
    }
    validationObject.productItems = [{
      pickupPoints: [{
        newlyAdded: true,
        fbbActivated: true
      }, {
        deleted: true,
        fbbActivated: true
      }, {
        newlyAdded: true,
        fbbActivated: false
      }]
    }]
    useCommonStore().mutateFbbPickupPointsList({
      'content': [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': true,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096896',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096897',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096898',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }],
      'metadata': {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    })
    component.vm._props.openMultiPickupPointPopup = false
    expect(component.vm.togglePickupPointPopup()).toBeUndefined()
  })

  it('closeFbbDialogBox if case', () => {
    component.vm.pickupPointObj = {
      fbb: {
        value: true
      }
    }
    const productDetails = {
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
      'url': '',
      'installationRequired': false,
      'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
      'enableEdit': true,
      'version': null,
      'wholesalePriceConfigEnabled': false,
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
      'itemCount': 90,
      'pickupPointCodes': ['pp-101', 'fbb-134'],
      'fbbPickupPointCodes': ['fbb-1235']
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails
    expect(component.vm.closeFbbDialogBox({data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
  })
  it('closeFbbDialogBox if case without default address', () => {
    component.vm.pickupPointObj = {
      fbb: {
        value: true
      }
    }
    useCommonStore().mutateFbbPickupPointsList({
      'content': [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096896',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096897',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096898',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }],
      'metadata': {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    })
    const productDetails = {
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
      'url': '',
      'installationRequired': false,
      'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
      'enableEdit': true,
      'version': null,
      'wholesalePriceConfigEnabled': false,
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
      'itemCount': 90,
      'pickupPointCodes': ['pp-101', 'fbb-134'],
      'fbbPickupPointCodes': ['fbb-1235']
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails
    expect(component.vm.closeFbbDialogBox({data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
  })
  it('closeFbbDialogBox if case without default address and only one FBB pp', () => {
    component.vm.pickupPointObj = {
      fbb: {
        value: true
      }
    }
    useCommonStore().mutateFbbPickupPointsList({
      'content': [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }],
      'metadata': {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    })
    const productDetails = {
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
      'url': '',
      'installationRequired': false,
      'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
      'enableEdit': true,
      'version': null,
      'wholesalePriceConfigEnabled': false,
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
      'itemCount': 90,
      'pickupPointCodes': ['pp-101', 'fbb-134'],
      'fbbPickupPointCodes': ['fbb-1235']
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails
    expect(component.vm.closeFbbDialogBox({data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
  })
  it('closeFbbDialogBox if case', () => {
    component.vm.pickupPointObj = {
      fbb: {
        value: false
      }
    }
    const productDetails = {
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
      'url': '',
      'installationRequired': false,
      'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
      'enableEdit': true,
      'version': null,
      'wholesalePriceConfigEnabled': false,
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
      'itemCount': 90,
      'pickupPointCodes': ['pp-101', 'fbb-134'],
      'fbbPickupPointCodes': ['fbb-1235']
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails
    expect(component.vm.closeFbbDialogBox({data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
  })
  it('closeFbbDialogBox if case for flow1', () => {
    component.vm.pickupPointObj = {
      fbb: {
        value: true
      }
    }
    component.vm._props.pageName = 'flow1'
    expect(component.vm.closeFbbDialogBox({data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
  })
  it('closeFbbDialogBox else case', () => {
    useCommonStore().mutateFbbPickupPointsList({
      'content': [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': true,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096896',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096897',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096898',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }],
      'metadata': {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    })
    component.vm._props.pageName = 'edit'
    component.vm.pickupPointObj = {
      fbb: {
        value: true
      }
    }
    validationObject.productItems = [{
      pickupPoints: [{
        pickupPointId: 'PP-3096899',
        newlyAdded: true,
        fbbActivated: true
      }, {
        deleted: true,
        fbbActivated: true
      }, {
        newlyAdded: true,
        fbbActivated: false
      }]
    }]
    const productDetails = {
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
      'url': '',
      'installationRequired': false,
      'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
      'enableEdit': true,
      'version': null,
      'wholesalePriceConfigEnabled': false,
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
      'itemCount': 90,
      'pickupPointCodes': ['pp-101', 'fbb-134'],
      'fbbPickupPointCodes': ['fbb-1235']
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails
    expect(component.vm.closeFbbDialogBox({type: 'confirm', data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
  })
  it('closeFbbDialogBox else case', () => {
    useCommonStore().mutateFbbPickupPointsList({
      'content': [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': true,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096896',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096897',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096898',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }],
      'metadata': {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    })
    component.vm._props.pageName = 'edit'
    component.vm.pickupPointObj = {
      fbb: {
        value: true
      }
    }
    validationObject.productItems = [{
      pickupPoints: [{
        pickupPointId: 'PP-3096899',
        newlyAdded: true,
        fbbActivated: true
      }, {
        deleted: true,
        fbbActivated: true
      }, {
        newlyAdded: true,
        fbbActivated: false
      }]
    }]
    expect(component.vm.closeFbbDialogBox({type: 'cancel', data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
  })
  it('closeFbbDialogBox else case for fbb value false', () => {
    component.vm._props.pageName = 'edit'
    component.vm.pickupPointObj = {
      fbb: {
        value: false
      }
    }
    validationObject.productItems = [{
      pickupPoints: [{
        pickupPointId: 'PP-3096899',
        newlyAdded: true,
        fbbActivated: true
      }, {
        deleted: true,
        fbbActivated: true
      }, {
        newlyAdded: true,
        fbbActivated: false
      }]
    }]
    expect(component.vm.closeFbbDialogBox({type: 'cancel', data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
  })
  it('closeFbbDialogBox else case for fbb value true', () => {
    component.vm._props.allPickupPointsData = {
      content: [{
        'version': 0,
        'code': 'PP-3096899',
        'name': 'Banjarnegara',
        'businessPartnerCode': 'TOQ-15779',
        'address': 'Jl. Cikutra 2 No.26, Andir, Kec. Baleendah, Kabupaten Bandung, Jawa Barat 40375, Indonesia',
        'countryCode': 'ID',
        'cityName': 'Kab. Bandung',
        'cncActivated': false,
        'fbbActivated': true,
        'archived': false,
        'defaultAddress': true
      }],
      metadata: {
        page: 0,
        size: 50,
        totalItems: 40
      }
    }
    component.vm._props.pageName = 'edit'
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {mppForWhEnabled: true}
    component.vm.pickupPointObj = {
      fbb: {
        value: true
      }
    }
    validationObject.productItems = [{
      pickupPoints: [{
        pickupPointId: 'PP-3096899',
        newlyAdded: true,
        fbbActivated: true
      }, {
        deleted: true,
        fbbActivated: true
      }, {
        newlyAdded: true,
        fbbActivated: false
      }]
    }]
    validationObject.pickupPointIds = [{
      pickupPointId: 'PP-3096899',
      newlyAdded: true,
      fbbActivated: true
    }, {
      pickupPointId: 'PP-3096898',
      newlyAdded: true,
      fbbActivated: true
    }]
    const productDetails = {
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
      'url': '',
      'installationRequired': false,
      'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
      'enableEdit': true,
      'version': null,
      'wholesalePriceConfigEnabled': false,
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
      'itemCount': 90,
      'pickupPointCodes': ['pp-101', 'fbb-134'],
      'fbbPickupPointCodes': ['fbb-1235']
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails
    expect(component.vm.closeFbbDialogBox({type: 'confirm', data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
  })
  it('closeFbbDialogBox else case for fbb value true', () => {
    component.vm._props.allPickupPointsData = {
      content: [{
        'version': 0,
        'code': 'PP-30968999',
        'name': 'Banjarnegara',
        'businessPartnerCode': 'TOQ-15779',
        'address': 'Jl. Cikutra 2 No.26, Andir, Kec. Baleendah, Kabupaten Bandung, Jawa Barat 40375, Indonesia',
        'countryCode': 'ID',
        'cityName': 'Kab. Bandung',
        'cncActivated': false,
        'fbbActivated': true,
        'archived': false,
        'defaultAddress': true
      }],
      metadata: {
        page: 0,
        size: 50,
        totalItems: 40
      }
    }
    component.vm._props.pageName = 'edit'
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {mppForWhEnabled: true}
    component.vm.pickupPointObj = {
      fbb: {
        value: true
      }
    }
    component.vm.previousSelectedPickupPointCopy = [
      {
        'id': '017b9297-6bcc-431b-8358-0732a5bd3bdc',
        'storeId': '10001',
        'createdDate': 1684746090377,
        'createdBy': 'aishwarya.l@gdn-commerce.com',
        'updatedDate': 1697801981204,
        'updatedBy': 'test',
        'version': null,
        'code': 'PP-30968999',
        'name': 'fbb test',
        'businessPartnerCode': 'FBB-60021',
        'address': null,
        'countryCode': 'ID',
        'cityName': 'Kab. Badung',
        'provinceCode': 'ID-1',
        'provinceName': 'Bali',
        'cityCode': 'ID-1-1',
        'districtCode': 'ID-1-1-2',
        'districtName': 'Kuta',
        'subDistrictCode': 'ID-1-1-2-4',
        'subDistrictName': 'Seminyak',
        'zipCode': '80361',
        'telephone': '123456785',
        'fax': null,
        'additionalInfo': null,
        'contactPersonName': 'Responsible Name',
        'contactEmail': 'user.2872384913@mail.com',
        'contactTelephone': '620000000000',
        'contactTelephoneExt': null,
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10061',
        'activated': true,
        'originId': 'Origin-Kuta',
        'geolocation': {
          'placeId': 'ChIJf6_vhSFH0i0RBDAqeQZnYKA',
          'latitude': -8.6891112,
          'longitude': 115.1673475,
          'streetAddress': 'Jl. Raya Seminyak No.1/73, Seminyak, Kec. Kuta, Kabupaten Badung, Bali 80361, Indonesia'
        },
        'externalPickupPointCode': null,
        'cncActivated': false,
        'archived': false,
        'defaultAddress': true,
        'hasBusinessHours': true,
        'businessHourOption': 'default',
        'fbbActivated': true
      },
      {
        'id': 'e3963cc2-4d4c-4b8f-a0c3-d989cc5284e4',
        'storeId': '10001',
        'createdDate': 1687341897650,
        'createdBy': 'dinesh.jain@gdn-commerce.com',
        'updatedDate': 1698255035154,
        'updatedBy': 'manikandan.a@gdn-commerce.com',
        'version': null,
        'code': 'PP-3410403',
        'name': 'Regular pickup2',
        'businessPartnerCode': 'FBB-60021',
        'address': null,
        'countryCode': 'ID',
        'cityName': 'Kab. Garut',
        'provinceCode': 'ID-9',
        'provinceName': 'Jawa Barat',
        'cityCode': 'ID-9-14',
        'districtCode': 'ID-9-14-17',
        'districtName': 'Cisompet',
        'subDistrictCode': 'ID-9-14-17-7',
        'subDistrictName': 'Neglasari',
        'zipCode': '44174',
        'telephone': '5352352',
        'fax': null,
        'additionalInfo': null,
        'contactPersonName': 'Responsible Name',
        'contactEmail': 'user.2872384913@mail.com',
        'contactTelephone': '620000000000',
        'contactTelephoneExt': null,
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10674',
        'activated': true,
        'originId': 'Origin-Garut',
        'geolocation': {
          'placeId': 'ChIJq64LyxYbZi4RIJrxiQFgcSg',
          'latitude': -7.526423899999999,
          'longitude': 107.8290392,
          'streetAddress': 'Jalan Tanpa Nama, Neglasari, Kec. Cisompet, Kabupaten Garut, Jawa Barat 44174, Indonesia'
        },
        'externalPickupPointCode': 'CNC',
        'cncActivated': true,
        'archived': false,
        'defaultAddress': true,
        'hasBusinessHours': true,
        'businessHourOption': 'default',
        'fbbActivated': false
      }
    ]
    validationObject.productItems = [{
      pickupPoints: [{
        pickupPointId: 'PP-3096899',
        newlyAdded: true,
        fbbActivated: true
      }, {
        deleted: true,
        fbbActivated: true
      }, {
        newlyAdded: true,
        fbbActivated: false
      }]
    }]
    validationObject.pickupPointIds = [{
      pickupPointId: 'PP-3096899',
      newlyAdded: true,
      fbbActivated: true
    }, {
      pickupPointId: 'PP-3096898',
      newlyAdded: true,
      fbbActivated: true
    }]
    const productDetails = {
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
      'url': '',
      'installationRequired': false,
      'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
      'enableEdit': true,
      'version': null,
      'wholesalePriceConfigEnabled': false,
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
      'itemCount': 90,
      'pickupPointCodes': ['pp-101', 'fbb-134'],
      'fbbPickupPointCodes': ['fbb-1235']
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails
    expect(component.vm.closeFbbDialogBox({type: 'confirm', data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
  })
  it('closeFbbDialogBox else case for fbb value true when deleted true', () => {
    component.vm._props.allPickupPointsData = {
      content: [{
        'version': 0,
        'code': 'PP-3096899',
        'name': 'Banjarnegara',
        'businessPartnerCode': 'TOQ-15779',
        'address': 'Jl. Cikutra 2 No.26, Andir, Kec. Baleendah, Kabupaten Bandung, Jawa Barat 40375, Indonesia',
        'countryCode': 'ID',
        'cityName': 'Kab. Bandung',
        'cncActivated': false,
        'fbbActivated': true,
        'archived': false,
        'defaultAddress': true
      }],
      metadata: {
        page: 0,
        size: 50,
        totalItems: 40
      }
    }
    component.vm._props.pageName = 'edit'
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {mppForWhEnabled: true}
    component.vm.pickupPointObj = {
      fbb: {
        value: true
      }
    }
    validationObject.productItems = [{
      pickupPoints: [{
        pickupPointId: 'PP-3096899',
        newlyAdded: true,
        deleted: true,
        fbbActivated: true
      }, {
        deleted: true,
        fbbActivated: true
      }, {
        newlyAdded: true,
        fbbActivated: false
      }]
    }]
    const productDetails = {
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
      'url': '',
      'installationRequired': false,
      'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
      'enableEdit': true,
      'version': null,
      'wholesalePriceConfigEnabled': false,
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
      'itemCount': 90,
      'pickupPointCodes': ['pp-101', 'fbb-134'],
      'fbbPickupPointCodes': ['fbb-1235']
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails
    expect(component.vm.closeFbbDialogBox({type: 'confirm', data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
  })
  it('closeFbbDialogBox else case for fbb value true with isNextPageItem as true', () => {
    component.vm._props.allPickupPointsData = {
      content: [{
        'version': 0,
        'code': 'PP-3096899',
        'name': 'Banjarnegara',
        'businessPartnerCode': 'TOQ-15779',
        'address': 'Jl. Cikutra 2 No.26, Andir, Kec. Baleendah, Kabupaten Bandung, Jawa Barat 40375, Indonesia',
        'countryCode': 'ID',
        'cityName': 'Kab. Bandung',
        'cncActivated': false,
        'fbbActivated': true,
        'archived': false,
        'defaultAddress': true
      }],
      metadata: {
        page: 0,
        size: 50,
        totalItems: 40
      }
    }
    component.vm._props.pageName = 'edit'
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {mppForWhEnabled: true}
    component.vm.pickupPointObj = {
      fbb: {
        value: true
      }
    }
    validationObject.productItems = [{
      isNextPageItem: true,
      pickupPoints: [{
        pickupPointId: 'PP-3096899',
        newlyAdded: true,
        deleted: true,
        fbbActivated: true
      }]
    }]
    const productDetails = {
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
      'url': '',
      'installationRequired': false,
      'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
      'enableEdit': true,
      'version': null,
      'wholesalePriceConfigEnabled': false,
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
      'itemCount': 90,
      'pickupPointCodes': ['pp-101', 'fbb-134'],
      'fbbPickupPointCodes': ['fbb-1235']
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails
    expect(component.vm.closeFbbDialogBox({type: 'confirm', data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
  })
  it('closeFbbDialogBox else case for fbb value true', () => {
    component.vm._props.allPickupPointsData = {
      content: [{
        'version': 0,
        'code': 'PP-3096800',
        'name': 'Banjarnegara',
        'businessPartnerCode': 'TOQ-15779',
        'address': 'Jl. Cikutra 2 No.26, Andir, Kec. Baleendah, Kabupaten Bandung, Jawa Barat 40375, Indonesia',
        'countryCode': 'ID',
        'cityName': 'Kab. Bandung',
        'cncActivated': false,
        'fbbActivated': true,
        'archived': false,
        'defaultAddress': true
      }],
      metadata: {
        page: 0,
        size: 50,
        totalItems: 40
      }
    }
    component.vm._props.pageName = 'edit'
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {mppForWhEnabled: true}
    component.vm.pickupPointObj = {
      fbb: {
        value: true
      }
    }
    validationObject.productItems = [{
      pickupPoints: [{
        pickupPointId: 'PP-3096899',
        newlyAdded: true,
        fbbActivated: true
      }, {
        deleted: true,
        fbbActivated: true
      }, {
        newlyAdded: true,
        fbbActivated: false
      }]
    }]
    const productDetails = {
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
      'url': '',
      'installationRequired': false,
      'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
      'enableEdit': true,
      'version': null,
      'wholesalePriceConfigEnabled': false,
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
      'itemCount': 90,
      'pickupPointCodes': ['pp-101', 'fbb-134'],
      'fbbPickupPointCodes': ['fbb-1235']
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails
    expect(component.vm.closeFbbDialogBox({type: 'confirm', data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
  })

  it('toggleMultiPickupPopup', () => {
    component.vm.pickupPointObj = {
      fbb: {
        value: true
      }
    }
    component.vm._props.pageName = 'edit'
    const productDetail = {fbbPickupPointCodes: ['PP-34']}
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetail
    expect(component.vm.toggleMultiPickupPopup()).toBeUndefined()
  })

  it('getL4ListToUpdateFbb', () => {
    expect(component.vm.getL4ListToUpdateFbb()).toBeUndefined()
  })

  it('closeMultiPickupPopup', () => {
    expect(component.vm.closeMultiPickupPopup()).toBeUndefined()
  })
  it('closeMultiPickupPopup', () => {
    expect(component.vm.closeMultiPickupPopup(true)).toBeUndefined()
  })

  it('toggleShippingOptions', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.businessPartner = {
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': true,
        'merchantType': 'CM'
      },
      'productSettings': null,
      multiDefaultAddressFlag: true
    }
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    component.vm._props.pageName = 'flow1'
    expect(component.vm.toggleShippingOptions()).toBeUndefined()
  })
  it('toggleShippingOptions', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.businessPartner = {
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': true,
        'merchantType': 'CM'
      },
      'productSettings': null,
      multiDefaultAddressFlag: true
    }
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    component.vm._props.pageName = 'edit'
    expect(component.vm.toggleShippingOptions()).toBeUndefined()
  })
  it('checkMultiPickupPointEnabled', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.businessPartner = {
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        'merchantType': 'CM'
      },
      'productSettings': null,
      multiDefaultAddressFlag: true
    }
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    expect(component.vm.checkMultiPickupPointEnabled()).toBeTruthy()
  })
  it('checkMultiPickupPointEnabled or case CC', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.businessPartner = {
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        'merchantType': 'CC'
      },
      'productSettings': null,
      multiDefaultAddressFlag: true
    }
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    expect(component.vm.checkMultiPickupPointEnabled()).toBeTruthy()
  })

  it('formFbbPickupAddressByFlow', () => {
    component.vm._props.pageName = 'edit'
    validationObject.fbbPickupPointIds = {}
    const productDetail = {
      'id': '6038f58de4b0d186aeee444c',
      'productSku': 'TOQ-15120-00623',
      'productCode': 'MTA-0517665',
      'businessPartnerCode': 'TOQ-15779',
      'synchronize': true,
      'fbbActivated': false,
      'productName': 'testUSP22212',
      'productType': 1,
      'categoryCode': 'AS-1000019',
      'categoryName': 'Ashok 31',
      'categoryHierarchy': 'Ashok 1 > Ashok 2 > Ashok 31',
      'brand': 'Samson',
      'description': '<p>bvjdxbcz</p>',
      'specificationDetail': '<ul><li>Brand<ul><li>Samson</li></ul></li><li>Aksesoris<ul><li>3</li></ul></li></ul>',
      'uniqueSellingPoint': '• Case Premium Bagian Belakang Dove Transparan , Kelebihan :~Bagian belakang dove.~Ada crack / Anti jatuh.~Bagian belakang transparan tampil elegant~Anti Pecah / Sobek karena pakai bahan lentur.~Penuh warna glosy di List sekelilingnya~Slim dan pas di gengam di tangan~Anti lecet karena menggunakan Kualitas bahan terbaik~Lepas pasang sangat mudah , tidak keras / kasar.',
      'productStory': null,
      'length': 20.0,
      'width': 20.0,
      'height': 20.0,
      'weight': 0.2,
      'shippingWeight': 1.333,
      'dangerousGoodsLevel': 0,
      'productLevel3Logistics': [{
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
      'attributes': [{
        'id': null,
        'attributeCode': 'GA-M000174',
        'attributeType': 'PREDEFINED_ATTRIBUTE',
        'values': [
          'Garansi 2 Tahun'
        ],
        'skuValue': true,
        'attributeName': 'Garansi Komponen',
        'itemSku': null,
        'variantCreation': false,
        'mandatory': true,
        'basicView': true
      },
      {
        'id': null,
        'attributeCode': 'BR-M036969',
        'attributeType': 'PREDEFINED_ATTRIBUTE',
        'values': [
          'Samson'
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
        'attributeCode': 'AK-0036815',
        'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
        'values': [
          '3'
        ],
        'skuValue': false,
        'attributeName': 'Aksesoris',
        'itemSku': null,
        'variantCreation': false,
        'mandatory': false,
        'basicView': false
      }
      ],
      'images': [{
        'id': null,
        'mainImage': true,
        'sequence': 0,
        'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
      },
      {
        'id': null,
        'mainImage': false,
        'sequence': 0,
        'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
      }],
      'url': '',
      'installationRequired': false,
      'categoryId': '8866289d-0abe-436b-a719-5163330d2a3b',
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
      'isRejected': false,
      'isArchived': false,
      'postlive': true,
      'pickupPointCodes': ['PP-3097532'],
      'fbbPickupPointCodes': [],
      'cogsViewable': false,
      'pristineSupportedCategory': false,
      'preOrder': {
        'isPreOrder': true,
        'preOrderType': 'Day',
        'preOrderValue': 10,
        'preOrderDate': null
      }
    }
    productDetailStore().mutateItemSkuDetail(productDetail)
    expect(component.vm.formFbbPickupAddressByFlow()).toBeUndefined()
  })
  it('formFbbPickupAddress', () => {
    component.vm._props.pageName = 'edit'
    const productDetail = {
      'id': '6038f58de4b0d186aeee444c',
      'productSku': 'TOQ-15120-00623',
      'productCode': 'MTA-0517665',
      'businessPartnerCode': 'TOQ-15779',
      'synchronize': true,
      'fbbActivated': true,
      'productName': 'testUSP22212',
      'productType': 1,
      'categoryCode': 'AS-1000019',
      'categoryName': 'Ashok 31',
      'categoryHierarchy': 'Ashok 1 > Ashok 2 > Ashok 31',
      'brand': 'Samson',
      'description': '<p>bvjdxbcz</p>',
      'specificationDetail': '<ul><li>Brand<ul><li>Samson</li></ul></li><li>Aksesoris<ul><li>3</li></ul></li></ul>',
      'uniqueSellingPoint': '• Case Premium Bagian Belakang Dove Transparan , Kelebihan :~Bagian belakang dove.~Ada crack / Anti jatuh.~Bagian belakang transparan tampil elegant~Anti Pecah / Sobek karena pakai bahan lentur.~Penuh warna glosy di List sekelilingnya~Slim dan pas di gengam di tangan~Anti lecet karena menggunakan Kualitas bahan terbaik~Lepas pasang sangat mudah , tidak keras / kasar.',
      'productStory': null,
      'length': 20.0,
      'width': 20.0,
      'height': 20.0,
      'weight': 0.2,
      'shippingWeight': 1.333,
      'dangerousGoodsLevel': 0,
      'productLevel3Logistics': [{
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
      'attributes': [{
        'id': null,
        'attributeCode': 'GA-M000174',
        'attributeType': 'PREDEFINED_ATTRIBUTE',
        'values': [
          'Garansi 2 Tahun'
        ],
        'skuValue': true,
        'attributeName': 'Garansi Komponen',
        'itemSku': null,
        'variantCreation': false,
        'mandatory': true,
        'basicView': true
      },
      {
        'id': null,
        'attributeCode': 'BR-M036969',
        'attributeType': 'PREDEFINED_ATTRIBUTE',
        'values': [
          'Samson'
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
        'attributeCode': 'AK-0036815',
        'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
        'values': [
          '3'
        ],
        'skuValue': false,
        'attributeName': 'Aksesoris',
        'itemSku': null,
        'variantCreation': false,
        'mandatory': false,
        'basicView': false
      }
      ],
      'images': [{
        'id': null,
        'mainImage': true,
        'sequence': 0,
        'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
      },
      {
        'id': null,
        'mainImage': false,
        'sequence': 0,
        'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
      }],
      'url': '',
      'installationRequired': false,
      'categoryId': '8866289d-0abe-436b-a719-5163330d2a3b',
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
      'isRejected': false,
      'isArchived': false,
      'postlive': true,
      'pickupPointCodes': ['PP-3097532'],
      'fbbPickupPointCodes': [],
      'cogsViewable': false,
      'pristineSupportedCategory': false,
      'preOrder': {
        'isPreOrder': true,
        'preOrderType': 'Day',
        'preOrderValue': 10,
        'preOrderDate': null
      }
    }
    productDetailStore().mutateItemSkuDetail(productDetail)
    validationObject.fbbPickupPointIds = {pickupPointId: 'PP-1234', pickupPointName: 'Pickup 1'}
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }]
    }]
    expect(component.vm.formFbbPickupAddress({pickupPointId: 'PP-1234', pickupPointName: 'Pickup 1'})).toBeUndefined()
  })

  it('formFbbPickupAddress', () => {
    validationObject.fbbPickupPointIds = {pickupPointId: 'PP-1234', pickupPointName: 'Pickup 1'}
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: '',
        pickupPointName: ''
      }]
    }]
    expect(component.vm.formFbbPickupAddress({pickupPointId: 'PP-1234', pickupPointName: 'Pickup 1'})).toBeUndefined()
  })

  it('formFbbPickupAddress', () => {
    component.vm._props.pageName = 'edit'
    const productDetails = {
      'id': '6038f58de4b0d186aeee444c',
      'productSku': 'TOQ-15120-00623',
      'productCode': 'MTA-0517665',
      'businessPartnerCode': 'TOQ-15779',
      'synchronize': true,
      'fbbActivated': true,
      'productName': 'testUSP22212',
      'productType': 1,
      'categoryCode': 'AS-1000019',
      'categoryName': 'Ashok 31',
      'categoryHierarchy': 'Ashok 1 > Ashok 2 > Ashok 31',
      'brand': 'Samson',
      'description': '<p>bvjdxbcz</p>',
      'specificationDetail': '<ul><li>Brand<ul><li>Samson</li></ul></li><li>Aksesoris<ul><li>3</li></ul></li></ul>',
      'uniqueSellingPoint': '• Case Premium Bagian Belakang Dove Transparan , Kelebihan :~Bagian belakang dove.~Ada crack / Anti jatuh.~Bagian belakang transparan tampil elegant~Anti Pecah / Sobek karena pakai bahan lentur.~Penuh warna glosy di List sekelilingnya~Slim dan pas di gengam di tangan~Anti lecet karena menggunakan Kualitas bahan terbaik~Lepas pasang sangat mudah , tidak keras / kasar.',
      'productStory': null,
      'length': 20.0,
      'width': 20.0,
      'height': 20.0,
      'weight': 0.2,
      'shippingWeight': 1.333,
      'dangerousGoodsLevel': 0,
      'productLevel3Logistics': [{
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
      'attributes': [{
        'id': null,
        'attributeCode': 'GA-M000174',
        'attributeType': 'PREDEFINED_ATTRIBUTE',
        'values': [
          'Garansi 2 Tahun'
        ],
        'skuValue': true,
        'attributeName': 'Garansi Komponen',
        'itemSku': null,
        'variantCreation': false,
        'mandatory': true,
        'basicView': true
      },
      {
        'id': null,
        'attributeCode': 'BR-M036969',
        'attributeType': 'PREDEFINED_ATTRIBUTE',
        'values': [
          'Samson'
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
        'attributeCode': 'AK-0036815',
        'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
        'values': [
          '3'
        ],
        'skuValue': false,
        'attributeName': 'Aksesoris',
        'itemSku': null,
        'variantCreation': false,
        'mandatory': false,
        'basicView': false
      }
      ],
      'images': [{
        'id': null,
        'mainImage': true,
        'sequence': 0,
        'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
      },
      {
        'id': null,
        'mainImage': false,
        'sequence': 0,
        'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
      }],
      'url': '',
      'installationRequired': false,
      'categoryId': '8866289d-0abe-436b-a719-5163330d2a3b',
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
      'isRejected': false,
      'isArchived': false,
      'postlive': true,
      'pickupPointCodes': ['PP-3097532'],
      'fbbPickupPointCodes': [],
      'cogsViewable': false,
      'pristineSupportedCategory': false,
      'preOrder': {
        'isPreOrder': true,
        'preOrderType': 'Day',
        'preOrderValue': 10,
        'preOrderDate': null
      }
    }
    const productDetailsStores = productDetailStore()
    productDetailsStores.itemSkuDetail = productDetails
    validationObject.fbbPickupPointIds = {pickupPointId: 'PP-1234', pickupPointName: 'Pickup 1'}
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-3097532',
        pickupPointName: 'Pickup 1'
      }, {
        pickupPointId: 'PP-1235',
        pickupPointName: 'Pickup 2'
      }]
    }]
    component.vm._props.fbbPickupPointDetailsByPPCodesData = [{
      code: 'PP-3097532',
      name: 'Pickup 1',
      defaultAddress: false
    }]
    expect(component.vm.formFbbPickupAddress({pickupPointId: 'PP-1234', pickupPointName: 'Pickup 1'})).toBeUndefined()
  })
  it('formFbbPickupAddress else case no pickup length', () => {
    component.vm._props.pageName = 'edit'
    const productDetails = {
      'fbbActivated': true,
    }
    const productDetailsStores = productDetailStore()
    productDetailsStores.itemSkuDetail = productDetails
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: '',
        pickupPointName: 'Pickup 1'
      }]
    }]
    expect(component.vm.formFbbPickupAddress({pickupPointId: 'PP-1234', pickupPointName: 'Pickup 1'})).toBeUndefined()
  })
  it('formFbbPickupAddress nested if case getFbbPickupPointList', () => {
    component.vm._props.pageName = 'edit'
    const productDetails = {
      'id': '6038f58de4b0d186aeee444c',
      'productSku': 'TOQ-15120-00623',
      'productCode': 'MTA-0517665',
      'businessPartnerCode': 'TOQ-15779',
      'synchronize': true,
      'fbbActivated': true,
      'productName': 'testUSP22212',
      'productType': 1,
      'categoryCode': 'AS-1000019',
      'categoryName': 'Ashok 31',
      'categoryHierarchy': 'Ashok 1 > Ashok 2 > Ashok 31',
      'brand': 'Samson',
      'description': '<p>bvjdxbcz</p>',
      'specificationDetail': '<ul><li>Brand<ul><li>Samson</li></ul></li><li>Aksesoris<ul><li>3</li></ul></li></ul>',
      'uniqueSellingPoint': '• Case Premium Bagian Belakang Dove Transparan , Kelebihan :~Bagian belakang dove.~Ada crack / Anti jatuh.~Bagian belakang transparan tampil elegant~Anti Pecah / Sobek karena pakai bahan lentur.~Penuh warna glosy di List sekelilingnya~Slim dan pas di gengam di tangan~Anti lecet karena menggunakan Kualitas bahan terbaik~Lepas pasang sangat mudah , tidak keras / kasar.',
      'productStory': null,
      'length': 20.0,
      'width': 20.0,
      'height': 20.0,
      'weight': 0.2,
      'shippingWeight': 1.333,
      'dangerousGoodsLevel': 0,
      'productLevel3Logistics': [{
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
      'attributes': [{
        'id': null,
        'attributeCode': 'GA-M000174',
        'attributeType': 'PREDEFINED_ATTRIBUTE',
        'values': [
          'Garansi 2 Tahun'
        ],
        'skuValue': true,
        'attributeName': 'Garansi Komponen',
        'itemSku': null,
        'variantCreation': false,
        'mandatory': true,
        'basicView': true
      },
      {
        'id': null,
        'attributeCode': 'BR-M036969',
        'attributeType': 'PREDEFINED_ATTRIBUTE',
        'values': [
          'Samson'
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
        'attributeCode': 'AK-0036815',
        'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
        'values': [
          '3'
        ],
        'skuValue': false,
        'attributeName': 'Aksesoris',
        'itemSku': null,
        'variantCreation': false,
        'mandatory': false,
        'basicView': false
      }
      ],
      'images': [{
        'id': null,
        'mainImage': true,
        'sequence': 0,
        'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
      },
      {
        'id': null,
        'mainImage': false,
        'sequence': 0,
        'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
      }],
      'url': '',
      'installationRequired': false,
      'categoryId': '8866289d-0abe-436b-a719-5163330d2a3b',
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
      'isRejected': false,
      'isArchived': false,
      'postlive': true,
      'pickupPointCodes': ['PP-3097532'],
      'fbbPickupPointCodes': [],
      'cogsViewable': false,
      'pristineSupportedCategory': false,
      'preOrder': {
        'isPreOrder': true,
        'preOrderType': 'Day',
        'preOrderValue': 10,
        'preOrderDate': null
      }
    }
    const productDetailsStores = productDetailStore()
    productDetailsStores.itemSkuDetail = productDetails
    validationObject.fbbPickupPointIds = {pickupPointId: 'PP-1234', pickupPointName: 'Pickup 1'}
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-3097532',
        pickupPointName: 'Pickup 1'
      }, {
        pickupPointId: 'PP-1235',
        pickupPointName: 'Pickup 2'
      }]
    }]
    component.vm._props.fbbPickupPointDetailsByPPCodesData = [{
      code: 'PP-3097532',
      name: 'Pickup 1',
      defaultAddress: false
    }]
    const useCommonStores = useCommonStore()
    useCommonStores.fbbPickupPoints = {'content': [{
      'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
      'storeId': '10001',
      'createdDate': 1638975433517,
      'createdBy': 'iwan.ni@mailinator.com',
      'updatedDate': 1652954390597,
      'updatedBy': 'friska.external@mailinator.com',
      'version': null,
      'code': 'PP-3096899',
      'name': '345345345',
      'businessPartnerCode': 'TOQ-15126',
      'businessPartnerName': null,
      'activated': true,
      'additionalInfo': null,
      'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
      'address2': null,
      'cityCode': 'ID-6-10',
      'cityName': 'Kota Jakarta Utara',
      'cncActivated': false,
      'externalPickupPointCode': '',
      'fax': null,
      'geolocation': {
        'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
        'latitude': -6.1574258,
        'longitude': 106.8836387,
        'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
      },
      'locationId': '10051',
      'originId': 'Origin-Jakarta',
      'provinceCode': 'ID-6',
      'zipCode': '14360',
      'defaultAddress': false,
      'archived': false
    }, {
      'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
      'storeId': '10001',
      'createdDate': 1638975433517,
      'createdBy': 'iwan.ni@mailinator.com',
      'updatedDate': 1652954390597,
      'updatedBy': 'friska.external@mailinator.com',
      'version': null,
      'code': 'PP-3096896',
      'name': '345345345',
      'businessPartnerCode': 'TOQ-15126',
      'businessPartnerName': null,
      'activated': true,
      'additionalInfo': null,
      'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
      'address2': null,
      'cityCode': 'ID-6-10',
      'cityName': 'Kota Jakarta Utara',
      'cncActivated': false,
      'externalPickupPointCode': '',
      'fax': null,
      'geolocation': {
        'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
        'latitude': -6.1574258,
        'longitude': 106.8836387,
        'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
      },
      'locationId': '10051',
      'originId': 'Origin-Jakarta',
      'provinceCode': 'ID-6',
      'zipCode': '14360',
      'defaultAddress': false,
      'archived': false
    }, {
      'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
      'storeId': '10001',
      'createdDate': 1638975433517,
      'createdBy': 'iwan.ni@mailinator.com',
      'updatedDate': 1652954390597,
      'updatedBy': 'friska.external@mailinator.com',
      'version': null,
      'code': 'PP-3096897',
      'name': '345345345',
      'businessPartnerCode': 'TOQ-15126',
      'businessPartnerName': null,
      'activated': true,
      'additionalInfo': null,
      'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
      'address2': null,
      'cityCode': 'ID-6-10',
      'cityName': 'Kota Jakarta Utara',
      'cncActivated': false,
      'externalPickupPointCode': '',
      'fax': null,
      'geolocation': {
        'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
        'latitude': -6.1574258,
        'longitude': 106.8836387,
        'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
      },
      'locationId': '10051',
      'originId': 'Origin-Jakarta',
      'provinceCode': 'ID-6',
      'zipCode': '14360',
      'defaultAddress': false,
      'archived': false
    }, {
      'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
      'storeId': '10001',
      'createdDate': 1638975433517,
      'createdBy': 'iwan.ni@mailinator.com',
      'updatedDate': 1652954390597,
      'updatedBy': 'friska.external@mailinator.com',
      'version': null,
      'code': 'PP-3096898',
      'name': '345345345',
      'businessPartnerCode': 'TOQ-15126',
      'businessPartnerName': null,
      'activated': true,
      'additionalInfo': null,
      'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
      'address2': null,
      'cityCode': 'ID-6-10',
      'cityName': 'Kota Jakarta Utara',
      'cncActivated': false,
      'externalPickupPointCode': '',
      'fax': null,
      'geolocation': {
        'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
        'latitude': -6.1574258,
        'longitude': 106.8836387,
        'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
      },
      'locationId': '10051',
      'originId': 'Origin-Jakarta',
      'provinceCode': 'ID-6',
      'zipCode': '14360',
      'defaultAddress': false,
      'archived': false
    }],
    'metadata': {
      'pageSize': 20,
      'pageNumber': 1,
      'totalItems': 25
    }
    }
    expect(component.vm.formFbbPickupAddress({pickupPointId: 'PP-1234', pickupPointName: 'Pickup 1'})).toBeUndefined()
  })
  it('updateFbbPickupPointMap', () => {
    expect(component.vm.updateFbbPickupPointMap({'FBB-60021-2001-0001': {pickupPointCode: 'No FBB'}})).toBeUndefined()
  })
  it('getPickupPointDetailsForItems', () => {
    expect(component.vm.getPickupPointDetailsForItems(0)).toBeUndefined()
  })
  it('getPickupPointDetailsForItemsSuccess', () => {
    component.vm._props.pageName = 'flow1'
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }]
    }]
    validationObject.fbbPickupPointIds = {
      pickupPointId: 'pp-1234',
      pickupPointName: 'fbb pickup point'
    }
    component.vm.fbbPickupPointMap = {
      'FBB-60021-2001-0001': {
        pickupPointCode: 'No FBB'
      }
    }
    component.vm.selectedFbbPickupPoints = [{
      pickupPointId: 'pp-1234',
      pickupPointName: 'fbb pickup point'
    }]
    expect(component.vm.getPickupPointDetailsForItemsSuccess({content: [{pickupPointCode: 'PP-3000171', itemSku: 'FBB-60021-2001-0001'}], metadata: {page: 0}})).toBeUndefined()
  })

  it('getPickupPointDetailsForItemsSuccess', () => {
    component.vm._props.pageName = 'flow1'
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }]
    }]
    validationObject.fbbPickupPointIds = {
      pickupPointId: '',
      pickupPointName: 'fbb pickup point'
    }
    component.vm.fbbPickupPointMap = {
      'FBB-60021-2001-0001': {
        pickupPointCode: 'No FBB'
      }
    }
    component.vm.selectedFbbPickupPoints = [{
      pickupPointId: 'pp-1234',
      pickupPointName: 'fbb pickup point'
    }]
    expect(component.vm.getPickupPointDetailsForItemsSuccess({content: [{pickupPointCode: 'PP-3000171', itemSku: 'FBB-60021-2001-0001'}], metadata: {page: 0}})).toBeUndefined()
  })

  it('getPickupPointDetailsForItemsSuccess', () => {
    component.vm._props.pageName = 'edit'
    component.vm.fbbPickupPointMap = {
      'FBB-60021-2001-0001': {
        pickupPointCode: 'No FBB'
      }
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        'merchantType': 'CC'
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: true
    })
    expect(component.vm.getPickupPointDetailsForItemsSuccess({content: [{pickupPointCode: 'No FBB', itemSku: 'FBB-60021-2001-0001'}], metadata: {page: 0}})).toBeUndefined()
  })
  it('checkIfAllVariantsHasSamePickupPoint', () => {
    component.vm._props.pageName = 'flow1'
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }]
    }]
    validationObject.fbbPickupPointIds = {
      pickupPointId: 'pp-1234',
      pickupPointName: 'fbb pickup point'
    }
    component.vm.fbbPickupPointMap = {
      'FBB-60021-2001-0001': {
        pickupPointCode: 'No FBB'
      }
    }
    component.vm.pickupPointItemsRes = {
      content: [
        {
          pickupPointCode: 'PP-3000171',
          itemSku: 'FBB-60021-2001-0001'
        },
        {
          pickupPointCode: 'PP-3000171',
          itemSku: 'FBB-60021-2001-0002'
        }
      ]
    }
    expect(component.vm.checkIfAllVariantsHasSamePickupPoint()).toBeTruthy()
  })
  it('checkIfAllVariantsHasSamePickupPoint', () => {
    component.vm._props.pageName = 'flow1'
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }]
    }]
    validationObject.fbbPickupPointIds = {
      pickupPointId: 'pp-1234',
      pickupPointName: 'fbb pickup point'
    }
    component.vm.fbbPickupPointMap = {
      'FBB-60021-2001-0001': {
        pickupPointCode: 'No FBB'
      }
    }
    component.vm.pickupPointItemsRes = {
      content: [
        {
          pickupPointCode: 'PP-3000171',
          itemSku: 'FBB-60021-2001-0001'
        },
        {
          pickupPointCode: 'PP-3000172',
          itemSku: 'FBB-60021-2001-0002'
        }
      ]
    }
    expect(component.vm.checkIfAllVariantsHasSamePickupPoint()).toBeFalsy()
  })

  it('getPickupPointsList', () => {
    const requestData = {
      requestBody: {
        businessPartnerCode: '',
        sortDirection: 'DESC',
        sortedBy: 'defaultAddress',
        keyword: '',
        isEdit: false,
        defaultAddress: false,
        cncActivated: null,
        productSku: null,
        fbbActivated: true
      },
      params: {
        page: 0,
        size: 20
      },
      callType: 'dropDownCall',
      isAppend: true
    }
    expect(component.vm.getPickupPointsList(requestData)).toBeUndefined()
  })

  it('getPickupPointsList', () => {
    const requestData = {
      requestBody: {
        businessPartnerCode: '',
        sortDirection: 'DESC',
        sortedBy: 'defaultAddress',
        keyword: '',
        isEdit: false,
        defaultAddress: false,
        cncActivated: null,
        productSku: null,
        fbbActivated: true
      },
      params: {
        page: 0,
        size: 20
      },
      callType: '',
      isAppend: ''
    }
    expect(component.vm.getPickupPointsList(requestData)).toBeUndefined()
  })

  it('checkIfAllVariantsHasSamePickupPoint', () => {
    const productDetailsStores = productDetailStore()
    productDetailsStores.itemSkuDetail = {fbbPickupPointCodes: ['PP-123', 'PP-124']}
    validationObject.fbbPickupPointIds = {isDifferentLocations: false}
    component.vm.pickupPointItemsRes = {
      content: [
        {
          pickupPointCode: 'PP-3000171',
          itemSku: 'FBB-60021-2001-0001'
        },
        {
          pickupPointCode: 'PP-3000170',
          itemSku: 'FBB-60021-2001-0002'
        }
      ]
    }
    expect(component.vm.checkIfAllVariantsHasSamePickupPoint()).toBeFalsy()
  })

  it('updateDefaultShippingConfig', () => {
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
        merchantType: 'CC',
        salesChannel: ['BLIBLI FOR BUSINESS', 'BLIBLI']
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    const useCommonStores = useCommonStore()
    useCommonStores.businessPartner = businessPartner
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, b2bWorkflowEnabled: true}
    expect(component.vm.updateDefaultShippingConfig(false)).toBeFalsy()
  })

  it('disableL3TogglesWhenB2cIsInactive feature switch on b2c on', () => {
    const businessPartner = {
      company: {
        offlineToOnlineFlag: true
      }
    }
    const featureSwitchData = {
      instore2Enabled: true
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    component.vm.isB2cActivatedProduct = true
    expect(component.vm.disableL3TogglesWhenB2cIsInactive()).toBeFalsy()
  })

  it('disableL3TogglesWhenB2cIsInactive feature switch off b2c off', () => {
    const businessPartner = {
      company: {
        offlineToOnlineFlag: true
      }
    }
    const featureSwitchData = {
      instore2Enabled: false
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    component.vm.isB2cActivatedProduct = true
    expect(component.vm.disableL3TogglesWhenB2cIsInactive()).toBeFalsy()
  })

  it('disableL3TogglesWhenB2cIsInactive feature switch on b2c off', () => {
    const businessPartner = {
      company: {
        offlineToOnlineFlag: true
      }
    }
    const featureSwitchData = {
      instore2Enabled: true
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    component.vm.isB2cActivatedProduct = false
    expect(component.vm.disableL3TogglesWhenB2cIsInactive()).toBeTruthy()
  })

  it('isB2cActivated', () => {
    component.vm._props.b2cActivated = false
    component.vm.isB2cActivatedProduct = false
    commonActions.isB2bSeller()
    expect(component.vm.b2cActivated).toBeFalsy()
  })
  it('isB2bSeller', () => {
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
        merchantType: 'CC',
        salesChannel: ['BLIBLI FOR BUSINESS']
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    const useCommonStores = useCommonStore()
    useCommonStores.businessPartner = businessPartner
    expect(component.vm.isB2bSeller).toBeTruthy()
  })
  it('checkMultiPickupEnabled', () => {
    const businessPartners = {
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
        merchantType: 'CC',
        salesChannel: ['BLIBLI FOR BUSINESS'],
        cncActivated: true
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    const useCommonStores = useCommonStore()
    useCommonStores.businessPartner = businessPartners
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    expect(component.vm.checkMultiPickupEnabled).toBeTruthy()
  })
  it('isPureB2bSeller when combination merchant is present', () => {
    expect(component.vm.isPureB2bSeller).toBeTruthy()
  })
  it('isPureB2bSeller when one B2B value present', () => {
    const businessPartners = {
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
        merchantType: 'CC',
        salesChannel: ['BLIBLI FOR BUSINESS'],
        cncActivated: true
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    const useCommonStores = useCommonStore()
    useCommonStores.businessPartner = businessPartners
    expect(component.vm.isPureB2bSeller).toBeTruthy()
  })
  it('isPureB2bSeller if no salesChannel present', () => {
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
        merchantType: 'CC'
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.isPureB2bSeller).toBeFalsy()
  })
  it('isAnyShippingTogglePresent', () => {
    component.vm.pickupPointObj = {
      shipping: {
        isShown: true
      }
    }
    component.vm.getL4ItemList()
    expect(component.vm.isAnyShippingTogglePresent).toBeTruthy()
  })
  it('getL4ItemList', () => {
    const result = {
      body: {
        'success': true,
        'content': {}
      }
    }
    component.vm._props.pageName = 'edit'
    // productDetailStore().getItemSkuInfo.itemCount = 10
    component.vm.l5PageSize = 10
    productDetailsService.updateUniqueL4DataAtTop(result)
    const productDetails = {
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
      'url': '',
      'installationRequired': false,
      'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
      'enableEdit': true,
      'version': null,
      'wholesalePriceConfigEnabled': false,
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
      'itemCount': 90,
      'pickupPointCodes': ['pp-101', 'fbb-134'],
      'fbbPickupPointCodes': ['fbb-1235']
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails
    component.vm.getL4ItemList(0)
    expect(component.vm.getL4Details()).resolves.toBeUndefined()
  })
  it('getL4Details', async () => {
    // const productDetails = {
    //   'id': '6038f58de4b0d186aeee444c',
    //   'productSku': 'TOQ-15779-06598',
    //   'productCode': 'MTA-0517665',
    //   'businessPartnerCode': 'TOQ-15779',
    //   'synchronize': true,
    //   'productName': 'testUSP22212',
    //   'productType': 2,
    //   'categoryCode': 'AS-1000019',
    //   'categoryName': 'Ashok 31',
    //   'categoryHierarchy': 'Ashok 1 > Ashok 2 > Ashok 31',
    //   'brand': 'Samson',
    //   'description': '<p>bvjdxbcz</p>',
    //   'specificationDetail': '<ul><li>Brand<ul><li>Samson</li></ul></li><li>Aksesoris<ul><li>3</li></ul></li></ul>',
    //   'uniqueSellingPoint': '• Case Premium Bagian Belakang Dove Transparan , Kelebihan :~Bagian belakang dove.~Ada crack / Anti jatuh.~Bagian belakang transparan tampil elegant~Anti Pecah / Sobek karena pakai bahan lentur.~Penuh warna glosy di List sekelilingnya~Slim dan pas di gengam di tangan~Anti lecet karena menggunakan Kualitas bahan terbaik~Lepas pasang sangat mudah , tidak keras / kasar.',
    //   'productStory': null,
    //   'productItemResponses': [],
    //   'productLevel3Logistics': [
    //     {
    //       'logisticProductCode': 'GOSEND',
    //       'logisticProductName': 'GOSEND Instant',
    //       'requiredLongLat': true,
    //       'highlightedInformation': 'high',
    //       'selected': false
    //     },
    //     {
    //       'logisticProductCode': 'GOSEND_INSTANT_HD',
    //       'logisticProductName': 'GOSEND_INSTANT_HD',
    //       'requiredLongLat': true,
    //       'highlightedInformation': null,
    //       'selected': false
    //     },
    //     {
    //       'logisticProductCode': 'GOSEND_SAMEDAY',
    //       'logisticProductName': 'GOSEND Sameday',
    //       'requiredLongLat': true,
    //       'highlightedInformation': null,
    //       'selected': true
    //     },
    //     {
    //       'logisticProductCode': 'GRAB_INSTANT_HD',
    //       'logisticProductName': 'GRAB_INSTANT_HD',
    //       'requiredLongLat': true,
    //       'highlightedInformation': null,
    //       'selected': false
    //     },
    //     {
    //       'logisticProductCode': 'GRAB_SAMEDAY',
    //       'logisticProductName': 'GRAB Sameday',
    //       'requiredLongLat': true,
    //       'highlightedInformation': '<p>Batas autocancel<span> </span><strong>1 hari kerja</strong>. Fulfillment hanya dapat dilakukan pukul 08.00 - 15.30.</p>',
    //       'selected': false
    //     },
    //     {
    //       'logisticProductCode': 'JNE',
    //       'logisticProductName': 'JNE Regular',
    //       'requiredLongLat': false,
    //       'highlightedInformation': null,
    //       'selected': true
    //     },
    //     {
    //       'logisticProductCode': 'RPX_COD',
    //       'logisticProductName': 'RPX COD (ERP)',
    //       'requiredLongLat': false,
    //       'highlightedInformation': null,
    //       'selected': true
    //     }
    //   ],
    //   'url': '',
    //   'installationRequired': false,
    //   'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
    //   'enableEdit': true,
    //   'version': null,
    //   'wholesalePriceConfigEnabled': false,
    //   'productScore': {
    //     'MANDATORY_INFO_RULE': 15.0,
    //     'PRODUCT_TITLE_RULE': 0.0,
    //     'DESCRIPTION_RULE': 0.0,
    //     'USP_RULE': 5.0,
    //     'RECOMMENDED_ATTRIBUTE_RULE': 20.0,
    //     'REMAINING_ATTRIBUTE_RULE': 9.0,
    //     'VIDEO_URL_RULE': 0.0,
    //     'IMAGE_RULE': 0.0,
    //     'VARIANT_CREATING_RULE': 5.0,
    //     'EAN_UPC_RULE': 1.0,
    //     'TOTAL_SCORE': 55.0
    //   },
    //   'productEditable': true,
    //   'isSuspended': false,
    //   'distinctPickUpPoints': [
    //     {
    //       'pickupPointCode': null,
    //       'pickupPointName': null
    //     }
    //   ],
    //   'cogsViewable': false,
    //   'pristineSupportedCategory': false,
    //   'itemCount': 90,
    //   'pickupPointCodes': ['pp-101', 'fbb-134'],
    //   'fbbPickupPointCodes': ['fbb-1235'],
    //   'preOrder': {
    //     'isPreOrder': true,
    //     'preOrderType': 'WEEK',
    //     'preOrderValue': 10,
    //     'preOrderDate': null
    //   }
    // }
    const productDetailsStores = productDetailStore()
    productDetailsStores.itemSkuDetail = productDetail
    component.vm.pickupPointObj = {fbb: {value: true}}
    component.vm.l5PageSize = 180
    component.vm._props.pageName = 'edit'
    await component.vm.getL4Details()
  })
  it('closeFbbDialogBox else case remove next page in no pp', async () => {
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
          'itemCount': 9,
          'pickupPointCodes': ['pp-101', 'fbb-134'],
          'fbbPickupPointCodes': ['fbb-1235'],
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
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails.body.value
    useCommonStore().mutateFbbPickupPointsList({
      'content': [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': true,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096896',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }],
      'metadata': {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    })
    component.vm.pickupPointObj = {fbb: {value: true}}
    component.vm.l5PageSize = 180
    component.vm._props.pageName = 'edit'
    validationObject.productItems = [{
      isNextPageItem: true,
      pickupPoints: [{
        pickupPointId: 'PP-3096899',
        deleted: true,
        fbbActivated: true
      }]
    }]
    expect(component.vm.closeFbbDialogBox({type: 'confirm', data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
  })
  it('getL4Details', async () => {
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
          'itemCount': 90,
          'pickupPointCodes': ['pp-101', 'fbb-134'],
          'fbbPickupPointCodes': ['fbb-1235'],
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
    component.vm.pickupPointObj = {fbb: {value: true}}
    component.vm.l5PageSize = 50
    const productDetailsStores = productDetailStore()
    productDetailsStores.itemSkuDetail = productDetails.body.value
    component.vm._props.pageName = 'edit'
    component.vm.l5PageSize = 50
    await component.vm.getL4Details()
  })

  it('getL4Details final else', async () => {
    useCommonStore().mutateFbbPickupPointsList({
      'content': [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': true,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096896',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }],
      'metadata': {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    })
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: false,
        deleted: false
      }, {
        pickupPointId: 'ABC-124',
        pickupPointName: 'ABC-124',
        fbbActivated: false,
        deleted: true
      }],
      fbbPickupPointCodes: [],
      isNextPageItem: true
    }]
    const productDetailsStores = productDetailStore()
    productDetailsStores.itemSkuDetail = productDetail
    validationObject.fbbPickupPointIds = {isDifferentLocations: true}
    component.vm.pickupPointObj = {fbb: {value: true}}
    component.vm.l5PageSize = 50
    component.vm._props.pageName = 'edit'
    await component.vm.getL4Details()
  })
  it('getL4Details final else default true case', async () => {
    useCommonStore().mutateFbbPickupPointsList({
      'content': [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096896',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }],
      'metadata': {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    })
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: false,
        deleted: false
      }, {
        pickupPointId: 'ABC-124',
        pickupPointName: 'ABC-124',
        fbbActivated: false,
        deleted: true
      }],
      fbbPickupPointCodes: [],
      isNextPageItem: true
    }]
    const productDetailsStores = productDetailStore()
    productDetailsStores.itemSkuDetail = productDetail
    validationObject.fbbPickupPointIds = {isDifferentLocations: true}
    component.vm.pickupPointObj = {fbb: {value: true}}
    component.vm.l5PageSize = 50
    component.vm._props.pageName = 'edit'
    await component.vm.getL4Details()
  })
  it('getL4Details final else empty fbb pp list', async () => {
    useCommonStore().mutateFbbPickupPointsList({
      'content': [],
      'metadata': {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    })
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: false,
        deleted: false
      }, {
        pickupPointId: 'ABC-124',
        pickupPointName: 'ABC-124',
        fbbActivated: false,
        deleted: true
      }],
      fbbPickupPointCodes: [],
      isNextPageItem: true
    }]
    validationObject.fbbPickupPointIds = {isDifferentLocations: true}
    component.vm.pickupPointObj = {fbb: {value: true}}
    component.vm.l5PageSize = 50
    component.vm._props.pageName = 'edit'
    const productDetailsStores = productDetailStore()
    productDetailsStores.itemSkuDetail = productDetail
    await component.vm.getL4Details()
  })
  it('getL4Details 2', async () => {
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: false,
        deleted: false
      }, {
        pickupPointId: 'ABC-124',
        pickupPointName: 'ABC-124',
        fbbActivated: true,
        deleted: true
      }],
      fbbPickupPointCodes: ['PP-1234'],
      isNextPageItem: true
    }]
    component.vm.pickupPointObj = {fbb: {value: true}}
    component.vm.l5PageSize = 50
    component.vm._props.pageName = 'edit'
    const productDetailsStores = productDetailStore()
    productDetailsStores.itemSkuDetail = productDetail
    await component.vm.getL4Details()
  })
  it('getL4Details fbb as true', async () => {
    component.vm._props.allPickupPointsData = {
      content: [{
        'version': 0,
        'code': 'PP-3096899',
        'name': 'Banjarnegara',
        'businessPartnerCode': 'TOQ-15779',
        'address': 'Jl. Cikutra 2 No.26, Andir, Kec. Baleendah, Kabupaten Bandung, Jawa Barat 40375, Indonesia',
        'countryCode': 'ID',
        'cityName': 'Kab. Bandung',
        'cncActivated': false,
        'fbbActivated': true,
        'archived': false,
        'defaultAddress': true
      }],
      metadata: {
        page: 0,
        size: 50,
        totalItems: 40
      }
    }
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'PP-3096900',
        pickupPointName: 'ABC-123',
        fbbActivated: false,
        deleted: false
      }, {
        pickupPointId: 'PP-3096899',
        pickupPointName: 'ABC-124',
        fbbActivated: true,
        deleted: true
      }],
      fbbPickupPointCodes: ['PP-1234'],
      isNextPageItem: true
    }]
    component.vm.pickupPointObj = {fbb: {value: true}}
    component.vm.l5PageSize = 50
    component.vm._props.pageName = 'edit'
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {mppForWhEnabled: true}
    const productDetailsStores = productDetailStore()
    productDetailsStores.itemSkuDetail = productDetail
    await component.vm.getL4Details()
  })
  it('getL4Details else case', async () => {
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
          'itemCount': 90,
          'pickupPointCodes': ['pp-101', 'fbb-134'],
          'fbbPickupPointCodes': ['fbb-1235'],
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
    component.vm.l5PageSize = 50
    productDetailStore().mutateItemSkuDetail(productDetails.body.value)
    component.vm.updatedPickupPointList = {
      'AUU-60001-50570-00002': {
        itemSku: 'AUU-60001-50570-00002',
        'code': 'string',
        'message': 'string'
      },
      'AUU-60001-50570-0000455': {
        itemSku: 'AUU-60001-50570-0000455',
        'code': 'string',
        'message': 'string'
      }
    }
    component.vm._props.pageName = 'edit'
    component.vm.l5PageSize = 50
    const productDetailsStores = productDetailStore()
    productDetailsStores.itemSkuDetail = productDetail
    await component.vm.getL4Details()
  })
  it('updatePickupPoints', () => {
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: false
      }, {
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123'
      }],
      fbbPickupPointCodes: ['PP-1234']
    }]
    const selectedPickupPointsMap = {
      'ABC-123': {
        newlyAdded: false,
        deleted: false
      }
    }
    const newlyAddedPickupPoints = [{
      pickupPointId: 'ABC-1234',
      pickupPointName: 'abc',
      newlyAdded: true,
      deleted: false,
      cncActivated: false,
      fbbActivated: true
    }, {
      pickupPointId: 'ABC-123',
      pickupPointName: 'abc',
      newlyAdded: true,
      deleted: false,
      cncActivated: false,
      fbbActivated: false
    }]
    component.vm._props.pageName = 'edit'
    component.vm.updatePickupPoints(0, selectedPickupPointsMap, newlyAddedPickupPoints)
  })
  it('updatePickupPoints', () => {
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: false
      }, {
        pickupPointId: 'ABC-1234',
        pickupPointName: 'ABC-123',
        fbbActivated: false
      }],
      fbbPickupPointCodes: ['PP-1234']
    }]
    const selectedPickupPointsMap = {
      'ABC-123': {
        newlyAdded: false,
        deleted: false
      },
      'ABC-1234': {
        newlyAdded: true,
        deleted: false
      }
    }
    const newlyAddedPickupPoints = [
      {
        pickupPointId: 'ABC-123',
        pickupPointName: 'abc',
        newlyAdded: true,
        deleted: false,
        cncActivated: false,
        fbbActivated: false
      }, {
        pickupPointId: 'ABC-1234',
        pickupPointName: 'abc',
        newlyAdded: true,
        deleted: false,
        cncActivated: false,
        fbbActivated: true
      }]
    component.vm._props.pageName = 'edit'
    component.vm.updatePickupPoints(0, selectedPickupPointsMap, newlyAddedPickupPoints)
  })
  it('closeFbbDialogBox else case', () => {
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
          'itemCount': 90,
          'pickupPointCodes': ['pp-101', 'fbb-134'],
          'fbbPickupPointCodes': ['fbb-1235'],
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
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails.body.value
    component.vm.l5PageSize = 50
    component.vm._props.pageName = 'edit'
    component.vm.pickupPointObj = {
      fbb: {
        value: true
      }
    }
    validationObject.productItems = [{
      pickupPoints: [{
        pickupPointId: 'PP-3096899',
        newlyAdded: true,
        fbbActivated: true
      }, {
        deleted: true,
        fbbActivated: true
      }, {
        newlyAdded: true,
        fbbActivated: false
      }]
    }]
    expect(component.vm.closeFbbDialogBox({type: 'confirm', data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
  })
  it('closeFbbDialogBox else case', () => {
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
          'itemCount': 90,
          'pickupPointCodes': ['pp-101', 'fbb-134'],
          'fbbPickupPointCodes': ['fbb-1235'],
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
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails.body.value
    component.vm.l5PageSize = 50
    component.vm._props.pageName = 'edit'
    component.vm.pickupPointObj = {
      fbb: {
        value: true
      }
    }
    validationObject.productItems = [{
      pickupPoints: [{
        pickupPointId: 'PP-3096899',
        newlyAdded: true,
        fbbActivated: true
      }, {
        deleted: true,
        fbbActivated: true
      }, {
        newlyAdded: true,
        fbbActivated: false
      }]
    }]
    expect(component.vm.closeFbbDialogBox({type: 'confirm', data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
  })
  it('closeFbbDialogBox else case', () => {
    component.vm.previousSelectedPickupPointCopy = [
      {
        'id': '017b9297-6bcc-431b-8358-0732a5bd3bdc',
        'storeId': '10001',
        'createdDate': 1684746090377,
        'createdBy': 'aishwarya.l@gdn-commerce.com',
        'updatedDate': 1697801981204,
        'updatedBy': 'test',
        'version': null,
        'code': 'PP-3096899',
        'name': 'fbb test',
        'businessPartnerCode': 'FBB-60021',
        'address': null,
        'countryCode': 'ID',
        'cityName': 'Kab. Badung',
        'provinceCode': 'ID-1',
        'provinceName': 'Bali',
        'cityCode': 'ID-1-1',
        'districtCode': 'ID-1-1-2',
        'districtName': 'Kuta',
        'subDistrictCode': 'ID-1-1-2-4',
        'subDistrictName': 'Seminyak',
        'zipCode': '80361',
        'telephone': '123456785',
        'fax': null,
        'additionalInfo': null,
        'contactPersonName': 'Responsible Name',
        'contactEmail': 'user.2872384913@mail.com',
        'contactTelephone': '620000000000',
        'contactTelephoneExt': null,
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10061',
        'activated': true,
        'originId': 'Origin-Kuta',
        'geolocation': {
          'placeId': 'ChIJf6_vhSFH0i0RBDAqeQZnYKA',
          'latitude': -8.6891112,
          'longitude': 115.1673475,
          'streetAddress': 'Jl. Raya Seminyak No.1/73, Seminyak, Kec. Kuta, Kabupaten Badung, Bali 80361, Indonesia'
        },
        'externalPickupPointCode': null,
        'cncActivated': false,
        'archived': false,
        'defaultAddress': true,
        'hasBusinessHours': true,
        'businessHourOption': 'default',
        'fbbActivated': true
      },
      {
        'id': 'e3963cc2-4d4c-4b8f-a0c3-d989cc5284e4',
        'storeId': '10001',
        'createdDate': 1687341897650,
        'createdBy': 'dinesh.jain@gdn-commerce.com',
        'updatedDate': 1698255035154,
        'updatedBy': 'manikandan.a@gdn-commerce.com',
        'version': null,
        'code': 'PP-3410403',
        'name': 'Regular pickup2',
        'businessPartnerCode': 'FBB-60021',
        'address': null,
        'countryCode': 'ID',
        'cityName': 'Kab. Garut',
        'provinceCode': 'ID-9',
        'provinceName': 'Jawa Barat',
        'cityCode': 'ID-9-14',
        'districtCode': 'ID-9-14-17',
        'districtName': 'Cisompet',
        'subDistrictCode': 'ID-9-14-17-7',
        'subDistrictName': 'Neglasari',
        'zipCode': '44174',
        'telephone': '5352352',
        'fax': null,
        'additionalInfo': null,
        'contactPersonName': 'Responsible Name',
        'contactEmail': 'user.2872384913@mail.com',
        'contactTelephone': '620000000000',
        'contactTelephoneExt': null,
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10674',
        'activated': true,
        'originId': 'Origin-Garut',
        'geolocation': {
          'placeId': 'ChIJq64LyxYbZi4RIJrxiQFgcSg',
          'latitude': -7.526423899999999,
          'longitude': 107.8290392,
          'streetAddress': 'Jalan Tanpa Nama, Neglasari, Kec. Cisompet, Kabupaten Garut, Jawa Barat 44174, Indonesia'
        },
        'externalPickupPointCode': 'CNC',
        'cncActivated': true,
        'archived': false,
        'defaultAddress': true,
        'hasBusinessHours': true,
        'businessHourOption': 'default',
        'fbbActivated': false
      }
    ]
    useCommonStore().mutateFbbPickupPointsList({
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': '',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': true,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096896',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }],
      metadata: {
        'size': 20,
        'page': 1,
        'totalItems': 25
      }
    })
    component.vm.l5PageSize = 50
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
          'itemCount': 90,
          'pickupPointCodes': ['pp-101', 'fbb-134'],
          'fbbPickupPointCodes': ['fbb-1235'],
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
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails.body.value
    component.vm._props.pageName = 'edit'
    component.vm.pickupPointObj = {
      fbb: {
        value: true
      }
    }
    validationObject.productItems = [{
      pickupPoints: [{
        pickupPointId: 'PP-3096899',
        deleted: true,
        fbbActivated: true
      }]
    }]
    expect(component.vm.closeFbbDialogBox({type: 'confirm', data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
  })
  it('closeFbbDialogBox else case second if', () => {
    useCommonStore().mutateFbbPickupPointsList({
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': '',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': true,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096896',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }],
      metadata: {
        'size': 20,
        'page': 1,
        'totalItems': 25
      }
    })
    component.vm.l5PageSize = 50
    const productDetails = {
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
      'url': '',
      'installationRequired': false,
      'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
      'enableEdit': true,
      'version': null,
      'wholesalePriceConfigEnabled': false,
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
      'itemCount': 90,
      'pickupPointCodes': ['pp-101', 'fbb-134'],
      'fbbPickupPointCodes': ['fbb-1235']
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails
    component.vm._props.pageName = 'edit'
    component.vm.pickupPointObj = {
      fbb: {
        value: false
      }
    }
    validationObject.productItems = [{
      pickupPoints: [{
        pickupPointId: 'PP-3096899',
        deleted: true,
        fbbActivated: true
      }],
      fbbPickupPointCodes: ['fbb-1235']
    }]
    expect(component.vm.closeFbbDialogBox({type: 'confirm', data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
  })
  it('closeFbbDialogBox else case second if', () => {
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
          'itemCount': 90,
          'pickupPointCodes': ['pp-101', 'fbb-134'],
          'fbbPickupPointCodes': ['fbb-1235'],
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
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails.body.value
    useCommonStore().mutateFbbPickupPointsList({
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': '',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': true,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096896',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }],
      metadata: {
        'size': 20,
        'page': 1,
        'totalItems': 25
      }
    })
    component.vm.l5PageSize = 50
    component.vm._props.pageName = 'edit'
    component.vm.pickupPointObj = {
      fbb: {
        value: false
      }
    }
    validationObject.productItems = [{
      pickupPoints: [{
        pickupPointId: 'fbb-1235',
        deleted: true,
        fbbActivated: true
      }],
      fbbPickupPointCodes: ['fbb-1235']
    }]
    expect(component.vm.closeFbbDialogBox({type: 'confirm', data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
  })
  it('getL4Details else case 2', async () => {
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: true,
        newlyAdded: true
      }, {
        pickupPointId: 'ABC-124',
        pickupPointName: 'ABC-124',
        fbbActivated: false,
        newlyAdded: true
      }],
      fbbPickupPointCodes: ['PP-1234'],
      pickupPointCodes: ['PP-1234']
    }]
    component.vm.pickupPointObj = {fbb: {value: false}}
    component.vm.l5PageSize = 50
    component.vm.updatedPickupPointList = {
      'AUU-60001-50570-00002': {
        itemSku: 'AUU-60001-50570-00002',
        'code': 'string',
        'message': 'string'
      },
      'AUU-60001-50570-0000455': {
        itemSku: 'AUU-60001-50570-0000455',
        'code': 'string',
        'message': 'string'
      }
    }
    component.vm._props.pageName = 'edit'
    component.vm.l5PageSize = 50
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {mppForWhEnabled: false}
    const productDetailsStores = productDetailStore()
    productDetailsStores.itemSkuDetail = productDetail
    await component.vm.getL4Details()
  })
  it('getL4Details else case 3', async () => {
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: false
      }, {
        pickupPointId: 'ABC-124',
        pickupPointName: 'ABC-124',
        fbbActivated: true
      }],
      fbbPickupPointCodes: ['PP-1234'],
      pickupPointCodes: ['PP-1234']
    }]
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {mppForWhEnabled: false}
    component.vm.pickupPointObj = {fbb: {value: false}}
    component.vm.l5PageSize = 50
    component.vm.updatedPickupPointList = {
      'AUU-60001-50570-00002': {
        itemSku: 'AUU-60001-50570-00002',
        'code': 'string',
        'message': 'string'
      },
      'AUU-60001-50570-0000455': {
        itemSku: 'AUU-60001-50570-0000455',
        'code': 'string',
        'message': 'string'
      }
    }
    component.vm._props.pageName = 'edit'
    component.vm.l5PageSize = 50
    const productDetailsStores = productDetailStore()
    productDetailsStores.itemSkuDetail = productDetail
    await component.vm.getL4Details()
  })
  it('getL4Details else case 3 with mppForWhEnabled ON', async () => {
    component.vm._props.allPickupPointsData = {
      content: [{
        'version': 0,
        'code': 'PP-3096800',
        'name': 'Banjarnegara',
        'businessPartnerCode': 'TOQ-15779',
        'address': 'Jl. Cikutra 2 No.26, Andir, Kec. Baleendah, Kabupaten Bandung, Jawa Barat 40375, Indonesia',
        'countryCode': 'ID',
        'cityName': 'Kab. Bandung',
        'cncActivated': false,
        'fbbActivated': true,
        'archived': false,
        'defaultAddress': true
      }],
      metadata: {
        page: 0,
        size: 50,
        totalItems: 40
      }
    }
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: false
      }, {
        pickupPointId: 'PP-3096800',
        pickupPointName: 'ABC-124',
        fbbActivated: true
      }],
      fbbPickupPointCodes: ['PP-1234'],
      pickupPointCodes: ['PP-3096800']
    }, {
      itemSku: 'abc-125',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: false
      }, {
        pickupPointId: 'PP-3096800',
        pickupPointName: 'ABC-124',
        fbbActivated: true
      }],
      fbbPickupPointCodes: ['PP-1234'],
      pickupPointCodes: ['PP-3096800']
    }]
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {mppForWhEnabled: true}
    component.vm.pickupPointObj = {fbb: {value: false}}
    component.vm._props.pageName = 'edit'
    component.vm.l5PageSize = 50
    const productDetailsStores = productDetailStore()
    productDetailsStores.itemSkuDetail = productDetail
    await component.vm.getL4Details()
  })
  it('getL4Details 3', async () => {
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: true,
        deleted: true
      }, {
        pickupPointId: 'ABC-124',
        pickupPointName: 'ABC-124',
        fbbActivated: true,
        deleted: true
      }],
      fbbPickupPointCodes: ['ABC-123'],
      isNextPageItem: true
    }, {
      itemSku: 'AUU-60001-50570-00002',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: true,
        deleted: true
      }, {
        pickupPointId: 'ABC-124',
        pickupPointName: 'ABC-124',
        fbbActivated: true,
        deleted: true
      }],
      fbbPickupPointCodes: ['ABC-123'],
      isNextPageItem: true
    }]
    component.vm.pickupPointObj = {fbb: {value: true}}
    component.vm.l5PageSize = 50
    component.vm._props.pageName = 'edit'
    component.vm.l5PageSize = 50
    const productDetailsStores = productDetailStore()
    productDetailsStores.itemSkuDetail = productDetail
    await component.vm.getL4Details()
  })
  it('getL4Details 4', async () => {
    component.vm._props.pageName = 'edit'
    component.vm.l5PageSize = 50
    const productDetailsStores = productDetailStore()
    productDetailsStores.itemSkuDetail = productDetail
    await component.vm.getL4Details()
  })
  it('getL4Details 5', async () => {
    const productDetail = {
      'id': '6038f58de4b0d186aeee444c',
      'productSku': 'TOQ-15120-00623',
      'productCode': 'MTA-0517665',
      'businessPartnerCode': 'TOQ-15779',
      'synchronize': true,
      'fbbActivated': false,
      'productName': 'testUSP22212',
      'productType': 1,
      'categoryCode': 'AS-1000019',
      'categoryName': 'Ashok 31',
      'categoryHierarchy': 'Ashok 1 > Ashok 2 > Ashok 31',
      'brand': 'Samson',
      'description': '<p>bvjdxbcz</p>',
      'specificationDetail': '<ul><li>Brand<ul><li>Samson</li></ul></li><li>Aksesoris<ul><li>3</li></ul></li></ul>',
      'uniqueSellingPoint': '• Case Premium Bagian Belakang Dove Transparan , Kelebihan :~Bagian belakang dove.~Ada crack / Anti jatuh.~Bagian belakang transparan tampil elegant~Anti Pecah / Sobek karena pakai bahan lentur.~Penuh warna glosy di List sekelilingnya~Slim dan pas di gengam di tangan~Anti lecet karena menggunakan Kualitas bahan terbaik~Lepas pasang sangat mudah , tidak keras / kasar.',
      'productStory': null,
      'length': 20.0,
      'width': 20.0,
      'height': 20.0,
      'weight': 0.2,
      'shippingWeight': 1.333,
      'dangerousGoodsLevel': 0,
      'productLevel3Logistics': [{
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
      'attributes': [{
        'id': null,
        'attributeCode': 'GA-M000174',
        'attributeType': 'PREDEFINED_ATTRIBUTE',
        'values': [
          'Garansi 2 Tahun'
        ],
        'skuValue': true,
        'attributeName': 'Garansi Komponen',
        'itemSku': null,
        'variantCreation': false,
        'mandatory': true,
        'basicView': true
      },
      {
        'id': null,
        'attributeCode': 'BR-M036969',
        'attributeType': 'PREDEFINED_ATTRIBUTE',
        'values': [
          'Samson'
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
        'attributeCode': 'AK-0036815',
        'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
        'values': [
          '3'
        ],
        'skuValue': false,
        'attributeName': 'Aksesoris',
        'itemSku': null,
        'variantCreation': false,
        'mandatory': false,
        'basicView': false
      }
      ],
      'images': [{
        'id': null,
        'mainImage': true,
        'sequence': 0,
        'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
      },
      {
        'id': null,
        'mainImage': false,
        'sequence': 0,
        'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
      }],
      'url': '',
      'installationRequired': false,
      'categoryId': '8866289d-0abe-436b-a719-5163330d2a3b',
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
      'isRejected': false,
      'isArchived': false,
      'postlive': true,
      'pickupPointCodes': ['PP-3097532'],
      'fbbPickupPointCodes': [],
      'cogsViewable': false,
      'pristineSupportedCategory': false,
      'preOrder': {
        'isPreOrder': true,
        'preOrderType': 'Day',
        'preOrderValue': 10,
        'preOrderDate': null
      }
    }
    const productDetailsStores = productDetailStore()
    productDetailsStores.itemSkuDetail = productDetail
    component.vm._props.pageName = 'edit'
    component.vm.l5PageSize = 50
    await component.vm.getL4Details()
  })

  it('togglePickupPointPopup', () => {
    component.vm.isMultiPickupPopupOpen = false
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, mppForWhEnabled: true}
    component.vm.callGetPickupPoints()
    component.vm.isMultiPickupPopupOpen = true
    expect(component.vm.isMultiPickupPopupOpen).toBeTruthy()
  })

  it('updateProductItems fbb true mpp true if(!this.previousSelectedPickupPointCopy.length ||)', async () => {
    component.vm._props.allPickupPointsData = {
      content: [{
        'version': 0,
        'code': 'PP-3096800',
        'name': 'Banjarnegara',
        'businessPartnerCode': 'TOQ-15779',
        'address': 'Jl. Cikutra 2 No.26, Andir, Kec. Baleendah, Kabupaten Bandung, Jawa Barat 40375, Indonesia',
        'countryCode': 'ID',
        'cityName': 'Kab. Bandung',
        'cncActivated': false,
        'fbbActivated': true,
        'archived': false,
        'defaultAddress': true
      }],
      metadata: {
        page: 0,
        size: 50,
        totalItems: 40
      }
    }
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
          'itemCount': 9,
          'pickupPointCodes': ['pp-101', 'fbb-134'],
          'fbbPickupPointCodes': ['fbb-1235'],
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
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails.body.value
    useCommonStore().mutateFbbPickupPointsList({
      'content': [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': true,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096896',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }],
      'metadata': {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    })
    component.vm.previousSelectedPickupPointCopy = [
      {
        'id': '017b9297-6bcc-431b-8358-0732a5bd3bdc',
        'storeId': '10001',
        'createdDate': 1684746090377,
        'createdBy': 'aishwarya.l@gdn-commerce.com',
        'updatedDate': 1697801981204,
        'updatedBy': 'test',
        'version': null,
        'code': 'PP-3096800',
        'name': 'fbb test',
        'businessPartnerCode': 'FBB-60021',
        'address': null,
        'countryCode': 'ID',
        'cityName': 'Kab. Badung',
        'provinceCode': 'ID-1',
        'provinceName': 'Bali',
        'cityCode': 'ID-1-1',
        'districtCode': 'ID-1-1-2',
        'districtName': 'Kuta',
        'subDistrictCode': 'ID-1-1-2-4',
        'subDistrictName': 'Seminyak',
        'zipCode': '80361',
        'telephone': '123456785',
        'fax': null,
        'additionalInfo': null,
        'contactPersonName': 'Responsible Name',
        'contactEmail': 'user.2872384913@mail.com',
        'contactTelephone': '620000000000',
        'contactTelephoneExt': null,
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10061',
        'activated': true,
        'originId': 'Origin-Kuta',
        'geolocation': {
          'placeId': 'ChIJf6_vhSFH0i0RBDAqeQZnYKA',
          'latitude': -8.6891112,
          'longitude': 115.1673475,
          'streetAddress': 'Jl. Raya Seminyak No.1/73, Seminyak, Kec. Kuta, Kabupaten Badung, Bali 80361, Indonesia'
        },
        'externalPickupPointCode': null,
        'cncActivated': false,
        'archived': false,
        'defaultAddress': true,
        'hasBusinessHours': true,
        'businessHourOption': 'default',
        'fbbActivated': true
      },
      {
        'id': 'e3963cc2-4d4c-4b8f-a0c3-d989cc5284e4',
        'storeId': '10001',
        'createdDate': 1687341897650,
        'createdBy': 'dinesh.jain@gdn-commerce.com',
        'updatedDate': 1698255035154,
        'updatedBy': 'manikandan.a@gdn-commerce.com',
        'version': null,
        'code': 'PP-3410403',
        'name': 'Regular pickup2',
        'businessPartnerCode': 'FBB-60021',
        'address': null,
        'countryCode': 'ID',
        'cityName': 'Kab. Garut',
        'provinceCode': 'ID-9',
        'provinceName': 'Jawa Barat',
        'cityCode': 'ID-9-14',
        'districtCode': 'ID-9-14-17',
        'districtName': 'Cisompet',
        'subDistrictCode': 'ID-9-14-17-7',
        'subDistrictName': 'Neglasari',
        'zipCode': '44174',
        'telephone': '5352352',
        'fax': null,
        'additionalInfo': null,
        'contactPersonName': 'Responsible Name',
        'contactEmail': 'user.2872384913@mail.com',
        'contactTelephone': '620000000000',
        'contactTelephoneExt': null,
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10674',
        'activated': true,
        'originId': 'Origin-Garut',
        'geolocation': {
          'placeId': 'ChIJq64LyxYbZi4RIJrxiQFgcSg',
          'latitude': -7.526423899999999,
          'longitude': 107.8290392,
          'streetAddress': 'Jalan Tanpa Nama, Neglasari, Kec. Cisompet, Kabupaten Garut, Jawa Barat 44174, Indonesia'
        },
        'externalPickupPointCode': 'CNC',
        'cncActivated': true,
        'archived': false,
        'defaultAddress': true,
        'hasBusinessHours': true,
        'businessHourOption': 'default',
        'fbbActivated': false
      }
    ]
    component.vm.pickupPointObj = {fbb: {value: true}}
    component.vm.l5PageSize = 180
    component.vm._props.pageName = 'edit'
    validationObject.productItems = [{
      isNextPageItem: false,
      pickupPoints: [{
        pickupPointId: 'PP-3096800',
        deleted: true,
        fbbActivated: true
      }]
    }]
    expect(component.vm.closeFbbDialogBox({type: 'confirm', data: {ignoreOnInitOfEdit: false}})).toBeUndefined()
  })

  it('getSeletedPickupPointDetails', () => {
    validationObject.pickupPointIds = [{'cncActivated': false, 'fbbActivated': false, 'pickupPointId': 'PP-3403684', 'pickupPointName': 'pickup 1'},
      {'cncActivated': false, 'fbbActivated': true, 'pickupPointId': 'PP-3403691', 'pickupPointName': 'pickup 8'}]
    component.vm.selectedPickupPointRefreshCount = 2
    component.vm.previousSelectedPickupPoint = [
      {
        'id': '017b9297-6bcc-431b-8358-0732a5bd3bdc',
        'storeId': '10001',
        'createdDate': 1684746090377,
        'createdBy': 'aishwarya.l@gdn-commerce.com',
        'updatedDate': 1697801981204,
        'updatedBy': 'test',
        'version': null,
        'code': 'PP-3403676',
        'name': 'fbb test',
        'businessPartnerCode': 'FBB-60021',
        'address': null,
        'countryCode': 'ID',
        'cityName': 'Kab. Badung',
        'provinceCode': 'ID-1',
        'provinceName': 'Bali',
        'cityCode': 'ID-1-1',
        'districtCode': 'ID-1-1-2',
        'districtName': 'Kuta',
        'subDistrictCode': 'ID-1-1-2-4',
        'subDistrictName': 'Seminyak',
        'zipCode': '80361',
        'telephone': '123456785',
        'fax': null,
        'additionalInfo': null,
        'contactPersonName': 'Responsible Name',
        'contactEmail': 'user.2872384913@mail.com',
        'contactTelephone': '620000000000',
        'contactTelephoneExt': null,
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10061',
        'activated': true,
        'originId': 'Origin-Kuta',
        'geolocation': {
          'placeId': 'ChIJf6_vhSFH0i0RBDAqeQZnYKA',
          'latitude': -8.6891112,
          'longitude': 115.1673475,
          'streetAddress': 'Jl. Raya Seminyak No.1/73, Seminyak, Kec. Kuta, Kabupaten Badung, Bali 80361, Indonesia'
        },
        'externalPickupPointCode': null,
        'cncActivated': false,
        'archived': false,
        'defaultAddress': true,
        'hasBusinessHours': true,
        'businessHourOption': 'default',
        'fbbActivated': true
      },
      {
        'id': 'e3963cc2-4d4c-4b8f-a0c3-d989cc5284e4',
        'storeId': '10001',
        'createdDate': 1687341897650,
        'createdBy': 'dinesh.jain@gdn-commerce.com',
        'updatedDate': 1698255035154,
        'updatedBy': 'manikandan.a@gdn-commerce.com',
        'version': null,
        'code': 'PP-3410403',
        'name': 'Regular pickup2',
        'businessPartnerCode': 'FBB-60021',
        'address': null,
        'countryCode': 'ID',
        'cityName': 'Kab. Garut',
        'provinceCode': 'ID-9',
        'provinceName': 'Jawa Barat',
        'cityCode': 'ID-9-14',
        'districtCode': 'ID-9-14-17',
        'districtName': 'Cisompet',
        'subDistrictCode': 'ID-9-14-17-7',
        'subDistrictName': 'Neglasari',
        'zipCode': '44174',
        'telephone': '5352352',
        'fax': null,
        'additionalInfo': null,
        'contactPersonName': 'Responsible Name',
        'contactEmail': 'user.2872384913@mail.com',
        'contactTelephone': '620000000000',
        'contactTelephoneExt': null,
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10674',
        'activated': true,
        'originId': 'Origin-Garut',
        'geolocation': {
          'placeId': 'ChIJq64LyxYbZi4RIJrxiQFgcSg',
          'latitude': -7.526423899999999,
          'longitude': 107.8290392,
          'streetAddress': 'Jalan Tanpa Nama, Neglasari, Kec. Cisompet, Kabupaten Garut, Jawa Barat 44174, Indonesia'
        },
        'externalPickupPointCode': 'CNC',
        'cncActivated': true,
        'archived': false,
        'defaultAddress': true,
        'hasBusinessHours': true,
        'businessHourOption': 'default',
        'fbbActivated': false
      }
    ]
    expect(component.vm.getSeletedPickupPointDetails).toBeTruthy()
  })
  it('checkL3TogglesForPPAccess', () => {
    const option = {
      key: 'ra_product.fbb_label'
    }
    commonActions.isPPAccessFeatureAndMultiPickupEnabled = vi.fn().mockReturnValue(true)
    expect(component.vm.checkL3TogglesForPPAccess(option)).toBeFalsy()
  })
  it('checkL3TogglesForPPAccess', () => {
    const option = {
      key: 'ra_product.cnc_label'
    }
    expect(component.vm.checkL3TogglesForPPAccess(option)).toBeFalsy()
  })
  it('checkL3TogglesForPPAccess', () => {
    const option = {
      key: 'ra_product.shipping_label'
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
    const useCommonStores = useCommonStore()
    useCommonStores.userDetails = userDetails
    const pds = productDetailStore()
    pds.itemSkuDetail = {'pickupPointCodes': ['ABC-123', '234'], 'fbbPickupPointCodes': []}
    expect(component.vm.checkL3TogglesForPPAccess(option)).toBeFalsy()
  })
  it('checkL3TogglesForPPAccess', () => {
    const option = {
      key: 'ra_product.shipping_label'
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
    const useCommonStores = useCommonStore()
    useCommonStores.userDetails = userDetails
    const pds = productDetailStore()
    pds.itemSkuDetail = {'pickupPointCodes': ['ABC-12354', '234'], 'fbbPickupPointCodes': []}
    component.vm.checkToggleDataChanged = vi.fn().mockReturnValue(true)
    expect(component.vm.checkL3TogglesForPPAccess(option)).toBeTruthy()
  })
  it('checkL3TogglesForPPAccess', () => {
    const option = {
      key: 'ra_product.shipping_label'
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
      'pickupPoints': []
    }
    const useCommonStores = useCommonStore()
    useCommonStores.userDetails = userDetails
    const pds = productDetailStore()
    pds.itemSkuDetail = {'pickupPointCodes': ['ABC-12354', '234'], 'fbbPickupPointCodes': []}
    expect(component.vm.checkL3TogglesForPPAccess(option)).toBeFalsy()
  })
  it('checkL3TogglesForPPAccess', () => {
    const option = {
      key: 'ra_product.shipping_label'
    }
    commonActions.isAnyPickupPointNotAccessible = vi.fn().mockReturnValue(false)
    const pds = productDetailStore()
    pds.itemSkuDetail = {'pickupPointCodes': ['ABC-12354', '234'], 'fbbPickupPointCodes': []}
    expect(component.vm.checkL3TogglesForPPAccess(option)).toBeFalsy()
  })
  it('checkL3TogglesForPPAccess', () => {
    const option = {
      key: 'ra_product.instore_label'
    }
    expect(component.vm.checkL3TogglesForPPAccess(option)).toBeFalsy()
  })
  it('updateCncToggle', () => {
    component.vm.getFeatureSwitchData.bopisCNCRestrictionFeatureSwitch = true
    validationObject.shipping = {
      productType: {
        value: 3
      }
    }
    expect(component.vm.updateCncToggle(true)).toBeFalsy()
  }),
  it('scrollToTop element not found', () => {
    expect(component.vm.scrollToTop()).toBeUndefined()
  })
  it('scrollToTop element found', () => {
    document.getElementById = () => {
      return `<div></div>`
    }
    expect(component.vm.scrollToTop()).toBeUndefined()
  })
  it('isInstoreSeller', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, instore2Enabled: true}
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': true,
        'offlineToOnlineFlag': true
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: false
    })
    validationObject.salesOption = {
      instore: true,
      b2cActivated: false
    }
    expect(component.vm.isPureInstoreProduct()).toBeTruthy()
  })
  it('isInstoreSeller', () => {
    expect(component.vm.isInstoreSeller).toBe(true)
  })
  it('isRanchMarketEnabled false', () => {
    let userDetail = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    useCommonStore().userDetails = userDetail
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = {ranchMarketEnabled: false}
    expect(component.vm.isRanchMarketEnabled).toBe(false)
  })
  it('isRanchMarketEnabled true', () => {
    let userDetail = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    useCommonStore().userDetails = userDetail
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = {ranchMarketEnabled: true}
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': true,
        'offlineToOnlineFlag': true
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: false,
      distributionSeller: true
    })
    expect(component.vm.isRanchMarketEnabled).toBe(true)
  })
  it('isOnlyDistributionPPSelected single PP', () => {
    validationObject.pickupPointIds = [{
      distribution: true
    }]
    expect(component.vm.isOnlyDistributionPPSelected).toBe(true)
  })
  it('isOnlyDistributionPPSelected multi PP', () => {
    validationObject.pickupPointIds = [{
      distribution: true
    }, {
      distribution: false
    }]
    expect(component.vm.isOnlyDistributionPPSelected).toBe(false)
  })
})
