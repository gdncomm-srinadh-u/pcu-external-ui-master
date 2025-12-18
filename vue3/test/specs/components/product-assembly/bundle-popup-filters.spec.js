import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import BundlePopupFilters from '@vue3/components/product-assembly/js/bundle-popup-filters.js'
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
      })
    }
  }
})

const useCommonStores = useCommonStore()
useCommonStores.featureSwitchData = {productBundlingEligibleMerchants: 'TD'}
useCommonStore().mutateBusinessPartner({company: {'merchantType': 'TD'}})

describe('BundlePopupFilters', () => {
  let component
  beforeEach(() => {
    component = shallowMount(BundlePopupFilters, {
      mocks: {
        $router: {currentRoute: {_value: {name: 'transferRequestForm'}}},
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn(key => key.toLowerCase())
      },
      propsData: {
        selectedProductsListMap: {
          'FBB-60021-00030': {}
        }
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
    component = shallowMount(BundlePopupFilters, {
      mocks: {
        $router: {currentRoute: {_value: {name: 'assembly'}}},
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn(key => key.toLowerCase())
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    expect(component.vm.resetFilterValues()).toBeUndefined()
    const categoryCodes = {selectedCategoryCodes: ['_T-1000001', 'A--1000002', 'A--1000001']}
    component.vm.childSkuListingPayload.categoryCodes = ['_T-1000001', 'A--1000002', 'A--1000001']
    expect(component.vm.getSelectedCategoryCode(categoryCodes)).toBeUndefined()
  })
  it('getSelectedCategoryCode when categoryCode is all', () => {
    const categoryCodes = {selectedCategoryCodes: ['all']}
    component.vm.childSkuListingPayload.categoryCodes = []
    expect(component.vm.getSelectedCategoryCode(categoryCodes)).toBeUndefined()
  })
  it('getSelectedCategoryCode', () => {
    const categoryCodes = {selectedCategoryCodes: []}
    component.vm.childSkuListingPayload.categoryCodes = []
    expect(component.vm.getSelectedCategoryCode(categoryCodes)).toBeUndefined()
  })

  it('getL3ProductListingSuccess', () => {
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
    component.vm.childSkuListingPayload = {
      searchKey: 'abc',
      categoryCodes: ["_T-1000001"],
      pickupPointCodes: [],
      cncActivated: null,
      tradingProduct: null,
      bundlingProduct: null
    }
    expect(component.vm.getL3ProductListingSuccess(response)).toBeUndefined()
  })
  it('resetFilterValues', () => {
    expect(component.vm.resetFilterValues()).toBeUndefined()
  })
  it('showReset', () => {
    component.vm.childSkuListingPayload = {
      searchKey: '',
      categoryCodes: [],
      pickupPointCodes: []
    }
    expect(component.vm.showReset).toBeFalsy()
  })
  it('showReset', () => {
    component.vm.childSkuListingPayload = {
      searchKey: 'abc',
      categoryCodes: [],
      pickupPointCodes: []
    }
    expect(component.vm.showReset).toBeTruthy()
  })
  it('isTransferRequestForm', () => {
    component.vm.$router = {currentRoute: {_value: {name: 'transferRequestForm'}}}
    component.vm.getSearchedProductList()
    expect(component.vm.isTransferRequestForm).toBeTruthy()
  })
  it('selectPickupPoints', () => {
    const selectedItem = {
      "id": "6fdf34df-f834-40d9-8017-e68f67707995",
      "name": "PP001",
      "businessPartnerCode": "TOQ-70043",
      "code": "PP-3391118",
      "address1": "Jl. Puri Timoho Asri No.2, Baciro, Kec. Gondokusuman, Kota Yogyakarta, Daerah Istimewa Yogyakarta 55165, Indonesia",
      "address2": null,
      "cityName": "Kota Yogyakarta",
      "provinceName": "DI Yogyakarta",
      "districtName": "Jetis",
      "subDistrictName": "Gowongan",
      "zipCode": "55232",
      "telephone": "08129122",
      "fax": null,
      "additionalInfo": null,
      "contactPersonName": "-",
      "contactTelephone": "62991210",
      "contactTelephoneExt": null,
      "coverageAreaSetting": "all",
      "warehouseId": null,
      "locationId": "10055",
      "activated": true,
      "originId": "Origin-Yogyakarta",
      "provinceCode": "ID-5",
      "cityCode": "ID-5-5",
      "districtCode": "ID-5-5-5",
      "subDistrictCode": "ID-5-5-5-3",
      "countryCode": "ID",
      "cncActivated": false,
      "externalPickupPointCode": null,
      "defaultAddress": true,
      "geolocation": {
          "placeId": "ChIJSQZmS_FZei4RvVMFc2R8nIk",
          "latitude": -7.7898963,
          "longitude": 110.3959303,
          "streetAddress": "Jl. Puri Timoho Asri No.2, Baciro, Kec. Gondokusuman, Kota Yogyakarta, Daerah Istimewa Yogyakarta 55165, Indonesia"
      },
      "fbbActivated": true
    }
    component.vm.childSkuListingPayload = {pickupPointCodes: ['PP-3391118'], searchKey: '', categoryCodes: []}
    expect(component.vm.selectPickupPoints(selectedItem)).toBeUndefined()
  })
  it('selectPickupPoints if case', () => {
    const selectedItem = {
      "id": "6fdf34df-f834-40d9-8017-e68f67707995",
      "name": "PP001",
      "businessPartnerCode": "TOQ-70043",
      "code": "PP-3391118",
      "address1": "Jl. Puri Timoho Asri No.2, Baciro, Kec. Gondokusuman, Kota Yogyakarta, Daerah Istimewa Yogyakarta 55165, Indonesia",
      "address2": null,
      "cityName": "Kota Yogyakarta",
      "provinceName": "DI Yogyakarta",
      "districtName": "Jetis",
      "subDistrictName": "Gowongan",
      "zipCode": "55232",
      "telephone": "08129122",
      "fax": null,
      "additionalInfo": null,
      "contactPersonName": "-",
      "contactTelephone": "62991210",
      "contactTelephoneExt": null,
      "coverageAreaSetting": "all",
      "warehouseId": null,
      "locationId": "10055",
      "activated": true,
      "originId": "Origin-Yogyakarta",
      "provinceCode": "ID-5",
      "cityCode": "ID-5-5",
      "districtCode": "ID-5-5-5",
      "subDistrictCode": "ID-5-5-5-3",
      "countryCode": "ID",
      "cncActivated": false,
      "externalPickupPointCode": null,
      "defaultAddress": true,
      "geolocation": {
          "placeId": "ChIJSQZmS_FZei4RvVMFc2R8nIk",
          "latitude": -7.7898963,
          "longitude": 110.3959303,
          "streetAddress": "Jl. Puri Timoho Asri No.2, Baciro, Kec. Gondokusuman, Kota Yogyakarta, Daerah Istimewa Yogyakarta 55165, Indonesia"
      },
      "fbbActivated": true
    }
    component.vm.childSkuListingPayload = {pickupPointCodes: ['PP-33911188'], searchKey: '', categoryCodes: []}
    expect(component.vm.selectPickupPoints(selectedItem)).toBeUndefined()
  })
})
