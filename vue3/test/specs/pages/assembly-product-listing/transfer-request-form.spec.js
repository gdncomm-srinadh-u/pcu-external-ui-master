import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import {useCommonStore} from '@vue3/store/module/common-store'
import TransferRequestForm from '@vue3/pages/assembly-product-listing/js/transfer-request-form.js'
import i18n from '@vue3/i18n'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'

vi.mock('@vue3/api/product-listing-service', () => ({
  checkBulkProcessInQueue: vi.fn((params, successCB, errorCB) => {
    successCB({body: {
      'success': true,
      'value': {
        'bulkUpdateStatusFlag': false,
        'pendingRequestsCount': 1
      }
    }})
    successCB({body: {
      'success': true,
      'value': {
        'bulkUpdateStatusFlag': true,
        'pendingRequestsCount': 1
      }
    }})
    errorCB({
      body: {
        'success': false,
        'errorMessage': 'something went wrong'
      }
    })
  })
}))  
describe('TransferRequestForm', () => {
  let component
  beforeEach(() => {
    setActivePinia(createPinia())
    component = shallowMount(TransferRequestForm, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      mocks: {
        $router: [],
        $route: {name: ''},
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('toggleTransferRequestPopup', () => {
    let data = {
      selectedProduct: ''
    }
    component.vm.isOpenTransferRequestPopup = false
    component.vm.toggleTransferRequestPopup(data)
    expect(component.vm.isOpenTransferRequestPopup).toBeTruthy()
  })
  it('toggleTransferRequestPopup without selectedProduct', () => {
    component.vm.isOpenTransferRequestPopup = false
    component.vm.toggleTransferRequestPopup()
    expect(component.vm.isOpenTransferRequestPopup).toBeTruthy()
  })
  it('callOnClick submit with transferred stock > max stock', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.selectedWarehouseCode = 'abc'
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {maxStockLimit: 100}
    component.vm.transferredStock = 10000
    component.vm.callOnClick('submit')
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })
  it('callOnClick submit else case', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.selectedWarehouseCode = 'abc'
    component.vm.transferredStock = 45
    component.vm.callOnClick('submit')
    expect(component.vm.isDialogBoxOpen).toBeTruthy()
  })
  it('callOnClick submit if case', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.selectedWarehouseCode = ''
    component.vm.transferredStock = 0
    component.vm.callOnClick('submit')
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })
  it('updateTransferredStock', () => {
    component.vm.callOnClick('cancel')
    expect(component.vm.updateTransferredStock()).toBeUndefined()
  })
  it('updateSelectedWarehouseCode', () => {
    expect(component.vm.updateSelectedWarehouseCode()).toBeUndefined()
  })
  it('closeDialogBox', () => {
    component.vm.selectedProducts = {
      selectedProductAtStep1: {
        productSku: '123',
        item: {
          itemName: 'abc',
          itemSku: '1234',
          itemCode: 'MTA-123'
        }
      },
      selectedProductAtStep2: {
        productSku: '1234',
        item: {
          itemName: 'abcd',
          itemSku: '123456',
          itemCode: 'MTA-1234'
        }
      }
    }
    component.vm.closeDialogBox({type: 'confirm'})
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })
  it('closeDialogBox', () => {
    component.vm.closeDialogBox({type: 'cancel'})
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })
  it('createTransferRequestSuccess', () => {
    component = shallowMount(TransferRequestForm, {
      mocks: {
        $router: [],
        $route: {name: 'transferRequestListing'},
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      i18n
    })
    expect(component.vm.createTransferRequestSuccess()).toBeUndefined()
  })
  it('checkBulkProcessInQueue', () => {
    expect(component.vm.checkBulkProcessInQueue()).toBeUndefined()
  })

  it('checkBulkProcessInQueueSuccess', () => {
    component.vm.isOpenMassUploadPopup = true
    component.vm.checkBulkProcessInQueueSuccess({value: {
      bulkUpdateStatusFlag: true
    }})
    expect(component.vm.isOpenMassUploadPopup).toBeFalsy()
  })
  it('checkBulkProcessInQueueSuccess', () => {
    component.vm.isOpenMassUploadPopup = true
    component.vm.checkBulkProcessInQueueSuccess({value: {
      bulkUpdateStatusFlag: false
    }})
    expect(component.vm.isOpenMassUploadPopup).toBeTruthy()
  })
})
  