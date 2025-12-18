import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import {productAssemblyStore} from '@vue3/store/module/product-assembly.store.js'
import {useCommonStore} from '@vue3/store/module/common-store'

import AssemblyRequestForm from '@vue3/pages/assembly-product-listing/js/assembly-request-form.js'

setActivePinia(createPinia())
vi.mock('@vue3/api/product-assembly.service', () => ({
  getWarehouseLocationList: vi.fn((success, errorHandler) => {
    success({
      body: {
        'requestId': '1',
        'headers': null,
        'errorMessage': null,
        'errorCode': null,
        'success': true,
        'content': [
          {
            'id': null,
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': null,
            'warehouseCode': 'AMT-0000000001',
            'warehouseName': 'AMU Test',
            'contactPerson': 'QA stockholm',
            'totalArea': 1,
            'areaAvailable': 0
          },
          {
            'id': null,
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': null,
            'warehouseCode': 'AMT-0000000003',
            'warehouseName': 'AMU Test',
            'contactPerson': 'QA stockholm',
            'totalArea': 1,
            'areaAvailable': 0
          }
        ]
      }
    })
    errorHandler({body: {errorMessage: 'some Error'}})
  }),
  createBundleRequest: vi.fn((requestType, payload, success, errorHandler) => {
    success({
      body: {
        'success': true,
        'requestId': 'akash.kumar@gdn-commerce.com-e714da1b-3adc-4c11-bf45-e9d2a127b487'
      }
    })
    errorHandler({body: {errorMessage: 'some Error'}})
  })
}))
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
productAssemblyStore().mutateItemRecipeDetails({content: [], metadata: {}})
const userDetails = {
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
commonStore.userDetails = userDetails
describe('AssemblyRequestForm', () => {
  let component
  beforeEach(() => {
    component = shallowMount(AssemblyRequestForm, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      mocks: {
        $router: [],
        $route: {name: 'assemblyRequestForm'},
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('toggleSelectProductPopup', () => {
    component.vm.toggleSelectProductPopup()
    expect(component.vm.isOpenSelectProductPopup).toBeTruthy()
  })

  it('updateAssemblyListDetails', () => {
    component.vm.updateAssemblyListDetails([])
    expect(component.vm.itemRecipeDetails.content).toEqual([])
  })

  it('getListDetailsBasedOnCurrentRoute', () => {
    component = shallowMount(AssemblyRequestForm, {
      mocks: {
        $router: [],
        $route: {name: 'assemblyRequestForm'},
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {}
    })
    component.vm.itemRecipeDetails = {
      content: [{
        'itemName': 'string',
        'itemSku': 'TOQ-70043-00096',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'stockQuota': 0,
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string'
        }]
      },
      {
        'itemName': 'string',
        'itemSku': 'string',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'stockQuota': 0,
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string'
        }]
      }]
    }
    component.vm.validateAssemblyOrDisassemblyRequest()
    expect(component.vm.getListDetailsBasedOnCurrentRoute).toEqual({'columnHeadings': ['product_info', 'quantity', 'warehouse', 'warehouse_stock', 'stock_quota', 'physical_bundle'], 'requestType': 'ASSEMBLY_REQUEST'})
  })
  it('getListDetailsBasedOnCurrentRoute for stock quota > maxstock limit', () => {
    component = shallowMount(AssemblyRequestForm, {
      mocks: {
        $router: [],
        $route: {name: 'assemblyRequestForm'},
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {}
    })
    component.vm.itemRecipeDetails = {
      content: [{
        'itemName': 'string',
        'itemSku': 'TOQ-70043-00096',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'stockQuota': 10000,
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string'
        }]
      },
      {
        'itemName': 'string',
        'itemSku': 'string',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'stockQuota': 0,
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string'
        }]
      }]
    }
    useCommonStore().mutateFeatureSwitchData({maxStockLimit: 100})
    component.vm.validateAssemblyOrDisassemblyRequest()
    expect(component.vm.getListDetailsBasedOnCurrentRoute).toEqual({'columnHeadings': ['product_info', 'quantity', 'warehouse', 'warehouse_stock', 'stock_quota', 'physical_bundle'], 'requestType': 'ASSEMBLY_REQUEST'})
  })

  it('getListDetailsBasedOnCurrentRoute', () => {
    component = shallowMount(AssemblyRequestForm, {
      mocks: {
        $router: [],
        $route: {name: 'disassemblyRequestForm'},
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {}
    })
    component.vm.createAssemblyRequestSuccess()
    component.vm.itemRecipeDetails = {
      content: [{
        'itemName': 'string',
        'itemSku': 'TOQ-70043-00096',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'stockQuota': 0,
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string'
        }]
      },
      {
        'itemName': 'string',
        'itemSku': 'string',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'stockQuota': 0,
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string'
        }]
      }]
    }
    component.vm.validateAssemblyOrDisassemblyRequest()
    expect(component.vm.getListDetailsBasedOnCurrentRoute).toEqual({'columnHeadings': ['product_info', 'quantity', 'warehouse', 'available_stock', 'cogs', 'disassembled_stock'], 'requestType': 'DISASSEMBLY_REQUEST'})
  })

  it('getListDetailsBasedOnCurrentRoute', () => {
    component = shallowMount(AssemblyRequestForm, {
      mocks: {
        $router: [],
        $route: {name: 'transferRequestForm'},
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {}
    })
    expect(component.vm.getListDetailsBasedOnCurrentRoute).toEqual({columnHeadings: [], requestType: "TRANSFER_REQUEST"})
  })

  it('getListDetailsBasedOnCurrentRoute', () => {
    component = shallowMount(AssemblyRequestForm, {
      mocks: {
        $router: [],
        $route: {name: 'assemblyRequestForm'},
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {}
    })
    const recipieDetails = {
      content: [{
        'itemName': 'string',
        'itemSku': 'TOQ-70043-00096',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string',
          'cogsPercent': 100
        }]
      },
      {
        'itemName': 'string',
        'itemSku': 'string',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string',
          'cogsPercent': 100
        }]
      }]
    }
    productAssemblyStore().mutateItemRecipeDetails(recipieDetails)
    component.vm.createAssemblyRequestSuccess()
    component.vm.itemRecipeDetails = {
      content: [{
        'itemName': 'string',
        'itemSku': 'TOQ-70043-00096',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'stockQuota': 0,
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string',
          'cogsPercent': 100
        }]
      },
      {
        'itemName': 'string',
        'itemSku': 'string',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'stockQuota': 0,
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string',
          'cogsPercent': 100
        }]
      }]
    }
    component.vm.validateAssemblyOrDisassemblyRequest()
    expect(component.vm.getListDetailsBasedOnCurrentRoute).toEqual({'columnHeadings': ['product_info', 'quantity', 'warehouse', "warehouse_stock", "stock_quota", "physical_bundle",], 'requestType': 'ASSEMBLY_REQUEST'})
  })
  it('deleteSelectedProduct', () => {
    component.vm.itemRecipeDetails = {
      content: [{
        'itemName': 'string',
        'itemSku': 'TOQ-70043-00096',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string'
        }]
      },
      {
        'itemName': 'string',
        'itemSku': 'string',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string'
        }]
      }]
    }
    component.vm.deleteSelectedProduct('TOQ-70043-00096')
    expect(component.vm.itemRecipeDetails.content.length).toEqual(1)
  })

  it('deleteSelectedProduct', () => {
    component.vm.itemRecipeDetails = {
      content: [{
        'itemName': 'string',
        'itemSku': 'TOQ-70043-00096',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string'
        }]
      },
      {
        'itemName': 'string',
        'itemSku': 'string',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string'
        }]
      }]
    }
    component.vm.selectedProductListMap = {
      'TOQ-70043-00096': {
        'TOQ-70043-00096-0001_PP-1234': {
          ppCode: 'PP-1234',
          itemSku: 'TOQ-70043-00096-0001'
        },
        'TOQ-70043-00096-0002_PP-1234': {
          ppCode: 'PP-1234',
          itemSku: 'TOQ-70043-00096-0002'
        }
      }
    }
    component.vm.deleteSelectedProduct({
      productSku: 'TOQ-70043-00096',
      itemSku: 'TOQ-70043-00096-0001',
      ppCode: 'PP-1234',
    })
    expect(component.vm.itemRecipeDetails.content.length).toEqual(1)
  })

  it('deleteSelectedProduct', () => {
    component.vm.itemRecipeDetails = {
      content: [{
        'itemName': 'string',
        'itemSku': 'TOQ-70043-00096',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string'
        }]
      },
      {
        'itemName': 'string',
        'itemSku': 'string',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string'
        }]
      }]
    }
    component.vm.selectedProductListMap = {
      'TOQ-70043-00096': {
        'TOQ-70043-00096-0001_PP-1234': {
          ppCode: 'PP-1234',
          itemSku: 'TOQ-70043-00096-0001'
        }
      }
    }
    component.vm.deleteSelectedProduct({
      productSku: 'TOQ-70043-00096',
      itemSku: 'TOQ-70043-00096-0001',
      ppCode: 'PP-1234',
    })
    expect(component.vm.itemRecipeDetails.content.length).toEqual(1)
  })

  it('createAssemblyOrDisassembly', () => {
    expect(component.vm.createAssemblyOrDisassembly()).toEqual(Promise.resolve())
  })

  it('createAssemblyOrDisassembly', async () => {
    component.vm.$route = []
    component.vm.itemRecipeDetails = {
      content: [{
        'itemName': 'string',
        'itemSku': 'TOQ-70043-00096',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'warehouseErrorPresent': 'true',
        'warehouseCode': 'AB-124',
        'stockQuota': 2,
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string'
        }]
      },
      {
        'itemName': 'string',
        'itemSku': 'string',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'warehouseCode': 'AB-124',
        'stockQuota': 2,
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string'
        }]
      }]
    }
    expect(await component.vm.createAssemblyOrDisassembly()).toBeUndefined()
  })

  it('createAssemblyOrDisassembly', async () => {
    component.vm.$route = []
    component.vm.itemRecipeDetails = {
      content: [{
        'itemName': 'string',
        'itemSku': 'TOQ-70043-00096',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'warehouseCode': {value: 'AB-124'},
        'stockQuota': 2,
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string',
          'cogsPercent': 100
        }]
      },
      {
        'itemName': 'string',
        'itemSku': 'string',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'warehouseCode': {value: 'AB-124'},
        'stockQuota': 2,
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string',
          'cogsPercent': 100
        }]
      }]
    }
    component = shallowMount(AssemblyRequestForm, {
      mocks: {
        $router: [],
        $route: {name: 'disassemblyListing'},
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {}
    })
    component.vm.getListDetailsBasedOnCurrentRoute = {requestType : 'DISASSEMBLY_REQUEST'}
    expect(await component.vm.createAssemblyOrDisassembly()).toBeUndefined()
  })

  it('createAssemblyOrDisassembly', async () => {
    component = shallowMount(AssemblyRequestForm, {
      mocks: {
        $router: [],
        $route: {name: 'disassemblyRequestForm'},
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {}
    })
    component.vm.itemRecipeDetails = {
      content: [{
        'itemName': 'string',
        'itemSku': 'TOQ-70043-00096',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'warehouseCode': {value: 'AB-124'},
        'stockQuota': 2,
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string',
          'cogsPercent': 100
        }]
      }]
    }
    component.vm.$route = {
      name: 'disassemblyRequestForm'
    }
    component.vm.getListDetailsBasedOnCurrentRoute = {requestType : 'DISASSEMBLY_REQUEST'}
    expect(await component.vm.createAssemblyOrDisassembly()).toBeUndefined()
  })

  it('closeDialogBox', () => {
    component.vm.$route = []
    component.vm.itemRecipeDetails = {
      content: [{
        'itemName': 'string',
        'itemSku': 'TOQ-70043-00096',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'warehouseCode': {value: 'AB-124'},
        'stockQuota': 2,
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string',
          'cogsPercent': 100
        }]
      },
      {
        'itemName': 'string',
        'itemSku': 'string',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'warehouseCode': {value: 'AB-124'},
        'stockQuota': 2,
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string',
          'cogsPercent': 0
        }]
      }]
    }
    component.vm.getListDetailsBasedOnCurrentRoute = {requestType : 'DISASSEMBLY_REQUEST'}
    expect(component.vm.closeDialogBox({type: 'confirm'})).toBeUndefined()
  })

  it('closeDialogBox', () => {
    expect(component.vm.closeDialogBox({type: 'cancel'})).toBeUndefined()
  })
  it('updateSelectedProdForAssembly', () => {
    component.vm.updateSelectedProdForAssembly({})
    expect(component.vm.selectedProductListMap).toEqual({})
  })
  it('checkBulkProcessInQueue', () => {
    component.vm.$options.watch.getItemRecipeDetails.call(component.vm)
    expect(component.vm.checkBulkProcessInQueue()).toBeUndefined()
  })
  it('checkBulkProcessInQueueSuccess if case', () => {
    expect(component.vm.checkBulkProcessInQueueSuccess({value: {
      bulkUpdateStatusFlag: true
    }})).toBeUndefined()
  })
  it('checkBulkProcessInQueueSuccess else case', () => {
    expect(component.vm.checkBulkProcessInQueueSuccess({value: {
      bulkUpdateStatusFlag: false
    }})).toBeUndefined()
  })
})
  