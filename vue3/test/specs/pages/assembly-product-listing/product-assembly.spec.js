import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import ProductAssembly from '@vue3/pages/assembly-product-listing/js/product-assembly.js'
import {useCommonStore} from '@vue3/store/module/common-store'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
setActivePinia(createPinia())

vi.mock('@vue3/api/product-assembly.service', () => {
  return {
    default: {
      getProductAssemblyListing: vi.fn((params, payload, success, errorHandler) => {
        success({
          body: {
            "success": true,
            "requestId": "local.testing@gdn-commerce.com-6bc6d33e-2713-47c8-b84b-28c37c351373",
            content: [
              {
                "requestFormNumber": "BL-FBB/2108/00375",
                "itemsku": "BLT-23808-01092",
                "itemName": "BUNDLE 5in1 The Originote Skincare Glow Kit",
                "categoryName": "Health & Beauty",
                "warehouseCode": "Warehouse location",
                "createdDate": "28 Dec 2021, 15.06",
                "confirmedDate": "28 Dec 2021, 15.06", 
                "status": "OPEN",
                "transferFromItemSku":"BLT-23808-01092",
                "transferFromItemName":"BUNDLE 5in1 The Originote Skincare Glow Kit" 
              }
            ],
            pageMetaData: {
              "page": 1,
              "size": 1,
              "totalItems": 1
            }
          }
        })
        errorHandler({body: {errorMessage: 'some Error'}})
      }),
      getCancelOrRetryRequest: vi.fn((requestBody, params, success, errorHandler) => {
        success({
          body: {
            "success" : true,
            "requestId" : "string"
          }
        })
        errorHandler({body: {errorMessage: 'some Error'}})
      })
    }
  }
})
const userData = {
  userId: 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb',
  'username': 'swathi.salipalli@gdn-commerce.com',
  'name': 'Swathi Salipalli',
  'mode': {
    'code': 'TOQ-60003',
    'type': 'STORE',
    'name': 'Toko Qa AGR'
  },
  'customFields': {
    'onboardingStatus': '',
    'onboardingSteps': [''],
    'deliveryType': 'DROPSHIP'
  },
  'menus': [{
    'code': 'PRODUCT',
    'subs': [{
      'code': 'MANAGE-PRODUCT'
    }, {
      'code': 'PRODUCT-FBB'
    }]
  }]
}
const commonStore = useCommonStore()
commonStore.userDetails = userData
describe('ProductAssembly', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ProductAssembly, {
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
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('setProductAssemblyTableContent', () => {
    const content = [
      {
        "requestFormNumber": "BL-FBB/2108/00375",
        "itemsku": "BLT-23808-01092",
        "itemName": "BUNDLE 5in1 The Originote Skincare Glow Kit",
        "categoryName": "Health & Beauty",
        "warehouseCode": "Warehouse location",
        "createdDate": "28 Dec 2021, 15.06",
        "confirmedDate": "28 Dec 2021, 15.06", 
        "status": "OPEN",
        "transferFromItemSku":"BLT-23808-01092",
        "transferFromItemName":"BUNDLE 5in1 The Originote Skincare Glow Kit" 
      }
    ]
    expect(component.vm.setProductAssemblyTableContent(content)).toBeUndefined()
  })
  it('getProductAssemblyListing', () => {
    expect(component.vm.getProductAssemblyListing()).toBeUndefined()
  })
  it('callOnProductAssemblyListingSuccess', () => {
    const response = {
      content: [
        {
          "requestFormNumber": "BL-FBB/2108/00375",
          "itemsku": "BLT-23808-01092",
          "itemName": "BUNDLE 5in1 The Originote Skincare Glow Kit",
          "categoryName": "Health & Beauty",
          "warehouseCode": "Warehouse location",
          "createdDate": "28 Dec 2021, 15.06",
          "confirmedDate": "28 Dec 2021, 15.06", 
          "status": "OPEN",
          "transferFromItemSku":"BLT-23808-01092",
          "transferFromItemName":"BUNDLE 5in1 The Originote Skincare Glow Kit" 
        }
      ],
      pageMetaData: {
        "page": 1,
        "size": 1,
        "totalItems": 1
      }
    }
    expect(component.vm.callOnProductAssemblyListingSuccess(response)).toBeUndefined()
  })
  it('callOnProductAssemblyListingSuccess', () => {
    const response = {
      content: [
        {
          "requestFormNumber": "BL-FBB/2108/00375",
          "itemsku": "BLT-23808-01092",
          "itemName": "BUNDLE 5in1 The Originote Skincare Glow Kit",
          "categoryName": "Health & Beauty",
          "warehouseCode": "Warehouse location",
          "createdDate": "28 Dec 2021, 15.06",
          "confirmedDate": "28 Dec 2021, 15.06", 
          "status": "OPEN",
          "transferFromItemSku":"BLT-23808-01092",
          "transferFromItemName":"BUNDLE 5in1 The Originote Skincare Glow Kit" 
        }
      ],
      pageMetaData: {
        "page": 1,
        "size": 1,
        "totalItems": 1
      }
    }
    expect(component.vm.callOnProductAssemblyListingSuccess(response)).toBeUndefined()
  })
  it('getPaginatedData', () => {
    expect(component.vm.getPaginatedData(1)).toBeUndefined()
  })
  it('showMoreActionValues', () => {
    component.vm.showMoreDropDown = true
    component.vm.showMoreActionValues(1)
    expect(component.vm.showMoreDropDown).toBeTruthy()
  })
  it('hideMoreActionValues', () => {
    component.vm.showMoreDropDown = false
    expect(component.vm.hideMoreActionValues()).toBeUndefined()
  })
  it('setTransferRequestTableContent', () => {
    const content = [
      {
        "requestFormNumber": "BL-FBB/2108/00375",
        "itemsku": "BLT-23808-01092",
        "itemName": "BUNDLE 5in1 The Originote Skincare Glow Kit",
        "categoryName": "Health & Beauty",
        "warehouseCode": "Warehouse location",
        "createdDate": "28 Dec 2021, 15.06",
        "confirmedDate": "28 Dec 2021, 15.06", 
        "status": "OPEN",
        "transferFromItemSku":"BLT-23808-01092",
        "transferFromItemName":"BUNDLE 5in1 The Originote Skincare Glow Kit" 
      }
    ]
    expect(component.vm.setTransferRequestTableContent(content)).toBeUndefined()
  })
  it('getPageNameBasedOnCurrentRoute', () => {
    component = shallowMount(ProductAssembly, {
      mocks: {
        $router: [],
        $route: {name: 'disassemblyListing'},
        $toast: {
          open: vi.fn()
        },
      },
      propsData: {}
    })
    expect(component.vm.getPageNameBasedOnCurrentRoute).toBe('DISASSEMBLY_REQUEST')
  })
  it('getPageNameBasedOnCurrentRoute', () => {
    component = shallowMount(ProductAssembly, {
      mocks: {
        $router: [],
        $route: {name: 'assemblyListing'},
        $toast: {
          open: vi.fn()
        },
      },
      propsData: {}
    })
    expect(component.vm.getPageNameBasedOnCurrentRoute).toBe('ASSEMBLY_REQUEST')
  })
  it('getPageNameBasedOnCurrentRoute', () => {
    expect(component.vm.getPageNameBasedOnCurrentRoute).toBe('TRANSFER_REQUEST')
  })
  it('getPageNameBasedOnCurrentRoute', () => {
    component = shallowMount(ProductAssembly, {
      mocks: {
        $router: [],
        $route: {name: 'transfer-request'},
        $toast: {
          open: vi.fn()
        },
      }
    })
    expect(component.vm.getPageNameBasedOnCurrentRoute).toBe('TRANSFER_REQUEST')
  })
  it('getRedirectionLink', () => {
    delete global.window.location
    const href = '/external/product/detail/transfer-request'
    global.window.location = { href }
    expect(component.vm.getRedirectionLink('BLT-23808-01092')).toEqual('/external/product/detail/active/BLT-23808-01092')
  })
  it('getRedirectionLink', () => {
    delete global.window.location
    const href = '/external/product/detail/transfer-request'
    global.window.location = { href }
    expect(component.vm.getRedirectionLink('BLT-23808-01092', true)).toEqual('/external/product/detail/active/BLT-23808-01092?bundleProduct=true')
  })
  it('getStatusMessage', () => {
    expect(component.vm.getStatusMessage('open')).toEqual('submitted')
  })
  it('performAction', () => {
    const actionName = 'CANCEL'
    const requestFormNumber = 'BL-FBB/2108/00375'
    component.vm.isDialogBoxOpen = true
    component.vm.showMoreDropDown = false
    expect(component.vm.performAction(actionName,requestFormNumber)).toBeUndefined()
  })
  it('performAction', () => {
    const actionName = 'RETRY'
    const requestFormNumber = 'BL-FBB/2108/00375'
    component.vm.isDialogBoxOpen = true
    component.vm.showMoreDropDown = false
    expect(component.vm.performAction(actionName,requestFormNumber)).toBeUndefined()
  })
  it('performAction', () => {
    const actionName = 'HISTORY'
    const requestFormNumber = 'BL-FBB/2108/00375'
    component.vm.showMoreDropDown = false
    expect(component.vm.performAction(actionName,requestFormNumber)).toBeUndefined()
  })
  it('closeDialogBox', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.closeDialogBox({type: 'confirm'})
    expect(component.vm.isDialogBoxOpen).toBe(false)
  })
  it('closeDialogBox', () => {
    component.vm.isDialogBoxOpen = false
    component.vm.closeDialogBox({type: 'cancel'})
    expect(component.vm.isDialogBoxOpen).toBe(false)
  })
  it('showSuccessToaster', () => {
    component.vm.actionobj.type = 'RETRY'
    expect(component.vm.showSuccessToaster()).toBeUndefined()
  })
  it('showSuccessToaster', () => {
    component.vm.actionobj.type = 'CANCEL'
    expect(component.vm.showSuccessToaster()).toBeUndefined()
  })
  it('toggleHistoryPopup', () => {
    component.vm.isBundleHistoryPopupOpen = true
    expect(component.vm.toggleHistoryPopup()).toBeUndefined()
  })
  it('getPageNameBasedOnCurrentRoute', () => {
    component = shallowMount(ProductAssembly, {
      mocks: {
        $router: [],
        $route: {name: 'disassemblyListing'},
        $toast: {
          open: vi.fn()
        },
      },
      propsData: {}
    })
    expect(component.vm.getPageNameBasedOnCurrentRoute).toBe('DISASSEMBLY_REQUEST')
  })
  it('updateFilterRequest else case', () => {
    expect(component.vm.updateFilterRequest({})).toBeUndefined()
  })
  it('updateFilterRequest if case', () => {
    expect(component.vm.updateFilterRequest({merchantCode: 'ABC'})).toBeUndefined()
  })
  it('disableDropDownValue', () => {
    const content = {
        "requestFormNumber": "BL-FBB/2108/00375",
        "itemsku": "BLT-23808-01092",
        "itemName": "BUNDLE 5in1 The Originote Skincare Glow Kit",
        "categoryName": "Health & Beauty",
        "warehouseCode": "Warehouse location",
        "createdDate": "28 Dec 2021, 15.06",
        "confirmedDate": "28 Dec 2021, 15.06", 
        "status": "OPEN",
        "transferFromItemSku":"BLT-23808-01092",
        "transferFromItemName":"BUNDLE 5in1 The Originote Skincare Glow Kit" 
      }
    component.vm.actions.value = 'RETRY'
    const action = 'RETRY'
    expect(component.vm.disableDropDownValue(content.status, action)).toBeTruthy()
  })
  it('disableDropDownValue', () => {
    const content = {
        "requestFormNumber": "BL-FBB/2108/00375",
        "itemsku": "BLT-23808-01092",
        "itemName": "BUNDLE 5in1 The Originote Skincare Glow Kit",
        "categoryName": "Health & Beauty",
        "warehouseCode": "Warehouse location",
        "createdDate": "28 Dec 2021, 15.06",
        "confirmedDate": "28 Dec 2021, 15.06", 
        "status": "SUCCESS",
        "transferFromItemSku":"BLT-23808-01092",
        "transferFromItemName":"BUNDLE 5in1 The Originote Skincare Glow Kit" 
      }
    component.vm.actions.value = 'CANCEL'
    const action = 'CANCEL'
    expect(component.vm.disableDropDownValue(content.status, action)).toBeTruthy()
  })
  it('disableDropDownValue', () => {
    const content = {
        "requestFormNumber": "BL-FBB/2108/00375",
        "itemsku": "BLT-23808-01092",
        "itemName": "BUNDLE 5in1 The Originote Skincare Glow Kit",
        "categoryName": "Health & Beauty",
        "warehouseCode": "Warehouse location",
        "createdDate": "28 Dec 2021, 15.06",
        "confirmedDate": "28 Dec 2021, 15.06", 
        "status": "CANCELLED",
        "transferFromItemSku":"BLT-23808-01092",
        "transferFromItemName":"BUNDLE 5in1 The Originote Skincare Glow Kit" 
      }
    component.vm.actions.value = 'CANCEL'
    const action = 'CANCEL'
    expect(component.vm.disableDropDownValue(content.status, action)).toBeTruthy()
  })
  it('disableDropDownValue', () => {
    const content = {
        "requestFormNumber": "BL-FBB/2108/00375",
        "itemsku": "BLT-23808-01092",
        "itemName": "BUNDLE 5in1 The Originote Skincare Glow Kit",
        "categoryName": "Health & Beauty",
        "warehouseCode": "Warehouse location",
        "createdDate": "28 Dec 2021, 15.06",
        "confirmedDate": "28 Dec 2021, 15.06", 
        "status": "COMPLETE",
        "transferFromItemSku":"BLT-23808-01092",
        "transferFromItemName":"BUNDLE 5in1 The Originote Skincare Glow Kit" 
      }
    component.vm.actions.value = 'CANCEL'
    const action = 'CANCEL'
    expect(component.vm.disableDropDownValue(content.status, action)).toBeTruthy()
  })
  it('disableDropDownValue', () => {
    const content = {
        "requestFormNumber": "BL-FBB/2108/00375",
        "itemsku": "BLT-23808-01092",
        "itemName": "BUNDLE 5in1 The Originote Skincare Glow Kit",
        "categoryName": "Health & Beauty",
        "warehouseCode": "Warehouse location",
        "createdDate": "28 Dec 2021, 15.06",
        "confirmedDate": "28 Dec 2021, 15.06", 
        "status": "IN PROGRESS",
        "transferFromItemSku":"BLT-23808-01092",
        "transferFromItemName":"BUNDLE 5in1 The Originote Skincare Glow Kit" 
      }
    component.vm.actions.value = 'HISTORY'
    const action = 'HISTORY'
    expect(component.vm.disableDropDownValue(content.status, action)).toBeFalsy()
  })
  it('disableDropDownValue', () => {
    const content = {
        "requestFormNumber": "BL-FBB/2108/00375",
        "itemsku": "BLT-23808-01092",
        "itemName": "BUNDLE 5in1 The Originote Skincare Glow Kit",
        "categoryName": "Health & Beauty",
        "warehouseCode": "Warehouse location",
        "createdDate": "28 Dec 2021, 15.06",
        "confirmedDate": "28 Dec 2021, 15.06", 
        "status": "REJECTED",
        "transferFromItemSku":"BLT-23808-01092",
        "transferFromItemName":"BUNDLE 5in1 The Originote Skincare Glow Kit" 
      }
    component.vm.actions.value = 'HISTORY'
    const action = 'HISTORY'
    expect(component.vm.disableDropDownValue(content.status, action)).toBeFalsy()
  })
})
