import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import SinglePickupPopup from '@vue3/components/RA-Product/js/single-pickup-popup.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import apiMock from '@vue3/api-mock/product-detail-mock.js'
import validationObject from '@vue3/app-constants/validation-object.js'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

setActivePinia(createPinia())

let productDetail = global.matchApiMockPath('/backend/product-external/api/products/TOQ-15779-07778/get-product-details', apiMock).value
productDetailStore().mutateItemSkuDetail(productDetail)

vi.mock('@vue3/api/external-service', () => {
  return {
    default: {
      getPickupPointDetails: vi.fn((requestData, params, success, errorHandler) => {
        success({
          body: {
            'success': true,
            'content': [{
              'code': 'PP-3096899',
              'name': '345345345',
              'defaultAddress': false,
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
  }
})

vi.mock('@vue3/api/product-detail-service', () => {
  return {
    default: {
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
      }),
      updatePickupPointInfo: vi.fn((data, successCB, errorCB) => {
        successCB({body: {
          'errorCode': 'string',
          'errorMessage': 'string',
          'requestId': 'string',
          'success': false,
          'value': {
            'variantsErrorList': []
          }
        }})
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})
describe('SinglePickupPopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(SinglePickupPopup, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n,
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        singlePickupPopupDetails: {
          content: [],
          metadata: {}
        },
        allPickupPointInfoDetails: {
          content: [],
          metadata: {}
        },
        readOnly: false
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('closeWarehousePopup', () => {
    component.vm.pickupPointParams = {
      page: 0,
      size: 20
    }
    component.vm.closeWarehousePopup()
    expect(component.vm.visibleModal).toBeFalsy()
  })

  it('init with same pickup point or single variant', () => {
    component.vm._props.singlePickupPopupDetails = {
      content: [{
        createdBy: null,
        createdDate: null,
        id: null,
        itemName: 'ABC1',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup point 1',
        storeId: null,
        updatedBy: null,
        updatedDate: null,
        version: null,
        itemSku: ''
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm._props.allPickupPointsInfo = {
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096898',
        'name': 'Pickup1',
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
        'code': 'PP-3096898',
        'name': 'Pickup2',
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
        'code': 'PP-3096898',
        'name': 'Pickup3',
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
        'name': 'Pickup4',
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
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 80
      }
    }
    component.vm._props.pageName = 'edit'
    productDetail = {
      pickupPointCodes: ['PP-1234', 'PP-1235']
    }
    productDetailStore().mutateItemSkuDetail(productDetail)
    component.vm.init()
    expect(component.vm.selectedRadioIndex).toEqual(1)
  })

  it('init with same pickup point or single variant', () => {
    component.vm._props.singlePickupPopupDetails = {
      content: [{
        createdBy: null,
        createdDate: null,
        id: null,
        itemName: 'ABC1',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup point 1',
        storeId: null,
        updatedBy: null,
        updatedDate: null,
        version: null,
        itemSku: ''
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm._props.allPickupPointsInfo = {
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': 'Pickup1',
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
        'code': 'PE-12344',
        'name': 'Pickup2',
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
        'code': 'PP-3096897',
        'name': 'Pickup3',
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
        'name': 'Pickup4',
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
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 80
      }
    }
    component.vm._props.pageName = 'flow1'
    component.vm.init()
    expect(component.vm.selectedRadioIndex).toEqual(0)
  })

  it('init with different single pickup point and single variant', () => {
    component.vm._props.singlePickupPopupDetails = {
      content: [{
        createdBy: null,
        createdDate: null,
        id: null,
        itemName: 'ABC1',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup point 1',
        storeId: null,
        updatedBy: null,
        updatedDate: null,
        version: null,
        itemSku: ''
      }, {
        createdBy: null,
        createdDate: null,
        id: null,
        itemName: 'ABC2',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup point 1',
        storeId: null,
        updatedBy: null,
        updatedDate: null,
        version: null,
        itemSku: ''
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm._props.pageName = 'flow1'
    component.vm.init()
    expect(component.vm.selectedRadioIndex).toEqual(0)
  })

  it('init with different single pickup point and single variant', () => {
    component.vm._props.singlePickupPopupDetails = {
      content: [{
        createdBy: null,
        createdDate: null,
        id: null,
        itemName: 'ABC1',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup point 1',
        storeId: null,
        updatedBy: null,
        updatedDate: null,
        version: null,
        itemSku: ''
      }, {
        createdBy: null,
        createdDate: null,
        id: null,
        itemName: 'ABC2',
        pickupPointCode: 'PP-1235',
        pickupPointName: 'Pickup point 2',
        storeId: null,
        updatedBy: null,
        updatedDate: null,
        version: null,
        itemSku: ''
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm._props.allPickupPointsInfo = {
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': 'Pickup1',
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
        'code': 'PE-12344',
        'name': 'Pickup2',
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
        'code': 'PP-3096897',
        'name': 'Pickup3',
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
        'name': 'Pickup4',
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
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 80
      }
    }
    component.vm._props.pageName = 'flow1'
    component.vm.init()
    expect(component.vm.selectedRadioIndex).toEqual(1)
  })

  it('init with page name edit and no unique pickup points', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.singlePickupPopupDetails = {
      content: [{
        createdBy: null,
        createdDate: null,
        id: null,
        itemName: 'ABC1',
        pickupPointCode: 'PP-1235',
        pickupPointName: 'Pickup point 2',
        storeId: null,
        updatedBy: null,
        updatedDate: null,
        version: null,
        itemSku: ''
      }, {
        createdBy: null,
        createdDate: null,
        id: null,
        itemName: 'ABC2',
        pickupPointCode: 'PP-1235',
        pickupPointName: 'Pickup point 2',
        storeId: null,
        updatedBy: null,
        updatedDate: null,
        version: null,
        itemSku: ''
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm._props.allPickupPointsInfo = {
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': 'Pickup1',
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
        'code': 'PE-12344',
        'name': 'Pickup2',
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
        'code': 'PP-3096897',
        'name': 'Pickup3',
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
        'name': 'Pickup4',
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
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 80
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
    productDetailStore().mutateItemSkuDetail(productDetails.body.value)
    component.vm.init()
    expect(component.vm.selectedRadioIndex).toEqual(1)
  })

  it('changeRadioOption', () => {
    component.vm.changeRadioOption(0)
    expect(component.vm.selectedRadioIndex).toEqual(0)
  })

  it('getPinPointPageUrl', () => {
    expect(component.vm.getPinPointPageUrl('PP-12345')).toEqual(`${global.window.location.origin}/store/address/PP-12345/edit`)
  })

  it('showFooterComponent', () => {
    component.vm._props.readOnly = true
    component.vm.selectedRadioIndex = 1
    component.vm.singlePickupPopupDetails = {
      content: [],
      metadata: {
        totalItems: 21
      }
    }
    expect(component.vm.showFooterComponent()).toBeTruthy()
  })

  it('saveWarehouseLocations for no validation error and no variants', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.singlePickupPopupDetails = {
      content: [{
        pickupPointCode: 'PP1234',
        pickupPointName: 'Pickup 1'
      }],
      metadata: {}
    }
    component.vm._props.allPickupPointsInfo = {
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': 'Pickup1',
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
        'code': 'PE-12344',
        'name': 'Pickup2',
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
        'code': 'PP-3096897',
        'name': 'Pickup3',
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
        'name': 'Pickup4',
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
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 80
      }
    }
    component.vm.isPageChanged = false
    component.vm.selectedRadioIndex = 0
    validationObject.productItems = []
    component.vm.finalSelectedPickupPoint['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    component.vm.saveWarehouseLocations()
    expect(component.vm.showError[0]).toBeFalsy()
  })

  it('saveWarehouseLocations for no validation error and no variants', () => {
    component.vm._props.pageName = 'flow1'
    component.vm._props.singlePickupPopupDetails = {
      content: [{
        pickupPointCode: 'PP1234',
        pickupPointName: 'Pickup 1'
      }],
      metadata: {}
    }
    component.vm.selectedRadioIndex = 0
    validationObject.productItems = []
    component.vm.finalSelectedPickupPoint['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    component.vm._props.allPickupPointsInfo = {
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': 'Pickup1',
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
        'code': 'PE-12344',
        'name': 'Pickup2',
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
        'code': 'PP-3096897',
        'name': 'Pickup3',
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
        'name': 'Pickup4',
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
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 80
      }
    }
    component.vm.saveWarehouseLocations()
    expect(component.vm.showError[0]).toBeFalsy()
  })

  it('saveWarehouseLocations for no validation error and with variants', () => {
    component.vm._props.pageName = 'flow1'
    component.vm.selectedRadioIndex = 1
    validationObject.productItems = [{
      pickupPoints: [{
        pickupPointId: '',
        pickupPointName: ''
      }]
    }]
    component.vm.itemsInfo = [{
      variantName: 'abc',
      pickupPoint: ''
    }]
    component.vm.finalSelectedPickupPoint['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    component.vm._props.allPickupPointsInfo = {
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': 'Pickup1',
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
        'code': 'PE-12344',
        'name': 'Pickup2',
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
        'code': 'PP-3096897',
        'name': 'Pickup3',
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
        'name': 'Pickup4',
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
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 80
      }
    }
    component.vm.saveWarehouseLocations()
    expect(component.vm.showError[0]).toBeTruthy()
  })

  it('saveWarehouseLocations for no validation error and with variants', () => {
    component.vm._props.pageName = 'flow1'
    component.vm.selectedRadioIndex = 1
    validationObject.productItems = [{
      pickupPoints: [{
        pickupPointId: '',
        pickupPointName: ''
      }]
    }]
    component.vm.itemsInfo = [{
      variantName: 'abc',
      pickupPoint: 'Pickup 1'
    }]
    component.vm.finalSelectedPickupPoint['differentPickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    component.vm._props.allPickupPointsInfo = {
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': 'Pickup1',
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
        'code': 'PE-12344',
        'name': 'Pickup2',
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
        'code': 'PP-3096897',
        'name': 'Pickup3',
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
        'name': 'Pickup4',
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
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 80
      }
    }
    component.vm.saveWarehouseLocations()
    expect(component.vm.showError[0]).toBeFalsy()
  })

  it('saveWarehouseLocations for no validation error and with variants', () => {
    component.vm._props.pageName = 'flow1'
    component.vm.selectedRadioIndex = 0
    validationObject.productItems = [{
      pickupPoints: [{
        pickupPointId: '',
        pickupPointName: ''
      }]
    }]
    component.vm.finalSelectedPickupPoint['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    component.vm._props.allPickupPointsInfo = {
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': 'Pickup1',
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
        'code': 'PE-12344',
        'name': 'Pickup2',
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
        'code': 'PP-3096897',
        'name': 'Pickup3',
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
        'name': 'Pickup4',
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
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 80
      }
    }
    component.vm.saveWarehouseLocations()
    expect(component.vm.showError[0]).toBeFalsy()
  })

  it('saveWarehouseForOtherFlows', () => {
    component.vm.selectedRadioIndex = 0
    component.vm.singlePickupPopupDetails = {
      content: [{
        pickupPointCode: 'PP1234',
        pickupPointName: 'Pickup 1',
        itemName: 'ABC',
        itemSku: 'TOS-1234-0001'
      }],
      metadata: {}
    }
    component.vm.finalSelectedPickupPoint['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1235',
        pickupPointName: 'Pickup 1'
      }
    }
    component.vm.updatedPickupPointList['TOS-1234-0001'] = {
      createdBy: null,
      createdDate: null,
      id: null,
      itemName: '',
      pickupPointCode: 'PP-1235',
      pickupPointName: 'Pickup 1',
      storeId: null,
      updatedBy: null,
      updatedDate: null,
      version: null,
      itemSku: ''
    }
    expect(component.vm.saveWarehouseForOtherFlows({type: 'confirm'})).toBeUndefined()
    component.vm.singlePickupPopupDetails = {
      content: [{
        pickupPointCode: 'PP1234',
        pickupPointName: 'Pickup 1',
        itemName: 'ABC',
        itemSku: 'TOS-1234-0001'
      }],
      metadata: {}
    }
    expect(component.vm.saveWarehouseForOtherFlows({type: 'confirm'})).toBeUndefined()
  })

  it('saveWarehouseForOtherFlows 2', () => {
    component.vm.selectedRadioIndex = 0
    component.vm.finalSelectedPickupPoint['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    component.vm._props.singlePickupPopupDetails = {
      content: [{
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup 1',
        itemSku: 'ABC-1234',
        itemName: 'abc'
      }],
      metadata: {}
    }
    let productDetail = global.matchApiMockPath('/backend/product-external/api/products/TOQ-15779-07778/get-product-details', apiMock).value
    productDetailStore().mutateItemSkuDetail(productDetail)
    expect(component.vm.saveWarehouseForOtherFlows({type: 'confirm'})).toBeUndefined()
  })

  it('saveWarehouseForOtherFlows 3', () => {
    component.vm.selectedRadioIndex = 1
    component.vm._props.singlePickupPopupDetails = {
      content: [{
        pickupPointCode: 'PP1234',
        pickupPointName: 'Pickup 1'
      }],
      metadata: {}
    }
    component.vm.finalSelectedPickupPoint['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1235',
        pickupPointName: 'Pickup 1'
      }
    }
    component.vm.updatedPickupPointList['TOS-1234-0001'] = {
      createdBy: null,
      createdDate: null,
      id: null,
      itemName: '',
      pickupPointCode: 'PP-1235',
      pickupPointName: 'Pickup 1',
      storeId: null,
      updatedBy: null,
      updatedDate: null,
      version: null,
      itemSku: ''
    }
    expect(component.vm.saveWarehouseForOtherFlows({type: 'confirm'})).toBeUndefined()
    component.vm.singlePickupPopupDetails = {
      content: [],
      metaData: {}
    }
    expect(component.vm.saveWarehouseForOtherFlows({type: 'cancel '})).toBeUndefined()
  })

  it('saveWarehouseLocationsSuccess', () => {
    component.vm.isPageChanged = true
    component.vm.saveWarehouseLocationsSuccess({value: {variantsErrorList: [{
      'itemSku': 'L4-1',
      'code': 'string',
      'message': 'string'
    }]}})
    expect(component.vm.isPageChanged).toBeTruthy()
  })

  it('saveWarehouseLocationsSuccess', () => {
    component.vm.isPageChanged = true
    component.vm.selectedRadioIndex = 1
    component.vm.saveWarehouseLocationsSuccess({value: {variantsErrorList: [{
      'itemSku': 'L4-1',
      'code': 'string',
      'message': 'string'
    }]}})
    expect(component.vm.isPageChanged).toBeTruthy()
  })

  it('pickupPointSaveFailure', () => {
    component.vm.isPageChanged = true
    component.vm.selectedRadioIndex = 1
    component.vm.updatedPickupPointList = {
      'TOS-1234-0001': {
        itemSku: 'TOS-1234-0001',
        'code': 'string',
        'message': 'string'
      }
    }
    component.vm.pickupPointSaveFailure([{
      itemSku: 'TOS-1234-0001',
      code: 'string',
      message: 'string'
    }, {
      itemSku: 'TOS-1234-0002',
      code: 'string',
      message: 'string'
    }])
    expect(component.vm.isPageChanged).toBeTruthy()
  })

  it('pickupPointSaveFailure', () => {
    component.vm.isPageChanged = true
    component.vm.selectedRadioIndex = 1
    component.vm.updatedPickupPointList = {
      'TOS-1234-0001': {
        itemSku: 'TOS-1234-0001',
        'code': 'string',
        'message': 'string'
      },
      'TOS-1234-0002': {
        itemSku: 'TOS-1234-0002',
        'code': 'string',
        'message': 'string'
      }
    }
    component.vm.pickupPointSaveFailure([{
      itemSku: 'TOS-1234-0001',
      code: 'string',
      message: 'string'
    }])
    expect(component.vm.isPageChanged).toBeTruthy()
  })

  it('saveWarehouseLocationsSuccess for click on save', () => {
    component.vm.isPageChanged = false
    component.vm.finalSelectedPickupPoint['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    expect(component.vm.saveWarehouseLocationsSuccess({value: {variantsErrorList: []}})).toBeUndefined()
  })

  it('saveWarehouseLocationsSuccess for click on save', () => {
    component.vm.isPageChanged = true
    component.vm.finalSelectedPickupPoint['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    expect(component.vm.saveWarehouseLocationsSuccess({value: {variantsErrorList: []}})).toBeUndefined()
  })

  it('saveWarehouseLocationsSuccess for click on save if selectedRadioIndex as 1', () => {
    component.vm.selectedRadioIndex = 1
    component.vm.finalSelectedPickupPoint['differentPickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    expect(component.vm.saveWarehouseLocationsSuccess({value: {variantsErrorList: []}})).toBeUndefined()
  })

  it('saveWarehouseLocationsFail for API fail 500', () => {
    component.vm.saveWarehouseLocationsFail({body: {errorCode: '500'}})
    expect(component.vm.isDialogBoxOpen).toBeTruthy()
  })

  it('saveWarehouseLocationsFail for suspended', () => {
    component.vm.saveWarehouseLocationsFail({body: {errorCode: 'ERR-PBP100001'}})
    expect(component.emitted('update-pickup-point-fail')).toBeTruthy()
  })

  it('retrySavePickupPoints', () => {
    expect(component.vm.retrySavePickupPoints({type: 'cancel'})).toBeUndefined()
  })

  it('retrySavePickupPoints', () => {
    component.vm.finalSelectedPickupPoint['samePickupPoint'] = {
      0: {
        pickupPoindId: 'ABC-1234',
        pickupPoindName: 'ABC'
      }
    }
    component.vm._props.singlePickupPopupDetails = {
      content: [{
        createdBy: null,
        createdDate: null,
        id: null,
        itemName: 'ABC1',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup point 1',
        storeId: null,
        updatedBy: null,
        updatedDate: null,
        version: null,
        itemSku: ''
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    expect(component.vm.retrySavePickupPoints({type: 'confirm'})).toBeUndefined()
  })

  it('showNoPinPointWarning', () => {
    component.vm.showNoPinPointWarning(false)
    expect(component.vm.showNoPinPointWarningMsg).toBeFalsy()
  })

  it('showNoPinPointWarning', () => {
    component.vm.showNoPinPointWarning(true)
    expect(component.emitted('no-pickup-pin-point')).toBeTruthy()
  })

  it('getPickupPointInfo', () => {
    component.vm.getPickupPointInfo({requestBody: {}, params: {}})
    expect(component.emitted('get-pickup-point-list')).toBeTruthy()
  })

  it('clickOnCancel', () => {
    component.vm.clickOnCancel()
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })

  it('clickOnCancel', () => {
    component.vm.selectedRadioIndex = 0
    component.vm._props.pageName = 'edit'
    productDetail = {
      pickupPointCodes: ['PP-1234', 'PP-1235']
    }
    productDetailStore().mutateItemSkuDetail(productDetail)
    component.vm.clickOnCancel()
    expect(component.vm.isDialogBoxOpen).toBeTruthy()
  })

  it('clickOnCancel', () => {
    component.vm.selectedRadioIndex = 1
    component.vm.updatedPickupPointList = {}
    component.vm.clickOnCancel()
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })

  it('performDiscardAction', () => {
    component.vm.performDiscardAction({type: 'confirm'})
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })

  it('performDiscardAction', () => {
    component.vm.performDiscardAction({type: 'cancel'})
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })

  it('performSaveAction', () => {
    component.vm.performSaveAction({type: 'cancel'})
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })

  it('performSaveAction', () => {
    component.vm.performSaveAction({type: 'confirm'})
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })

  it('updatePickupPoint 1', () => {
    component.vm._props.allPickupPointsInfo = {
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': 'Pickup1',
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
          'placeId': null,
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
        'code': 'PE-12344',
        'name': 'Pickup2',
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
        'code': 'PP-3096897',
        'name': 'Pickup3',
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
        'name': 'Pickup4',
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
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 80
      }
    }
    component.vm._props.singlePickupPopupDetails = {
      content: [
        {
          pickupPointCode: 'PP-1234',
          pickupPointName: 'Pickup 1'
        }
      ],
      metadata: {}
    }
    component.vm.selectedRadioIndex = 0
    const data = {
      index: 0,
      pickupPoint: {
        code: 'PUP-2222',
        name: 'PP2'
      }
    }
    expect(component.vm.updatePickupPoint(data)).toBeUndefined()
  })

  it('updatePickupPoint 2', () => {
    component.vm._props.allPickupPointsInfo = {
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PUP-2222',
        'name': 'Pickup1',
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
          'placeId': null,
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
        'code': 'PE-12345',
        'name': 'Pickup2',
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
        'code': 'PP-3096897',
        'name': 'Pickup3',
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
        'name': 'Pickup4',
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
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 80
      }
    }
    component.vm._props.singlePickupPopupDetails = {
      content: [
        {
          pickupPointCode: 'PUP-2222',
          pickupPointName: 'Pickup 1',
          itemSku: 'ABC-1234-00001'
        }
      ],
      metadata: {}
    }
    component.vm.itemsInfo = [{
      variantName: 'abc',
      pickupPoint: ''
    }]
    component.vm.selectedRadioIndex = 1
    let data = {
      index: 0,
      itemSku: 'ABC-1234-00001',
      pickupPoint: {
        code: 'PUP-2222',
        name: 'PP2'
      }
    }
    expect(component.vm.updatePickupPoint(data)).toBeUndefined()
    data = {
      index: 0,
      itemSku: 'ABC-1234-00002',
      pickupPoint: {
        code: 'PUP-2222',
        name: 'PP2'
      }
    }
    expect(component.vm.updatePickupPoint(data)).toBeUndefined()
  })

  it('updatePickupPoint 3', () => {
    component.vm._props.allPickupPointsInfo = {
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PUP-2222',
        'name': 'Pickup1',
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
        'geolocation': null,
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
        'code': 'PE-12344',
        'name': 'Pickup2',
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
        'code': 'PP-3096897',
        'name': 'Pickup3',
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
        'name': 'Pickup4',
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
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 80
      }
    }
    component.vm._props.singlePickupPopupDetails = {
      content: [
        {
          pickupPointCode: 'PP-1234',
          pickupPointName: 'Pickup 1',
          itemSku: 'ABC-1234-00001'
        }
      ],
      metadata: {}
    }
    component.vm.itemsInfo = [{
      variantName: 'abc',
      pickupPoint: ''
    }]
    component.vm.selectedRadioIndex = 1
    const data = {
      index: 0,
      itemSku: 'ABC-1234-00001',
      pickupPoint: {
        code: 'PP-12345',
        name: 'Pickup 1'
      }
    }
    expect(component.vm.updatePickupPoint(data)).toBeUndefined()
  })

  it('updatePickupPoint - if no radio selected', () => {
    component.vm._props.singlePickupPopupDetails = {
      content: [
        {
          pickupPointCode: 'PP-1234',
          pickupPointName: 'Pickup 1',
          itemSku: 'ABC-1234-00001'
        }
      ],
      metadata: {}
    }
    component.vm.itemsInfo = [{
      variantName: 'abc',
      pickupPoint: ''
    }]
    const data = {
      index: 0,
      itemSku: 'ABC-1234-00001',
      pickupPoint: {
        code: 'PP-12345',
        name: 'Pickup 1'
      }
    }
    component.vm.selectedRadioIndex = null
    expect(component.vm.updatePickupPoint(data)).toBeUndefined()
  })

  it('addToUpdatedPickupPoints', () => {
    component.vm.updatedPickupPointList['ABC-1234-00001'] = {}
    expect(component.vm.addToUpdatedPickupPoints({pickupPointCode: 'PPU-123', itemSku: 'ABC-1234-00001'}, {pickupPointCode: 'PPU-234', itemSku: 'ABC-1234-00001'})).toBeUndefined()
  })

  it('addToUpdatedPickupPoints', () => {
    component = shallowMount(SinglePickupPopup, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n,
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        singlePickupPopupDetails: {
          content: [{
            itemName: null,
            pickupPointCode: null
          }, {
            itemName: null,
            pickupPointCode: null
          }],
          metadata: {}
        },
        allPickupPointInfoDetails: {
          content: [],
          metadata: {}
        },
        readOnly: false
      }
    })
  })

  it('updateDefaultAddress', () => {
    component.vm.updateDefaultAddress('PPU-123')
    expect(component.vm.defaultPickupPointCode).toEqual('PPU-123')
  })

  it('changePage', () => {
    component.vm._props.pageName = 'edit'
    expect(component.vm.changePage(1)).toBeUndefined()
  })

  it('changePage', () => {
    component.vm._props.pageName = 'flow1'
    expect(component.vm.changePage(1)).toBeUndefined()
  })

  it('changePage', () => {
    component.vm._props.pageName = 'edit'
    component.vm.updatedPickupPointList['TOS-1234-0001'] = {
      createdBy: null,
      createdDate: null,
      id: null,
      itemName: '',
      pickupPointCode: 'PP-1235',
      pickupPointName: 'Pickup 1',
      storeId: null,
      updatedBy: null,
      updatedDate: null,
      version: null,
      itemSku: ''
    }
    expect(component.vm.changePage(1)).toBeUndefined()
  })

  it('findUniquePickupPoint', () => {
    component.vm._props.singlePickupPopupDetails = {
      content: []
    }
    expect(component.vm.findUniquePickupPoint()).toEqual('')
  })

  it('isDataChanged', () => {
    component.vm.selectedRadioIndex = 1
    component.vm.updatedPickupPointList['TOS-1234-0001'] = {
      createdBy: null,
      createdDate: null,
      id: null,
      itemName: '',
      pickupPointCode: 'PP-1235',
      pickupPointName: 'Pickup 1',
      storeId: null,
      updatedBy: null,
      updatedDate: null,
      version: null,
      itemSku: ''
    }
    expect(component.vm.isDataChanged()).toBeTruthy()
  })

  it('savePickupPointsDataInProductItems', () => {
    validationObject.productItems = []
    component.vm.selectedRadioIndex = 0
    component.vm.finalSelectedPickupPoint['samePickupPoint'] = [{
      pickupPointId: 'ABC-1234',
      pickupPointName: 'abc'
    }]
    expect(component.vm.savePickupPointsDataInProductItems()).toBeUndefined()
  })

  it('setPickupPointInProductItems', () => {
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123'
      }]
    }]
    component.vm.selectedRadioIndex = 0
    component.vm.finalSelectedPickupPoint['samePickupPoint'] = [{
      pickupPointId: 'ABC-1234',
      pickupPointName: 'abc'
    }]
    component.vm.pageName = 'edit'
    expect(component.vm.setPickupPointInProductItems(0, {itemSku: 'abc-124'}, true)).toBeUndefined()
  })

  it('setPickupPointInProductItems', () => {
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123'
      }]
    }]
    component.vm._props.pageName = 'edit'
    expect(component.vm.setPickupPointInProductItems(0, {itemSku: 'ABC-1234'}, true)).toBeUndefined()
  })

  it('generateSelectedPickupPoints', () => {
    component.vm._props.singlePickupPopupDetails = {
      content: [{
        createdBy: null,
        createdDate: null,
        id: null,
        itemName: 'ABC1',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup point 1',
        storeId: null,
        updatedBy: null,
        updatedDate: null,
        version: null,
        itemSku: ''
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    validationObject.productItems = []
    component.vm.selectedRadioIndex = 1
    component.vm._props.allPickupPointsInfo = {
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': 'Pickup1',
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
        'code': 'PE-12344',
        'name': 'Pickup2',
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
        'name': 'Pickup3',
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
        'name': 'Pickup4',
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
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 80
      }
    }
    expect(component.vm.generateSelectedPickupPoints()).toBeUndefined()
  })

  it('showSavePickupPointPopup', () => {
    component.vm.selectedRadioIndex = 0
    component.vm.finalSelectedPickupPoint['samePickupPoint'] = {}
    expect(component.vm.showSavePickupPointPopup()).toBeUndefined()
  })

  it('showSavePickupPointPopup', () => {
    component.vm.selectedRadioIndex = 1
    component.vm.updatedPickupPointList = {}
    component.vm.finalSelectedPickupPoint['samePickupPoint'] = {
      0: {
        pickupPoindId: 'ABC-1234',
        pickupPoindName: 'ABC'
      }
    }
    expect(component.vm.showSavePickupPointPopup()).toBeUndefined()
  })

  it('openDialogBox', () => {
    expect(component.vm.openDialogBox('')).toBeUndefined()
  })

  it('validatePickupPoints', () => {
    component.vm._props.pageName = 'edit'
    component.vm.selectedRadioIndex = 1
    component.vm.itemsInfo = [{
      pickupPoint: '',
      variantName: 'abc'
    }]
    expect(component.vm.validatePickupPoints()).toBeFalsy()
  })

  it('validatePickupPoints', () => {
    component.vm._props.pageName = 'flow1'
    component.vm.selectedRadioIndex = 1
    component.vm.itemsInfo = [{
      pickupPoint: 'abc',
      variantName: 'abc'
    }, {
      pickupPoint: '',
      variantName: 'abc'
    }]
    expect(component.vm.validatePickupPoints()).toBeFalsy()
  })
})
