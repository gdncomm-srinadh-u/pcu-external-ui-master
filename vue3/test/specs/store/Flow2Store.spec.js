import { expect, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
setActivePinia(createPinia())

import {flow2Store} from '@vue3/store/module/flow2-store'
import externalService from '@vue3/api/external-service'

vi.mock('@vue3/api/external-service.js', () => {
  return {
    default: {
      getProductDetails: vi.fn((success, errorHandler, productId) => {
        success({
          body: {
            'success': true,
            'requestId': 'jasicka.i.kusuma@gdn-commerce.com--7596670787440884693',
            'value': {
              'id': '36ddd183-b549-4584-b769-20c73bc54682',
              'productCode': 'UK-0047774',
              'productItemResponses': [1, 2, 3]
            }
          }
        })
        success({
          body: {
            'success': false
          }
        })
        errorHandler({body: {'errorMessage': 'some thing went wrong'}})
      }),
      getShippingDetails: vi.fn((success, errorHandler) => {
        success({
          body: {
            'success': true,
            'value': {
              'pickupPoints': [{
                'provinceName': 'Bali'
              },
              {
                'provinceName': 'DKI Jakarta'
              }]
            }
          }
        })
        success({
          body: {
            'success': false
          }
        })
        errorHandler({body: {'errorMessage': 'some thing went wrong'}})
      }),
      getAttributeValues: vi.fn((success, errorHandler, attributeCode) => {
        success({
          body: {
            'success': true,
            'content': [{
              'value': '~!@#'
            },
            {
              'value': '!@#!@#$%^&*()'
            },
            {
              'value': 'β∞α'
            }]
          }
        })
        success({
          body: {
            'success': false
          }
        })
        errorHandler({body: {'errorMessage': 'some thing went wrong'}})
      }),
      generateBarCode: vi.fn((success, errorHandler) => {
        success({
          body: {
            'success': true,
            'value': '15459923140402704'
          }
        })
        errorHandler({body: {'errorMessage': 'some thing went wrong'}})
      }),
      getEstimatedPrice: vi.fn((success, errorHandler, data) => {
        success({
          body: {
            'success': true,
            'content': [
              {
                'normalPrice': 111111110,
                'offerPrice': 11110,
                'offerPriceEstimated': true
              }
            ]
          }
        })
        success({
          body: {
            'success': false
          }
        })
        errorHandler({body: {'errorMessage': 'some thing went wrong'}})
      }),
      createExistigProduct: vi.fn((success, errorHandler, data) => {
        success({
          body: {
            'success': true,
            'content': [
              {
                'normalPrice': 111111110,
                'offerPrice': 11110,
                'offerPriceEstimated': true
              }
            ]
          }
        })
        errorHandler({body: {'errorMessage': 'some thing went wrong'}})
      })
    }
  }
})

describe('flow2-store.js', () => {
  var productDetail = {
    'productCode': 'UK-0047774',
    'name': 'Dissy Vitamin E and Squalane 006 Fantasy Lipstick',
    'productItemResponses': [{
      'upcCode': '8997031541119',
      'skuCode': 'UK-0047774-00001',
      'productAttributeResponses': [{
        'id': 'ef0a0849-3983-40e7-9d81-2f61f883fdcd',
        'attribute': {
          'attributeCode': 'BR-M036969',
          'attributeType': 'PREDEFINED_ATTRIBUTE'
        },
        'productAttributeName': 'Brand',
        'productAttributeValues': [{
          'predefinedAllowedAttributeValue': {
            'value': 'Dissy'
          }
        }]
      }]
    }]
  }

  var shippingDetails = {
    'success': true,
    'value': {
      'pickupPoints': [{
        'provinceName': 'Bali'
      },
      {
        'provinceName': 'DKI Jakarta'
      }]
    }
  }

  var attributeValues = {
    'success': true,
    'content': [{
      'value': '~!@#'
    },
    {
      'value': '!@#!@#$%^&*()'
    },
    {
      'value': 'β∞α'
    }]
  }

  var estimatedPriceDetails = {
    'success': true,
    'content': [
      {
        'normalPrice': 111111110,
        'offerPrice': 11110,
        'offerPriceEstimated': true
      }]
  }

  it('mutation', () => {
    const store = flow2Store()
    store.addExistingProduct.productDeatils = productDetail
    expect(store.productDetails.productCode).toEqual('UK-0047774')

    store.addExistingProduct.shippingDetails = shippingDetails
    expect(store.shippingDetails.success).toEqual(true)

    store.addExistingProduct.attributeValues = attributeValues
    expect(store.attributeValues.success).toEqual(true)

    store.addExistingProduct.estimatedPriceDetails = estimatedPriceDetails
    expect(store.estimatedPriceDetails.success).toEqual(true)

    store.addExistingProduct.itemResponseLength = 10
    expect(store.getItemResponseLength).toEqual(10)

    store.addExistingProduct.isProductDetails = true
    expect(store.getProductDetailsFlag).toEqual(true)

    store.addExistingProduct.validationFlag = true
    expect(store.getIsValidateObject).toEqual(true)

    store.addExistingProduct.isGuaranteeFlag = true
    expect(store.getIsGuaranteeFlag).toEqual(true)

    store.addExistingProduct.isPriceFlag = true
    expect(store.getIsPriceFlag).toEqual(true)

    store.addExistingProduct = {}
  })

  it('actions', () => {
    const store = flow2Store()
    store.getProductDetails({success: vi.fn(), productId: 'P_101', failure: vi.fn()})
    store.getShippingDetails({success: vi.fn(), failure: vi.fn()})
    store.getAttributeValues({attributeCode: 'ATT_101', success: vi.fn(), failure: vi.fn()})
    store.setBarCode({success: vi.fn(), failure: vi.fn()})
    store.getEstimatedPriceDetails({success: vi.fn(), failure: vi.fn(), data: {}})
    store.createProduct({success: vi.fn(), failure: vi.fn(), data: {}})
  })

  it('getters', () => {
    const store = flow2Store()
    store.addExistingProduct.productDeatils = productDetail
    expect(store.productDetails.productCode).toEqual('UK-0047774')

    store.addExistingProduct.shippingDetails = shippingDetails
    expect(store.shippingDetails.success).toEqual(true)

    store.addExistingProduct.attributeValues = attributeValues
    expect(store.attributeValues.success).toEqual(true)

    store.addExistingProduct.estimatedPriceDetails = estimatedPriceDetails
    expect(store.estimatedPriceDetails.success).toEqual(true)

    store.addExistingProduct.itemResponseLength = 10
    expect(store.getItemResponseLength).toEqual(10)

    store.addExistingProduct.validationFlag = true
    expect(store.getIsValidateObject).toEqual(true)

    store.addExistingProduct.isGuaranteeFlag = true
    expect(store.getIsGuaranteeFlag).toEqual(true)

    store.addExistingProduct.isPriceFlag = true
    expect(store.getIsPriceFlag).toEqual(true)

    store.originalProductData = {name: 'apple'}
    expect(store.getOriginalProductData.name).toEqual('apple')

    store.updatedImagesFlag = true
    expect(store.getUpdatedImagesFlag).toBe(true)

    let productDetials = {
      'attributeValues': {
        'content': [{
          'value': '~!@#'
        }, {
          'value': '!@#!@#$%^&*()'
        }, {
          'value': 'β∞α'
        }],
        'success': true
      },
      'estimatedPriceDetails': {
        'content': [{
          'normalPrice': 111111110,
          'offerPrice': 11110,
          'offerPriceEstimated': true
        }],
        'success': true
      },
      'isGuaranteeFlag': true,
      'isPriceFlag': true,
      'itemResponseLength': 10,
      'productDeatils': {
        'name': 'Dissy Vitamin E and Squalane 006 Fantasy Lipstick',
        'productCode': 'UK-0047774',
        'productItemResponses': [{
          'productAttributeResponses': [{
            'attribute': {
              'attributeCode': 'BR-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE'
            },
            'id': 'ef0a0849-3983-40e7-9d81-2f61f883fdcd',
            'productAttributeName': 'Brand',
            'productAttributeValues': [{
              'predefinedAllowedAttributeValue': {
                'value': 'Dissy'
              }
            }]
          }],
          'skuCode': 'UK-0047774-00001',
          'upcCode': '8997031541119'
        }]
      },
      'shippingDetails': {
        'success': true,
        'value': {
          'pickupPoints': [{
            'provinceName': 'Bali'
          }, {
            'provinceName': 'DKI Jakarta'
          }]
        }
      },
      'validationFlag': true
    }

    store.addExistingProduct.isShippingFlag = true
    expect(store.getIsShippingFlag).toEqual(true)
  })

  it('action barcode success', () => {
    externalService.generateBarCode = vi.fn((success, errorHandler) =>
      success({
        body: {
          'success': true,
          'value': '15459923140402704'
        }
      })
    )
    const store = flow2Store()
    store.barcode = {
      'success': vi.fn(),
      'failure': vi.fn()
    }
  })

  it('action barcode value null', () => {
    externalService.generateBarCode = vi.fn((success, errorHandler) =>
      success({
        body: {
          'success': true,
          'value': null
        }
      })
    )
    const store = flow2Store()
    store.barcode = {
      'success': vi.fn(),
      'failure': vi.fn()
    }
  })
  it('action barcode failure', () => {
    externalService.generateBarCode = vi.fn((success, errorHandler) =>
      errorHandler({
        body: {
          'success': false,
          'errorMessage': 'something went wrong'
        }
      })
    )
    const store = flow2Store()
    store.barcode = {
      'success': vi.fn(),
      'failure': vi.fn()
    }
  })

  it('get Shipping Details success', () => {
    externalService.getShippingDetails = vi.fn((success, errorHandler) =>
      success({
        body: {
          'success': true,
          'value': {
            'pickupPoints': [{
              'provinceName': 'Bali'
            },
            {
              'provinceName': 'DKI Jakarta'
            }]
          }
        }
      })
    )
    const store = flow2Store()
    store.barcode = {
      'success': vi.fn(),
      'failure': vi.fn()
    }
    store.addExistingProduct.shippingDetails = shippingDetails
    expect(store.shippingDetails.success).toEqual(true)
  })

  it('get Shipping Details with null values', () => {
    externalService.getShippingDetails = vi.fn((success, errorHandler) =>
      success({
        body: {
          'success': true,
          'value': null
        }
      })
    )
    const store = flow2Store()
    store.addExistingProduct.shippingDetails = {
      'success': vi.fn(),
      'failure': vi.fn()
    }
    store.addExistingProduct.shippingDetails = shippingDetails
    expect(store.shippingDetails.success).toEqual(true)
  })

  it('get Shipping Details failure', () => {
    externalService.getShippingDetails = vi.fn((success, errorHandler) => {
      success({
        body: {
          'success': false,
          'value': {
            'pickupPoints': [{
              'provinceName': 'Bali'
            },
            {
              'provinceName': 'DKI Jakarta'
            }]
          }
        }
      })
      errorHandler({
        body: {
          'success': false,
          'errorMessage': 'some thing went wrong'
        }
      })
    })
    const store = flow2Store()
    store.addExistingProduct.shippingDetails = {
      'success': vi.fn(),
      'failure': vi.fn()
    }
    store.addExistingProduct.shippingDetails = shippingDetails
    expect(store.shippingDetails.success).toEqual(true)
  })

  it('get attribute values success', () => {
    externalService.getAttributeValues = vi.fn((success, errorHandler, attributeCode) => {
      success({
        body: {
          'success': true,
          'content': [{
            'value': '~!@#'
          },
          {
            'value': '!@#!@#$%^&*()'
          },
          {
            'value': 'β∞α'
          }]
        }
      })
      errorHandler({
        body: {
          'success': false,
          'errorMessage': 'something went wrong'
        }
      })
    })
    const store = flow2Store()
    store.addExistingProduct.attributeValues = {
      'attributeCode': 'TR-M036969',
      'success': vi.fn(),
      'failure': vi.fn()
    }
    store.addExistingProduct.attributeValues = attributeValues
    expect(store.attributeValues.success).toEqual(true)
  })

  it('get attribute values with  null values', () => {
    externalService.getAttributeValues = vi.fn((success, errorHandler, attributeCode) => {
      success({
        body: {
          'success': true,
          'content': null
        }
      })
    })
    const store = flow2Store()
    store.addExistingProduct.attributeValues = {
      'attributeCode': 'TR-M036969',
      'success': vi.fn(),
      'failure': vi.fn()
    }
    store.addExistingProduct.attributeValues = attributeValues
    expect(store.attributeValues.success).toEqual(true)
  })

  it('get attribute values with  null values with success false', () => {
    externalService.getAttributeValues = vi.fn((success, errorHandler, attributeCode) => {
      success({
        body: {
          'success': false,
          'content': null
        }
      })
    })
    const store = flow2Store()
    store.addExistingProduct.attributeValues = {
      'attributeCode': 'TR-M036969',
      'success': vi.fn(),
      'failure': vi.fn()
    }
    store.addExistingProduct.attributeValues = attributeValues
    expect(store.attributeValues.success).toEqual(true)
  })

  it('action get product details success true with value', () => {
    externalService.getProductDetails = vi.fn((success, errorHandler, productId) => {
      success({
        body: {
          'success': true,
          'requestId': 'jasicka.i.kusuma@gdn-commerce.com--7596670787440884693',
          'value': {
            'id': '36ddd183-b549-4584-b769-20c73bc54682',
            'productCode': 'UK-0047774',
            'productItemResponses': [1, 2, 3]
          }
        }
      })
      errorHandler({
        body: {
          'success': false,
          'errorMessage': 'some thing went wrong'
        }
      })
    })
    const store = flow2Store()
    store.addExistingProduct.productDeatils = {
      'success': vi.fn(),
      'failure': vi.fn(),
      'productId': '36ddd183-b549-4584-b769-20c73bc54682'
    }
    store.addExistingProduct.productDeatils = productDetail
    expect(store.productDetails.productCode).toEqual('UK-0047774')
    store.addExistingProduct.itemResponseLength = 10
    expect(store.getItemResponseLength).toEqual(10)

    store.addExistingProduct.isProductDetails = true
    expect(store.getProductDetailsFlag).toEqual(true)
  })
  it('action get product details success with null value', () => {
    externalService.getProductDetails = vi.fn((success, errorHandler, productId) =>
      success({
        body: {
          'success': true,
          'requestId': 'jasicka.i.kusuma@gdn-commerce.com--7596670787440884693',
          'value': null
        }
      })
    )
    const store = flow2Store()
    store.addExistingProduct.productDeatils = {
      'success': vi.fn(),
      'failure': vi.fn(),
      'productId': '36ddd183-b549-4584-b769-20c73bc54682'
    }
    store.addExistingProduct.productDeatils = productDetail
    expect(store.productDetails.productCode).toEqual('UK-0047774')
    store.addExistingProduct.isProductDetails = true
    expect(store.getProductDetailsFlag).toEqual(true)
  })

  it(' get estimated price details success', () => {
    externalService.getEstimatedPrice = vi.fn((success, errorHandler, data) => {
      success({
        body: {
          'success': true,
          'content': [
            {
              'normalPrice': 111111110,
              'offerPrice': 11110,
              'offerPriceEstimated': true
            }
          ]
        }
      })
      errorHandler({
        body: {
          'success': false,
          'errorMessage': 'something went wrong'
        }
      })
    })
    const store = flow2Store()
    store.addExistingProduct.estimatedPriceDetails = {
      'data': ['MTA-0314325-00003', 'MTA-0314325-00002', 'MTA-0314325-00001'],
      'success': vi.fn(),
      'failure': vi.fn()
    }
  })

  it(' get estimated price details success as false', () => {
    externalService.getEstimatedPrice = vi.fn((success, errorHandler, data) =>
      success({
        body: {
          'success': false,
          'content': [
            {
              'normalPrice': 111111110,
              'offerPrice': 11110,
              'offerPriceEstimated': true
            }
          ]
        }
      })
    )
    const store = flow2Store()
    store.addExistingProduct.estimatedPriceDetails = {
      'data': ['MTA-0314325-00003', 'MTA-0314325-00002', 'MTA-0314325-00001'],
      'success': vi.fn(),
      'failure': vi.fn()
    }
  })
})
