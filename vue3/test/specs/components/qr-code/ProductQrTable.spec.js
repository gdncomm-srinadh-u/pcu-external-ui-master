import {shallowMount} from '@blibli/migration-vue-test-utils'
import ProductQrTable from '@vue3/components/qr-code/js/product-qr-table.js'
import { useCommonStore } from '@vue3/store/module/common-store'
import { vitest, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'

const userDetails = {
  'username': 'swathi.salipalli@gdn-commerce.com',
  'name': 'Swathi Salipalli',
  'customFields': {'commissionType': 'TD'},
  'switchableMode': true,
  'mode': {
    'code': 'TOQ-60003',
    'type': 'STORE',
    'name': 'Toko Qa AGR'
  },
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
    'code': 'some random code',
    'privilege': null
  }]
}
describe('product-qr-table.js', () => {
  let component
  global.open = vitest.fn()
  beforeEach(() => {
    component = shallowMount(ProductQrTable, {
      mocks: {
        $t: vitest.fn(key => key.toLowerCase()),
        $router: []
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    useCommonStore().mutateFeatureSwitchData({qrSelectionThreshold: 1})
    useCommonStore().mutateUserDetails(userDetails)

  })
  it('setSelectedCategoryCode', () => {
    component.vm._props.categoryCodeName = 'categoryCodes'
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.setSelectedCategoryCode({selectedCategoryCodes: ['TT-1']})
    expect(spy).toHaveBeenCalledWith('callActions', ['TT-1'], 'categoryCodes')
  })
  it('getVariantData', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.getVariantData({index: 0})
    expect(spy).toHaveBeenCalledWith('getVariantData', {index: 0})
  })
  it('searchPickUpPoints', () => {
    const businessPartner = {
      pickupPoints: [
        {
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
        'inventoryFulfillment': 'AL'
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm.searchPickUpPoints()
    expect(component.vm.pickUpPointFilterValues).toEqual([{'code': 'product-listing.all', 'name': 'product-listing.all'}])
  })
  it('selectPickUpPoints', () => {
    const selectedItem = {
      name: 'jakarta'
    }
    component.vm.selectedPickUpPoint = ['product-listing.all', 'jakarta']
    expect(component.vm.selectPickUpPoints(selectedItem, 'selectedPickUpPoint')).toBeUndefined()
  })

  it('selectPickUpPoints', () => {
    const selectedItem = {
      name: 'product-listing.all'
    }
    component.vm.selectedPickUpPoint = ['jakarta', 'JKT-123']
    expect(component.vm.selectPickUpPoints(selectedItem, 'selectedPickUpPoint')).toBeUndefined()
  })
  it('selectPickUpPoints', () => {
    const selectedItem = {
      name: 'product-listing.res'
    }
    component.vm.selectedPickUpPoint = ['jakarta','JKT-123']
    expect(component.vm.selectPickUpPoints(selectedItem, 'selectedPickUpPoint')).toBeUndefined()
  })
  it('selectItem', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.selectItem({productSku: 'ABC-1234', itemSku: 'ABC-1234-0001'}, 1)
    expect(spy).toHaveBeenCalledWith('selectItem', {productSku: 'ABC-1234', itemSku: 'ABC-1234-0001'}, 1)
  })
  it('selectProduct', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.selectProduct({productSku: 'ABC-1234'})
    expect(spy).toHaveBeenCalledWith('selectProduct', {productSku: 'ABC-1234'})
  })
  it('selectProduct', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.selectAllProducts()
    expect(spy).toHaveBeenCalledWith('selectAllProducts')
  })
  it('getMaxSelectionStatus', () => {
    component.vm._props.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        totalItemsCount: 1,
        itemData: {
          'ABC-1234-0001-0001': {
            itemSku: 'ABC-1234-0001-0001',
            itemName: 'test',
            offerPrice: 123
          }
        }
      }
    }
    expect(component.vm.getMaxSelectionStatus).toBeTruthy()
  })

  it('getMaxSelectionStatus', () => {
    useCommonStore().mutateFeatureSwitchData({qrSelectionThreshold: 2})
    component.vm._props.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        totalItemsCount: 2,
        itemData: {
          'ABC-1234-0001-0001': {
            itemSku: 'ABC-1234-0001-0001',
            itemName: 'test',
            offerPrice: 123
          }
        }
      }
    }
    expect(component.vm.getMaxSelectionStatus).toBeFalsy()
  })

  it('getMaxSelectionStatus', () => {
    useCommonStore().mutateFeatureSwitchData({qrSelectionThreshold: 2})
    component.vm._props.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        totalItemsCount: 1
      }
    }
    expect(component.vm.getMaxSelectionStatus).toBeFalsy()
  })

  it('getMaxSelectionStatus', () => {
    useCommonStore().mutateFeatureSwitchData({qrSelectionThreshold: 2})
    component.vm._props.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001'
      }
    }
    expect(component.vm.getMaxSelectionStatus).toBeFalsy()
  })
  it('handleSearch', () => {
    expect(component.vm.handleSearch()).toBeUndefined()
  })
  it('addProduct', () => {
    component.vm.addProduct()
    expect(component.vm.$router).toEqual([{'path': 'CreateNewProduct'}])
  })
  it('resetFilters', () => {
    component.vm.resetFilters()
    expect(component.vm.searchKeyword).toBe('')
  })
  it('getPickUpPoints', () => {
    const spy = vi.spyOn(component.vm, 'searchPickUpPoints')
    component.vm.getPickUpPoints()
    expect(spy).toHaveBeenCalled()
  })
  it('showResetButton', () => {
    component.vm.searchKeyword = 'qwerty'
    expect(component.vm.showResetButton).toEqual(6)
  })
  it('showResetButton', () => {
    component.vm.selectedCategories = ['TT-1']
    expect(component.vm.showResetButton).toEqual(1)
  })
  it('showResetButton', () => {
    component.vm.selectedPickUpPoint = [{text: 'product-listing.all', value: 'product-listing.all'}]
    expect(component.vm.showResetButton).toEqual(1)
  })
  it('getAllPickupPoints watcher', () => {
    component.vm.allValueObj = {
      name: 'all',
      code: 'all'
    }
    component.vm.$options.watch.getAllPickupPoints.call(component.vm)
  })
})
