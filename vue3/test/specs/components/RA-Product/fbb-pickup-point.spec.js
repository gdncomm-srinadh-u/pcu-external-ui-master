import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import FbbPickupPoint from '@vue3/components/RA-Product/js/fbb-pickup-point.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import apiMock from '@vue3/api-mock/product-detail-mock.js'
import validationObject from '@vue3/app-constants/validation-object.js'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {useCommonStore} from '@vue3/store/module/common-store'

setActivePinia(createPinia())
const productDetailStores = productDetailStore()
const useCommonStores = useCommonStore()
let productDetail = global.matchApiMockPath('/backend/product-external/api/products/TOQ-15779-07778/get-product-details', apiMock).value
productDetailStores.itemSkuDetail = productDetail

useCommonStores.fbbPickupPoints = {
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
    'defaultAddress': true,
    'archived': false
  }],
  metadata: {
    'pageSize': 20,
    'pageNumber': 1,
    'totalRecords': 25
  }
}
vi.mock('@vue3/api/product-detail-service', () => ({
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
  }),
  getL4ItemList: vi.fn((requestData, params, success, errorHandler) => {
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
            'fbbPickupPointCodes': ['1234']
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
            'fbbPickupPointCodes': []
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
}))
describe('brand', () => {
  let component
  beforeEach(() => {
    component = shallowMount(FbbPickupPoint, {
      propsData: {
        pageChanged: true,
        fbbPickupPointDetails: {
          content: [{
            itemName: 'ttttt',
            pickupPointCode: 'PP-1234',
            pickupPointName: 'Pickup2'
          },
          {
            itemName: 'pppp',
            pickupPointCode: 'PP-1235',
            pickupPointName: 'Pickup1'
          }],
          metadata: {
            'pageSize': 20,
            'pageNumber': 1,
            'totalItems': 25
          }
        },
        pageName: 'flow1',
        selectedFbbPPDetails: {}
      },
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn(),
        },
        $t: vi.fn()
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
  it('init', () => {
    component.vm._props.selectedFbbPPDetails = {
      name: 'Pickup2',
      code: 'pp-1234'
    }
    expect(component.vm.init()).toBeUndefined()
  })

  it('changeRadioOption', () => {
    component.vm.changeRadioOption(0)
    expect(component.vm.selectedRadioIndex).toEqual(0)
  })
  it('changeRadioOption', () => {
    component.vm.changeRadioOption(1)
    expect(component.vm.selectedRadioIndex).toEqual(1)
  })

  it('selectPickupPoint to update pickup point', () => {
    component.vm.selectedPickupName = {
      text: '',
      value: ''
    }
    component.vm.selectPickupPoint(
      {
        code: 'PP-3096899',
        name: '345345345',
        defaultAddress: false,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara'
      }
    )
    expect(component.vm.selectedPickupName).toEqual({'text': '', 'value': 'PP-3096899'})
  })
  it('closeFbbPickupPointPopup', () => {
    component.vm.closeFbbPickupPointPopup()
    expect(component.emitted('close-popup')).toBeTruthy()
  })
  it('setPageData', () => {
    component.vm.pageNum = 3
    expect(component.vm.setPageData()).toBeUndefined()
  })
  it('formVariantFbbPickupPointData with  item name and pp code null', () => {
    component.vm._props.fbbPickupPointDetails = {
      content: [{
        itemName: null,
        pickupPointCode: null,
        pickupPointName: 'Pickup2'
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm._props.pageName = 'edit'
    expect(component.vm.formVariantFbbPickupPointData()).toBeUndefined()
  })
  it('checkSelectedRadio', () => {
    component.vm._props.fbbPickupPointDetails = {
      content: [{
        itemName: null,
        pickupPointCode: null,
        pickupPointName: 'Pickup2'
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm._props.pageName = 'flow1'
    expect(component.vm.checkSelectedRadio()).toBeUndefined()
  })

  it('checkSelectedRadio', () => {
    component.vm._props.fbbPickupPointDetails = {
      content: [{
        itemName: null,
        pickupPointCode: null,
        pickupPointName: 'Pickup2'
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm._props.pageName = 'edit'
    expect(component.vm.checkSelectedRadio()).toBeUndefined()
  })

  it('checkSelectedRadio', () => {
    component.vm._props.fbbPickupPointDetails = {
      content: [],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm._props.pageName = 'flow1'
    expect(component.vm.checkSelectedRadio()).toBeUndefined()
    expect(component.vm.formVariantFbbPickupPointData()).toBeUndefined()
  })

  it('checkSelectedRadio', () => {
    component.vm._props.fbbPickupPointDetails = {
      content: [{
        itemName: 'ttttt',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup2'
      },
      {
        itemName: 'pppp',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup2'
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm._props.pageName = 'flow1'
    expect(component.vm.checkSelectedRadio()).toBeUndefined()
  })

  it('generateSelectedPickupPoints', () => {
    component.vm._props.fbbPickupPointDetails = {
      content: [{
        itemName: 'ttttt',
        pickupPointCode: '',
        pickupPointName: ''
      },
      {
        itemName: 'pppp',
        pickupPointCode: '',
        pickupPointName: ''
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm._props.pageName = 'flow1'
    component.vm.selectedRadioIndex = 0
    expect(component.vm.generateSelectedPickupPoints()).toBeUndefined()
  })

  it('generateSelectedPickupPoints', () => {
    component.vm._props.fbbPickupPointDetails = {
      content: [{
        itemName: 'ttttt',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup2'
      },
      {
        itemName: 'pppp',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup2'
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm._props.pageName = 'flow1'
    component.vm.selectedRadioIndex = 1
    const useCommonStores = useCommonStore()
    useCommonStores.fbbPickupPoints = {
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
        'defaultAddress': true,
        'archived': false
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalRecords': 25
      }
    }
    expect(component.vm.generateSelectedPickupPoints()).toBeUndefined()
  })

  it('generateSelectedPickupPoints', () => {
    component.vm._props.fbbPickupPointDetails = {
      content: [{
        itemName: 'ttttt',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup2'
      },
      {
        itemName: 'pppp',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup2'
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm._props.pageName = 'flow1'
    component.vm.selectedRadioIndex = 0
    validationObject.productItems = []
    validationObject.pickupPointIds = ['qwerty']
    component.vm.finalSelectedFbbPickupPoints['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    component.vm.saveWarehouseLocations()
    expect(component.emitted('close-popup')).toBeTruthy()
  })

  it('generateSelectedPickupPoints', () => {
    component.vm._props.fbbPickupPointDetails = {
      content: [{
        itemName: 'ttttt',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup2'
      },
      {
        itemName: 'pppp',
        pickupPointCode: 'PP-1235',
        pickupPointName: 'Pickup1'
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm._props.pageName = 'flow1'
    component.vm.selectedRadioIndex = 0
    validationObject.productItems = [{
      pickupPoints: [{
        pickupPointId: '',
        pickupPointName: ''
      }]
    }]
    validationObject.pickupPointIds = ['qwerty']
    component.vm.finalSelectedFbbPickupPoints['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    component.vm.saveWarehouseLocations()
    expect(component.emitted('close-popup')).toBeTruthy()
  })

  it('generateSelectedPickupPoints', () => {
    component.vm._props.fbbPickupPointDetails = {
      content: [{
        itemName: 'ttttt',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup2'
      },
      {
        itemName: 'pppp',
        pickupPointCode: 'PP-1236',
        pickupPointName: 'Pickup3'
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm._props.pageName = 'flow1'
    component.vm.selectedRadioIndex = 1
    validationObject.pickupPointIds = ['qwerty']
    validationObject.productItems = [
      {
        pickupPoints: [{
          pickupPointId: 'PP-1234',
          pickupPointName: 'Pickup2'
        }]
      }, {
        pickupPoints: [{
          pickupPointId: '',
          pickupPointName: ''
        }]
      }
    ]
    component.vm.finalSelectedFbbPickupPoints['differentPickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 2'
      },
      1: {
        pickupPointId: 'PP-1235',
        pickupPointName: 'Pickup 1'
      }
    }
    component.vm.saveWarehouseLocations()
    expect(component.emitted('close-popup')).toBeTruthy()
  })

  it('generateSelectedPickupPoints with no fbb', () => {
    component.vm._props.fbbPickupPointDetails = {
      content: [{
        itemName: 'ttttt',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup2'
      },
      {
        itemName: 'pppp',
        pickupPointCode: 'PP-1236',
        pickupPointName: 'Pickup3'
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm._props.pageName = 'flow1'
    component.vm.selectedRadioIndex = 1
    validationObject.productItems = [
      {
        pickupPoints: [{
          pickupPointId: 'PP-1234',
          pickupPointName: 'Pickup2',
          fbbActivated: true
        }]
      }, {
        pickupPoints: [{
          pickupPointId: '',
          pickupPointName: '',
          fbbActivated: false
        }]
      }
    ]
    validationObject.pickupPointIds = ['qwerty']
    component.vm.finalSelectedFbbPickupPoints['differentPickupPoint'] = {
      0: {
        pickupPointId: 'No FBB',
        pickupPointName: 'No FBB'
      },
      1: {
        pickupPointId: 'No FBB',
        pickupPointName: 'No FBB'
      }
    }
    component.vm.saveWarehouseLocations()
    expect(component.emitted('close-popup')).toBeTruthy()
  })
  it('generateSelectedPickupPoints with fbb and initally it was no fbb', () => {
    component.vm._props.fbbPickupPointDetails = {
      content: [{
        itemName: 'ttttt',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup2'
      },
      {
        itemName: 'pppp',
        pickupPointCode: 'PP-1236',
        pickupPointName: 'Pickup3'
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm._props.pageName = 'flow1'
    component.vm.selectedRadioIndex = 1
    validationObject.productItems = [
      {
        pickupPoints: [{
          pickupPointId: 'PP-1234',
          pickupPointName: 'Pickup2',
          fbbActivated: false
        }]
      }, {
        pickupPoints: [{
          pickupPointId: '',
          pickupPointName: '',
          fbbActivated: false
        }]
      }
    ]
    validationObject.pickupPointIds = ['qwerty']
    validationObject.fbbPickupPointIds = {isDifferentLocations: true}
    component.vm.finalSelectedFbbPickupPoints['differentPickupPoint'] = {
      0: {
        pickupPointId: 'pp-1345',
        pickupPointName: 'pickup 3',
        fbbActivated: true
      },
      1: {
        pickupPointId: 'No FBB',
        pickupPointName: 'No FBB'
      }
    }
    component.vm.saveWarehouseLocations()
    expect(component.emitted('close-popup')).toBeTruthy()
  })
  it('generateSelectedPickupPoints with fbb and initally it was no fbb', () => {
    component.vm._props.fbbPickupPointDetails = {
      content: [{
        itemName: 'ttttt',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup2'
      },
      {
        itemName: 'pppp',
        pickupPointCode: 'PP-1236',
        pickupPointName: 'Pickup3'
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm._props.pageName = 'flow1'
    component.vm.selectedRadioIndex = 1
    validationObject.productItems = [
      {
        pickupPoints: [{
          pickupPointId: 'PP-1234',
          pickupPointName: 'Pickup2',
          fbbActivated: true
        }]
      }, {
        pickupPoints: [{
          pickupPointId: '',
          pickupPointName: '',
          fbbActivated: false
        }]
      }
    ]
    validationObject.pickupPointIds = ['qwerty']
    component.vm.finalSelectedFbbPickupPoints['differentPickupPoint'] = {
      0: {
        pickupPointId: 'pp-1345',
        pickupPointName: 'pickup 3',
        fbbActivated: true
      },
      1: {
        pickupPointId: 'No FBB',
        pickupPointName: 'No FBB'
      }
    }
    component.vm.saveWarehouseLocations()
    expect(component.emitted('close-popup')).toBeTruthy()
  })
  it('generateSelectedPickupPoints for edit flow', () => {
    component.vm._props.fbbPickupPointDetails = {
      content: [{
        itemName: 'ttttt',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup2'
      },
      {
        itemName: 'pppp',
        pickupPointCode: 'PP-1235',
        pickupPointName: 'Pickup1'
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm._props.pageName = 'edit'
    component.vm.selectedRadioIndex = 1
    validationObject.productItems = [
      {
        pickupPoints: [{
          pickupPointId: '',
          pickupPointName: ''
        }],
        itemSku: 'ABC-1234'
      }, {
        pickupPoints: [{
          pickupPointId: '',
          pickupPointName: ''
        }],
        itemSku: 'ABC-1235'
      }
    ]
    validationObject.pickupPointIds = ['qwerty']
    component.vm.finalSelectedFbbPickupPoints['differentPickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 2',
        itemSku: 'ABC-1234'
      },
      1: {
        pickupPointId: 'PP-1235',
        pickupPointName: 'Pickup 1',
        itemSku: 'ABC-1235'
      }
    }
    component.vm.l5PageSize = 4
    const productDetailStores = productDetailStore()
    const productDetail = {
      productSku: '1212',
      itemCount: 9,
      pickupPointCodes: ['123', '234'],
      fbbPickupPointCodes: ['2323', '232323']
    }
    productDetailStores.itemSkuDetail = productDetail
    component.vm._props.isNeedCorrection = true
    component.vm.isPageChanged = true
    // await component.vm.saveWarehouseLocations()
    expect(component.emitted('close-popup')).toBeFalsy()
  })

  it('updatePickupPoint1', () => {
    component.vm._props.fbbPickupPointDetails = {
      content: [{
        itemName: 'ttttt',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup2'
      },
      {
        itemName: 'pppp',
        pickupPointCode: 'PP-1235',
        pickupPointName: 'Pickup1'
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm.selectedRadioIndex = 0
    component.vm.finalSelectedFbbPickupPoints['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup2',
        itemSku: 'ABC-1234'
      }
    }
    const data = {
      pickupPoint: {
        code: 'PP-1234',
        name: 'Pickup2',
        isMarkedDefault: false
      }
    }
    expect(component.vm.updatePickupPoint(data)).toBeUndefined()
  })

  it('updatePickupPoint2', () => {
    component.vm._props.fbbPickupPointDetails = {
      content: [{
        itemName: 'ttttt',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup2',
        itemSku: 'ABC-1234'
      },
      {
        itemName: 'pppp',
        pickupPointCode: 'PP-1235',
        pickupPointName: 'Pickup1',
        itemSku: 'ABC-1235'
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm.selectedRadioIndex = 1
    component.vm.finalSelectedFbbPickupPoints['differentPickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup2',
        itemSku: 'ABC-1234'
      }
    }
    const data = {
      pickupPoint: {
        code: 'PP-1234',
        name: 'Pickup2',
        isMarkedDefault: false
      },
      index: 0,
      itemSku: 'ABC-1234'
    }
    expect(component.vm.updatePickupPoint(data)).toBeUndefined()
  })

  it('updatePickupPoint3', () => {
    component.vm._props.fbbPickupPointDetails = {
      content: [{
        itemName: 'ttttt',
        pickupPointCode: 'PP-1234',
        pickupPointName: 'Pickup2'
      },
      {
        itemName: 'pppp',
        pickupPointCode: 'PP-1235',
        pickupPointName: 'Pickup1'
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm.selectedRadioIndex = ''
    component.vm.finalSelectedFbbPickupPoints['differentPickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup2',
        itemSku: 'ABC-1234'
      }
    }
    const data = {
      pickupPoint: {
        code: 'PP-1234',
        name: 'Pickup2',
        isMarkedDefault: false
      },
      index: 0,
      itemSku: 'ABC-1234'
    }
    expect(component.vm.updatePickupPoint(data)).toBeUndefined()
  })

  it('getPickupPointInfo', () => {
    component.vm.getPickupPointInfo({requestBody: {}, params: {}})
    expect(component.emitted('get-pickup-point-list')).toBeTruthy()
  })

  it('saveWarehouseLocations for no validation error and no variants', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.fbbPickupPointDetails = {
      content: [{
        pickupPointCode: 'PP1234',
        pickupPointName: 'Pickup 1'
      }],
      metadata: {}
    }
    component.vm.isPageChanged = false
    component.vm.selectedRadioIndex = 0
    component.vm.finalSelectedFbbPickupPoints['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetail
    component.vm.saveWarehouseLocations()
    expect(component.emitted('close-popup')).toBeTruthy()
  })

  it('saveWarehouseLocations', () => {
    component.vm.isPageChanged = true
    component.vm.saveWarehouseLocations()
    expect(component.vm.isPageChanged).toBeTruthy()
  })

  it('saveWarehouseLocations', () => {
    component.vm.isPageChanged = true
    component.vm.selectedRadioIndex = 1
    component.vm.saveWarehouseLocations()
    expect(component.vm.isPageChanged).toBeTruthy()
  })

  it('saveWarehouseLocations for click on save for less than 50 items', () => {
    component.vm.currentPage = 2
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
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImages': true,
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
          'itemCount': 15,
          'pickupPointCodes': ['pp-101'],
          'fbbPickupPointCodes': [],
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
    productDetailStores.itemSkuDetail = productDetails.body.value
    component.vm.isPageChanged = false
    component.vm.finalSelectedFbbPickupPoints['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    component.vm.saveWarehouseLocations()
    expect(component.vm.pickupPointModal).toBeFalsy()
  })
  it('saveWarehouseLocations for click on save for more than 50 items', () => {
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
          ],
          'attributes': [
          ],
          'commonImages': [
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
          'itemCount': 55,
          'pickupPointCodes': ['pp-101'],
          'fbbPickupPointCodes': [],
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
    component.vm.selectedRadioIndex = 0
    component.vm._props.pageName = 'edit'
    productDetailStores.itemSkuDetail = productDetails.body.value
    component.vm.isPageChanged = false
    component.vm.finalSelectedFbbPickupPoints['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    component.vm.saveWarehouseLocations()
    expect(component.vm.pickupPointModal).toBeFalsy()
  })
  it('saveWarehouseLocations for click on save for more than 50 items for radio index1', () => {
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: false
      }],
      fbbPickupPointCodes: ['1234']
    }]
    component.vm.selectedRadioIndex = 1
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
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImages': true,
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
          'itemCount': 55,
          'pickupPointCodes': ['pp-101'],
          'fbbPickupPointCodes': [],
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
    productDetailStores.itemSkuDetail = productDetails.body.value
    component.vm.isPageChanged = false
    component.vm.finalSelectedFbbPickupPoints['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1',
        itemSku: 'AUU-60001-50570-00002'
      }
    }
    component.vm.finalSelectedFbbPickupPoints['differentPickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1',
        itemSku: 'AUU-60001-50570-00002'
      }
    }
    component.vm.fbbPickupPointMap = {}
    validationObject.productItems[0].itemSku = 'AUU-60001-50570-00002'
    validationObject.productItems[0]['fbbPickupPointCodes'] = ['12345']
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
    component.vm.saveWarehouseLocations()
    expect(component.vm.pickupPointModal).toBeFalsy()
  })
  it('saveWarehouseLocations for click on save for more than 50 items for radio index1', () => {
    component.vm.selectedRadioIndex = 1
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
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImages': true,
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
          'itemCount': 55,
          'pickupPointCodes': ['pp-101'],
          'fbbPickupPointCodes': [],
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
    productDetailStores.itemSkuDetail = productDetails.body.value
    component.vm.isPageChanged = false
    component.vm.finalSelectedFbbPickupPoints['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1',
        itemSku: 'AUU-60001-50570-00002'
      }
    }
    component.vm.finalSelectedFbbPickupPoints['differentPickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1',
        itemSku: 'AUU-60001-50570-00002'
      }
    }
    component.vm.fbbPickupPointMap = {}
    validationObject.productItems[0].itemSku = 'AUU-60001-50570-00002'
    validationObject.productItems[0]['fbbPickupPointCodes'] = ['12345']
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
    component.vm.saveWarehouseLocations({value: {variantsErrorList: []}})
    expect(component.vm.pickupPointModal).toBeFalsy()
  })
  it('saveWarehouseLocations for click on save for more than 50 items for radio index1 which is not present in validation', () => {
    component.vm.selectedRadioIndex = 1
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
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImages': true,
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
          'itemCount': 55,
          'pickupPointCodes': ['pp-101'],
          'fbbPickupPointCodes': [],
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
    productDetailStores.itemSkuDetail = productDetails.body.value
    component.vm.isPageChanged = false
    component.vm.finalSelectedFbbPickupPoints['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    validationObject.productItems[0]['fbbPickupPointCodes'] = ['12345']
    validationObject.productItems[0].itemSku = 'AUU-60001-50570-002342'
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
    validationObject.productItems = [{
      pickupPoints: [{fbbActivated: false}],
      fbbPickupPointCodes: ['12345'],
      itemSku: 'AUU-60001-50570-002342'
    }, {
      pickupPoints: [{fbbActivated: true}]
    }]
    component.vm.fbbPickupPointMap = {}
    component.vm.saveWarehouseLocations({value: {variantsErrorList: []}})
    expect(component.vm.pickupPointModal).toBeFalsy()
  })
  it('saveWarehouseLocations for click on save', () => {
    component.vm.isPageChanged = true
    component.vm.finalSelectedFbbPickupPoints['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    component.vm.saveWarehouseLocations({value: {variantsErrorList: []}})
    // expect(component.vm.pickupPointModal).toBeTruthy()
  })

  it('saveWarehouseLocations for click on save if selectedRadioIndex as 1', () => {
    component.vm.selectedRadioIndex = 1
    component.vm.finalSelectedFbbPickupPoints['differentPickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    component.vm.saveWarehouseLocations({value: {variantsErrorList: []}})
    expect(component.vm.pickupPointModal).toBeFalsy()
  })

  it('saveWarehouseLocations for click on save if selectedRadioIndex as 1', () => {
    component.vm.selectedRadioIndex = 0
    component.vm.finalSelectedFbbPickupPoints['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: true
      }]
    }]
    component.vm.saveWarehouseLocations({value: {variantsErrorList: []}})
    expect(component.vm.pickupPointModal).toBeFalsy()
  })
  it('saveWarehouseLocations for click on save if selectedRadioIndex as 0 and fbbactivbated false', () => {
    component.vm.selectedRadioIndex = 0
    component.vm.finalSelectedFbbPickupPoints['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: false
      }]
    }]
    component.vm.saveWarehouseLocations({value: {variantsErrorList: []}})
    expect(component.vm.pickupPointModal).toBeFalsy()
  })
  it('saveWarehouseLocations for click on save if selectedRadioIndex as 0 and fbbactivbated true', () => {
    component.vm.selectedRadioIndex = 0
    component.vm.finalSelectedFbbPickupPoints['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    validationObject.productItems = [{
      itemSku: 'abc-124',
      fbbPickupPointCodes: [],
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: false
      }]
    }]
    validationObject.fbbPickupPointIds = {pickupPoindId: '1234', pickupPoindName: 'fbb'}
    component.vm.saveWarehouseLocations({value: {variantsErrorList: []}})
    expect(component.vm.pickupPointModal).toBeFalsy()
  })

  it('setPickupPointInProductItems', () => {
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: true
      }]
    }]
    component.vm.selectedRadioIndex = 0
    component.vm.finalSelectedFbbPickupPoints['samePickupPoint'] = [{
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
        pickupPointName: 'ABC-123',
        fbbActivated: true,
        newlyAdded: true
      }]
    }]
    component.vm.selectedRadioIndex = 0
    component.vm.finalSelectedFbbPickupPoints['samePickupPoint'] = [{
      pickupPointId: 'ABC-1234',
      pickupPointName: 'abc'
    }]
    component.vm.pageName = 'edit'
    expect(component.vm.setPickupPointInProductItems(0, {itemSku: 'abc-124', pickupPointId: 'ABC-124'}, true)).toBeUndefined()
  })
  it('setPickupPointInProductItems without fbb l5', () => {
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: false
      }]
    }]
    component.vm.selectedRadioIndex = 0
    component.vm.finalSelectedFbbPickupPoints['samePickupPoint'] = [{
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
        pickupPointName: 'ABC-123',
        fbbActivated: false
      }]
    }]
    component.vm._props.pageName = 'edit'
    expect(component.vm.setPickupPointInProductItems(0, {itemSku: 'ABC-1234'}, true)).toBeUndefined()
  })

  it('addToUpdatedPickupPoints', () => {
    component.vm.updatedPickupPointList['ABC-1234-00001'] = {}
    expect(component.vm.addToUpdatedPickupPoints({pickupPointCode: 'PPU-123', itemSku: 'ABC-1234-00001'}, {pickupPointCode: 'PPU-234', itemSku: 'ABC-1234-00001'})).toBeUndefined()
  })

  it('savePickupPointsDataInProductItems', () => {
    validationObject.productItems = []
    component.vm.selectedRadioIndex = 0
    component.vm.finalSelectedFbbPickupPoints['samePickupPoint'] = [{
      pickupPointId: 'ABC-1234',
      pickupPointName: 'abc'
    }]
    expect(component.vm.savePickupPointsDataInProductItems()).toBeUndefined()
  })

  it('addToUpdatedPickupPoints', () => {
    component = shallowMount(FbbPickupPoint, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        pageChanged: false,
        fbbPickupPointDetails: {
          content: [{
            itemName: null,
            pickupPointCode: null
          }, {
            itemName: null,
            pickupPointCode: null
          }],
          metadata: {}
        },
        readOnly: false
      }
    })
  })

  it('showFooterComponent', () => {
    component.vm._props.readOnly = true
    component.vm.selectedRadioIndex = 1
    component.vm.fbbPickupPointDetails = {
      content: [],
      metadata: {
        totalItems: 21
      }
    }
    expect(component.vm.showFooterComponent).toBeTruthy()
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
    component.vm.fbbPickupPointMap = {}
    expect(component.vm.changePage(1)).toBeUndefined()
  })
  it('saveWarehouseLocations', () => {
    component.vm.selectedRadioIndex = 1
    component.vm.fbbPickupPointMap = {}
    component.vm.updatedPickupPointList = {
      'FBB-60021-2341-0001': {
        pickupPointCode: 'No FBB'
      }
    }
    component.vm.saveWarehouseLocations()
  })
  it('setPickupPointInProductItems', () => {
    component.vm._props.pageName = 'flow1'
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: true,
        newlyAdded: true
      }]
    }, {
      itemSku: 'abc-125',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: true
      }]
    }]
    component.vm.finalSelectedFbbPickupPoints['differentPickupPoint'] = [{
      pickupPointId: 'ABC-1234',
      pickupPointName: 'abc'
    }, {
      pickupPointId: 'ABC-1235',
      pickupPointName: 'abd'
    }]
    component.vm.pageName = 'edit'
    expect(component.vm.setPickupPointInProductItems(0, {itemSku: 'abc-124', pickupPointId: 'No FBB'}, true)).toBeUndefined()
  })

  it('setPickupPointInProductItems', () => {
    component.vm._props.pageName = 'edit'
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: true,
        newlyAdded: false
      }]
    }, {
      itemSku: 'abc-125',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: true
      }]
    }]
    component.vm.finalSelectedFbbPickupPoints['differentPickupPoint'] = [{
      pickupPointId: 'ABC-1234',
      pickupPointName: 'abc'
    }, {
      pickupPointId: 'ABC-1235',
      pickupPointName: 'abd'
    }]
    component.vm.pageName = 'edit'
    expect(component.vm.setPickupPointInProductItems(0, {itemSku: 'abc-124', pickupPointId: 'No FBB'}, true)).toBeUndefined()
  })

  it('generateSelectedPickupPoints', () => {
    component.vm._props.fbbPickupPointDetails = {
      content: [{
        itemName: 'ttttt',
        pickupPointCode: 'No FBB',
        pickupPointName: ''
      },
      {
        itemName: 'pppp',
        pickupPointCode: '',
        pickupPointName: ''
      }],
      metadata: {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    }
    component.vm._props.pageName = 'flow1'
    component.vm.selectedRadioIndex = 1
    expect(component.vm.generateSelectedPickupPoints()).toBeUndefined()
  })
  it('updateDifferentPickupPointsForMoreThan50L4 with out fbb codes', () => {
    validationObject.productItems = [
      {
        itemSku: 'AUU-60001-50570-00002',
        pickupPoints: [{
          pickupPointId: 'PP-1234',
          pickupPointName: 'Pickup2'
        }],
        fbbPickupPointCodes: []
      }, {
        itemSku: 'AUU-60001-50570-0000455',
        pickupPoints: [{
          fbbActivated: true,
          newlyAdded: true,
          pickupPointId: '',
          pickupPointName: ''
        }],
        fbbPickupPointCodes: []
      }
    ]
    validationObject.productItems[0]['fbbPickupPointCodes'] = ['12345']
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
    component.vm.updateDifferentPickupPointsForMoreThan50L4(1)
  })
  it('updateDifferentPickupPointsForMoreThan50L4', () => {
    validationObject.productItems = [
      {
        itemSku: 'AUU-60001-50570-00002',
        pickupPoints: [{
          pickupPointId: 'PP-1234',
          pickupPointName: 'Pickup2'
        }],
        fbbPickupPointCodes: ['1234']
      }, {
        itemSku: 'AUU-60001-50570-0000455',
        pickupPoints: [{
          fbbActivated: true,
          newlyAdded: true,
          pickupPointId: '',
          pickupPointName: ''
        }],
        fbbPickupPointCodes: ['1234']
      }
    ]
    validationObject.productItems[0]['fbbPickupPointCodes'] = ['12345']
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
    component.vm.updateDifferentPickupPointsForMoreThan50L4(1)
  })
  it('updateDifferentPickupPointsForMoreThan50L4', () => {
    validationObject.productItems = [
      {
        itemSku: 'AUU-60001-50570-00002',
        pickupPoints: [{
          pickupPointId: 'PP-1234',
          pickupPointName: 'Pickup2'
        }],
        fbbPickupPointCodes: ['1234']
      }, {
        itemSku: 'AUU-60001-50570-0000455',
        pickupPoints: [{
          fbbActivated: true,
          pickupPointId: '',
          pickupPointName: ''
        }],
        fbbPickupPointCodes: ['1234']
      }
    ]
    validationObject.productItems[0]['fbbPickupPointCodes'] = ['12345']
    component.vm.updatedPickupPointList = {
      'AUU-60001-50570-00002': {
        itemSku: 'AUU-60001-50570-00002',
        'pickupPointCode': 'No FBB',
        'message': 'string'
      },
      'AUU-60001-50570-0000455': {
        pickupPointCode: 'No FBB',
        itemSku: 'AUU-60001-50570-0000455',
        'code': 'string',
        'message': 'string'
      }
    }
    component.vm.updateDifferentPickupPointsForMoreThan50L4(1)
  })
  it('updateDifferentPickupPointsForMoreThan50L4', () => {
    validationObject.productItems = [
      {
        itemSku: 'AUU-60001-50570-00002',
        pickupPoints: [{
          pickupPointId: 'PP-1234',
          pickupPointName: 'Pickup2'
        }],
        fbbPickupPointCodes: ['1234']
      }, {
        itemSku: 'AUU-60001-50570-0000455',
        pickupPoints: [{
          fbbActivated: true,
          pickupPointId: '',
          pickupPointName: ''
        }],
        fbbPickupPointCodes: ['1234']
      }
    ]
    validationObject.productItems[0]['fbbPickupPointCodes'] = ['12345']
    component.vm.updatedPickupPointList = {
      'AUU-60001-50570-00002': {
        itemSku: 'AUU-60001-50570-00002',
        'pickupPointCode': 'PP-1234',
        'message': 'string'
      },
      'AUU-60001-50570-0000455': {
        pickupPointCode: 'No FBB',
        itemSku: 'AUU-60001-50570-0000455',
        'code': 'string',
        'message': 'string'
      }
    }
    component.vm.updateDifferentPickupPointsForMoreThan50L4(1)
  })
  it('updateDifferentPickupPointsForMoreThan50L4 with fbb pickup piint code empty', () => {
    validationObject.productItems = [
      {
        itemSku: 'AUU-60001-50570-00001',
        pickupPoints: [{
          pickupPointId: 'PP-1234',
          pickupPointName: 'Pickup2'
        }],
        fbbPickupPointCodes: ['1234']
      }, {
        pickupPoints: [{
          pickupPointId: '',
          pickupPointName: ''
        }],
        fbbPickupPointCodes: ['1234']
      }
    ]
    validationObject.productItems[0].itemSku = 'AUU-60001-50570-00002'
    validationObject.productItems[0]['fbbPickupPointCodes'] = []
    component.vm.updatedPickupPointList = {
      'AUU-60001-50570-00002': {
        itemSku: 'AUU-60001-50570-00002',
        'pickupPointCode': 'string',
        'message': 'string'
      },
      'AUU-60001-50570-0000455': {
        itemSku: 'AUU-60001-50570-0000455',
        'pickupPointCode': 'string',
        'message': 'string'
      }
    }
    component.vm.updateDifferentPickupPointsForMoreThan50L4(2)
  })
  it('updateDifferentPickupPointsForMoreThan50L4 with fbb pickup piint code empty', () => {
    validationObject.productItems = [
      {
        itemSku: 'AUU-60001-50570-00001',
        pickupPoints: [{
          pickupPointId: 'PP-1234',
          pickupPointName: 'Pickup2',
          newlyAdded: true
        }, {
          pickupPointId: 'PP-12345',
          pickupPointName: 'Pickup2',
          deleted: true
        }],
        fbbPickupPointCodes: ['1234']
      }, {
        pickupPoints: [{
          pickupPointId: '',
          pickupPointName: ''
        }],
        fbbPickupPointCodes: ['1234']
      }
    ]
    validationObject.productItems[0].itemSku = 'AUU-60001-50570-00002'
    validationObject.productItems[0]['fbbPickupPointCodes'] = []
    component.vm.updatedPickupPointList = {
      'AUU-60001-50570-00002': {
        itemSku: 'AUU-60001-50570-00002',
        'pickupPointCode': 'No FBB',
        'message': 'string'
      },
      'AUU-60001-50570-0000455': {
        itemSku: 'AUU-60001-50570-0000455',
        'pickupPointCode': 'string',
        'message': 'string'
      }
    }
    component.vm.updateDifferentPickupPointsForMoreThan50L4(0)
  })
  it('updateDifferentPickupPointsForMoreThan50L4 with fbb pickup piint code empty', () => {
    validationObject.productItems = [
      {
        itemSku: 'AUU-60001-50570-00001',
        pickupPoints: [{
          pickupPointId: 'PP-1234',
          pickupPointName: 'Pickup2',
          newlyAdded: true
        }, {
          pickupPointId: 'PP-1234',
          pickupPointName: 'Pickup2',
          deleted: true
        }],
        fbbPickupPointCodes: ['1234']
      }, {
        pickupPoints: [{
          pickupPointId: '',
          pickupPointName: ''
        }],
        fbbPickupPointCodes: ['1234']
      }
    ]
    validationObject.productItems[0].itemSku = 'AUU-60001-50570-00002'
    validationObject.productItems[0]['fbbPickupPointCodes'] = []
    component.vm.updatedPickupPointList = {
      'AUU-60001-50570-00002': {
        itemSku: 'AUU-60001-50570-00002',
        'pickupPointCode': 'PP-1234',
        'message': 'string'
      },
      'AUU-60001-50570-0000455': {
        itemSku: 'AUU-60001-50570-0000455',
        'pickupPointCode': 'string',
        'message': 'string'
      }
    }
    component.vm.updateDifferentPickupPointsForMoreThan50L4(0)
  })
  it('updateDifferentPickupPointsForMoreThan50L4 with fbb pickup piint code empty', () => {
    validationObject.productItems = [
      {
        itemSku: 'AUU-60001-50570-00001',
        pickupPoints: [{
          pickupPointId: 'PP-1234',
          pickupPointName: 'Pickup2',
          newlyAdded: true
        }, {
          pickupPointId: 'PP-1234',
          pickupPointName: 'Pickup2',
          deleted: true
        }, {
          pickupPointId: 'PP-12349',
          pickupPointName: 'Pickup2',
          newlyAdded: true,
          fbbActivated: true
        }, {
          pickupPointId: 'PP-123407',
          pickupPointName: 'Pickup2',
          deleted: true,
          fbbActivated: true
        }, {
          pickupPointId: 'PP-123407',
          pickupPointName: 'Pickup2',
          deleted: true,
          fbbActivated: true
        }],
        fbbPickupPointCodes: ['1234']
      }, {
        pickupPoints: [{
          pickupPointId: '',
          pickupPointName: ''
        }],
        fbbPickupPointCodes: ['1234']
      }
    ]
    validationObject.productItems[0].itemSku = 'AUU-60001-50570-00002'
    validationObject.productItems[0]['fbbPickupPointCodes'] = []
    component.vm.updatedPickupPointList = {
      'AUU-60001-50570-00002': {
        itemSku: 'AUU-60001-50570-00002',
        'pickupPointCode': 'PP-1234',
        'message': 'string'
      },
      'AUU-60001-50570-0000455': {
        itemSku: 'AUU-60001-50570-0000455',
        'pickupPointCode': 'string',
        'message': 'string'
      }
    }
    component.vm.updateDifferentPickupPointsForMoreThan50L4(0)
  })
  it('updateFbbPickupPointItem', () => {
    component.vm._props.pageName = 'edit'
    validationObject.productItems = [{
    }]
    expect(component.vm.updateFbbPickupPointItem({}, {fbbActivated: true, pickupPointId: 'PP-1234', pickupPointName: 'PP'}, 0)).toBeUndefined()
  })
  it('checkIfAllVariantsHasSamePickupPoint', () => {
    component.vm._props.pageName = 'edit'
    const productDetailStores = productDetailStore()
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
          'fbbPickupPointCodes': ['fbb-1235', '123'],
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
    productDetailStores.itemSkuDetail = productDetails.body.value
    expect(component.vm.checkIfAllVariantsHasSamePickupPoint()).toBeUndefined()
  })
  it('saveWarehouseLocations for click on save for more than 50 items for radio index1 last', () => {
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: false
      }, {
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: true,
        newlyAdded: true
      }],
      fbbPickupPointCodes: ['PP-1234']
    }]
    component.vm.selectedRadioIndex = 1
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
    productDetailStores.itemSkuDetail = productDetails.body.value
    component.vm.isPageChanged = false
    component.vm.finalSelectedFbbPickupPoints['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    validationObject.productItems[0].itemSku = 'AUU-60001-50570-00002'
    validationObject.productItems[0]['fbbPickupPointCodes'] = ['12345']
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
    component.vm.selectedRadioIndex = 0
    component.vm._props.pageName = 'edit'
    validationObject.productItems[0]['fbbPickupPointCodes'] = ['12345']
    component.vm.l5PageSize = 50
    component.vm.saveWarehouseLocations()
    expect(component.vm.pickupPointModal).toBeFalsy()
  })
  it('saveWarehouseLocations for click on save for more than 50 items for radio index1 last', () => {
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: false
      }, {
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: false,
        newlyAdded: true
      }],
      fbbPickupPointCodes: ['PP-1234']
    }]
    component.vm.selectedRadioIndex = 1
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
    productDetailStores.itemSkuDetail = productDetails.body.value
    component.vm.isPageChanged = false
    component.vm.finalSelectedFbbPickupPoints['samePickupPoint'] = {
      0: {
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1'
      }
    }
    validationObject.productItems[0].itemSku = 'AUU-60001-50570-00002'
    validationObject.productItems[0]['fbbPickupPointCodes'] = ['12345']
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
    component.vm.selectedRadioIndex = 0
    component.vm._props.pageName = 'edit'
    validationObject.productItems[0]['fbbPickupPointCodes'] = ['12345']
    component.vm.l5PageSize = 50
    component.vm.saveWarehouseLocations()
    expect(component.vm.pickupPointModal).toBeFalsy()
  })
  it('setPickupPointInProductItems', () => {
    validationObject.productItems = [{
      itemSku: 'abc-124',
      pickupPoints: [{
        pickupPointId: 'ABC-123',
        pickupPointName: 'ABC-123',
        fbbActivated: false,
        newlyAdded: true
      }]
    }]
    component.vm.selectedRadioIndex = 0
    component.vm.finalSelectedFbbPickupPoints['samePickupPoint'] = [{
      pickupPointId: 'ABC-1234',
      pickupPointName: 'abc'
    }]
    component.vm._props.pageName = 'flow1'
    expect(component.vm.setPickupPointInProductItems(1, {itemSku: 'abc-124', pickupPointId: 'ABC-124'}, false)).toBeUndefined()
  })
})
