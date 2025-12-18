import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import TransferRequestTable from '@vue3/components/product-assembly/js/transfer-request-table.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import {productAssemblyStore} from '@vue3/store/module/product-assembly.store.js'

setActivePinia(createPinia())

vi.mock('@vue3/api/product-assembly.service', () => {
  return {
    default: {
      getWarehouseStockByItemSku: vi.fn((params, payload, success, errorHandler) => {
        success({
          body: {
            'errorMessage': 'string',
            'errorCode': 'string',
            'success': true,
            'requestId': 'string',
            'content': [
              {
                'itemSku': 'string',
                'availableStock': 0,
                'warehouseCode': 'string'
              },
              {
                'itemSku': 'string',
                'availableStock': 0,
                'warehouseCode': 'string'
              }
            ],
            'metadata': {
              'page': 0,
              'size': 0,
              'totalItems': 0
            }
          }
        })
        errorHandler({body: {errorMessage: 'some Error'}})
      }),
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
      })
    }
  }
})
const recipieDetails = [{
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
    },{
      'itemName': 'string',
      'itemSku': 'string',
      'productName': 'string',
      'productSku': 'string',
      'merchantCode': 'string',
      'itemCode': 'string',
      'mainImageUrl': 'string',
      'quantity': 0,
      'productStatus': 'string'
    },{
      'itemName': 'string',
      'itemSku': 'string',
      'productName': 'string',
      'productSku': 'string',
      'merchantCode': 'string',
      'itemCode': 'string',
      'mainImageUrl': 'string',
      'quantity': 0,
      'productStatus': 'string'
    },{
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
  }
]
productAssemblyStore().mutateItemRecipeDetails(recipieDetails)

describe('TransferRequestTable', () => {
  let component
  beforeEach(() => {
    component = shallowMount(TransferRequestTable, {
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        selectedProducts: {
          selectedProductAtStep1: {
            item: {
              itemSku: '1234'
            }
          },
          selectedProductAtStep2: {
            item: {
              itemSku: '123456'
            }
          }
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('getImagePath', () => {
    expect(component.vm.getImagePath('/106/MTA-0897945/puma_vendor_update_check_prod4_full05_qstthjs4.jpg'))
      .toEqual('/wcsstore/Indraprastha/images/catalog/full//106/MTA-0897945/puma_vendor_update_check_prod4_full05_qstthjs4.jpg')
  })

  it('getStockForSelectedWarehouse', () => {
    const selectedWarehouse = {
      warehouseCode: 'AMT-0000000001'
    }
    component.vm.getStockForSelectedWarehouse(selectedWarehouse)
    expect(component.vm.selectedWarehouseIndex).toBeUndefined()
  })
  it('updateTransferredStock', () => {
    expect(component.vm.updateTransferredStock()).toBeUndefined()
  })
  it('getWarehouseStockByItemSkuSuccess', () => {
    expect(component.vm.getWarehouseStockByItemSkuSuccess({
      content: [{availableStock: 0}]
    })).toBeUndefined()
  })
})
