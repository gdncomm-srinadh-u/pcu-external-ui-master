import {shallowMount} from '@blibli/migration-vue-test-utils'
import ProductQrTableComponent from '@vue3/components/qr-code/js/product-qr-table-component.js'
import { useCommonStore } from '@vue3/store/module/common-store'
import { createTestingPinia } from '@pinia/testing'
import { vitest, vi } from 'vitest'


describe('product-qr-table-component.js', () => {
  let component
  global.open = vitest.fn()
  beforeEach(() => {
    component = shallowMount(ProductQrTableComponent, {
      propsData: {
        selectedProducts: {
          'ABC-1234-0001': {
            productSku: 'ABC-1234-0001'
          }
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
    })
    useCommonStore().mutateFeatureSwitchData({qrSelectionThreshold: 1})
  })

  it('clickExpand', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.clickExpand('TT-1', 0)
    expect(spy).toHaveBeenCalledWith('getVariantData', {productSku: 'TT-1', index: 0})
  })
  it('getImage', () => {
    expect(component.vm.getImage('url', true)).toBe('/wcsstore/Indraprastha/images/catalog/full/url')
  })
  it('selectItem', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.selectItem({productSku: 'ABC-1234', itemSku: 'ABC-1234-0001'}, 2)
    expect(spy).toHaveBeenCalledWith('selectItem', {productSku: 'ABC-1234', itemSku: 'ABC-1234-0001'}, 2)
  })
  it('selectProduct', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.selectProduct({productSku: 'ABC-1234'})
    expect(spy).toHaveBeenCalledWith('selectProduct', {productSku: 'ABC-1234'})
  })
  it('selectAllProducts', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.selectAllProducts()
    expect(spy).toHaveBeenCalledWith('selectAllProducts')
  })
  it('getProductSelectedStatus', () => {
    const selectedProduct = {
      productSku: 'ABC-1234-0001'
    }
    expect(component.vm.getProductSelectedStatus(selectedProduct)).toBeTruthy()
  })
  it('getSelectAllStatus', () => {
    expect(component.vm.getSelectAllStatus()).toBeTruthy()
  })
  it('getPartialSelectionStatus', () => {
    const product = {
      variantCount: 1,
      productSku: 'ABC-1234-0001'
    }
    component.vm.selectedProductQrType = 'ITEM'
    component.vm._props.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        itemData: {}
      }
    }
    expect(component.vm.getPartialSelectionStatus(product)).toBeFalsy()
  })
  it('getPartialSelectionStatus', () => {
    const product = {
      variantCount: 1,
      productSku: 'ABC-1234-0001',
      itemData: {}
    }
    component.vm.selectedProductQrType = 'ITEM'
    component.vm._props.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        itemData: {
          'ABC-1234-0001-0001': {
            itemSku: 'ABC-1234-0001-0001'
          }
        }
      }
    }
    expect(component.vm.getPartialSelectionStatus(product)).toBeFalsy()
  })
  it('getPartialSelectionStatus', () => {
    const product = {
      variantCount: 51,
      productSku: 'ABC-1234-0001',
      itemData: {}
    }
    component.vm.selectedProductQrType = 'VARIANT'
    component.vm._props.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        itemData: {
          'ABC-1234-0001-0001': {
            itemSku: 'ABC-1234-0001-0001'
          }
        }
      }
    }
    expect(component.vm.getPartialSelectionStatus(product)).toBeTruthy()
  })
  it('getPartialSelectionStatus', () => {
    const product = {
      l5Count: 51,
      productSku: 'ABC-1234-0001',
      itemData: {}
    }
    component.vm.selectedProductQrType = 'PICKUPPOINT'
    component.vm._props.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        itemData: {
          'ABC-1234-0001-0001': {
            itemSku: 'ABC-1234-0001-0001'
          }
        }
      }
    }
    expect(component.vm.getPartialSelectionStatus(product)).toBeTruthy()
  })
  it('getPartialSelectionStatus', () => {
    const product = {
      variantCount: 1,
      productSku: 'ABC-1234-0001',
      itemData: null
    }
    component.vm.selectedProductQrType = 'ITEM'
    component.vm._props.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        itemData: {
          'ABC-1234-0001-0001': {
            itemSku: 'ABC-1234-0001-0001'
          }
        }
      }
    }
    expect(component.vm.getPartialSelectionStatus(product)).toBeFalsy()
  })
  it('getSelectedProductLength', () => {
    component.vm._props.selectedProducts = null
    expect(component.vm.getSelectedProductLength).toEqual(0)
  })
  it('getVariantSelectedStatusByTotalItems', () => {
    expect(component.vm.getVariantSelectedStatusByTotalItems(2, {}, {itemData: {}})).toEqual(false)
  })
  it('getSelectAll', () => {
    component.vm._props.selectedProducts = {'productSkuName': {productSku: 'productSkuName'}}
    component.vm._props.productTableData = { content: [{productSku: 'productSkuName'}] }
    expect(component.vm.getSelectAll).toBe(true)
  })
  it('getMaxSelectionStatus', () => {
    component.vm._props.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        totalItemsCount: 1,
        itemData: {
          'ABC-1234-0001-0001': {
            itemSku: 'ABC-1234-0001-0001',
            itemName: 'test',
            offerPrice: 123
          }
        }
      }
    }
    expect(component.vm.getMaxSelectionStatus).toBeTruthy()
  })

  it('getMaxSelectionStatus', () => {
    useCommonStore().mutateFeatureSwitchData({qrSelectionThreshold: 2})
    component.vm._props.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        totalItemsCount: 2,
        itemData: {
          'ABC-1234-0001-0001': {
            itemSku: 'ABC-1234-0001-0001',
            itemName: 'test',
            offerPrice: 123
          }
        }
      }
    }
    expect(component.vm.getMaxSelectionStatus).toBeFalsy()
  })

  it('getMaxSelectionStatus', () => {
    useCommonStore().mutateFeatureSwitchData({qrSelectionThreshold: 2})
    component.vm._props.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        totalItemsCount: 1
      }
    }
    expect(component.vm.getMaxSelectionStatus).toBeFalsy()
  })

  it('getSelectedVariantItemsLength', () => {
    const variantData = {
      itemSku: 'ABC-1234-0001-0001',
      itemName: 'test',
      offerPrice: 123,
      productSku: 'ABC-1234-0001'
    }
    component.vm._props.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        totalItemsCount: 2,
        itemData: {
          'ABC-1234-0001-0001': {
            itemSku: 'ABC-1234-0001-0001',
            itemName: 'test',
            offerPrice: 123
          }
        }
      }
    }
    expect(component.vm.getSelectedVariantItemsLength(variantData)).toBeTruthy()
  })

  it('getSelectedVariantItemsLength', () => {
    const variantData = {
      itemSku: 'ABC-1234-0001-0002',
      itemName: 'test',
      offerPrice: 123,
      productSku: 'ABC-1234-0002'
    }
    component.vm._props.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        totalItemsCount: 2,
        itemData: {
          'ABC-1234-0001-0001': {
            itemSku: 'ABC-1234-0001-0001',
            itemName: 'test',
            offerPrice: 123
          }
        }
      }
    }
    expect(component.vm.getSelectedVariantItemsLength(variantData)).toBeFalsy()
  })

  it('getSelectedVariantItemsLength', () => {
    const variantData = {
      itemSku: 'ABC-1234-0001-0002',
      itemName: 'test',
      offerPrice: 123,
      productSku: 'ABC-1234-0001'
    }
    component.vm._props.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        totalItemsCount: 2
      }
    }
    expect(component.vm.getSelectedVariantItemsLength(variantData)).toBeFalsy()
  })
})
