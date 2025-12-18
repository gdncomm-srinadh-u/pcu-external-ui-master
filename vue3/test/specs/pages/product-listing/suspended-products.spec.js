import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import SuspendedProducts from '@vue3/pages/product-listing/inactive-product-listing/js/suspended-products.js'
import commonAction from '@vue3/utils/common-actions.js'

vi.mock('@vue3/api/product-listing-service', () => ({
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
vi.mock('@vue3/api/external-service.js', () => ({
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
describe('SuspendedProducts', () => {
  let component
  beforeEach(() => {
    setActivePinia(createPinia())
    component = shallowMount(SuspendedProducts, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      mocks: {
        $toast: {
          open: vi.fn()
        }
      }
    })
    afterEach(() => {
      component.destroy()
    })
    const commonStore = useCommonStore()
    commonStore.businessPartner = {'businessPartnerCode': 'TOQ-15120', 'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}]}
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
  })

  it('setDefaultRequestData', () => {
    component.vm.setDefaultRequestData()
    expect(component.vm.requestBody).toEqual({'archived': null, 'b2bActivated': null, 'b2cActivated': null, 'categoryCodes': [], 'inStock': null, 'keyword': '', 'merchantCode': 'TOQ-15120', 'pickupPointCodes': [], 'productSkus': [], 'promoTypes': [], 'sortField': 'updatedDate', 'sortOrder': 'DESC', 'suspended': true})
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
    expect(component.vm.requestBody).toEqual({'archived': null, 'b2bActivated': null, 'b2cActivated': null, 'categoryCodes': [], 'inStock': null, 'keyword': '', 'merchantCode': 'TOQ-15120', 'pickupPointCodes': ['PP-0001'], 'productSkus': [], 'promoTypes': [], 'sortField': 'updatedDate', 'sortOrder': 'DESC', 'suspended': true})
    commonAction.isPPAccessFeatureAndMultiPickupEnabled = () => {
      return false
    }
  })

  it('tableActions for history', () => {
    component.vm.tableActions({'history': {'itemSku': '12345'}})
    expect(component.vm.selectedItemSku).toEqual([])
  })

  it('tableActions for not history', () => {
    component.vm.tableActions({'reActivate': {'itemSku': '12345'}})
    expect(component.vm.selectedItemSku).toEqual([])
  })

  it('filterActions with action search', () => {
    component.vm.requestBody.merchantCode = 'TOQ-15120'
    component.vm.filterActions({type: 'search', data: {itemSku: '123456'}})
    expect(component.vm.requestBody).toEqual({'archived': null, 'b2bActivated': null, 'b2cActivated': null, 'categoryCodes': [], 'inStock': null, 'itemSku': '123456', 'keyword': '', 'merchantCode': 'TOQ-15120', 'pickupPointCodes': [], 'productSkus': [], 'promoTypes': [], 'sortField': 'updatedDate', 'sortOrder': 'DESC', 'suspended': true})
  })

  it('filterActions with action reset', () => {
    component.vm.filterActions({type: 'resetFilter', data: {itemSku: ''}})
    expect(component.vm.requestBody).toEqual({'archived': null, 'b2bActivated': null, 'b2cActivated': null, 'categoryCodes': [], 'inStock': null, 'keyword': '', 'merchantCode': 'TOQ-15120', 'pickupPointCodes': [], 'productSkus': [], 'promoTypes': [], 'sortField': 'updatedDate', 'sortOrder': 'DESC', 'suspended': true})
  })

  it('filterActions with action empty', () => {
    component.vm.requestBody.merchantCode = 'TOQ-15120'
    component.vm.filterActions({type: '', data: {itemSku: '123456'}})
    expect(component.vm.requestBody).toEqual({'archived': null, 'b2bActivated': null, 'b2cActivated': null, 'categoryCodes': [], 'inStock': null, 'keyword': '', 'merchantCode': 'TOQ-15120', 'pickupPointCodes': [], 'productSkus': [], 'promoTypes': [], 'sortField': 'updatedDate', 'sortOrder': 'DESC', 'suspended': true})
  })

  it('fetchInActiveProducts', () => {
    component.vm.fetchSuspendedProducts(0)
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

  it('sortByColumn with same column sort with ASC', () => {
    component.vm.requestBody = {
      'sortField': 'updatedDate',
      'sortOrder': 'ASC'
    }
    component.vm.sortByColumn('updatedDate')
    expect(component.vm.requestBody.sortOrder).toEqual('DESC')
  })

  it('sortByColumn with same column sort with DESC', () => {
    component.vm.requestBody = {
      'sortField': 'updatedDate',
      'sortOrder': 'DESC'
    }
    component.vm.sortByColumn('updatedDate')
    expect(component.vm.requestBody.sortOrder).toEqual('ASC')
  })

  it('sortByColumn with different sort column', () => {
    component.vm.requestBody = {
      'sortField': 'updatedDate'
    }
    component.vm.sortByColumn('updatedDate')
    expect(component.vm.requestBody.sortField).toEqual('updatedDate')
  })

  it('tableActions for not presented Action', () => {
    component.vm.tableActions({type: 'action', data: {'itemSku': '12345'}})
    expect(component.vm.selectedItemSku).toEqual([])
  })

  it('tableActions for sortBy', () => {
    component.vm.tableActions({type: 'sortBy', data: {'itemSku': '12345'}})
    expect(component.vm.selectedItemSku).toEqual([])
  })

  it('tableActions for history', () => {
    component.vm.tableActions({type: 'history', data: {'itemSku': '12345'}})
    expect(component.vm.selectedItemSku).toEqual([])
  })
  it('closeHistoryPopUp', () => {
    component.vm.closeHistoryPopUp()
    expect(component.vm.openProductHistory).toEqual(false)
  })
  it('updateHeaderAndBoxShadowTop with true', () => {
    component.vm.updateHeaderAndBoxShadowTop(true)
    expect(component.vm.isUpdateElementsHeight).toEqual(1)
  })
  it('updateHeaderAndBoxShadowTop with false', () => {
    component.vm.updateHeaderAndBoxShadowTop(false)
    expect(component.vm.isUpdateElementsHeight).toEqual(0)
  })
})
