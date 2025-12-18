import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import TransferRequestPopup from '@vue3/components/product-assembly/js/transfer-request-popup.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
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
                "itemSku": "FBB-60021-00030-00002",
                "productName": null,
                "productSku": "FBB-60021-00030",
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

describe('TransferRequestPopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(TransferRequestPopup, {
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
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

  it('updateStepperValue', () => {
    component.vm.updateStepperValue(2)
    expect(component.vm.activeStep).toBe(2)
  })

  it('getL3ProductListingSuccess', () => {
    const response = {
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
    }
    expect(component.vm.getL3ProductListingSuccess(response)).toBeUndefined()
  })
  it('getImage', () => {
    expect(component.vm.getImage('/106/MTA-0897945/puma_vendor_update_check_prod4_full05_qstthjs4.jpg'))
      .toEqual('/wcsstore/Indraprastha/images/catalog/full//106/MTA-0897945/puma_vendor_update_check_prod4_full05_qstthjs4.jpg')
  })
  it('getPaginatedData', () => {
    component.vm.getPaginatedData(1)
    expect(component.vm.childSkuListingParams.page).toEqual(0)
  })
  it('getL4ProductList', () => {
    component.vm.getL4ProductList(['abc'], 'FBB-60021-00030')
    expect(component.vm.childSkuListingParams.page).toEqual(0)
  })
  it('getL4ProductList else case', () => {
    component.vm.getL4ProductList([], 'FBB-60021-00030')
    expect(component.vm.childSkuListingParams.page).toEqual(0)
  })
  it('getL4ProductList if else case', () => {
    component.vm.l4ListingResponseMap = {
      'FBB-60021-00030' : [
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
          "itemSku": "FBB-60021-00030-00002",
          "productName": null,
          "productSku": "FBB-60021-00030",
          "merchantCode": "FBB-60021",
          "itemCode": "MTA-48687052-00002",
          "mainImageUrl": "/catalog-image/104/MTA-48687052/nike_jodi_testing_mnatpa_full01_uh8w3xg.jpg",
          "itemAttributes": []
        }
      ]
    }
    component.vm.getL4ProductList(['abc'],'FBB-60021-00030')
    expect(component.vm.childSkuListingParams.page).toEqual(0)
  })
  it('getL4ProductListSuccess else case', () => {
    component.vm.getL4ProductListSuccess({body: {'content': []}})
    expect(component.vm.getL4ProductListSuccess({body: {'content': []}})).toBeUndefined()
  })
  it('selectedItem activeStep 1', () => {
    component.vm.activeStep = 1
    expect(component.vm.selectedItem({
      "productSku": "FBB-60021-00030",
      "productName": "pulu",
      "variantCount": 1,
      "categoryName": "Figure Lainnya",
      "imageUrl": "/catalog-image/109/MTA-48689182/puma_pulu_full01_tylazolr.jpg",
      "l5Count": 1
    }, true)).toBeUndefined()
  })
  it('selectedItem else case', () => {
    component.vm.activeStep = 2
    expect(component.vm.selectedItem({
      "itemName": "JOdi testing Mnatpa Cobacoba2",
      "itemSku": "FBB-60021-00030-00002",
      "productName": null,
      "productSku": "FBB-60021-00030",
      "merchantCode": "FBB-60021",
      "itemCode": "MTA-48687052-00002",
      "imageUrl": "/catalog-image/104/MTA-48687052/nike_jodi_testing_mnatpa_full01_uh8w3xg.jpg",
      "itemAttributes": []
    })).toBeUndefined()
  })
  it('selectedItem else case', () => {
    component.vm.activeStep = 1
    expect(component.vm.selectedItem({
      item: {
        itemName: "JOdi testing Mnatpa Cobacoba2",
        itemSku: "FBB-60021-00030-00002",
        itemCode: "MTA-48687052-00002",
      },
      "productName": null,
      "productSku": "FBB-60021-00030",
      "merchantCode": "FBB-60021",
      "mainImageUrl": "/catalog-image/104/MTA-48687052/nike_jodi_testing_mnatpa_full01_uh8w3xg.jpg",
      "itemAttributes": []
    }, true)).toBeUndefined()
  })
  it('getFlagBasedOnActiveStep activeStep 2', () => {
    component.vm.activeStep = 2
    expect(component.vm.getFlagBasedOnActiveStep).toBe('selectedProductAtStep2')
  })
  it('getFlagBasedOnActiveStep activeStep 1', () => {
    component.vm.activeStep = 1
    expect(component.vm.getFlagBasedOnActiveStep).toBe('selectedProductAtStep1')
  })
  it('updateSelectedProduct', () => {
    expect(component.vm.updateSelectedProduct()).toBeUndefined()
  })
  it('isButtonDisabled', () => {
    expect(component.vm.isButtonDisabled({step: '1'})).toBeFalsy()
  })
  it('emitClosePopup', () => {
    expect(component.vm.emitClosePopup()).toBeUndefined()
  })
  it('selectedFilters if and else case', () => {
    expect(component.vm.selectedFilters({}, 'reset')).toBeUndefined()
    expect(component.vm.selectedFilters({}, '')).toBeUndefined()
  })
  it('updateL3listing', () => {
    const response =[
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
    ]
    component.vm.l3ListingResponseMap = {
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
      ]
    } 
    expect(component.vm.updateL3listing(response)).toBeUndefined()
  })
})
