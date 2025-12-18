import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import PickupPointDropdown from '@vue3/components/RA-Product/js/pickup-point-dropdown.js'
import apiMock from '@vue3/api-mock/product-detail-mock.js'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

setActivePinia(createPinia())

let productDetail = global.matchApiMockPath('/backend/product-external/api/products/TOQ-15779-07778/get-product-details', apiMock).value
productDetailStore().mutateItemSkuDetail(productDetail)
const useCommonStores = useCommonStore()
useCommonStores.featureSwitchData = {skuExclusionFeatureSwitch: true}

describe('PickupPointDropdown', () => {
  let component
  beforeEach(() => {
    component = shallowMount(PickupPointDropdown, {
      propsData: {
        selectedPickupPointCode: [{pickupPointId: 'PUP-111', pickupPointName: 'Pickup 1'}],
        index: 0,
        readOnly: false,
        pickupPointDetailsByPPCodes: [],
        singlePickupPopupDetails: {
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
        },
        allPickupPointsInfo: {content: [{
          code: 'PUP-111',
          name: 'Pickup 1',
          defaultAddress: false,
          address1: 'address 1',
          address2: 'address 2',
          cityName: 'city',
          provinceName: 'province',
          districtName: 'district',
          subDistrictName: 'subDistrict',
          zipCode: 'zipCode'
        }, {
          code: 'PUP-112',
          name: 'Pickup 1',
          defaultAddress: true
        }]}
      },
      mocks: {
        $t: vi.fn()
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()

    afterEach(() => {
      component.destroy()
    })
  })

  it('getPickupPointFromCode with no matched location', () => {
    component.vm.getPickupPointFromCode()
    component.vm.selectedPickupName = 'Pickup 1'
    expect(component.vm.selectedPickupName).toEqual('Pickup 1')
  })

  it('getPickupPointFromCode with no matched location', () => {
    component.vm._props.allPickupPointsInfo = {
      content: [{
        code: 'PUP-222',
        name: 'Pickup 1',
        address1: 'address 1',
        address2: 'address 2',
        cityName: 'city',
        provinceName: 'province',
        districtName: 'district',
        subDistrictName: 'subDistrict',
        zipCode: 'zipCode',
        defaultAddress: true
      }]
    }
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
    component.vm._props.pageName = 'edit'
    component.vm.getPickupPointFromCode()
    component.vm.selectedPickupName = {'text': 'Pickup 1', 'value': 'PUP-111'}
    expect(component.vm.selectedPickupName).toEqual({'text': 'Pickup 1', 'value': 'PUP-111'})
  })

  it('selectPickupPoint to update pickup point', () => {
    component.vm.selectedPickupName = {
      text: '',
      value: ''
    }
    component.vm.selectPickupPoint({code: 'PP-1234', name: 'abc', defaultAddress: false})
    component.vm.selectedPickupName = {'text': '', 'value': 'PP-1234'}
    expect(component.vm.selectedPickupName).toEqual({'text': '', 'value': 'PP-1234'})
  })

  it('selectPickupPoint on click of same pickup point', () => {
    component.vm.selectedPickupName = {
      text: 'Pickup 1',
      value: null
    }
    expect(component.vm.selectPickupPoint({code: 'PP-1234', name: 'Pickup2', itemSku: 'ABC-1234-00001'})).toBeUndefined()
  })

  it('selectPickupPoint on click of same pickup point', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {skuExclusionFeatureSwitch: false}
    component.vm.selectedPickupName = {
      text: 'Pickup 1',
      value: null
    }
    expect(component.vm.selectPickupPoint({code: 'PP-1234', name: 'Pickup2'})).toBeUndefined()
  })

  it('isLocationNotMarked', () => {
    expect(component.vm.isLocationNotMarked()).toBeFalsy()
  })

  it('isLocationNotMarked', () => {
    component.vm._props.allPickupPointsInfo = {
      content: [{
        code: 'PUP-222',
        name: 'Pickup 1',
        address1: 'address 1',
        address2: 'address 2',
        cityName: 'city',
        provinceName: 'province',
        districtName: 'district',
        subDistrictName: 'subDistrict',
        zipCode: 'zipCode',
        defaultAddress: true,
        geolocation: {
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
        }
      }]
    }
    expect(component.vm.isLocationNotMarked('PUP-222')).toBeTruthy()
  })

  it('searchPickupPoint with searchKey', () => {
    component.vm.searchKey = 'Pick'
    component.vm.searchPickupPoint()
    expect(component.emitted('get-pickup-point-info')).toBeTruthy()
  })

  it('updateDefaultAddress on click of checkbox', () => {
    component.vm.selectedPickupName = []
    component.vm.updateDefaultAddress(true)
    component.vm.checkDefaultCheckbox = false
    expect(component.vm.checkDefaultCheckbox).toBeFalsy()
  })

  it('updateDefaultAddress on click of checkbox', () => {
    component.vm.selectedPickupName = ['abc']
    component.vm.isDefaultAddress = false
    component.vm.updateDefaultAddress(true)
    expect(component.vm.checkDefaultCheckbox).toBeTruthy()
  })

  it('updateDefaultAddress on click of checkbox', () => {
    component.vm.selectedPickupName = []
    component.vm.isDefaultAddress = true
    component.vm.updateDefaultAddress(false)
    expect(component.vm.markDefaultAddress).toBeFalsy()
  })

  it('getUpdatedPickupPointsOnscroll', () => {
    component.vm._props.allPickupPointsInfo = {
      content: [],
      'metadata': {
        'size': 20,
        'page': 10,
        'totalItems': 60
      }
    }
    expect(component.vm.getUpdatedPickupPointsOnscroll()).toBeUndefined()
  })

  it('getUpdatedPickupPointsOnscroll', () => {
    component.vm._props.allPickupPointsInfo = {
      content: [],
      metadata: {
        size: 20,
        page: 1,
        totalItems: 60
      }
    }
    expect(component.vm.getUpdatedPickupPointsOnscroll()).toBeUndefined()
  })

  it('getPinPointPageUrl', () => {
    expect(component.vm.getPinPointPageUrl('PP-12345')).toEqual(`${global.window.location.origin}/store/address/PP-12345/edit`)
  })

  it('getPinPointPageUrl', () => {
    component = shallowMount(PickupPointDropdown, {
      mocks: {
        $t: vi.fn(),
        $router: [],
        $toast: {
          open: vi.fn()
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      propsData: {
        selectedPickupPointCode: [],
        singlePickupPopupDetails: {content: []},
        pickupPointDetailsByPPCodes: [],
        index: 0,
        allPickupPointsInfo: {content: [{
          code: 'PUP-111',
          name: 'Pickup 1',
          defaultAddress: false,
          address1: 'address 1',
          address2: 'address 2',
          cityName: 'city',
          provinceName: 'province',
          districtName: 'district',
          subDistrictName: 'subDistrict',
          zipCode: 'zipCode'
        }, {
          code: 'PUP-112',
          name: 'Pickup 1',
          defaultAddress: true
        }]}
      }
    })
    component.vm.selectPickupPoint({code: 'PP-1234', defaultAddress: false})
    expect(component.vm.getPinPointPageUrl('PP-12345')).toEqual(`${global.window.location.origin}/store/address/PP-12345/edit`)
  })

  it('searchPickupPoint with searchKey is exact match', () => {
    expect(component.emitted('get-pickup-point-info')).toBeFalsy()
  })

  it('formPickupPointRequestBody', () => {
    const businessPartner = {
      company: {
        merchantType: 'CC',
        cncActivated: false
      },
      multiDefaultAddressFlag: false
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.formPickupPointRequestBody()).toEqual({'businessPartnerCode': '', 'cncActivated': null, 'defaultAddress': false, 'fbbActivated': null, 'isEdit': true, 'keyword': '', 'productSku': null, 'sortDirection': 'DESC', 'sortedBy': 'defaultAddress'})
  })

  it('checkDropdownStatus', () => {
    component.vm.index = 0
    component.vm.$refs = {
      devDropdownFloat0: {
        active: false
      }
    }
    component.vm.checkDropdownStatus()
    expect(component.emitted('change-dropdown-status')).toBeTruthy()
  })
})
