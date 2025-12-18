import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import L3ProductListing from '@vue3/components/product-assembly/js/l3-product-listing.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
setActivePinia(createPinia())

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
      getProductQrL5Listing: vi.fn((params, success, errorHandler) => {
        success({
          body: {
            "success": true,
            "requestId": "saloni.farkya@gdn-commerce.com-e113cd45-f22c-413c-96b7-c5aafe54d99a",
            "content": [
              {
                'productSku': 'TEB-24219-00114',
                'itemName': 'TestQA Mar16 HK 1pp1',
                'imageUrl': '/454/htc_testqa-mar16-hk-1_full01.jpg',
                'pickupPointName': 'kota jakarta',
                'pickupPointCode': 'CAT-01'
              },
              {
                'productSku': 'TEB-24219-00114',
                'itemName': 'TestQA Mar16 HK 1pp2',
                'imageUrl': '/454/htc_testqa-mar16-hk-1_full01.jpg',
                'pickupPointName': 'kota jakarta',
                'pickupPointCode': 'CAT-01'
              },
              {
                'productSku': 'TEB-24219-00114',
                'itemName': 'TestQA Mar16 HK 1pp3',
                'imageUrl': '/454/htc_testqa-mar16-hk-1_full01.jpg',
                'pickupPointName': 'kota jakarta',
                'pickupPointCode': 'CAT-01'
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

describe('L3ProductListing', () => {
  let component
  beforeEach(() => {
    component = shallowMount(L3ProductListing, {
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
        previousSelectedProductsListMap: {}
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

  it('getImage', () => {
    expect(component.vm.getImage('/106/MTA-0897945/puma_vendor_update_check_prod4_full05_qstthjs4.jpg'))
      .toEqual('/wcsstore/Indraprastha/images/catalog/full//106/MTA-0897945/puma_vendor_update_check_prod4_full05_qstthjs4.jpg')
  })

  it('selectProduct which has only one L5', () => {
    const selectedProduct = {
      productSku: 'FBB-60021-00031',
      l5Count: 1,
      item: {
        itemSku: 'FBB-60021-00031-0001',
        pickupPointCode: 'PP-1234'
      }
    }
    component.vm.selectProduct(true, selectedProduct, 0)
    expect(component.vm.selectedItemSkuMap['FBB-60021-00031']['FBB-60021-00031-0001_PP-1234'].isSelected).toBeTruthy()
  })

  it('selectProduct which has more than one L5 ', () => {
    const selectedProduct = {
      productSku: 'FBB-60021-00031',
      l5Count: 3
    }
    expect(component.vm.selectProduct(true, selectedProduct, 0)).toBeUndefined()
  })

  it('selectProduct function when unselect a product', () => {
    const selectedProduct = {
      productSku: 'FBB-60021-00031',
      l5Count: 3
    }
    component.vm.selectProduct(false, selectedProduct, 0)
    expect(component.vm.l3ProductData.content[0].isSelected).toBeFalsy()
  })

  it('selectProduct more than allowed limit', () => {
    component.vm.selectedItemSkuMap = {
      'FBB-60021-00031': {'FBB-60021-00031-0001': {}},
      'FBB-60021-00032': {'FBB-60021-00032-0001': {}},
      'FBB-60021-00033': {'FBB-60021-00033-0001': {}},
      'FBB-60021-00034': {'FBB-60021-00034-0001': {}},
      'FBB-60021-00035': {'FBB-60021-00035-0001': {}},
      'FBB-60021-00036': {'FBB-60021-00036-0001': {}},
      'FBB-60021-00037': {'FBB-60021-00037-0001': {}},
      'FBB-60021-00038': {'FBB-60021-00038-0001': {}},
      'FBB-60021-00039': {'FBB-60021-00039-0001': {}},
      'FBB-60021-00040': {'FBB-60021-00040-0001': {}},
      'FBB-60021-00041': {'FBB-60021-00041-0001': {}},
      'FBB-60021-00042': {'FBB-60021-00042-0001': {}},
      'FBB-60021-00043': {'FBB-60021-00043-0001': {}},
      'FBB-60021-00044': {'FBB-60021-00044-0001': {}},
      'FBB-60021-00045': {'FBB-60021-00045-0001': {}},
      'FBB-60021-00046': {'FBB-60021-00046-0001': {}},
      'FBB-60021-00047': {'FBB-60021-00047-0001': {}},
      'FBB-60021-00048': {'FBB-60021-00048-0001': {}},
      'FBB-60021-00049': {'FBB-60021-00049-0001': {}},
      'FBB-60021-00050': {'FBB-60021-00050-0001': {}},
      'FBB-60021-00051': {'FBB-60021-00051-0001': {}},
    }
    const selectedProduct = {
      productSku: 'FBB-60021-00031',
      l5Count: 3
    }
    expect(component.vm.selectProduct(true, selectedProduct, 0)).toBeUndefined()
  })

  it('getProductQrL5ListingSuccess more than allowed limit', () => {
    component.vm.selectedItemSkuMap = {
      'FBB-60021-00031': {'FBB-60021-00031-0001': {}},
      'FBB-60021-00032': {'FBB-60021-00032-0001': {}},
      'FBB-60021-00033': {'FBB-60021-00033-0001': {}},
      'FBB-60021-00034': {'FBB-60021-00034-0001': {}},
      'FBB-60021-00035': {'FBB-60021-00035-0001': {}},
      'FBB-60021-00036': {'FBB-60021-00036-0001': {}},
      'FBB-60021-00037': {'FBB-60021-00037-0001': {}},
      'FBB-60021-00038': {'FBB-60021-00038-0001': {}},
      'FBB-60021-00039': {'FBB-60021-00039-0001': {}},
      'FBB-60021-00040': {'FBB-60021-00040-0001': {}},
      'FBB-60021-00041': {'FBB-60021-00041-0001': {}},
      'FBB-60021-00042': {'FBB-60021-00042-0001': {}},
      'FBB-60021-00043': {'FBB-60021-00043-0001': {}},
      'FBB-60021-00044': {'FBB-60021-00044-0001': {}},
      'FBB-60021-00045': {'FBB-60021-00045-0001': {}},
      'FBB-60021-00046': {'FBB-60021-00046-0001': {}},
      'FBB-60021-00047': {'FBB-60021-00047-0001': {}},
      'FBB-60021-00048': {'FBB-60021-00048-0001': {}},
      'FBB-60021-00049': {'FBB-60021-00049-0001': {}},
      'FBB-60021-00050': {'FBB-60021-00050-0001': {}},
      'FBB-60021-00051': {'FBB-60021-00051-0001': {}},
    }
    const response = {
      body: {
        content: [{
          'productSku': 'TEB-24219-001142',
          'itemSku': 'TEB-24219-001142-0003',
          'itemName': 'TestQA Mar16 HK 1pp1',
          'imageUrl': '/454/htc_testqa-mar16-hk-1_full01.jpg',
          'ppCodeName': 'kota jakarta',
          'ppCode': 'CAT-01'
        }, {
          'productSku': 'TEB-24219-001142',
          'itemSku': 'TEB-24219-001142-0003',
          'itemName': 'TestQA Mar16 HK 1pp1',
          'imageUrl': '/454/htc_testqa-mar16-hk-1_full01.jpg',
          'ppCodeName': 'kota jakarta 2',
          'ppCode': 'CAT-02'
        }]
      }
    }
    expect(component.vm.getProductQrL5ListingSuccess(response)).toBeUndefined()
  })

  it('getProductQrL5ListingSuccess more than allowed limit', () => {
    component.vm.selectedItemSkuMap = {
      'FBB-60021-00031': {'FBB-60021-00031-0001': {}},
      'FBB-60021-00032': {'FBB-60021-00032-0001': {}},
      'FBB-60021-00033': {'FBB-60021-00033-0001': {}},
      'FBB-60021-00034': {'FBB-60021-00034-0001': {}},
      'FBB-60021-00035': {'FBB-60021-00035-0001': {}},
      'FBB-60021-00036': {'FBB-60021-00036-0001': {}},
      'FBB-60021-00037': {'FBB-60021-00037-0001': {}},
      'FBB-60021-00038': {'FBB-60021-00038-0001': {}},
      'FBB-60021-00039': {'FBB-60021-00039-0001': {}},
      'FBB-60021-00040': {'FBB-60021-00040-0001': {}},
      'FBB-60021-00041': {'FBB-60021-00041-0001': {}},
      'FBB-60021-00042': {'FBB-60021-00042-0001': {}},
      'FBB-60021-00043': {'FBB-60021-00043-0001': {}},
      'FBB-60021-00044': {'FBB-60021-00044-0001': {}},
      'FBB-60021-00045': {'FBB-60021-00045-0001': {}},
      'FBB-60021-00046': {'FBB-60021-00046-0001': {}},
      'FBB-60021-00047': {'FBB-60021-00047-0001': {}},
      'FBB-60021-00048': {'FBB-60021-00048-0001': {}},
      'FBB-60021-00049': {'FBB-60021-00049-0001': {}},
    }
    const response = {
      body: {
        content: [{
          'productSku': 'TEB-24219-001142',
          'itemSku': 'TEB-24219-001142-0003',
          'itemName': 'TestQA Mar16 HK 1pp1',
          'imageUrl': '/454/htc_testqa-mar16-hk-1_full01.jpg',
          'ppCodeName': 'kota jakarta',
          'ppCode': 'CAT-01'
        }, {
          'productSku': 'TEB-24219-001142',
          'itemSku': 'TEB-24219-001142-0003',
          'itemName': 'TestQA Mar16 HK 1pp1',
          'imageUrl': '/454/htc_testqa-mar16-hk-1_full01.jpg',
          'ppCodeName': 'kota jakarta 2',
          'ppCode': 'CAT-02'
        }, {
          'productSku': 'TEB-24219-001142',
          'itemSku': 'TEB-24219-001142-0003',
          'itemName': 'TestQA Mar16 HK 1pp1',
          'imageUrl': '/454/htc_testqa-mar16-hk-1_full01.jpg',
          'ppCodeName': 'kota jakarta 2',
          'ppCode': 'CAT-02'
        }]
      }
    }
    expect(component.vm.getProductQrL5ListingSuccess(response)).toBeUndefined()
  })

  it('updateSelectedItem', () => {
    const selectedItemMap = {
      'FBB-60021-00031': {
        'FBB-60021-00031-0001_CAT-01': {}
      }
    }
    const l3ProductData = {
      productSku: 'FBB-60021-00031'
    }
    component.vm.l3ProductData = {
      "content": [
        {
          'isSelected': true,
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
    component.vm.updateSelectedItem(selectedItemMap, l3ProductData)
    expect(component.vm.l3ProductData.content[0].isSelected).toBeTruthy()
  })

  it('updateSelectedItem', () => {
    const selectedItemMap = {
      'FBB-60021-00032': {
        'FBB-60021-00032-0001_CAT-02': {

        } 
      }
    }
    const l3ProductData = {
      productSku: 'FBB-60021-00031'
    }
    component.vm.l3ProductData = {
      "content": [
        {
          'isSelected': true,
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
    component.vm.updateSelectedItem(selectedItemMap, l3ProductData)
    expect(component.vm.l3ProductData.content[0].isSelected).toBeFalsy()
  })
  
  it('checkIfPartialL5Selected', () => {
    const l3ProductData = {
      productSku: 'FBB-60021-00031',
      l5Count: 1
    }
    component.vm.selectedItemSkuMap = {
      'FBB-60021-00032': {
        'FBB-60021-00032-0001_CAT-02': {
        } 
      }
    }
    expect(component.vm.checkIfPartialL5Selected(l3ProductData)).toBeFalsy()
  })

  it('checkIfPartialL5Selected', () => {
    const l3ProductData = {
      productSku: 'FBB-60021-00031',
      l5Count: 2
    }
    component.vm.selectedItemSkuMap = {
      'FBB-60021-00031': {
        'FBB-60021-00031-0001_CAT-02': {
        } 
      }
    }
    expect(component.vm.checkIfPartialL5Selected(l3ProductData)).toBeTruthy()
  })
})
