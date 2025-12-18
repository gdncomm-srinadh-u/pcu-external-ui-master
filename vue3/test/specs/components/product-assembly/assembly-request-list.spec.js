import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import AssemblyRequestList from '@vue3/components/product-assembly/js/assembly-request-list.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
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
      })
    }
  } 
})
productAssemblyStore().mutateItemRecipeDetails({content: [], metadata: {}})
describe('AssemblyRequestList', () => {
  let component
  beforeEach(() => {
    component = shallowMount(AssemblyRequestList, {
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        itemRecipeDetails : {
          content: [{
            'itemName': 'string',
            'itemSku': 'string',
            'productName': 'string',
            'productSku': 'TOQ-15779-34988',
            'merchantCode': 'string',
            'itemCode': 'string',
            'mainImageUrl': 'string',
            'categoryCode': 'string',
            'pdpUrl': 'string',
            'bundleRecipeList': [{
              'itemName': 'string',
              'itemSku': 'string',
              'productName': 'string',
              'productSku': 'AUU-60001-14231',
              'merchantCode': 'string',
              'itemCode': 'string',
              'mainImageUrl': 'string',
              'quantity': 0,
              'productStatus': 'string'
            },{
              'itemName': 'string',
              'itemSku': 'string',
              'productName': 'string',
              'productSku': 'AUU-60001-14232',
              'merchantCode': 'string',
              'itemCode': 'string',
              'mainImageUrl': 'string',
              'quantity': 0,
              'productStatus': 'string'
            },{
              'itemName': 'string',
              'itemSku': 'string',
              'productName': 'string',
              'productSku': 'AUU-60001-14233',
              'merchantCode': 'string',
              'itemCode': 'string',
              'mainImageUrl': 'string',
              'quantity': 0,
              'productStatus': 'string'
            },{
              'itemName': 'string',
              'itemSku': 'string',
              'productName': 'string',
              'productSku': 'AUU-60001-14234',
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
  it('getItemRecipeDetails else case when productSku is already present', (done) => {
    component.vm.tableContent = [{
      'itemName': 'string',
      'itemSku': 'string',
      'productName': 'string',
      'productSku': 'TOQ-15779-24988',
      'merchantCode': 'string',
      'itemCode': 'string',
      'mainImageUrl': 'string',
      'categoryCode': 'string',
      'pdpUrl': 'string',
      'bundleRecipeList': [{
        'itemName': 'string',
        'itemSku': 'string',
        'productName': 'string',
        'productSku': 'AUU-60001-04231',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'quantity': 0,
        'productStatus': 'string'
      }]
    }]
    component.vm.getItemRecipeDetails.content = [{
      'itemName': 'string',
      'itemSku': 'string',
      'productName': 'string',
      'productSku': 'TOQ-15779-24988',
      'merchantCode': 'string',
      'itemCode': 'string',
      'mainImageUrl': 'string',
      'categoryCode': 'string',
      'pdpUrl': 'string',
      'bundleRecipeList': [{
        'itemName': 'string',
        'itemSku': 'string',
        'productName': 'string',
        'productSku': 'AUU-60001-04231',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'quantity': 0,
        'productStatus': 'string',
        'cogsPercent': 100
      }]
    }]
    component.vm.$options.watch.getItemRecipeDetails.call(component.vm)
    return new Promise((resolve) => {
      setTimeout(() => {
        expect(component.vm.tableContent).toHaveLength(1)
        resolve()
      }, 0)
    })
  })

  it('should add items from getItemRecipeDetails to tableContent if productSku is not present', (done) => {
    component = shallowMount(AssemblyRequestList, {
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        itemRecipeDetails : {
          content: [{
            'itemName': 'string',
            'itemSku': 'string',
            'productName': 'string',
            'productSku': 'TOQ-15779-24988',
            'merchantCode': 'string',
            'itemCode': 'string',
            'mainImageUrl': 'string',
            'categoryCode': 'string',
            'pdpUrl': 'string',
            'bundleRecipeList': [{
              'itemName': 'string',
              'itemSku': 'string',
              'productName': 'string',
              'productSku': 'AUU-60001-04231',
              'merchantCode': 'string',
              'itemCode': 'string',
              'mainImageUrl': 'string',
              'quantity': 0,
              'productStatus': 'string'
            },{
              'itemName': 'string',
              'itemSku': 'string',
              'productName': 'string',
              'productSku': 'AUU-60001-04231',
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
          }]
        }
      }
    })
    component.vm.tableContent = [{
        'itemName': 'string',
        'itemSku': 'string',
        'productName': 'string',
        'productSku': 'TOQ-15779-84988',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'AUU-60001-44231',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string'
        },{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'AUU-60001-44232',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string'
        },{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'AUU-60001-44234',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string'
        },{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'AUU-60001-44237',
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
        'productSku': 'TOQ-15779-24989',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'pdpUrl': 'string',
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'AUU-60001-04230',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string'
        }]
      }]
    component.vm.getItemRecipeDetails.content = [{
      'itemName': 'newItem',
      'itemSku': 'newItemSku',
      'productName': 'newProductName',
      'productSku': 'TOQ-15779-44989',
      'merchantCode': 'newMerchantCode',
      'itemCode': 'newItemCode',
      'mainImageUrl': 'newMainImageUrl',
      'categoryCode': 'newCategoryCode',
      'pdpUrl': 'newPdpUrl',
      'bundleRecipeList': [{
        'itemName': 'newBundleItem',
        'itemSku': 'newBundleItemSku',
        'productName': 'newBundleProductName',
        'productSku': 'AUU-60001-44230',
        'merchantCode': 'newBundleMerchantCode',
        'itemCode': 'newBundleItemCode',
        'mainImageUrl': 'newBundleMainImageUrl',
        'quantity': 0,
        'productStatus': 'newProductStatus',
        'cogsPercent': 100
      }]
    }]
    return new Promise((resolve) => {
      setTimeout(() => {
        expect(component.vm.tableContent).toHaveLength(2)
        expect(component.vm.tableContent[1]).toMatchObject({
          "categoryCode": "string",
          "itemCode": "string",
          "itemName": "string",
          "itemSku": "string",
          "mainImageUrl": "string",
          "merchantCode": "string",
          "pdpUrl": "string",
          "productName": "string",
          "productSku": 'TOQ-15779-24989',
          'bundleRecipeList': [{
            "itemCode": "string",
            "itemName": "string",
            "itemSku": "string",
            "mainImageUrl": "string",
            "merchantCode": "string",
            "productName": "string",
            "productSku": 'AUU-60001-04230',
            "productStatus": "string",
            'quantity': 0,
          }]
        })
        resolve()
      }, 0)
    })
  })

  it('should not add items from getItemRecipeDetails to tableContent if productSku is already present', (done) => {
    component = shallowMount(AssemblyRequestList, {
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        itemRecipeDetails : {
          content: [{
            'itemName': 'string',
            'itemSku': 'string',
            'productName': 'string',
            'productSku': 'TOQ-15779-24988',
            'merchantCode': 'string',
            'itemCode': 'string',
            'mainImageUrl': 'string',
            'categoryCode': 'string',
            'pdpUrl': 'string',
            'bundleRecipeList': [{
              'itemName': 'string',
              'itemSku': 'string',
              'productName': 'string',
              'productSku': 'AUU-60001-04231',
              'merchantCode': 'string',
              'itemCode': 'string',
              'mainImageUrl': 'string',
              'quantity': 0,
              'productStatus': 'string'
            },{
              'itemName': 'string',
              'itemSku': 'string',
              'productName': 'string',
              'productSku': 'AUU-60001-04231',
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
          }]
        }
      }
    })
    component.vm.getItemRecipeDetails.content = [{
      'itemName': 'string',
      'itemSku': 'TOQ-70043-00096',
      'productName': 'string',
      'productSku': 'TOQ-15779-24988',
      'merchantCode': 'string',
      'itemCode': 'string',
      'mainImageUrl': 'string',
      'categoryCode': 'string',
      'pdpUrl': 'string',
      'bundleRecipeList': [{
        'itemName': 'string',
        'itemSku': 'string',
        'productName': 'string',
        'productSku': 'AUU-60001-04231',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'quantity': 0,
        'productStatus': 'string',
        'cogsPercent': 100
      }]
    }]
    return new Promise((resolve) => {
      setTimeout(() => {
        expect(component.vm.tableContent).toHaveLength(2)
        resolve()
      }, 0)
    })
  })
  it('getImagePath', () => {
    expect(component.vm.getImagePath('/106/MTA-0897945/puma_vendor_update_check_prod4_full05_qstthjs4.jpg'))
      .toEqual('/wcsstore/Indraprastha/images/catalog/full//106/MTA-0897945/puma_vendor_update_check_prod4_full05_qstthjs4.jpg')
  })

  it('openPdpPage', () => {
    expect(component.vm.openPdpPage('https://copyprogramming.com/howto/vue-on-div-click-go-to-url-defined-in-data')).toBeUndefined()
  })

  it('toggleWarehouseDropDown', () => {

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
    component.vm.toggleWarehouseDropDown(0)
    expect(component.vm.selectedWarehouseIndex).toEqual(0)
  })

  it('getStockForSelectedWarehouse', () => {
    const itemDetails = {
      itemSku: 'FBB-60021-2345-0001',
      bundleRecipeList: [
        {
          itemSku: 'FBB-60021-1234-0001'
        },
        {
          itemSku: 'FBB-60021-1233-0001'
        }
      ]
    }
    const selectedWarehouse = {
      warehouseCode: 'AMT-0000000001'
    }
    component.vm.tableContent = [{
      itemSku: 'FBB-60021-2345-0002',
      bundleRecipeList: [{
        itemSku: 'FBB-60021-2345-0001'
      }]
    }]
    component.vm.selectedWarehouseIndex = 0
    component.vm.getStockForSelectedWarehouse(selectedWarehouse, itemDetails, 0)
    component.vm.selectedWarehouseIndex = null
    expect(component.vm.selectedWarehouseIndex).toEqual(null)
  })

  it('getWarehouseStockByItemSkuSuccess', () => {
    const response = {
      content: [{
        itemSku: 'FBB-60021-2345-0001',
        availableStock: 2
      }, {
        itemSku: 'FBB-60021-2345-0002',
        availableStock: 2
      }]
    }
    component.vm.tableContent = [{
      itemSku: 'FBB-60021-2345-0002',
      warehouseCode: {
        value: 'PP-1234'
      },
      bundleRecipeList: [{
        itemSku: 'FBB-60021-2345-0001'
      }]
    }]
    component.vm.selectedWarehouseIndex = 0
    component.vm.getWarehouseStockByItemSkuSuccess(response, {selectedWarehouse: {text: '123', code: '456'}, index: 0})
    expect(component.vm.selectedWarehouseIndex).toEqual(null)
  })
  
  it('updateQuota', () => {
    component.vm.updateQuota(0)
    expect(component.vm.tableContent[0].quotaErrorPresent).toBeTruthy()
  })

  it('updateQuota', () => {
    component.vm.tableContent = [{
      itemSku: 'FBB-60021-2345-0002',
      stockQuota: 1,
      bundleRecipeList: [{
        itemSku: 'FBB-60021-2345-0001'
      }]
    }]
    component.vm.updateQuota(0)
    expect(component.vm.tableContent[0].quotaErrorPresent).toBeFalsy()
  })

  it('updateQuota', () => {
    component.vm.tableContent = [{
      itemSku: 'FBB-60021-2345-0002',
      stockQuota: 1,
      warehouseCode: {
        value: 'PP-1234'
      },
      bundleRecipeList: [{
        itemSku: 'FBB-60021-2345-0001',
        quantity: 2,
        warehouseStock: 4
      }]
    }]
    component.vm.updateQuota(0)
    expect(component.vm.tableContent[0].quotaWarningPresent).toBeFalsy()
  })

  it('getInsufficientStockValue', () => {
    component.vm.tableContent = [{
      itemSku: 'FBB-60021-2345-0002',
      stockQuota: 1,
      bundleRecipeList: [{
        itemSku: 'FBB-60021-2345-0001',
        quantity: 2,
        warehouseStock: 1,
        quotaWarningPresent: true
      }]
    }]
    expect(component.vm.getInsufficientStockValue(0)).toEqual(1)
  })

  it('getInsufficientStockValue', () => {
    component.vm.tableContent = [{
      itemSku: 'FBB-60021-2345-0002',
      stockQuota: 1,
      bundleRecipeList: [{
        itemSku: 'FBB-60021-2345-0001',
        quantity: 2,
        warehouseStock: 1,
        quotaWarningPresent: false
      }]
    }]
    expect(component.vm.getInsufficientStockValue(0)).toBeUndefined()
  })

  it('updateCogsPercent', () => {
    component.vm.updateCogsPercent(0)
    expect(component.emitted('update-assembly-list')).toBeTruthy()
  })

  it('updateCogsPercent', () => {
    component.vm.tableContent = [{
      itemSku: 'FBB-60021-2345-0002',
      stockQuota: 1,
      bundleRecipeList: [{
        itemSku: 'FBB-60021-2345-0001',
        cogsPercent: 333
      },
      {
        itemSku: 'FBB-60021-2345-0002',
        cogsPercent: 33
      },
      {
        itemSku: 'FBB-60021-2345-0003',
        cogsPercent: 34
      }]
    }]
    component.vm.updateCogsPercent(0)
    expect(component.emitted('update-assembly-list')).toBeTruthy()
  })
  it('updateCogsPercent', () => {
    component.vm.tableContent = [{
      itemSku: 'FBB-60021-2345-0002',
      stockQuota: 1,
      bundleRecipeList: [{
        itemSku: 'FBB-60021-2345-0001',
        cogsPercent: 33
      },
      {
        itemSku: 'FBB-60021-2345-0002',
        cogsPercent: 33
      },
      {
        itemSku: 'FBB-60021-2345-0003',
        cogsPercent: 34
      }]
    }]
    component.vm.updateCogsPercent(0)
    expect(component.emitted('update-assembly-list')).toBeTruthy()
  })

  it('updatePhysicalBundle', () => {
    component.vm.updatePhysicalBundle(true, 0)
    expect(component.vm.tableContent[0].physicalBundle).toBeTruthy()
  })

  it('deleteItemSku', () => {
    component.vm.deleteItemSku(0)
    expect(component.emitted('delete-selected-product')).toBeTruthy()
  })
  it('isValidStock for error', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {maxStockLimit: 10000000}
    expect(component.vm.isValidStock({quotaErrorPresent: true, stockQuota: 10})).toBeTruthy()
  })
  it('isValidStock for error with max stock', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {maxStockLimit: 10000000}
    expect(component.vm.isValidStock({quotaErrorPresent: true, stockQuota: 109999999999})).toBeTruthy()
  })
  it('isValidStock for error with max stock', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {maxStockLimit: 10000000}
    component.vm.$options.watch.getItemRecipeDetails.call(component.vm)
    expect(component.vm.isValidStock({quotaErrorPresent: false, stockQuota: 100})).toBeFalsy()
  })
})
