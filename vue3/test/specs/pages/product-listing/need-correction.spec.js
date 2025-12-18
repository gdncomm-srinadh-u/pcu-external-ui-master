import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import needCorrection from '@vue3/pages/product-listing/inprocess-product-listing/js/need-correction.js'
import i18n from '@vue3/i18n'
import { setActivePinia, createPinia } from 'pinia'
setActivePinia(createPinia())
global.window.dataLayer = []

vi.mock('@vue3/api/product-listing-service', () => {
  return {
    default: {
      deleteInprocessData: vi.fn((requestBody, successCB, errorCB) => {
        successCB({
          body: {
            value: {postLiveProductCount: 0, needRevisionDeletionStatus: {}}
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
      checkAppealEligiblility: vi.fn((params, successCB, errorCB) => {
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
    }
  }
})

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
commonStore.mutateUserDetails(userData)

describe('needCorrection', () => {
  let component
  beforeEach(() => {
    component = shallowMount(needCorrection, {
      mocks: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        },
        $router: {
          resolve: function () {
            return {href: 'active'}
          }
        }
      },
      i18n
    })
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
    component.vm.tableActions({
      type: 'checkBoxAction',
      data: {
        value: true,
        item: {
          'productLevel1Id': 'asdfh23-234-3242-342-234234'
        }
      }
    })
    expect(component.vm.selectedItems).toEqual(['asdfh23-234-3242-342-234234'])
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
    component.vm.tableActions({
      type: 'checkBoxAction',
      data: {
        value: false,
        item: {
          'productLevel1Id': 'asdfh23-234-3242-342-234234'
        }
      }
    })
    expect(component.vm.selectedItems).toEqual([])
  })

  it('tableActions for not presented Action', () => {
    const commonStore = useCommonStore()
    commonStore.mutateUserDetails({
      mode: {
        code: 'TOQ-15120'
      },
      customFields: {commissionType: 'TD'}
    })
    component.vm.tableActions({
      type: 'action',
      item: {
        'id': 'asdfh23-234-3242-342-234234'
      }
    })
    expect(component.vm.selectedItems).toEqual([])
  })
  it('tableActions for not presented Action', () => {
    const commonStore = useCommonStore()
    commonStore.mutateUserDetails({
      mode: {
        code: 'TOQ-15120'
      },
      customFields: {commissionType: 'CC'}
    })
    component.vm.tableActions({
      type: 'correction',
      data: {
        'id': 'asdfh23-234-3242-342-234234',
        reason: 'asdfasdf'
      }
    })
    expect(component.vm.selectedItems).toEqual([])
  })

  it('tableActions for sortBy', () => {
    component.vm.tableActions({
      type: 'sortBy',
      data: {
        'id': '12345'
      }
    })
    expect(component.vm.selectedItems).toEqual([])
  })
  it('tableActions for appeal', () => {
    component.vm.tableActions({
      type: 'appeal',
      data: {
        'id': '12345'
      }
    })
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

  it('tableActions for delete', () => {
    component.vm.tableActions({type: 'delete', data: {'productLevel1Id': '12345', 'itemName': 'abc'}})
    expect(component.vm.selectedItems).toEqual(['12345'])
  })

  it('filterActions with action search', () => {
    component.vm.filterActions({
      type: 'search',
      data: {
        id: '123456'
      }
    })
    expect(component.vm.requestBody).toEqual({'categoryCodes': [], 'criteria': 'NEED_CORRECTION', 'id': '123456', 'orderBy': 'submittedDate', 'searchKey': undefined, 'sortBy': 'DESC'})
  })

  it('filterActions with action reset', () => {
    component.vm.filterActions({
      type: 'resetFilter',
      data: {}
    })
    expect(component.vm.requestBody).toEqual({
      'categoryCodes': [],
      'criteria': 'NEED_CORRECTION',
      'orderBy': 'submittedDate',
      'searchKey': '',
      'sortBy': 'DESC'
    })
  })

  it('filterActions with action empty', () => {
    component.vm.filterActions({
      type: '',
      data: {
        id: '123456'
      }
    })
    expect(component.vm.requestBody).toEqual({
      'categoryCodes': [],
      'criteria': 'NEED_CORRECTION',
      'orderBy': 'submittedDate',
      'searchKey': '',
      'sortBy': 'DESC'
    })
  })

  it('numberOfPages', () => {
    const productListStore = productListingStore()
    productListStore.mutateInProcessProductListing({
      content: [],
      metadata: {
        page: 0,
        size: 50,
        totalItems: 0
      }
    })
    component.vm.productHistory = {
      'content': [],
      'metadata': {
        'page': 0,
        'size': 10,
        'totalItems': 100
      }
    }
    expect(component.vm.numberOfPages).toEqual(0)
    expect(productListingStore().getInprocessProductList).toEqual({
      'content': [],
      'metadata': {
        'page': 0,
        'size': 50,
        'totalItems': 0
      }
    })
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
      'orderBy': 'submittedDate'
    }
    component.vm.sortByColumn('submittedDate')
    expect(component.vm.requestBody.orderBy).toEqual('submittedDate')
  })

  it('needCorrection', () => {
    let data = {
      reason: 'wrong cat'
    }
    const commonStore = useCommonStore()
    commonStore.mutateUserDetails({
      mode: {
        code: 'TOQ-15120'
      },
      customFields: {commissionType: 'TD'}
    })
    commonStore.featureSwitchData = {
      'appealProductEnable': true
    }
    component.vm.needCorrection(data)
    expect(useCommonStore().getUserDetails.mode.code).toEqual('TOQ-15120')
  })

  it('needCorrection', () => {
    let data = {
      reason: 'Wrong Category'
    }
    const commonStore = useCommonStore()
    commonStore.mutateUserDetails({
      mode: {
        code: 'TOQ-15120'
      },
      customFields: {commissionType: 'CC'}
    })
    commonStore.featureSwitchData = {
      'appealProductEnable': true
    }
    component.vm.needCorrection(data)
    expect(useCommonStore().getUserDetails.mode.code).toEqual('TOQ-15120')
  })

  it('needCorrection - bundle product', () => {
    let data = {
      reason: 'Wrong Category',
      bundleProduct: true
    }
    const commonStore = useCommonStore()
    commonStore.mutateUserDetails({
      mode: {
        code: 'TOQ-15120'
      },
      customFields: {commissionType: 'CC'}
    })
    commonStore.featureSwitchData = {
      'appealProductEnable': true
    }
    component.vm.needCorrection(data)
    expect(useCommonStore().getUserDetails.mode.code).toEqual('TOQ-15120')
  })

  it('pageActions 1', () => {
    component.vm.pageActions('delete')
  })

  it('pageActions 2', () => {
    component.vm.pageActions('deletesss')
  })

  it('pageActions 3', () => {
    component.vm.pageActions({type: 'cancel'})
    expect(component.vm.openDialog).toBeFalsy()
  })

  it('pageActions 4', () => {
    component.vm.pageActions({type: 'confirm', data: 'delete'})
    expect(component.vm.openDialog).toBeFalsy()
  })

  it('deleteInProcessDataSuccess', () => {
    vi.useFakeTimers()
    const response = {
      body: {
        value: {
          postLiveProductCount: 0,
          "needRevisionDeletionStatus": {}
        }
      }
    }
    component.vm.selectedItems = ['122', '123']
    expect(component.vm.deleteInProcessDataSuccess(response)).toBeUndefined()
    vi.runAllTimers()
  })
  it('deleteInProcessDataSuccess', () => {
    component.vm.selectedItems = ['122', '123']
    const response = {
      body: {
        value: {
          postLiveProductCount: 2,
          "needRevisionDeletionStatus": {
            "MTA-1234": {
              partOfCampaign: false,
              activeOrderHistory: true
            }
          }
        }
      }
    }
    expect(component.vm.deleteInProcessDataSuccess(response)).toBeUndefined()
  })

  it('deleteInProcessDataSuccess', () => {
    component.vm.selectedItems = []
    const response = {
      body: {
        value: {
          postLiveProductCount: 0,
          "needRevisionDeletionStatus": {}
        }
      }
    }
    expect(component.vm.deleteInProcessDataSuccess(response)).toBeUndefined()
  })
  it('deleteInProcessDataSuccess', () => {
    vi.useFakeTimers()
    const response = {
      body: {
        value: {
          postLiveProductCount: 1,
          "needRevisionDeletionStatus": {
            "MTA-1234": {
              partOfCampaign: false,
              activeOrderHistory: true
            }
          }
        }
      }
    }
    component.vm.selectedItems = ['122', '123']
    expect(component.vm.deleteInProcessDataSuccess(response)).toBeUndefined()
    vi.runAllTimers()
  })
  it('deleteInProcessDataSuccess partOfCampaign', () => {
    vi.useFakeTimers()
    const response = {
      body: {
        value: {
          postLiveProductCount: 1,
          "needRevisionDeletionStatus": {
            "MTA-1234": {
              partOfCampaign: true,
              activeOrderHistory: true
            }
          }
        }
      }
    }
    component.vm.selectedItems = ['122', '123']
    expect(component.vm.deleteInProcessDataSuccess(response)).toBeUndefined()
    vi.runAllTimers()
  })
  it('deleteInProcessDataSuccess needRevisionDeletionStatus notFound', () => {
    vi.useFakeTimers()
    const response = {
      body: {
        value: {
          postLiveProductCount: 1
          }
        }
      }
    component.vm.selectedItems = ['122', '123']
    expect(component.vm.deleteInProcessDataSuccess(response)).toBeUndefined()
    vi.runAllTimers()
  })

  it('deleteInProcessDataSuccess', () => {
    component.vm.selectedItems = ['122', '123']
    const response = {
      body: {
        value: {
          postLiveProductCount: 2,
          "needRevisionDeletionStatus": {
            "MTA-1234": {
              partOfCampaign: false,
              activeOrderHistory: true
            }
          }
        }
      }
    }
    expect(component.vm.deleteInProcessDataSuccess(response)).toBeUndefined()
  })
  it('deleteInProcessDataSuccess', () => {
    component.vm.selectedItems = []
    const response = {
      body: {
        value: {
          postLiveProductCount: 2,
          "needRevisionDeletionStatus": {
            "MTA-1234": {
              partOfCampaign: false,
              activeOrderHistory: true
            }
          }
        }
      }
    }
    expect(component.vm.deleteInProcessDataSuccess(response)).toBeUndefined()
  })
  it('deleteInProcessDataSuccess', () => {
    component.vm.selectedItems = []
    const response = {
      body: {
        value: {}
      }
    }
    expect(component.vm.deleteInProcessDataSuccess(response)).toBeUndefined()
  })

  it('updateHeaderAndBoxShadowTop with true', () => {
    component.vm.updateHeaderAndBoxShadowTop(true)
    expect(component.vm.isUpdateElementsHeight).toEqual(1)
  })
  it('updateHeaderAndBoxShadowTop with false', () => {
    component.vm.updateHeaderAndBoxShadowTop(false)
    expect(component.vm.isUpdateElementsHeight).toEqual(0)
  })
  it('getTableClassName for cm merchant', () => {
    const commonStore = useCommonStore()
    commonStore.mutateUserDetails({
      mode: {
        code: 'TOQ-15120'
      },
      customFields: {commissionType: 'CM'}
    })
    expect(component.vm.getTableClassName).toBe('inprocess-need-correction-product')
  })

  it('fetchInProcessProductsSuccess', () => {
    component.vm.fetchInProcessProductsSuccess()
  })

  it('getTableClassName for non cm merchant', () => {
    const commonStore = useCommonStore()
    commonStore.mutateUserDetails({
      mode: {
        code: 'TOQ-15120'
      },
      customFields: {commissionType: 'CC'}
    })
    expect(component.vm.getTableClassName).toBe('inprocess-need-correction-product-non-cm')
  })
  it('getReasonNotes', () => {
    expect(component.vm.getReasonNotes('abc-def', 'abc')).toBeTruthy()
  })

  it('checkAppealEligiblilitySuccess', () => {
    expect(component.vm.checkAppealEligiblilitySuccess({eligible: true})).toBeUndefined()
  })

  it('checkAppealEligiblilitySuccess', () => {
    expect(component.vm.checkAppealEligiblilitySuccess({eligible: false})).toBeUndefined()
  })
})
