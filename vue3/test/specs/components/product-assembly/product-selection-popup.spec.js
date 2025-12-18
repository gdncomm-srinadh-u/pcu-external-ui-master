import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ProductSelectionPopup from '@vue3/components/product-assembly/js/product-selection-popup.js'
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
            'success': true,
            'requestId': 'local.testing@gdn-commerce.com-6bc6d33e-2713-47c8-b84b-28c37c351373',
            'content': [
              {
                'productSku': 'FBB-60021-00031',
                'productName': 'puol',
                'variantCount': 1,
                'categoryName': 'Dekorasi taman',
                'imageUrl': '/catalog-image/110/MTA-48689183/puma_puol_full02_hsu0oi8y.jpg',
                'l5Count': 1
              },
              {
                'productSku': 'FBB-60021-00030',
                'productName': 'pulu',
                'variantCount': 1,
                'categoryName': 'Figure Lainnya',
                'imageUrl': '/catalog-image/109/MTA-48689182/puma_pulu_full01_tylazolr.jpg',
                'l5Count': 1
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
      })
    }
  }
})

vi.mock('@vue3/api/product-assembly.service', () => {
  return {
    default: {
      getItemRecipeDetailsByItemSku: vi.fn((params, payload, success, errorHandler) => {
        success({
          body: {
            'success': true,
            'requestId': 'local.testing@gdn-commerce.com-6bc6d33e-2713-47c8-b84b-28c37c351373',
            'content': [{
              'itemName': 'string',
              'itemSku': 'string',
              'productName': 'string',
              'productSku': 'string',
              'merchantCode': 'string',
              'itemCode': 'string',
              'mainImageUrl': 'string',
              'categoryCode': 'string',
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
            ],
            'metadata': {
              'page': 0,
              'size': 25,
              'totalItems': 2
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
describe('ProductSelectionPopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ProductSelectionPopup, {
      mocks: {
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        previousSelectedProductListMap: {}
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

  it('getProductQrL3ListingSuccess', () => {
    const response = {
      body: {
        'success': true,
        'requestId': 'local.testing@gdn-commerce.com-6bc6d33e-2713-47c8-b84b-28c37c351373',
        'content': [
          {
            'productSku': 'FBB-60021-00031',
            'productName': 'puol',
            'variantCount': 1,
            'categoryName': 'Dekorasi taman',
            'imageUrl': '/catalog-image/110/MTA-48689183/puma_puol_full02_hsu0oi8y.jpg',
            'l5Count': 1
          },
          {
            'productSku': 'FBB-60021-00030',
            'productName': 'pulu',
            'variantCount': 1,
            'categoryName': 'Figure Lainnya',
            'imageUrl': '/catalog-image/109/MTA-48689182/puma_pulu_full01_tylazolr.jpg',
            'l5Count': 1
          }
        ],
        'metadata': {
          'page': 0,
          'size': 25,
          'totalItems': 2
        }
      }
    }
    component.vm.selectedProductsListMap = {
      'FBB-60021-00030': {}
    }
    expect(component.vm.getProductQrL3ListingSuccess(response)).toBeUndefined()
  })

  it('getPaginatedData', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {productBundlingEligibleMerchants: ''}
    component = shallowMount(ProductSelectionPopup, {
        mocks: {
          $toast: {
            open: vi.fn()
          }
        },
        propsData: {
          previousSelectedProductListMap: {}
        },
        global: {
          plugins: [
            createTestingPinia({ stubActions: false })
          ]
        }
      })
    component.vm.getPaginatedData(1)
    expect(component.vm.l3ListingParams.page).toEqual(0)
  })

  it('updateSelectedProducts', () => {
    component.vm.updateSelectedProducts({})
    expect(component.vm.selectedProductsListMap).toEqual({})
  })

  it('getRecipeForSelectedProducts', () => {
    component.vm.selectedProductsListMap = {
      'FBB-60021-00031': {
        'FBB-60021-00031-0001_CAT-02': {
        } 
      }
    }
    expect(component.vm.getRecipeForSelectedProducts()).toBeUndefined()
  })

  it('getRecipeForSelectedProductsSuccess', () => {
    expect(component.vm.getRecipeForSelectedProductsSuccess()).toBeUndefined()
  })
  it('filtersSelected', () => {
    expect(component.vm.filtersSelected()).toBeUndefined()
  })

  it('updateL3listing', () => {
    const response =[
      {
        'productSku': 'FBB-60021-00031',
        'productName': 'puol',
        'variantCount': 1,
        'categoryName': 'Dekorasi taman',
        'imageUrl': '/catalog-image/110/MTA-48689183/puma_puol_full02_hsu0oi8y.jpg',
        'l5Count': 1
      },
      {
        'productSku': 'FBB-60021-00030',
        'productName': 'pulu',
        'variantCount': 1,
        'categoryName': 'Figure Lainnya',
        'imageUrl': '/catalog-image/109/MTA-48689182/puma_pulu_full01_tylazolr.jpg',
        'l5Count': 1
      }
    ]
    component.vm.l3ListingResponse = {
      'content': [
        {
          'productSku': 'FBB-60021-00031',
          'productName': 'puol',
          'variantCount': 1,
          'categoryName': 'Dekorasi taman',
          'imageUrl': '/catalog-image/110/MTA-48689183/puma_puol_full02_hsu0oi8y.jpg',
          'l5Count': 1
        },
        {
          'productSku': 'FBB-60021-00030',
          'productName': 'pulu',
          'variantCount': 1,
          'categoryName': 'Figure Lainnya',
          'imageUrl': '/catalog-image/109/MTA-48689182/puma_pulu_full01_tylazolr.jpg',
          'l5Count': 1
        }
      ]
    } 
    expect(component.vm.updateL3listing(response)).toBeUndefined()
  })
})
