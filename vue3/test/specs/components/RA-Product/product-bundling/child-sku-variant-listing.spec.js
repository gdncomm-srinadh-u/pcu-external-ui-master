import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ChildSkuVariantListing from '@vue3/components/RA-Product/product-bundling/js/child-sku-variant-listing.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
setActivePinia(createPinia())

vi.mock('@vue3/api/qr-code-service', () => {
  return {
    default: {
      getProductQrL4Listing: vi.fn((params, success, errorHandler) => {
        success({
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
        })
        errorHandler({body: {errorMessage: 'some Error'}})
      })
    }
  }
})

const useCommonStores = useCommonStore()
useCommonStores.featureSwitchData = {productBundlingEligibleMerchants: 'TD'}
useCommonStore().mutateBusinessPartner({company: {'merchantType': 'TD'}})

describe('ChildSkuVariantListing', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ChildSkuVariantListing, {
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
        preiviouslySelectedItemMap: {},
        totalSelectedL4Count: 0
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

  it('getL4List is getting opened', () => {
    component.vm.openAccordion = [{}]
    expect(component.vm.getL4List()).toBeUndefined()
  })

  it('getL4List is getting opened and L4ItemsByProductSku is present', () => {
    component.vm.L4ItemsByProductSku = [{
      "itemName": "JOdi testing Mnatpa COBaobca",
      "itemSku": "FBB-60021-00026-00001",
      "productName": null,
      "productSku": "FBB-60021-00026",
      "merchantCode": "FBB-60021",
      "itemCode": "MTA-48687052-00001",
      "mainImageUrl": "/catalog-image/104/MTA-48687052/nike_jodi_testing_mnatpa_full01_uh8w3xg.jpg",
      "itemAttributes": []
    }]
    expect(component.vm.getL4List()).toBeUndefined()
  })

  it('getL4List is getting closed', () => {
    component.vm.openAccordion = [{}]
    component.vm.L4ItemsByProductSku = []
    expect(component.vm.getL4List()).toBeUndefined()
  })

  it('getSelectedItemSkuCount', () => {
    expect(component.vm.getSelectedItemSkuCount).toBe(0)
  })

  it('getSelectedItemSkuCount when item is already selected', () => {
    component.vm.selectItem(true, {productSku: 'FBB-60021-00031', itemSku: 'FBB-60021-00031-00001'})
    expect(component.vm.getSelectedItemSkuCount).toBe(1)
  })

  it('getSelectedItemSkuCount', () => {
    component.vm.selectItem(true, {productSku: 'FBB-60021-00030', itemSku: 'FBB-60021-00030-00001'})
    expect(component.vm.getSelectedItemSkuCount).toBe(0)
  })

  it('getSelectedItemSkuCount when already max limit is reached', () => {
    component.vm._props.totalSelectedL4Count = 10
    component.vm.selectItem(true, {productSku: 'FBB-60021-00030', itemSku: 'FBB-60021-00030-00001'})
    expect(component.vm.getSelectedItemSkuCount).toBe(0)
  })

  it('watch preiviouslySelectedItemMap', () => {
    const itemMap = {}
    component.vm.$options.watch.preiviouslySelectedItemMap.call(component.vm, itemMap)
    expect(component.vm.selectedItemMap).toEqual(itemMap)
  })

  it('selectItem', () => {
    component.vm.selectItem(true, {productSku: 'FBB-60021-00031', itemSku: 'FBB-60021-00031-00001'})
    expect(component.vm.selectedItemMap['FBB-60021-00031-00001'].isSelected).toBeTruthy()
  })

  it('getProductQrL4ListingSuccess', () => {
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
    expect(component.vm.getProductQrL4ListingSuccess(response)).toBeUndefined()
  })

  it('getImage', () => {
    expect(component.vm.getImage('/106/MTA-0897945/puma_vendor_update_check_prod4_full05_qstthjs4.jpg'))
      .toEqual('/wcsstore/Indraprastha/images/catalog/full//106/MTA-0897945/puma_vendor_update_check_prod4_full05_qstthjs4.jpg')
  })
})
