import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import L5ProductListing from '@vue3/components/product-assembly/js/l5-product-listing.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
setActivePinia(createPinia())

vi.mock('@vue3/api/qr-code-service', () => ({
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
}))

const useCommonStores = useCommonStore()
useCommonStores.featureSwitchData = {productBundlingEligibleMerchants: 'TD'}
useCommonStore().mutateBusinessPartner({company: {'merchantType': 'TD'}})

describe('L5ProductListing', () => {
  let component
  beforeEach(() => {
    component = shallowMount(L5ProductListing, {
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        l3ProductData: {
          "productSku": "FBB-60021-00031",
          "productName": "puol",
          "variantCount": 1,
          "categoryName": "Dekorasi taman",
          "imageUrl": "/catalog-image/110/MTA-48689183/puma_puol_full02_hsu0oi8y.jpg",
          "l5Count": 1
        },
        previouslySelectedItemSkuMap: {}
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

  it('getL5List', () => {
    expect(component.vm.getL5List(true)).toBeUndefined()
  })

  it('getL5List', () => {
    expect(component.vm.getL5List(false)).toBeUndefined()
  })

  it('getProductQrL5ListingSuccess', () => {
    const response = {
      body: {
        "success": true,
        "requestId": "saloni.farkya@gdn-commerce.com-e113cd45-f22c-413c-96b7-c5aafe54d99a",
        "content": [
          {
            "itemName": "JOdi testing Mnatpa COBaobca",
            "itemSku": "FBB-60021-00026-00001",
            "productName": null,
            "productSku": "FBB-60021-00026",
            "merchantCode": "FBB-60021",
            "itemCode": "MTA-48687052-00001",
            "mainImageUrl": "/catalog-image/104/MTA-48687052/nike_jodi_testing_mnatpa_full01_uh8w3xg.jpg",
            "itemAttributes": []
          },
          {
            "itemName": "JOdi testing Mnatpa Cobacoba2",
            "itemSku": "FBB-60021-00026-00002",
            "productName": null,
            "productSku": "FBB-60021-00026",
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
    }
    expect(component.vm.getProductQrL5ListingSuccess(response)).toBeUndefined()
  })

  it('getImage', () => {
    expect(component.vm.getImage('/106/MTA-0897945/puma_vendor_update_check_prod4_full05_qstthjs4.jpg'))
      .toEqual('/wcsstore/Indraprastha/images/catalog/full//106/MTA-0897945/puma_vendor_update_check_prod4_full05_qstthjs4.jpg')
  })

  it('selectItem if productSku is not present', () => {
    component.vm._props.previouslySelectedItemSkuMap = {
      'FBB-60021-00031': {
        'FBB-60021-00031-0001_CAT-02': {
        } 
      }
    }
    const item = {
      productSku: 'FBB-60021-00026',
      itemSku: 'FBB-60021-00026-0001',
      ppCode: 'CAT-01'
    }
    component.vm.selectItem(true, item)
    expect(component.vm.selectedItemMap['FBB-60021-00026']['FBB-60021-00026-0001_CAT-01'].isSelected).toBeTruthy()
  })

  it('selectItem if product sku is present already', () => {
    component.vm.selectedItemMap = {
      'FBB-60021-00031': {
        'FBB-60021-00031-0001_CAT-02': {
        } 
      }
    }
    const item = {
      productSku: 'FBB-60021-00031',
      itemSku: 'FBB-60021-00031',
      ppCode: 'CAT-01'
    }
    component.vm.selectItem(true, item)
    expect(component.vm.selectedItemMap['FBB-60021-00031']['FBB-60021-00031_CAT-01'].isSelected).toBeTruthy()
  })

  it('selectItem for unselecting L5', () => {
    component.vm.selectedItemMap = {
      'FBB-60021-00031': {
        'FBB-60021-00031-0001_CAT-02': {
        } 
      }
    }
    const item = {
      productSku: 'FBB-60021-00031',
      itemSku: 'FBB-60021-00031',
      ppCode: 'CAT-01'
    }
    component.vm.selectItem(false, item)
    expect(Object.keys(component.vm.selectedItemMap).length).toEqual(0)
  })

  it('selectItem if product sku is present already', () => {
    component.vm.selectedItemMap = {
      'FBB-60021-00031': {
        'FBB-60021-00031-0001_CAT-02': {
        },
        'FBB-60021-00031-0002_CAT-02': {
        } 
      }
    }
    const item = {
      productSku: 'FBB-60021-00031',
      itemSku: 'FBB-60021-00031-0001',
      ppCode: 'CAT-02'
    }
    component.vm.selectItem(false, item)
    expect(Object.keys(component.vm.selectedItemMap['FBB-60021-00031']).length).toEqual(1)
  })

  it('selectItem more than max allowed limit', () => {
    component.vm.selectedItemMap = {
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
    const item = {
      productSku: 'FBB-60021-00031',
      itemSku: 'FBB-60021-00031-0001',
      ppCode: 'CAT-02'
    }
    expect(component.vm.selectItem(true, item)).toBeUndefined()
  })
})
