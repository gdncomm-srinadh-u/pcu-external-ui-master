import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import i18n from '@vue3/i18n'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import {maxAllowedChildSku} from '@vue3/app-constants/bundling-constant'

setActivePinia(createPinia())
import ChildSkuSelectionListing from '@vue3/components/RA-Product/product-bundling/js/child-sku-selection-listing.js'


vi.mock('@vue3/api/qr-code-service', () => {
  return {
    default: {
      getProductQrL3Listing: vi.fn((params, payload, success, errorHandler) => {
        success({
          body: {
            "success": true,
            "requestId": "local.testing@gdn-commerce.com-6bc6d33e-2713-47c8-b84b-28c37c351373",
            "content": [
              {
                "productSku": "FBB-60021-00031",
                "productName": "puol",
                "variantCount": 1,
                "categoryName": "Dekorasi taman",
                "imageUrl": "/catalog-image/110/MTA-48689183/puma_puol_full02_hsu0oi8y.jpg",
                "l5Count": 1
              },
              {
                "productSku": "FBB-60021-00030",
                "productName": "pulu",
                "variantCount": 1,
                "categoryName": "Figure Lainnya",
                "imageUrl": "/catalog-image/109/MTA-48689182/puma_pulu_full01_tylazolr.jpg",
                "l5Count": 1
              }
            ],
            'metadata': {
              'page': 0,
              'size': 25,
              'totalItems': 2
            }
          }
        })
        errorHandler({body: {errorMessage: 'some Error'}})
      }),
      getProductQrL4Listing: vi.fn((params, success, errorHandler) => {
        success({
          body: {
            "success": true,
            "requestId": "saloni.farkya@gdn-commerce.com-e113cd45-f22c-413c-96b7-c5aafe54d99a",
            "content": [
              {
                "itemName": "JOdi testing Mnatpa COBaobca",
                "itemSku": "FBB-60021-00030-00001",
                "productName": null,
                "productSku": "FBB-60021-00030",
                "merchantCode": "FBB-60021",
                "itemCode": "MTA-48687052-00001",
                "mainImageUrl": "/catalog-image/104/MTA-48687052/nike_jodi_testing_mnatpa_full01_uh8w3xg.jpg",
                "itemAttributes": []
              },
              {
                "itemName": "JOdi testing Mnatpa Cobacoba2",
                "itemSku": "FBB-60021-00031-00002",
                "productName": null,
                "productSku": "FBB-60021-00031",
                "merchantCode": "FBB-60021",
                "itemCode": "MTA-48687052-00002",
                "mainImageUrl": "/catalog-image/104/MTA-48687052/nike_jodi_testing_mnatpa_full01_uh8w3xg.jpg",
                "itemAttributes": []
              }
            ],
            "metadata": {
              "page": 0,
              "size": 2,
              "totalItems": 2
            }
          }
        })
        errorHandler({body: {errorMessage: 'some Error'}})
      })
    }
  }
})

describe('ChildSkuSelectionListing', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ChildSkuSelectionListing, {
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        l3ListingData: {
          "content": [
            {
              "productSku": "FBB-60021-00031",
              "productName": "puol",
              "variantCount": 1,
              "categoryName": "Dekorasi taman",
              "imageUrl": "/catalog-image/110/MTA-48689183/puma_puol_full02_hsu0oi8y.jpg",
              "l5Count": 1
            },
            {
              "productSku": "FBB-60021-00030",
              "productName": "pulu",
              "variantCount": 1,
              "categoryName": "Figure Lainnya",
              "imageUrl": "/catalog-image/109/MTA-48689182/puma_pulu_full01_tylazolr.jpg",
              "l5Count": 1
            }
          ],
          'metadata': {
            'page': 0,
            'size': 25,
            'totalItems': 2
          }
        },
        preiviouslySelectedItemMap: {},
        totalSelectedL4Count: 0
      },
      i18n,
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('updateSelectedItemMap', () => {
    const l3Product = {
      productSku: 'FBB-60021-00030', variantCount: 3, item: {itemSku: 'FBB-60021-00030-00001'}
    }
    component.vm.updateSelectedItemMap(l3Product)
    expect(component.emitted('updateSelectedItemMap')).toBeTruthy()
  })

  it('getL4ItemsByProductSku first if when checkbox is checked and last one can be added and show error as two item is there in response', () => {
    const l3Product = {
      productSku: 'FBB-60021-00030', variantCount: 3, item: {itemSku: 'FBB-60021-00030-00001'}
    }
    component.vm._props.totalSelectedL4Count = 9
    component.vm.getL4ItemsByProductSku(true, l3Product, 0)
    // expect(component.emitted('updateSelectedItemMap')).toBeTruthy()
  })

  it('getL4ItemsByProductSku first if when checkbox is unchecked', () => {
    const l3Product = {
      productSku: 'FBB-60021-00030', variantCount: 3, item: {itemSku: 'FBB-60021-00030-00001'}
    }
    component.vm._props.totalSelectedL4Count = 12
    expect(component.vm.getL4ItemsByProductSku(false, l3Product, 0)).toBeUndefined()
  })

  it('getL4ItemsByProductSku first if when checkbox is checked and and max limit is reached', () => {
    const l3Product = {
      productSku: 'FBB-60021-00030', variantCount: 3, item: {itemSku: 'FBB-60021-00030-00001'}
    }
    component.vm._props.totalSelectedL4Count = 10
    const spy = vi.spyOn(component.vm, 'showErrorToaster')
    component.vm.getL4ItemsByProductSku(true, l3Product, 0)
    expect(spy).toHaveBeenCalled()
  })

  it('getL4ItemsByProductSku first if when checkbox is checked', () => {
    const l3Product = {
      productSku: 'FBB-60021-00030', variantCount: 3, item: {itemSku: 'FBB-60021-00030-00001'}
    }
    component.vm._props.totalSelectedL4Count = 9
    component.vm.getL4ItemsByProductSku(true, l3Product, 0)
    const spy = vi.spyOn(component.vm, 'showErrorToaster')
  })

  it('getL4ItemsByProductSku first if when checkbox is checked', () => {
    const l3Product = {
      productSku: 'FBB-60021-00030', variantCount: 3, item: {itemSku: 'FBB-60021-00030-00001'}
    }
    component.vm.getL4ItemsByProductSku(true, l3Product, 0)
    component.vm.getL4ItemsByProductSku(true, l3Product, 0)
    component.vm._props.totalSelectedL4Count = 9
    component.vm.getL4ItemsByProductSku(true, l3Product, 0)
    // expect(component.emitted('updateSelectedItemMap')).toBeTruthy()
  })

  it('getL4ItemsByProductSku first if when checkbox is checked', () => {
    const l3Product = {
      productSku: 'FBB-60021-00030', variantCount: 3, item: {itemSku: 'FBB-60021-00030-00001'}
    }
    component.vm.selectedItemMap = {
      'FBB-60021-00030-00001': {productSku: 'FBB-60021-00030', isSelected: false},
      'FBB-60021-00031-00001': {productSku: 'FBB-60021-00030', isSelected: false}
    }
    component.vm.getL4ItemsByProductSku(true, l3Product, 0)
    component.vm.getL4ItemsByProductSku(true, l3Product, 0)
    component.vm._props.totalSelectedL4Count = 9
    component.vm.getL4ItemsByProductSku(true, l3Product, 0)
    // expect(component.emitted('updateSelectedItemMap')).toBeTruthy()
  })

  it('getL4ItemsByProductSku', () => {
    const l3Product = {
      productSku: 'FBB-60021-00030', variantCount: 1, item: {itemSku: 'FBB-60021-00030-00001'}
    }
    component.vm.getL4ItemsByProductSku(true, l3Product, 0)
    expect(component.emitted('updateSelectedItemMap')).toBeTruthy()
  })

  it('getL4ItemsByProductSku - totalSelectedL4Count is reached max limit', () => {
    component.vm._props.totalSelectedL4Count = 10
    const l3Product = {
      productSku: 'FBB-60021-00030', variantCount: 1, item: {itemSku: 'FBB-60021-00030-00001'}
    }
    const spy = vi.spyOn(component.vm, 'showErrorToaster')
    component.vm.getL4ItemsByProductSku(true, l3Product, 0)
    expect(spy).toHaveBeenCalled()
  })

  it('getL4ItemsByProductSku when checkbox is unchecked and variant count is 1', () => {
    const l3Product = {
      productSku: 'FBB-60021-00030', variantCount: 1, item: {itemSku: 'FBB-60021-00030-00001'}
    }
    component.vm.getL4ItemsByProductSku(false, l3Product, 0)
    expect(component.emitted('updateSelectedItemMap')).toBeTruthy()
  })

  it('getL4ItemsByProductSku when checkbox is unchecked and variant count is more than 1', () => {
    const l3Product = {
      productSku: 'FBB-60021-00030', variantCount: 3, item: {itemSku: 'FBB-60021-00030-00001'}
    }
    component.vm.selectedItemMap = {'FBB-60021-00030-00001': {productSku: 'FBB-60021-00030', isSelected: true}}
    component.vm.getL4ItemsByProductSku(false, l3Product, 0)
    expect(component.emitted('updateSelectedItemMap')).toBeTruthy()
  })

  it('getL4ItemsByProductSku when checkbox is unchecked and variant count is more than 1 to cover inner else case', () => {
    const l3Product = {
      productSku: 'FBB-60021-00030', variantCount: 3, item: {itemSku: 'FBB-60021-00030-00001'}
    }
    component.vm.selectedItemMap = {'FBB-60021-00031-00001': {productSku: 'FBB-60021-00031', isSelected: true}}
    component.vm.getL4ItemsByProductSku(false, l3Product, 0)
    expect(component.emitted('updateSelectedItemMap')).toBeTruthy()
  })

  it('getL4ItemsByProductSku when variant count is not present', () => {
    const l3Product = {
      productSku: 'FBB-60021-00030', item: {itemSku: 'FBB-60021-00030-00001'}
    }
    component.vm.getL4ItemsByProductSku(false, l3Product, 0)
    expect(component.emitted('updateSelectedItemMap')).toBeUndefined()
  })

  it('isPartiallySelected when variant is 1', () => {
    const l3Product = {
      productSku: 'FBB-60021-00030',
      variantCount: 1
    }
    expect(component.vm.isPartiallySelected(l3Product)).toBeFalsy()
  })

  it('isPartiallySelected when variant is more than 1', () => {
    const l3Product = {
      productSku: 'FBB-60021-00030',
      variantCount: 3
    }
    component.vm.selectedItemMap = {'FBB-60021-00030-00001': {productSku: 'FBB-60021-00030', isSelected: true}}
    expect(component.vm.isPartiallySelected(l3Product)).toBeTruthy()
  })

  it('isPartiallySelected when variant is more than 1 when all are not already selected', () => {
    const l3Product = {
      productSku: 'FBB-60021-00030',
      variantCount: 3
    }
    component.vm.selectedItemMap = {'FBB-60021-00030-00001': {productSku: 'FBB-60021-00030', isSelected: false}}
    expect(component.vm.isPartiallySelected(l3Product)).toBeFalsy()
  })

  it('init to cover already selected items', (() => {
    component = shallowMount(ChildSkuSelectionListing, {
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        l3ListingData: {
          "content": [
            {
              "productSku": "FBB-60021-00031",
              "productName": "puol",
              "variantCount": 1,
              "categoryName": "Dekorasi taman",
              "imageUrl": "/catalog-image/110/MTA-48689183/puma_puol_full02_hsu0oi8y.jpg",
              "l5Count": 1,
              "item": {
                "itemSku": "FBB-60021-00031-00001",
                "productSku": "FBB-60021-00031",
              }
            },
            {
              "productSku": "FBB-60021-00030",
              "productName": "pulu",
              "variantCount": 1,
              "categoryName": "Figure Lainnya",
              "imageUrl": "/catalog-image/109/MTA-48689182/puma_pulu_full01_tylazolr.jpg",
              "l5Count": 1,
              "item": {
                "itemSku": "FBB-60021-00030-00001",
                "productSku": "FBB-60021-00030",
              }
            }
          ],
          'metadata': {
            'page': 0,
            'size': 25,
            'totalItems': 2
          }
        },
        preiviouslySelectedItemMap: {
          "FBB-60021-00030-00001": {
            "productSku": "FBB-60021-00030",
            "itemSku": "FBB-60021-00030-00001",
            "isSelected": true
          }
        }
      },
      i18n,
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    expect(component.vm.isPartiallySelected(component.vm.selectedItemMap)).toBeFalsy()
  }))
  it('init to cover when l3ListingData is empty ', (() => {
    component = shallowMount(ChildSkuSelectionListing, {
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        l3ListingData: {},
        preiviouslySelectedItemMap: {
          "FBB-60021-00030-00001": {
            "productSku": "FBB-60021-00030",
            "itemSku": "FBB-60021-00030-00001",
            "isSelected": true
          }
        }
      },
      i18n,
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    expect(component.vm.isPartiallySelected(component.vm.selectedItemMap)).toBeFalsy()
  }))

  it('getImage', () => {
    expect(component.vm.getImage('/106/MTA-0897945/puma_vendor_update_check_prod4_full05_qstthjs4.jpg'))
      .toEqual('/wcsstore/Indraprastha/images/catalog/full//106/MTA-0897945/puma_vendor_update_check_prod4_full05_qstthjs4.jpg')
  })

  it('getProductQrL4ListingSuccess', () => {
    component.vm._props.totalSelectedL4Count = 12
    const response = {
      body: {
        content: []
      }
    }
    expect(component.vm.getProductQrL4ListingSuccess(response, 0, 'ABC123')).toBeUndefined()
  })
  it('getProductQrL4ListingSuccess', () => {
    component.vm._props.totalSelectedL4Count = 9
    const response = {
      body: {
        content: [{
        }, {
        }]
      }
    }
    expect(component.vm.getProductQrL4ListingSuccess(response, 0, 'ABC123')).toBeUndefined()
  })
  it('getProductQrL4ListingSuccess', () => {
    component.vm._props.totalSelectedL4Count = 5
    const response = {
      body: {
        content: [{
        }, {
        }]
      }
    }
    expect(component.vm.getProductQrL4ListingSuccess(response, 0, 'ABC123')).toBeUndefined()
  })
  it('getL4ItemsByProductSku when variant count is not present', () => {
    component.vm._props.totalSelectedL4Count = 9
    component.vm.L4ItemsByProductSkuMap = {
      'FBB-60021-00030': 'hii'
    }
    const l3Product = {
      productSku: 'FBB-60021-00030', item: {itemSku: 'FBB-60021-00030-00001'}, variantCount: 0
    }
    component.vm.selectedItemMap = {
      'FBB-60021-00030-00001': {productSku: 'FBB-60021-00030', isSelected: false},
      'FBB-60021-00031-00001': {productSku: 'FBB-60021-00030', isSelected: false}
    }
    expect(component.vm.getL4ItemsByProductSku(true, l3Product, 0)).toBeUndefined()
  })
})
