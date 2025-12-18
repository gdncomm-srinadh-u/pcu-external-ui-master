import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import waitingForApproval from '@vue3/pages/product-listing/inprocess-product-listing/js/waiting-for-approval.js'
import i18n from '@vue3/i18n'
global.window.dataLayer = []
setActivePinia(createPinia())

vi.mock('@vue3/api/product-listing-service', () => ({
  deleteInprocessData: vi.fn((requestBody, successCB, errorCB) => {
    successCB({
      body: {
        value: {postLiveProductCount: 0}
      }
    })
    errorCB({ body: { errorMessage: 'some error' } })
  }),
  getStockCounts: vi.fn((filter, successCB, errorCB) => {
    successCB({
      body: {
        value: {}
      }
    })
    errorCB({ body: { errorMessage: 'some error' } })
  }),
  getInProcessProductList: vi.fn(({requestBody, params}, successCB, errorCB) => {
    successCB({
      body: {
        content: []
      }
    })
    errorCB({ body: { errorMessage: 'some error' } })
  }),
  checkAppealEligiblility: vi.fn((businessPartnerCode, successCB, errorCB) => {
    successCB({
      body: {
        'requestId': '1',
        'success': true,
        'value': {
          'id': null,
          'storeId': null,
          'createdDate': null,
          'createdBy': null,
          'updatedDate': null,
          'updatedBy': null,
          'version': null,
          'eligible': true,
          'thresholdCount': 10000,
          'presentCount': 40
        }
      }
    })
    errorCB({ body: { errorMessage: 'some error' } })
  })
}))

const userData = {
  'username': 'dinesh.jain@gdn-commerce.com',
  'name': 'Dinesh Jain',
  'customFields': {'commissionType': 'CM'},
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
const commonStore = useCommonStore()
commonStore.userDetails = userData
const featureData = {appealProductEnable: true}
commonStore.featureSwitchData = featureData
describe('waitingForApproval', () => {
  let component
  beforeEach(() => {
    setActivePinia(createPinia())
    component = shallowMount(waitingForApproval, {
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
      },
      i18n
    })
    component.vm.$eventManager = {
      emit: vi.fn()
    }
    const commonStore = useCommonStore()
    commonStore.userDetails = userData
    useCommonStore().featureSwitchData = featureData
    afterEach(() => {
      component.destroy()
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('tableActions for checkBox', () => {
    const productList = {
      content: [{id: 'asdfh23-234-3242-342-234234', itemName: 'apple'}],
      metadata: {
        page: 0,
        size: 50,
        totalItems: 0
      }
    }
    productListingStore().mutateInProcessProductListing(productList)
    component.vm.tableActions({type: 'checkBoxAction', data: {value: false, item: {'id': 'asdfh23-234-3242-342-234234'}}})
    expect(component.vm.selectedItems).toEqual([])
  })

  it('tableActions for checkBox', () => {
    const productList = {
      content: [{id: 'asdfh23-234-3242-342-234234', itemName: 'apple'}],
      metadata: {
        page: 0,
        size: 50,
        totalItems: 0
      }
    }
    productListingStore().mutateInProcessProductListing(productList)
    component.vm.selectedItems[0] = 'asdfh23-234-3242-342-234234'
    component.vm.tableActions({type: 'checkBoxAction', data: {value: false, item: {'id': 'asdfh23-234-3242-342-234234'}}})
    expect(component.vm.selectedItems).toEqual([])
  })

  it('tableActions for checkBox', () => {
    const productList = {
      content: [{id: 'asdfh23-234-3242-342-234234', itemName: 'apple'}],
      metadata: {
        page: 0,
        size: 50,
        totalItems: 0
      }
    }
    productListingStore().mutateInProcessProductListing(productList)
    component.vm.selectedItems[0] = 'asdfh23-234-3242-342-234234'
    component.vm.tableActions({type: 'checkBoxAction', data: {value: true, item: {'id': 'asdfh23-234-3242-342-234234', 'productLevel1Id': 'asdfh23-234-3242-342-234234'}}})
    expect(component.vm.selectedItems).toEqual(['asdfh23-234-3242-342-234234', 'asdfh23-234-3242-342-234234'])
  })

  it('tableActions for not presented Action', () => {
    component.vm.tableActions({type: 'action', data: {'id': '12345'}})
    expect(component.vm.selectedItems).toEqual([])
  })

  it('tableActions for sortBy', () => {
    component.vm.tableActions({type: 'sortBy', data: {'id': '12345'}})
    expect(component.vm.selectedItems).toEqual([])
  })

  it('tableActions for delete', () => {
    component.vm.tableActions({type: 'delete', data: {'productLevel1Id': '12345', 'itemName': 'abc'}})
    expect(component.vm.selectedItems).toEqual(['12345'])
  })
  it('tableActions for appeal', () => {
    component.vm.tableActions({type: 'appeal', data: {'id': '12345'}})
    component.vm.openAppealPopup = true
    expect(component.vm.selectedItems).toEqual([])
  })

  it('closeAppealPopup', () => {
    component.vm.openAppealPopup = true
    const isAppealSuccess = true
    expect(component.vm.closeAppealPopup(isAppealSuccess)).toBeUndefined()
  })

  it('closeAppealPopup', () => {
    component.vm.openAppealPopup = true
    const isAppealSuccess = false
    expect(component.vm.closeAppealPopup(isAppealSuccess)).toBeUndefined()
  })

  it('filterActions with action search', () => {
    component.vm.filterActions({type: 'search', data: {id: '123456'}})
    expect(component.vm.requestBody).toEqual({'categoryCodes': [], 'criteria': 'IN_PROGRESS', 'id': '123456', 'orderBy': 'submittedDate', 'searchKey': undefined, 'sortBy': 'DESC'})
  })

  it('filterActions with action reset', () => {
    component.vm.filterActions({type: 'resetFilter', data: {}})
    expect(component.vm.requestBody).toEqual({'categoryCodes': [], 'criteria': 'IN_PROGRESS', 'orderBy': 'submittedDate', 'searchKey': '', 'sortBy': 'DESC'})
  })

  it('filterActions with action empty', () => {
    component.vm.filterActions({type: '', data: {id: '123456'}})
    expect(component.vm.requestBody).toEqual({'categoryCodes': [], 'criteria': 'IN_PROGRESS', 'orderBy': 'submittedDate', 'searchKey': '', 'sortBy': 'DESC'})
  })

  it('numberOfPages', () => {
    const productList = {
      content: [],
      metadata: {
        page: 0,
        size: 50,
        totalItems: 0
      }
    }
    productListingStore().mutateInProcessProductListing(productList)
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
    component.vm.sortByColumn('activation_date')
    expect(component.vm.requestBody.orderBy).toEqual('activation_date')
  })

  it('pageActions', () => {
    component.vm.pageActions('delete')
  })

  it('pageActions', () => {
    component.vm.pageActions('deletesss')
  })

  it('pageActions', () => {
    component.vm.pageActions({type: 'cancel'})
    expect(component.vm.openDialog).toBeFalsy()
  })

  it('pageActions', () => {
    component.vm.pageActions({type: 'confirm', data: 'delete'})
    expect(component.vm.openDialog).toBeFalsy()
  })

  it('deleteInProcessDataSuccess', () => {
    vi.useFakeTimers()
    component.vm.selectedItems = ['122', '123']
    const response = {body: {value: {postLiveProductCount: 0}}}
    component.vm.deleteInProcessDataSuccess(response)
    vi.runAllTimers()
    expect(component.vm.openDialog).toBeFalsy()
  })

  it('deleteInProcessDataSuccess', () => {
    vi.useFakeTimers()
    component.vm.selectedItems = ['122', '123']
    const response = {body: {value: {postLiveProductCount: 2}}}
    component.vm.deleteInProcessDataSuccess(response)
    vi.runAllTimers()
    expect(component.vm.openDialog).toBeTruthy()
  })

  it('deleteInProcessDataSuccess', () => {
    component.vm.selectedItems = ['122', '123']
    const response = {body: {value: {postLiveProductCount: 1}}}
    component.vm.deleteInProcessDataSuccess(response)
    expect(component.vm.openDialog).toBeTruthy()
  })

  it('deleteInProcessDataSuccess', () => {
    component.vm.selectedItems = ['122', '123']
    const response = {body: {value: {postLiveProductCount: 5}}}
    component.vm.deleteInProcessDataSuccess(response)
    expect(component.vm.openDialog).toBeTruthy()
  })

  it('deleteInProcessDataSuccess', () => {
    component.vm.selectedItems = []
    const response = {body: {value: {postLiveProductCount: 0}}}
    component.vm.deleteInProcessDataSuccess(response)
    expect(component.vm.openDialog).toBeFalsy()
  })

  it('refreshPage', () => {
    component.vm.refreshPage()
    expect(component.vm.openDialog).toBeFalsy()
  })
  it('getTableClassName for cm merchant', () => {
    const userData = null
    const commonStore = useCommonStore()
    commonStore.userDetails = userData
    expect(component.vm.getTableClassName).toBe('inprocess-waiting-for-approval-product-non-cm')
  })
  it('getTableClassName for cm merchant', () => {
    const userData = {
      mode: {
        code: 'TOQ-15120'
      },
      customFields: {commissionType: 'CM'}
    }
    const commonStore = useCommonStore()
    commonStore.userDetails = userData
    expect(component.vm.getTableClassName).toBe('inprocess-waiting-for-approval-product')
  })
  it('getTableClassName for non cm merchant', () => {
    const usersDetails = {
      mode: {
        code: 'TOQ-15120'
      },
      customFields: {commissionType: 'CC'}
    }
    const commonStore = useCommonStore()
    commonStore.userDetails = usersDetails
    expect(component.vm.getTableClassName).toBe('inprocess-waiting-for-approval-product-non-cm')
  })

  it('fetchInProcessProductsSuccess', () => {
    component.vm.fetchInProcessProductsSuccess()
  })

  it('updateHeaderAndBoxShadowTop with true', () => {
    component.vm.updateHeaderAndBoxShadowTop(true)
    expect(component.vm.isUpdateElementsHeight).toEqual(1)
  })
  it('updateHeaderAndBoxShadowTop with false', () => {
    component.vm.updateHeaderAndBoxShadowTop(false)
    expect(component.vm.isUpdateElementsHeight).toEqual(0)
  })
  it('emit eventManager to trigger SFS for edit', () => {
    component.vm._props.triggerSFS = true
    component.vm.$eventManager = {
      emit: vi.fn()
    }
    component.vm.$options.created.forEach(hook => {
      hook.call(component.vm)
    })
    expect(component.vm.triggerSFS).toBeTruthy()
  })
  it('emit eventManager to trigger SFS for create', () => {
    component.vm._props.triggerSFS = true
    component.vm._props.isFromCreate = true
    component.vm.$eventManager = {
      emit: vi.fn()
    }
    component.vm.$options.created.forEach(hook => {
      hook.call(component.vm)
    })
    expect(component.vm.triggerSFS).toBeTruthy()
  })

  it('checkAppealEligiblilitySuccess', () => {
    expect(component.vm.checkAppealEligiblilitySuccess({eligible: true})).toBeUndefined()
  })

  it('checkAppealEligiblilitySuccess', () => {
    expect(component.vm.checkAppealEligiblilitySuccess({eligible: false})).toBeUndefined()
  })
})
