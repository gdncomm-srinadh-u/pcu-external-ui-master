import { expect, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
setActivePinia(createPinia())

import {productDetailStore} from '@vue3/store/module/product-detail-store'
import productDetailService from '@vue3/api/product-detail-service'

vi.mock('@vue3/api/product-detail-service', () => {
  return {
    default: {
      updateImageRequest: vi.fn((imageData, successCB, errorCB) => {
        successCB({body: {
          'requestId': 'srividhya@gdn-commerce.com:56a7143ce4b023642fd49bf6:1585058767466',
          'headers': null,
          'errorMessage': null,
          'errorCode': null,
          'success': true
        }})
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getProductVariants: vi.fn((params, requestBody, successCB, errorCB) => {
        successCB({body: {
          'requestId': 'srividhya@gdn-commerce.com:56a7143ce4b023642fd49bf6:1585058767466',
          'headers': null,
          'errorMessage': null,
          'errorCode': null,
          'success': true
        }})
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      syncProduct: vi.fn((data, successCB, errorCB) => {
        successCB({
          body: {
            success: false
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      unSyncProduct: vi.fn((data, successCB, errorCB) => {
        successCB({
          body: {
            success: false
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      validatePickupPointDeletion: vi.fn((requestData, success, errorHandler) => {
        success({
          body: {
            'success': true,
            'content': [
              {
                'warehouseStockAvailable': true,
              }
            ]
          }
        })
        errorHandler({body: {errorMessage: 'some error'}})
      }),
      updateProductVariants: vi.fn((data, successCB, errorCB) => {
        successCB({
          body: {
            success: false
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getAllUpcCodeImages: vi.fn((data, successCB, errorCB) => {
        successCB({
          body: {
            success: false
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      updateProductDetails: vi.fn((data, successCB, errorCB) => {
        successCB({
          body: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      updatePriceStockVariantsInfo: vi.fn((data, successCB, errorCB) => {
        successCB({
          body: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getUpcStatus: vi.fn((data, successCB, errorCB) => {
        successCB({
          body: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getDistributionDetails: vi.fn((productCode, params, successCB, errorCB) => {
        successCB({
          body: {
            content: [{
              "dimensionsAndUOMResponse": [
                {
                  "uomCode": "ZC1",
                  "uomType": "Base",
                  "length": 5,
                  "width": 5,
                  "height": 5,
                  "weight": 10,
                  "conversion": 1,
                  "upcEanList": [
                    "388394839411",
                    "388394839411",
                    "388394839411"
                  ]
                }
              ]
            }]
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      updateDistributionDetails: vi.fn((productCode, reqBody, successCB, errorCB) => {
        successCB({ body: { success: true } })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})
describe('promoteStore.js', () => {
  const store = productDetailStore()
  it('action getQrImage', () => {
    const imageData = {}
    const successCB = vi.fn()
    const actionSpy = vi.spyOn(store, 'updateImageRequest')
    store.updateImageRequest({imageData, successCB})
  })
  it('action syncProduct success false', () => {
    store.isProductSync = false
    let params = {}
    const successCB = vi.fn()
    const errorCB = vi.fn()
    store.syncProduct({params, successCB, errorCB})
    expect(store.getIsProductSync).toBe(false)

  })
  it('action unsyncProduct success false', () => {
    let params = {}
    const successCB = vi.fn()
    const errorCB = vi.fn()
    store.unSyncProduct({params, successCB, errorCB})
    expect(store.getIsProductSync).toBe(false)
  })
  it('action validatePickupPointDeletion', () => {
    let requestBody = {}
    const successCB = vi.fn()
    const errorCB = vi.fn()
    store.validatePickupPointDeletion({requestBody, successCB, errorCB})
  })
  it('action updateProductVariants', () => {
    const requestBody = {}
    const successCB = vi.fn()
    const errorCB = vi.fn()
    store.updateProductVariants({requestBody, successCB, errorCB})
  })
  it('action getAllUpcCodeImages', () => {
    const params = {}
    const successCB = vi.fn()
    const errorCB = vi.fn()
    store.getAllUpcCodeImages({params, successCB, errorCB})
  })
  it('action updateProductDetails', () => {
    const reqBody = {}
    const successCB = vi.fn()
    const errorCB = vi.fn()
    store.updateProductDetails({reqBody, successCB, errorCB})
  })
  it('action updatePriceStockVariantsInfo', () => {
    const reqBody = {}
    const successCB = vi.fn()
    const errorCB = vi.fn()
    store.updatePriceStockVariantsInfo({reqBody, successCB, errorCB})
  })

  it('action getUpcStatus', () => {
    const reqBody = {}
    const successCB = vi.fn()
    const errorCB = vi.fn()
    store.getUpcStatus({reqBody, successCB, errorCB})
  })
  it('action getDistributionDetails', () => {
    const reqBody = {}
    const successCB = vi.fn()
    const errorCB = vi.fn()
    store.mutateItemBasicDetailsByProductSkuItemCodeMap({
      '123': {
        itemName: 'test'
      }
    })
    store.getDistributionDetails({reqBody, successCB, errorCB})
  })
  it('action getDistributionDetails with empty content should handle empty array case', () => {
    const testStore = productDetailStore()
    const originalMethod = productDetailService.getDistributionDetails
    productDetailService.getDistributionDetails = vi.fn((productCode, params, successCB, errorCB) => {
      successCB({
        body: {
          content: undefined // This will trigger the || [] fallback
        }
      })
    })
    const reqBody = {}
    const successCB = vi.fn()
    const errorCB = vi.fn()
    testStore.getDistributionDetails({reqBody, successCB, errorCB})
    expect(testStore.getItemDistributionSkuCodeMap).toEqual({})
    productDetailService.getDistributionDetails = originalMethod
  })
  it('action updateDistributionDetails', () => {
    const productCode = 'PC123'
    const reqBody = { some: 'data' }
    const successCB = vi.fn()
    const errorCB = vi.fn()
    const serviceSpy = vi.spyOn(productDetailService, 'updateDistributionDetails')
    store.updateDistributionDetails({productCode, reqBody, successCB, errorCB})
    expect(serviceSpy).toHaveBeenCalledWith(productCode, reqBody, expect.any(Function), expect.any(Function))
    expect(successCB).toHaveBeenCalled()
    expect(errorCB).toHaveBeenCalled()
  })
})
