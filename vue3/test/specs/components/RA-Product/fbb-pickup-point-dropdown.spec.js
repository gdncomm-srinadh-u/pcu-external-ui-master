import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import FbbPickupPointDropdown from '@vue3/components/RA-Product/js/fbb-pickup-point-dropdown.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import validationObject from '@vue3/app-constants/validation-object.js'
import {useCommonStore} from '@vue3/store/module/common-store'

setActivePinia(createPinia())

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
    'defaultAddress': true,
    'archived': false
  }],
  metadata: {
    'size': 20,
    'page': 1,
    'totalItems': 50
  }
})

describe('brand', () => {
  let component
  beforeEach(() => {
    component = shallowMount(FbbPickupPointDropdown, {
      propsData: {
        fbbPickupPointDetails: {
          content: [{
            itemName: 'ttttt',
            pickupPointCode: 'PP-1234',
            pickupPointName: 'Pickup2'
          }],
          metadata: {
            'pageSize': 20,
            'pageNumber': 1,
            'totalItems': 25
          }
        },
        pageName: 'flow1',
        selectedFbbPPDetails: {},
        selectedPickupPointCode: [{pickupPointId: 'PP-3096899', pickupPointName: '345345345'}],
        index: 0,
        selectedRadioIndex: 1
      },
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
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

  it('selectPickupPoint', () => {
    const pickupPoint = {
      code: 'PP-1234'
    }
    validationObject.productItems = [
      {
        itemSku: 'ABC-1234',
        pickupPoints: [{
          pickupPointId: 'PP-1234',
          pickupPointName: 'Pickup2'
        }]
      }, {
        itemSku: 'ABC-1235',
        pickupPoints: [{
          pickupPointId: '',
          pickupPointName: ''
        }]
      }
    ]
    expect(component.vm.selectPickupPoint(pickupPoint)).toBeUndefined()
  })

  it('selectPickupPoint', () => {
    const pickupPoint = {
      code: 'PP-1234'
    }
    component.vm._props.fbbPickupPointDetails = {
      content: []
    }
    expect(component.vm.selectPickupPoint(pickupPoint)).toBeUndefined()
  })

  it('searchPickupPoint', () => {
    expect(component.vm.searchPickupPoint('Pickup1')).toBeUndefined()
  })

  it('getUpdatedPickupPointsOnscroll if', () => {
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
        'size': 1,
        'page': 1,
        'totalItems': 25
      }
    }
    expect(component.vm.getUpdatedPickupPointsOnscroll()).toBeUndefined()
  })
  it('checkDropdownStatus', () => {
    component.vm._props.index = 0
    component.vm.$refs = {
      devDropdownFloat0: {
        active: 'khgjh'
      }
    }
    expect(component.vm.checkDropdownStatus()).toBeUndefined()
  })
  it('formPickupAddress', () => {
    expect(component.vm.formPickupAddress({address1: 'sds'})).toBeUndefined()
  })
  it('getFbbPickupPointList', () => {
    component.vm.$options.watch.getFbbPickupPointList.call(component.vm)
  })
  it('getFbbPickupPointList else case', () => {
    component.vm._props.selectedRadioIndex = 8
    component.vm.$options.watch.getFbbPickupPointList.call(component.vm)
  })
  it('getUpdatedPickupPointsOnscroll else', () => {
    component = shallowMount(FbbPickupPointDropdown, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      propsData: {
        fbbPickupPointDetails: {
          content: [{
            itemName: 'ttttt',
            pickupPointCode: 'PP-1234',
            pickupPointName: 'Pickup2'
          }],
          metadata: {
            'pageSize': 20,
            'pageNumber': 1,
            'totalItems': 25
          }
        },
        selectedPickupPointCode: [],
        pageName: 'edit',
        selectedRadioIndex: 0
      }
    })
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
    expect(component.vm.getUpdatedPickupPointsOnscroll()).toBeUndefined()
  })

  it('getUpdatedPickupPointsOnscroll else case', () => {
    component = shallowMount(FbbPickupPointDropdown, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      propsData: {
        selectedPickupPointCode: [{pickupPointId: 'PP-3096899', pickupPointName: '345345345'}],
        index: 0,
        pageName: 'edit',
        selectedRadioIndex: 1,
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
        }]
      }
    })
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
        'size': 1,
        'page': 1,
        'totalItems': 25
      }
    }
    expect(component.vm.getPickupPointFromCode()).toBeUndefined()
  })
  it('getUpdatedPickupPointsOnscroll if case', () => {
    component = shallowMount(FbbPickupPointDropdown, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      propsData: {
        selectedPickupPointCode: [{pickupPointId: 'PP-3096899', pickupPointName: '345345345'}],
        index: 0,
        pageName: 'flow1',
        selectedRadioIndex: 1,
        pickupPointDetailsByPPCodes: [{
          'id': '62bc3d0bbd546a8a1651a0e9',
          'storeId': null,
          'createdDate': null,
          'createdBy': null,
          'updatedDate': null,
          'updatedBy': null,
          'version': 0,
          'code': 'PP-3096899',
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
        'size': 1,
        'page': 1,
        'totalItems': 25
      }
    }
    expect(component.vm.getPickupPointFromCode()).toBeUndefined()
  })
  it('getFbbPickupPointList else case', () => {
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
        'defaultAddress': true,
        'archived': false
      }],
      metadata: {
        'size': 20,
        'page': 1,
        'totalItems': 25
      }
    })
    component = shallowMount(FbbPickupPointDropdown, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      propsData: {
        fbbPickupPointDetails: {
          content: [{
            itemName: 'ttttt',
            pickupPointCode: 'PP-1234',
            pickupPointName: 'Pickup2'
          }],
          metadata: {
            'pageSize': 20,
            'pageNumber': 1,
            'totalItems': 25
          }
        },
        selectedPickupPointCode: [],
        pageName: 'edit',
        selectedRadioIndex: 0
      }
    })
    validationObject.productItems = [
      {
        pickupPoints: [{
          pickupPointId: 'PP-1234',
          pickupPointName: 'Pickup2'
        }]
      }
    ]

    component.vm._props.pickupPointDetailsByPPCodes = [{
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
    expect(component.vm.getUpdatedPickupPointsOnscroll()).toBeUndefined()
  })
})
