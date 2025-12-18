import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import { createTestingPinia } from '@pinia/testing'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import ArchiveProducts from '@vue3/pages/product-listing/inactive-product-listing/js/archived-products.js'
import { setActivePinia, createPinia } from 'pinia'
import commonAction from '@vue3/utils/common-actions.js'
setActivePinia(createPinia())

// const commonStore = useCommonStore()
// commonStore.mutateToaster({show: true, type: 'success', text: 'you have succeessfully archived'})
// commonStore.businessPartner = {'businessPartnerCode': 'TOQ-15120', 'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}]}
vitest.mock('@vue3/api/product-listing-service', () => ({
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
  getActiveProductList: vi.fn((data, successCB, errorCB) => {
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
  getStockCounts: vi.fn(({data, params}, successCB, errorCB) => {
    successCB({
      body: {
        success: true
      }
    })
    errorCB({ body: { errorMessage: 'some error' } })
  })
}))
vitest.mock('@vue3/api/external-service.js', () => ({
  getBusinessPartner: vi.fn((success, errorHandler) =>
    success({
      body: {
        'success': true,
        'requestId': 'jasicka.i.kusuma@gdn-commerce.com--5724676969936169875',
        'value': {
          'businessPartnerCode': 'TOQ-15120',
          'businessPartnerType': '1',
          'businessPartnerName': 'Toko Seoul Delay - CM 1',
          'id': '581ae487d912711904dd0b8a'
        }
      }
    })
  )
}))

describe('ArchiveProducts', () => {
  let component
  beforeEach(() => {
    setActivePinia(createPinia())
    component = shallowMount(ArchiveProducts, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      mocks: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      }
    })
    component.vm.selectedSku = ['1234', '1234']
    const commonStore = useCommonStore()
    commonStore.businessPartner = {'businessPartnerCode': 'TOQ-15120', 'pickupPoints': [{'code': 'JKT-12365', 'name': 'Jakarta'}], company: {}}
    // afterEach(() => {
    //   component.destroy()
    // })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  const productList = {
    content: [],
    metadata: {
      page: 0,
      size: 50,
      totalItems: 0
    }
  }
  it('numberOfPages', () => {
    const commonStore = useCommonStore()
    commonStore.businessPartner = {'businessPartnerCode': 'TOQ-15120', 'pickupPoints': [{'code': 'JKT-12365', 'name': 'Jakarta'}], 'company': {}}
    const productListStore = productListingStore()
    productListStore.mutateInactiveProductListing(productList)
    component.vm.productHistory = {
      'content': [],
      'metadata': {
        'page': 0,
        'size': 10,
        'totalItems': 100
      }
    }
    expect(component.vm.numberOfPages).toEqual(0)
    expect(productListingStore().getActiveProductList).toEqual({'content': [], 'metadata': {'page': 0, 'size': 50, 'totalItems': 0}})
  })

  it('setDefaultRequestData', () => {
    const commonStore = useCommonStore()
    commonStore.businessPartner = {'businessPartnerCode': 'TOQ-15120', 'pickupPoints': [{'code': 'JKT-12365', 'name': 'Jakarta'}]}
    component.vm.setDefaultRequestData()
    expect(component.vm.requestBody).toEqual({'archived': true, 'b2bActivated': null, 'b2cActivated': null, 'categoryCodes': [], 'inStock': null, 'keyword': '', 'merchantCode': 'TOQ-15120', 'pickupPointCodes': [], 'productSkus': [], 'promoTypes': [], 'sortField': '', 'sortOrder': 'DESC', 'suspended': null})
  })

  it('setDefaultRequestData else', () => {
    const commonStore = useCommonStore()
    commonStore.userDetails = {pickupPoints: ['PP-0001']}
    commonAction.isPPAccessFeatureAndMultiPickupEnabled = () => {
      return true
    }
    commonAction.isPickupPointThresholdReached = () => {
      return false
    }
    component.vm.setDefaultRequestData()
    expect(component.vm.requestBody).toEqual({'archived': true, 'b2bActivated': null, 'b2cActivated': null, 'categoryCodes': [], 'inStock': null, 'keyword': '', 'merchantCode': 'TOQ-15120', 'pickupPointCodes': ['PP-0001'], 'productSkus': [], 'promoTypes': [], 'sortField': '', 'sortOrder': 'DESC', 'suspended': null})
    commonAction.isPPAccessFeatureAndMultiPickupEnabled = () => {
      return false
    }
  })

  it('tableActions for reActivate', () => {
    const commonStore = useCommonStore()
    commonStore.businessPartner = {'businessPartnerCode': 'TOQ-15120', 'pickupPoints': [{'code': 'JKT-12365', 'name': 'Jakarta'}]}
    const spy = vi.spyOn(component.vm, 'reActiveProduct')
    component.vm.tableActions({type: 'reActivate', data: {'productSku': '12345'}})
    expect(spy).toHaveBeenCalledTimes(1)
  })

  it('tableActions for checkBox', () => {
    component.vm.selectedSku = []
    const productListStore = productListingStore()
    productListStore.mutateProductListing({content: [{productName: 'abc', productSku: '12345'}]})
    component.vm.tableActions({type: 'checkBoxAction', data: {value: true, item: {productSku: '12345'}}})
    expect(component.vm.selectedSku).toEqual(['12345'])
  })

  it('tableActions for checkBox', () => {
    component.vm.selectedSku = ['12345']
    const productListStore = productListingStore()
    productListStore.productList.content = [{productName: 'abc', productSku: '12345'}]
    component.vm.tableActions({type: 'checkBoxAction', data: {value: false, item: {productSku: '12345'}}})
    expect(component.vm.selectedSku).toEqual([])
  })
  it('tableActions for checkBox', () => {
    component.vm.selectedSku = ['12346']
    const productListStore = productListingStore()
    productListStore.productList.content = [{productName: 'abc', productSku: '12345'}]
    component.vm.tableActions({type: 'checkBoxAction', data: {value: false, item: {productSku: '12346'}}})
    expect(component.vm.selectedSku).toEqual([])
  })

  it('tableActions for not presented Action', () => {
    component.vm.selectedSku = []
    component.vm.tableActions({type: 'action', data: {'productSku': '12345'}})
    expect(component.vm.selectedSku).toEqual([])
  })

  it('tableActions for sortBy', () => {
    const spy = vi.spyOn(component.vm, 'sortByColumn')
    component.vm.tableActions({type: 'sortBy', data: {'productSku': '12345'}})
    expect(spy).toHaveBeenCalledTimes(1)
  })

  it('tableActions for history', () => {
    const spy = vi.spyOn(component.vm, 'getProductHistory')
    component.vm.tableActions({type: 'history', data: {'productSku': '12345'}})
    expect(spy).toHaveBeenCalledTimes(1)
  })

  it('filterActions with action search', () => {
    const commonStore = useCommonStore()
    commonStore.businessPartner = {'businessPartnerCode': 'TOQ-15120', 'pickupPoints': [{'code': 'JKT-12365', 'name': 'Jakarta'}]}
    component.vm.filterActions({type: 'search', data: {itemSku: '123456'}})
    // expect(component.vm.requestBody).toEqual({'archived': true, 'b2bActivated': null, 'b2cActivated': null, 'categoryCodes': [], 'inStock': null, 'itemSku': '123456', 'keyword': '', 'merchantCode': 'TOQ-15120', 'pickupPointCodes': [], 'productSkus': [], 'promoTypes': [], 'sortField': '', 'sortOrder': 'DESC', 'suspended': null})
  })

  it('filterActions with action reset', () => {
    component.vm.filterActions({type: 'resetFilter', data: {itemSku: ''}})
    expect(component.vm.requestBody).toEqual({'archived': true, 'b2bActivated': null, 'b2cActivated': null, 'categoryCodes': [], 'inStock': null, 'keyword': '', 'merchantCode': 'TOQ-15120', 'pickupPointCodes': [], 'productSkus': [], 'promoTypes': [], 'sortField': '', 'sortOrder': 'DESC', 'suspended': null})
  })

  it('filterActions with action empty', () => {
    component.vm.filterActions({type: '', data: {itemSku: '123456'}})
    // expect(component.vm.requestBody).toEqual({'archived': true, 'b2bActivated': null, 'b2cActivated': null, 'categoryCodes': [], 'inStock': null, 'keyword': '', 'merchantCode': 'TOQ-15120', 'pickupPointCodes': [], 'productSkus': [], 'promoTypes': [], 'sortField': '', 'sortOrder': 'DESC', 'suspended': null})
  })

  it('fetchInActiveProducts', () => {
    component.vm.fetchArchivedProducts(0)
    expect(component.vm.params['page']).toEqual(0)
  })

  it('fetchActiveProductsSuccess', () => {
    component.vm.fetchActiveProductsSuccess()
  })

  it('getPaginatedData with page > 1', () => {
    component.vm.getPaginatedData(2)
    expect(component.vm.params['page']).toEqual(1)
  })

  it('getPaginatedData with page < 1', () => {
    component.vm.getPaginatedData(0)
    expect(component.vm.params['page']).toEqual(0)
  })

  it('reActiveProduct', () => {
    component.vm.reActiveProduct('12345')
    expect(useCommonStore().showTextLoader).toBe(false)
  })

  it('reActiveProduct for bulk', () => {
    component.vm.reActiveProduct('12345', true)
    expect(useCommonStore().showTextLoader).toBe(false)
  })

  it('reActiveProduct for bulk with selectedSku length > 2', () => {
    component.vm.selectedSku = ['1234', '12345']
    component.vm.reActiveProduct('12345', true)
    expect(useCommonStore().showTextLoader).toBe(false)
  })

  it('sortByColumn', () => {
    component.vm.sortField = ''
    component.vm.requestBody.sortOrder = 'DESC'
    component.vm.sortByColumn('normalPrice')
    expect(component.vm.requestBody.sortField).toEqual('normalPrice')
  })
  it('sortByColumn', () => {
    component.vm.requestBody.sortField = 'normalPrice'
    component.vm.requestBody.sortOrder = 'ASC'
    component.vm.sortByColumn('normalPrice')
    expect(component.vm.requestBody.sortField).toEqual('normalPrice')
  })
  it('sortByColumn', () => {
    component.vm.requestBody.sortField = 'normalPrice'
    component.vm.sortReq['normalPrice'] = 'ASC'
    component.vm.sortByColumn('normalPrice')
    expect(component.vm.requestBody.sortField).toEqual('normalPrice')
  })

  it('getProductHistory', () => {
    let productData = {
      'productName': 'apple',
      'productSKu': '123'
    }
    component.vm.openProductHistory = true
    component.vm.getProductHistory(productData)
    expect(component.vm.openProductHistory).toEqual(true)
  })
  it('closeHistoryPopUp', () => {
    component.vm.closeHistoryPopUp()
    expect(component.vm.openProductHistory).toEqual(false)
  })

  it('pageActions for reActivate', () => {
    component.vm.pageActions('reActivate')
  })

  it('pageActions for others', () => {
    component.vm.pageActions('others')
  })

  it('callOnReActivateBulkSuccess', () => {
    component.vm.selectedSku = ['1234']
    component.vm.callOnReActivateBulkSuccess()
    expect(component.vm.selectedSku.length).toBeLessThanOrEqual(1)
  })
  it('getBoxShadowClassName for warehouse user and list is present', () => {
    const productListStore = productListingStore()
    productListStore.productList.content = ['abc']
    const commonStore =  useCommonStore()
    commonStore.businessPartner = {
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
        'businessPartnerCode': 'TOQ-15120',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL'
      }
    }
    expect(component.vm.getBoxShadowClassName()).toEqual('columns9__inactive_box_shadow')
  })
  it('getBoxShadowClassName without warehouse stock and without length', () => {
    const productListStore = productListingStore()
    productListStore.productList.content = []
    const commonStore = useCommonStore()
    commonStore.businessPartner = {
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
        'businessPartnerCode': 'TOQ-15120',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'SL'
      }
    }
    expect(component.vm.getBoxShadowClassName()).toEqual('noresultinactive__box_shadow')
  })
  it('getBoxShadowClassName without warehouse stock and with length', () => {
    const productListStore = productListingStore()
    productListStore.productList.content = ['abd']
    const commonStore =  useCommonStore()
    commonStore.businessPartner = {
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
        'businessPartnerCode': 'TOQ-15120',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'SL'
      }
    }
    expect(component.vm.getBoxShadowClassName()).toEqual('inactive__box_shadow')
  })
  it('updateHeaderAndBoxShadowTop with true', () => {
    component.vm.updateHeaderAndBoxShadowTop(true)
    expect(component.vm.isUpdateElementsHeight).toEqual(1)
  })
  it('updateHeaderAndBoxShadowTop with false', () => {
    component.vm.updateHeaderAndBoxShadowTop(false)
    expect(component.vm.isUpdateElementsHeight).toEqual(0)
  })
  it('getTableClass for edit and cnc user with product score switch on', () => {
    const commonStore = useCommonStore()
    commonStore.session = {modes: ['INTERNAL', 'STORE']}
    commonStore.businessPartner = {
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
        'businessPartnerCode': 'TOQ-15120',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': true
      }
    }
    commonStore.featureSwitchData = {'unifiedBulkUploadSwitch': true}
    expect(component.vm.getTableClass('inactive-archive-product', true)).toEqual('inactive-archive-product-with-score')
  })
  it('showToaster', () => {
    vi.useFakeTimers()
    setTimeout(() => {
      component.vm.showToaster({type: 'success', text: 'success'})
    }, 4000)
    vi.runAllTimers()
  })
})
