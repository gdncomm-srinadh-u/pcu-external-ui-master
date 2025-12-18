import {shallowMount} from '@blibli/migration-vue-test-utils'
import ProductQrTableVariant from '@vue3/components/qr-code/js/product-qr-table-variant.js'
import { useCommonStore } from '@vue3/store/module/common-store'
import { createTestingPinia } from '@pinia/testing'
import { vitest, vi } from 'vitest'


describe('product-qr-table-variant.js', () => {
  let component
  global.open = vitest.fn()
  beforeEach(() => {
    component = shallowMount(ProductQrTableVariant, {
      propsData: {
        selectedPickUp: false,
        selectedProductData: {
          'ABC-1234-0001': {
            productSku: 'ABC-1234-0001',
            itemData: {
              'ABC-1234-0001-0001': {
                itemSku: 'ABC-1234-0001-0001'
              }
            }
          }
        },
        variantData: []
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    useCommonStore().mutateFeatureSwitchData({qrSelectionThreshold: 1})
  })
  it('getImage', () => {
    expect(component.vm.getImage('url', true)).toBe('/wcsstore/Indraprastha/images/catalog/full/url')
  })
  it('selectItemData', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.selectItemData({productSku: 'ABC-1234', itemSku: 'ABC-1234-0001'})
    expect(spy).toHaveBeenCalledWith('selectItem', {productSku: 'ABC-1234', itemSku: 'ABC-1234-0001'}, 0)
  })
  it('getItemSelectedStatus', () => {
    const productItem = {
      'ABC-1234': {
        productSku: 'ABC-1234',
        itemData: {
          'ABC-1234-0001': {
            itemSku: 'ABC-1234-0001'
          }
        }
      }
    }
    expect(component.vm.getItemSelectedStatus(productItem)).toBeFalsy()
  })
  it('getItemSelectedStatus', () => {
    const productItem = {
      productSku: 'ABC-1234-0001',
      itemSku: 'ABC-1234-0001-0001'
    }
    expect(component.vm.getItemSelectedStatus(productItem)).toBeTruthy()
  })

  it('getItemSelectedStatus', () => {
    const productItem = {
      productSku: 'ABC-1234-0001',
      itemSku: 'ABC-1234-0001-0001',
      ppCode: 'PP-0001'
    }
    component.vm._props.selectedPickUp = true
    expect(component.vm.getItemSelectedStatus(productItem)).toBeFalsy()
  })
  it('getMaxSelectionStatus', () => {
    component.vm._props.selectedProductData = {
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
    component.vm._props.selectedProductData = {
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
    component.vm._props.selectedProductData = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        totalItemsCount: 1
      }
    }
    expect(component.vm.getMaxSelectionStatus).toBeFalsy()
  })
})
