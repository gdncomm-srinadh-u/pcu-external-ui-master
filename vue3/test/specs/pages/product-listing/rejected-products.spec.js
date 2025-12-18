import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import { createTestingPinia } from '@pinia/testing'
import RejectedProducts from '@vue3/pages/product-listing/inactive-product-listing/js/rejected-products.js'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import { setActivePinia, createPinia } from 'pinia'
import { useCommonStore } from '@vue3/store/module/common-store'
import commonAction from '@vue3/utils/common-actions.js'

vi.mock('@vue3/api/product-listing-service', () => ({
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
  getStockCounts: vi.fn(({data, params}, successCB, errorCB) => {
    successCB({
      body: {
        success: true
      }
    })
    errorCB({ body: { errorMessage: 'some error' } })
  })
}))
describe('RejectedProducts', () => {
  let component
  beforeEach(() => {
    setActivePinia(createPinia())
    component = shallowMount(RejectedProducts, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      }
    })
    afterEach(() => {
      component.destroy()
    })
    const commonStore = useCommonStore()
    commonStore.mutateBusinessPartner({'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}]})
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
    expect(productListingStore().getActiveProductList).toEqual({'content': [], 'metadata': {'page': 0, 'size': 50, 'totalItems': 0}})
  })

  it('setDefaultRequestData', () => {
    component.vm.setDefaultRequestData()
    expect(component.vm.requestBody).toEqual({'businessPartnerCode': '', 'categoryCodes': [], 'orderBy': 'updatedDate', 'pickupPointCodes': [], 'searchKey': '', 'sortBy': 'DESC'})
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
    expect(component.vm.requestBody).toEqual({'businessPartnerCode': '', 'categoryCodes': [], 'orderBy': 'updatedDate', "searchKey": "", "sortBy": "DESC", 'pickupPointCodes': ['PP-0001']})
  })

  it('fetchInActiveProducts', () => {
    component.vm.fetchInActiveProducts(0)
    expect(component.vm.params['page']).toEqual(0)
  })

  it('fetchInActiveProductsSuccess', () => {
    component.vm.fetchInActiveProductsSuccess()
  })

  it('getPaginatedData with page > 1', () => {
    component.vm.getPaginatedData(2)
    expect(component.vm.params['page']).toEqual(1)
  })

  it('getPaginatedData with page < 1', () => {
    component.vm.getPaginatedData(0)
    expect(component.vm.params['page']).toEqual(0)
  })

  it('tableActions for sortBy', () => {
    component.vm.tableActions({type: 'sortBy', data: {'itemSku': '12345'}})
    expect(component.vm.selectedItemSku).toEqual([])
  })

  it('tableActions for history', () => {
    component.vm.tableActions({type: 'history', data: {'itemSku': '12345'}})
    expect(component.vm.selectedItemSku).toEqual([])
  })

  it('sortByColumn with same column sort with ASC', () => {
    component.vm.requestBody = {
      'orderBy': 'submitted_date',
      'sortBy': 'ASC'
    }
    component.vm.sortByColumn('submitted_date')
    expect(component.vm.requestBody.sortBy).toEqual('DESC')
  })

  it('sortByColumn with same column sort with DESC', () => {
    component.vm.requestBody = {
      'orderBy': 'submitted_date',
      'sortBy': 'DESC'
    }
    component.vm.sortByColumn('submitted_date')
    expect(component.vm.requestBody.sortBy).toEqual('ASC')
  })

  it('sortByColumn with different sort column', () => {
    component.vm.requestBody = {
      'orderBy': 'submitted_date'
    }
    component.vm.sortByColumn('updated_date')
    expect(component.vm.requestBody.orderBy).toEqual('updated_date')
  })
})
