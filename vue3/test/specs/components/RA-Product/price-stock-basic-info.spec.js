
import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import PriceStockBasicInfo from '@vue3/components/RA-Product/js/price-stock-basic-info.js'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import validationObj from '@vue3/app-constants/validation-object'
import addNewProdMock from '@vue3/api-mock/add-new-product-mock'
import apiMock from '@vue3/api-mock/product-detail-mock.js'
import raProductConstants from '@vue3/app-constants/ra-product-constants'
import commonActions from '@vue3/utils/common-actions'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import productFieldTracker from '@vue3/utils/product-field-tracker.js'

vi.mock('@vue3/utils/product-field-tracker.js', () => ({
  default: {
    trackFieldBlur: vi.fn()
  }
}))

setActivePinia(createPinia())

const prodScoreRules = global.matchApiMockPath('/backend/product-external/api/products/product-score-rules', addNewProdMock).value
useCommonStore().mutateProductScoringRules( prodScoreRules)
productScoringRules.productScoringConsideredRules = JSON.parse(JSON.stringify(productScoringRules.globalProductScoringObj))
productScoringRules.totalProductScore = 100

const productDetail = global.matchApiMockPath('/backend/product-external/api/products/TOQ-15779-07778/get-product-details', apiMock).value
productDetail.l5Count = 0
productDetail.fbbActivated = true
productDetailStore().mutateItemSkuDetail(productDetail)
commonActions.getDeviceType = vi.fn().mockReturnValue('Web')

validationObj['productItems'] = [{generatedItemName: 'test',
  pickupPoints: [{
    pickupPointId: 'PP-1234',
    pickupPointName: 'Pickup 1',
    sellingPrice: {
      value: ''
    }
  }]}]

document.cookie = 'Static-Base-Url="https://static-uata.gdn-app.com"'
const mockPickupPointInfoResponse = {
  body: {
    'content': [],
    'errorCode': null,
    'errorMessage': null,
    'metadata': {
      'page': 0,
      'size': 20,
      'totalItems': 21
    },
    'requestId': 'requestId',
    'success': true
  }
}
vi.mock('@vue3/api/product-detail-service', () => {
  return {
    default: {
      getPickupPointInfo: vi.fn((params, successCB, errorCB) => {
        successCB({body: mockPickupPointInfoResponse.body})
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})
// vi.mock('@vue3/utils/common-actions', () => {
//   return {
//     default: {
//       getDeviceType: vi.fn().mockReturnValue('Web'),
//       isContainsMultiPickupPoint: vi.fn(),
//       checkMultiPickupEnabled: vi.fn(),
//       getConvertedPrice: vi.fn(),
//       isPureB2bSeller: vi.fn()
//     }
//   }
// })

describe('variantSection', () => {
  let component
  const initComponent = function () {
    component = shallowMount(PriceStockBasicInfo, {
      i18n,
      mocks: {
        $t: vi.fn(),
      },
      propsData: {
        pageName: 'edit',
        defaultShippingConfig: {
          fbb: {
            value: false
          }
        },
        variantList: [{
          itemSku: 'ABC-123',
          pickupPoints: [{
            normalPrice: {
              value: ''
            },
            sellingPrice: {
              value: ''
            },
            discount: 400,
            pickupPointId: 'pickup-123'
          }],
          upcCode: {
            value: '12345',
            isValid: true,
            isReused: false
          },
          generatedItemName: 'test'
        }],
        pageData: {
          pageSize: 50,
          currentPage: 0
        },
        isFlowOne: true,
        searchText: '',
        startVariantIndex: 0,
        previousPageRemainingPP: 0,
        fbbPickupPointDetailsByPPCodes: [],
        pickupPointDetailsByPPCodes: [
          {
            'id': '62bc3d0bbd546a8a1651a0e9',
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': 0,
            'code': 'PP-3097532',
            'name': 'Banjarnegara',
            'businessPartnerCode': 'TOQ-15779',
            'address': 'Jl. Cikutra 2 No.26, Andir, Kec. Baleendah, Kabupaten Bandung, Jawa Barat 40375, Indonesia',
            'countryCode': 'ID',
            'cityName': 'Kab. Bandung',
            'provinceCode': 'ID-9',
            'provinceName': 'Jawa Barat',
            'cityCode': null,
            'districtCode': 'ID-9-1-3',
            'districtName': 'Baleendah',
            'subDistrictCode': 'ID-9-1-3-1',
            'subDistrictName': 'Andir',
            'zipCode': '40375',
            'telephone': '08232344',
            'fax': null,
            'additionalInfo': null,
            'contactPersonName': 'abc',
            'contactEmail': 'qatestingmail@mailinator.com',
            'contactTelephone': '124235325223',
            'contactTelephoneExt': null,
            'coverageAreaSetting': 'all',
            'warehouseId': null,
            'locationId': '10054',
            'activated': true,
            'originId': 'Origin-Bandung',
            'externalPickupPointCode': '',
            'cncActivated': false,
            'archived': false,
            'defaultAddress': false,
            'hasBusinessHours': true,
            'businessHourOption': null
          }]
      }
  })
  } 
  beforeEach(() => {
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      pickupPoints: [{
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1',
        sellingPrice: { value: '' },
        normalPrice: { value: '' },
        stock: { value: 0, isValid: true }
      }]
    }]
    commonActions.getDeviceType = vi.fn().mockReturnValue('Web')
    vi.spyOn(PriceStockBasicInfo.methods, 'changePricesToCurrency').mockImplementation(() => {})
    initComponent()
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('isMultiPickupPoint is false - validator length is 0', () => {
    expect(component.vm.isMultiPickupPoint).toBeFalsy()
  })

  it('isMultiPickupPoint is false - validator length is 1', () => {
    expect(component.vm.isMultiPickupPoint).toBeFalsy()
  })

  it('isMultiPickupPoint is true - validator length is 1', () => {
    component.vm.validator = [{
      pickupPoints: [{
        sellingPrice: {
          value: ''
        }
      }, {
        sellingPrice: {
          value: ''
        }
      }]
    }]
    expect(component.vm.isMultiPickupPoint).toBeTruthy()
  })

  it('isMultiPickupPoint is false - validator length is more than 1', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        }
      }]
    }, {
      pickupPoints: [{
        normalPrice: {
          value: ''
        }
      }]
    }]
    expect(component.vm.isMultiPickupPoint).toBeFalsy()
  })

  it('isMultiPickupPoint is true - validator length is moe than 1', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        }
      }, {
        normalPrice: {
          value: ''
        }
      }]
    }, {
      pickupPoints: [{
        normalPrice: {
          value: ''
        }
      }, {
        normalPrice: {
          value: ''
        }
      }]
    }]
    expect(component.vm.isMultiPickupPoint).toBeTruthy()
  })

  it('action changeToNormalPrice', () => {
    expect(component.vm.checkMultiPickupEnabled).toBeFalsy()
  })

  it('action changeToNormalPrice', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        }
      }]
    }]
    productDetail.l5Count = 1
    productDetailStore().mutateItemSkuDetail(productDetail)
    expect(component.vm.changeToNormalPrice(0, 0, 'normalPrice')).toBeUndefined()
  })

  it('action changeToNormalPrice', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: '2,500'
        }
      }]
    }]
    expect(component.vm.changeToNormalPrice(0, 0, 'normalPrice')).toBeUndefined()
  })

  it('action convertToLangPrice', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        }
      }]
    }]
    expect(component.vm.convertToLangPrice(0, 0, 'normalPrice')).toBeUndefined()
  })

  it('checkPriceValidation with sellingPrice > normalPrice', () => {
    flow1Store().mutateProductName('apple new')
    flow1Store().mutateVariantList([{generatedItemName: 'apple', upcCode: ['12345']}])
    flow1Store().mutateProductItemAttrData([])
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: '1000',
          error: ''
        },
        sellingPrice: {
          value: '2000',
          error: ''
        }
      }]
    }]
    component.vm.checkPriceValidation(0, 0)
    expect(component.vm.validator[0]['pickupPoints'][0].normalPrice.error).toEqual('add-new-product.normal-price-error')
  })

  it('checkPriceValidation with normalPrice < minimumPrice', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: '0',
          error: ''
        },
        sellingPrice: {
          value: '0',
          error: ''
        },
        priceUpdateCriteria: ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT']
      }]
    }]
    useCommonStore().mutateMinPrice(1)
    component.vm.checkPriceValidation(0, 0)
    expect(component.vm.validator[0]['pickupPoints'][0].normalPrice.error).toEqual('wholesale-section.min-price-error')
  })

  it('checkPriceValidation with sellingPrice < minimumPrice', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: '10299',
          error: ''
        },
        sellingPrice: {
          value: '0',
          error: ''
        },
        priceUpdateCriteria: ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT']
      }]
    }]
    useCommonStore().mutateMinPrice(1)
    component.vm.checkPriceValidation(0, 0)
    expect(component.vm.validator[0]['pickupPoints'][0].sellingPrice.error).toEqual('wholesale-section.min-price-error')
  })

  it('checkPriceValidation with sellingPrice < minimumPrice', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: '10299',
          error: ''
        },
        sellingPrice: {
          value: '1000',
          error: ''
        },
        itemCampaignMapped: true,
        priceEditDisabled: false,
        campaignMinPrice: 100,
        campaignMaxPrice: 1000,
        priceUpdateCriteria: ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT']
      }]
    }]
    component.vm.checkPriceValidation(0, 0)
  })

  it('checkPriceValidation with sellingPrice < minimumPrice', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: '10299',
          error: ''
        },
        sellingPrice: {
          value: '10000',
          error: ''
        },
        itemCampaignMapped: true,
        priceEditDisabled: false,
        campaignMinPrice: 100,
        campaignMaxPrice: 1000,
        priceUpdateCriteria: ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT']
      }]
    }]
    component.vm.checkPriceValidation(0, 0)
  })
  it('checkPriceValidation with sellingPrice < minimumPrice', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: '10299',
          error: ''
        },
        sellingPrice: {
          value: '10000',
          error: ''
        },
        itemCampaignMapped: true,
        priceEditDisabled: false,
        campaignMinPrice: 100,
        campaignMaxPrice: 2000,
        priceUpdateCriteria: ['IN_RANGE']
      }]
    }]
    component.vm.checkPriceValidation(0, 0)
  })

  it('checkPriceValidation with sellingPrice < minimumPrice', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: '10299',
          error: ''
        },
        sellingPrice: {
          value: '99',
          error: ''
        },
        itemCampaignMapped: true,
        priceEditDisabled: false,
        campaignMinPrice: 100,
        campaignMaxPrice: 1000,
        priceUpdateCriteria: ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT']
      }]
    }]
    component.vm.checkPriceValidation(0, 0)
  })
  it('checkPriceValidation with sellingPrice < minimumPrice ZERO_PERCENTAGE_DISCOUNT and inrange', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: '10299',
          error: ''
        },
        sellingPrice: {
          value: '99',
          error: ''
        },
        itemCampaignMapped: true,
        priceEditDisabled: false,
        campaignMinPrice: 100,
        campaignMaxPrice: 1000,
        priceUpdateCriteria: ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT']
      }]
    }]
    component.vm.checkPriceValidation(0, 0)
  })
  it('checkPriceValidation with more sellingPrice < minimumPrice ZERO_PERCENTAGE_DISCOUNT and inrange', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: '10299',
          error: ''
        },
        sellingPrice: {
          value: '9900000',
          error: ''
        },
        itemCampaignMapped: true,
        priceEditDisabled: false,
        campaignMinPrice: 100,
        campaignMaxPrice: 1000,
        priceUpdateCriteria: ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT']
      }]
    }]
    component.vm.checkPriceValidation(0, 0)
  })
  it('checkPriceValidation with sellingPrice < minimumPrice inrange', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: '10299',
          error: ''
        },
        sellingPrice: {
          value: '99',
          error: ''
        },
        itemCampaignMapped: true,
        priceEditDisabled: false,
        campaignMinPrice: 100,
        campaignMaxPrice: 1000,
        priceUpdateCriteria: ['IN_RANGE']
      }]
    }]
    component.vm.checkPriceValidation(0, 0)
  })
  it('checkPriceValidation with sellingPrice < minimumPrice inrange', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: '10299',
          error: ''
        },
        sellingPrice: {
          value: '99000',
          error: ''
        },
        itemCampaignMapped: true,
        priceEditDisabled: false,
        campaignMinPrice: 100,
        campaignMaxPrice: 1000,
        priceUpdateCriteria: ['IN_RANGE']
      }]
    }]
    component.vm.checkPriceValidation(0, 0)
  })
  it('checkPriceValidation with more sellingPrice < minimumPrice inrange', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: '10299',
          error: ''
        },
        sellingPrice: {
          value: '99999',
          error: ''
        },
        itemCampaignMapped: true,
        priceEditDisabled: false,
        campaignMinPrice: 100,
        campaignMaxPrice: 1000,
        priceUpdateCriteria: ['IN_RANGE']
      }]
    }]
    component.vm.checkPriceValidation(0, 0)
  })
  it('checkPriceValidation with sellingPrice < minimumPrice ZERO_PERCENTAGE_DISCOUNT', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: '10299',
          error: ''
        },
        sellingPrice: {
          value: '99',
          error: ''
        },
        itemCampaignMapped: true,
        priceEditDisabled: false,
        campaignMinPrice: 100,
        campaignMaxPrice: 1000,
        priceUpdateCriteria: ['ZERO_PERCENTAGE_DISCOUNT']
      }]
    }]
    component.vm.checkPriceValidation(0, 0)
  })
  it('action modifyDiscountedValueBySellingPrice', () => {
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': '100'
        },
        'sellingPrice': {
          'value': '100'
        },
        'discount': '10'
      }]
    }]
    expect(component.vm.modifyDiscountedValueBySellingPrice(0, 0)).toBeUndefined()
  })

  it('action modifyDiscountedValueBySellingPrice', () => {
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': '1000'
        },
        'sellingPrice': {
          'value': '100'
        },
        'discount': '90'
      }]
    }]
    expect(component.vm.modifyDiscountedValueBySellingPrice(0, 0)).toBeUndefined()
  })

  it('action modifyDiscountedValueBySellingPrice', () => {
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'discount': '-5'
      }]
    }]
    expect(component.vm.modifyDiscountedValueBySellingPrice(0, 0)).toBeUndefined()
  })

  it('maxStockValueValidation', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {maxStockLimit: 10000000}
    component.vm.validator = [
      {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          }
        }]
      }
    ]
    component.vm.maxStockValueValidation(0, 0)
    expect(component.vm.validator[0]['pickupPoints'][0]['stock'].isValid).toBeTruthy()
  })

  it('maxStockValueValidation', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {maxStockLimit: 10}
    component.vm.validator = [
      {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          }
        }]
      }
    ]
    component.vm.maxStockValueValidation(0, 0)
    expect(component.vm.validator[0]['pickupPoints'][0]['stock'].isValid).toBeFalsy()
  })

  it('updateProductStatusFlags else case', () => {
    component.vm.validator = [
      {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          display: true,
          buyable: true
        }]
      }
    ]
    expect(component.vm.updateProductStatusFlags({display: true, buyable: true}, 0, 0)).toBe('scheduleNotChanged')
  })
  it('updateProductStatusFlags if case buyableSchedule', () => {
    component.vm.validator = [
      {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          display: false,
          buyable: true,
          buyableSchedule: {
            startDateTime: 1234
          }
        }]
      }
    ]
    expect(component.vm.updateProductStatusFlags({display: true, buyable: true}, 0, 0)).toBe('statusChanged')
  })
  it('updateProductStatusFlags else if case discoverableSchedule', () => {
    component.vm.validator = [
      {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          display: false,
          buyable: true,
          discoverableSchedule: {
            startDateTime: 1234
          }
        }]
      }
    ]
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    expect(component.vm.updateProductStatusFlags({display: true, buyable: true}, 0, 0, 'display', 'buyable',{CNC: {buyable: true, display: true}})).toBe('scheduleChanged')
  })
  it('isPureB2bSeller when one B2B value present', () => {
    const businessPartners = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'CC',
        salesChannel: ['BLIBLI FOR BUSINESS'],
        cncActivated: true
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    const useCommonStores = useCommonStore()
    useCommonStores.businessPartner = businessPartners
    expect(component.vm.isPureB2bSeller).toBeTruthy()
  })
  it('updateStatusDetails if case and allChannelData has Default and cnc ', () => {
    component.vm.validator = [
      {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          display: false,
          buyable: true,
          cncDisplay: false,
          cncBuyable: false,
          discoverableSchedule: {
            startDate: 1234
          }
        }]
      }
    ]
    expect(component.vm.updateStatusDetails({data:
      {
        data: {display: true, buyable: true},
        index: 0,
        pickupPointIndex: 0,
        allChannelData: {DEFAULT: {buyable: true, display: true}, CNC: {buyable: false, display: false}}
      },
      type: 'confirm'
      })).toBeUndefined()
  })
  it('updateStatusDetails allChannels empty', () => {
    component.vm.validator = [
      {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          display: false,
          buyable: true,
          cncDisplay: false,
          cncBuyable: false,
          discoverableSchedule: {
            startDate: 1234
          }
        }]
      }
    ]
    expect(component.vm.updateStatusDetails({data:
      {
        data: {display: true, buyable: true},
        index: 0,
        pickupPointIndex: 0,
        allChannelData: {}
      },
      type: 'confirm'
      })).toBeUndefined()
  })
  it('updateStatusDetails else case ', () => {
    component.vm.validator = [
      {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          display: false,
          buyable: true,
          discoverableSchedule: {
            startDate: 1234
          }
        }]
      }
    ]
    expect(component.vm.updateStatusDetails({data: {data: {display: true, buyable: true}, index: 0, pickupPointIndex: 0}, type: 'cancel'})).toBeUndefined()
  })

  it('openUploadImagePopup', () => {
    component.vm.openUploadImagePopup()
    expect(component.emitted('open-upload-image-popup')).toBeTruthy()
  })

  it('showUploadImgIcon for if case', () => {
    component.vm.validator = [{Images: [{src: 'img-1'}]}]
    expect(component.vm.showUploadImgIcon(0)).toBeFalsy()
  })

  it('showUploadImgIcon for if case', () => {
    component.vm.validator = [{Images: []}]
    expect(component.vm.showUploadImgIcon(0)).toBeTruthy()
  })

  it('getMainImage for main image', () => {
    component.vm.validator = [{Images: [{src: 'img-1', mainImages: true}]}]
    expect(component.vm.getMainImage(0)).toEqual('img-1')
  })

  it('getMainImage for first image', () => {
    component.vm.validator = [{Images: [{src: 'img-1', mainImages: false}]}]
    // validationObj['productItems'] = []
    expect(component.vm.getMainImage(0)).toEqual('img-1')
  })

  it('copyPrice emit', () => {
    validationObj['productItems'] = [{
      pickupPoints: [{
        sellingPrice: {
          value: ''
        }
      }, {
        sellingPrice: {
          value: ''
        }
      }]
    }]
    component.vm.copyPrice()
    expect(component.emitted('copy-price')).toBeTruthy()
  })

  it('copyToAll emit', () => {
    component.vm.copyToAll()
    expect(component.emitted('copy-to-all')).toBeTruthy()
  })

  it('updateProductItems without index', () => {
    component.vm.validator = [{Images: [{src: 'img-1', mainImages: false}]}]
    expect(component.vm.updateProductItems(0)).toBeUndefined()
  })

  it('updateProductItems without index', () => {
    component.vm.validator = [{Images: [{src: 'img-1', mainImages: false}]}]
    expect(component.vm.updateProductItems()).toBeUndefined()
  })

  it('updateProductItems with index', () => {
    component.vm.validator = [
      {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          display: true,
          buyable: true
        }],
        newlyAddedItem: false
      }
    ]
    expect(component.vm.updateProductItems(0, 0)).toBeUndefined()
  })

  it('updateProductItems should call tracker when pageName is flow1 and fieldType is price', () => {
    vi.clearAllMocks()
    component.vm.pageName = 'flow1'
    useCommonStore().pagesNames = 'flow1'
    component.vm.validator = [{
      pickupPoints: [{
        sellingPrice: { value: 100 }
      }]
    }]
    component.vm.updateProductItems(0, 0, 'price')
    expect(productFieldTracker.trackFieldBlur).toHaveBeenCalledWith('price', 100)
  })

  it('updateProductItems should not call tracker when fieldType is not price', () => {
    vi.clearAllMocks()
    component.vm.pageName = 'flow1'
    useCommonStore().pagesNames = 'flow1'
    component.vm.productItems = [{ stock: 50 }]
    component.vm.updateProductItems(0, 0, 'stock')
    expect(productFieldTracker.trackFieldBlur).not.toHaveBeenCalled()
  })

  it('isNeedRevision', () => {
    expect(component.vm.isNeedRevision('1234-1920-12346')).toBeUndefined()
  })

  it('getValidatorPickupPointIndex', () => {
    expect(component.vm.getValidatorPickupPointIndex(1, 0)).toEqual(0)
  })
  it('isStockDisabled-1', () => {
    component = shallowMount(PriceStockBasicInfo, {
      propsData: {
        defaultShippingConfig: {
          fbb: {
            value: true
          }
        },
        fbbPickupPointDetailsByPPCodes: [],
        pickupPointDetailsByPPCodes: [
          {
            'id': '62bc3d0bbd546a8a1651a0e9',
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': 0,
            'code': 'PP-3097532',
            'name': 'Banjarnegara',
            'businessPartnerCode': 'TOQ-15779',
            'address': 'Jl. Cikutra 2 No.26, Andir, Kec. Baleendah, Kabupaten Bandung, Jawa Barat 40375, Indonesia',
            'countryCode': 'ID',
            'cityName': 'Kab. Bandung',
            'provinceCode': 'ID-9',
            'provinceName': 'Jawa Barat',
            'cityCode': null,
            'districtCode': 'ID-9-1-3',
            'districtName': 'Baleendah',
            'subDistrictCode': 'ID-9-1-3-1',
            'subDistrictName': 'Andir',
            'zipCode': '40375',
            'telephone': '08232344',
            'fax': null,
            'additionalInfo': null,
            'contactPersonName': 'abc',
            'contactEmail': 'qatestingmail@mailinator.com',
            'contactTelephone': '124235325223',
            'contactTelephoneExt': null,
            'coverageAreaSetting': 'all',
            'warehouseId': null,
            'locationId': '10054',
            'activated': true,
            'originId': 'Origin-Bandung',
            'externalPickupPointCode': '',
            'cncActivated': false,
            'archived': false,
            'defaultAddress': false,
            'hasBusinessHours': true,
            'businessHourOption': null
          }]
      }
    })
    productListingStore().mutateSyncStockAndProductPermission(false)
    expect(component.vm.isStockDisabled({fbbActivated: true, webSyncStock: true})).toBeTruthy()
  })
  it('isStockDisabled-2', () => {
    component = shallowMount(PriceStockBasicInfo, {
      propsData: {
        defaultShippingConfig: {
          fbb: {
            value: true
          }
        },
        fbbPickupPointDetailsByPPCodes: [],
        pickupPointDetailsByPPCodes: [{
            'id': '62bc3d0bbd546a8a1651a0e9',
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': 0,
            'code': 'PP-3097532',
            'name': 'Banjarnegara',
            'businessPartnerCode': 'TOQ-15779',
            'address': 'Jl. Cikutra 2 No.26, Andir, Kec. Baleendah, Kabupaten Bandung, Jawa Barat 40375, Indonesia',
            'countryCode': 'ID',
            'cityName': 'Kab. Bandung',
            'provinceCode': 'ID-9',
            'provinceName': 'Jawa Barat',
            'cityCode': null,
            'districtCode': 'ID-9-1-3',
            'districtName': 'Baleendah',
            'subDistrictCode': 'ID-9-1-3-1',
            'subDistrictName': 'Andir',
            'zipCode': '40375',
            'telephone': '08232344',
            'fax': null,
            'additionalInfo': null,
            'contactPersonName': 'abc',
            'contactEmail': 'qatestingmail@mailinator.com',
            'contactTelephone': '124235325223',
            'contactTelephoneExt': null,
            'coverageAreaSetting': 'all',
            'warehouseId': null,
            'locationId': '10054',
            'activated': true,
            'originId': 'Origin-Bandung',
            'externalPickupPointCode': '',
            'cncActivated': false,
            'archived': false,
            'defaultAddress': false,
            'hasBusinessHours': true,
            'businessHourOption': null
        }]
      }
    })
    productListingStore().mutateSyncStockAndProductPermission(true)
    expect(component.vm.isStockDisabled({fbbActivated: false, webSyncStock: true})).toBeTruthy()
  })
  it('isStockDisabled-3', () => {
    component = shallowMount(PriceStockBasicInfo, {
      propsData: {
        pageName: 'edit',
        defaultShippingConfig: {
          fbb: {
            value: true
          }
        },
        fbbPickupPointDetailsByPPCodes: [],
        pickupPointDetailsByPPCodes: [
          {
            'id': '62bc3d0bbd546a8a1651a0e9',
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': 0,
            'code': 'PP-3097532',
            'name': 'Banjarnegara',
            'businessPartnerCode': 'TOQ-15779',
            'address': 'Jl. Cikutra 2 No.26, Andir, Kec. Baleendah, Kabupaten Bandung, Jawa Barat 40375, Indonesia',
            'countryCode': 'ID',
            'cityName': 'Kab. Bandung',
            'provinceCode': 'ID-9',
            'provinceName': 'Jawa Barat',
            'cityCode': null,
            'districtCode': 'ID-9-1-3',
            'districtName': 'Baleendah',
            'subDistrictCode': 'ID-9-1-3-1',
            'subDistrictName': 'Andir',
            'zipCode': '40375',
            'telephone': '08232344',
            'fax': null,
            'additionalInfo': null,
            'contactPersonName': 'abc',
            'contactEmail': 'qatestingmail@mailinator.com',
            'contactTelephone': '124235325223',
            'contactTelephoneExt': null,
            'coverageAreaSetting': 'all',
            'warehouseId': null,
            'locationId': '10054',
            'activated': true,
            'originId': 'Origin-Bandung',
            'externalPickupPointCode': '',
            'cncActivated': false,
            'archived': false,
            'defaultAddress': false,
            'hasBusinessHours': true,
            'businessHourOption': null
        }],
        previousPageRemainingPP: 0,
        startVariantIndex: 0,
        variantList: [{
          itemSku: 'ABC-123',
          pickupPoints: [{
            normalPrice: {
              value: ''
            },
            sellingPrice: {
              value: ''
            },
            discount: 400,
            pickupPointId: 'pickup-123'
          }],
          upcCode: {
            value: '12345',
            isValid: true,
            isReused: false
          },
          generatedItemName: 'test'
        }]
      }
    })
    component.vm.validator = [
      {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          display: true,
          buyable: true
        }],
        newlyAddedItem: false
      }
    ]
    productListingStore().mutateSyncStockAndProductPermission(false)
    expect(component.vm.isStockDisabled({fbbActivated: true, webSyncStock: false, newlyAdded: false}, 0)).toBeFalsy()
  })
  it('isAllNewlyAddedItems', () => {
    expect(component.vm.isAllNewlyAddedItems).toBeFalsy()
  })
  it('getB2BMerchantAndShipping when different merchant', () => {
    expect(component.vm.getB2BMerchantAndShipping).toBeTruthy()
  })
  it('getB2BMerchantAndShipping when bfb merchant and b2cActivated not there', () => {
    const businessPartner = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'CC',
        salesChannel: ['BLIBLI FOR BUSINESS']
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.getB2BMerchantAndShipping).toBeTruthy()
  })
  it('getB2BMerchantAndShipping when bfb merchant and b2cActivated is true', () => {
    component.vm._props.isB2cActivated = true
    expect(component.vm.getB2BMerchantAndShipping).toBeFalsy()
  })
  it('isAmphiUser', () => {
    commonActions.isAmphiUser = vi.fn().mockReturnValue(true)
    expect(component.vm.isAmphiUser).toBeTruthy()
  })
  it('isFbbSeller', () => {
    const businessPartner = {
      company: {
        merchantType: 'CC',
        cncActivated: true
      },
      multiDefaultAddressFlag: true
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.isFbbSeller).toBe(true)
  })
  it('isStockDisabled else case', () => {
    component = shallowMount(PriceStockBasicInfo, {
      propsData: {
        defaultShippingConfig: {
          fbb: {
            value: true
          }
        },
        startVariantIndex: 0,
        previousPageRemainingPP: 0,
        pageName: 'edit',
        fbbPickupPointDetailsByPPCodes: [],
        pickupPointDetailsByPPCodes: [
          {
            'id': '62bc3d0bbd546a8a1651a0e9',
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': 0,
            'code': 'PP-3097532',
            'name': 'Banjarnegara',
            'businessPartnerCode': 'TOQ-15779',
            'address': 'Jl. Cikutra 2 No.26, Andir, Kec. Baleendah, Kabupaten Bandung, Jawa Barat 40375, Indonesia',
            'countryCode': 'ID',
            'cityName': 'Kab. Bandung',
            'provinceCode': 'ID-9',
            'provinceName': 'Jawa Barat',
            'cityCode': null,
            'districtCode': 'ID-9-1-3',
            'districtName': 'Baleendah',
            'subDistrictCode': 'ID-9-1-3-1',
            'subDistrictName': 'Andir',
            'zipCode': '40375',
            'telephone': '08232344',
            'fax': null,
            'additionalInfo': null,
            'contactPersonName': 'abc',
            'contactEmail': 'qatestingmail@mailinator.com',
            'contactTelephone': '124235325223',
            'contactTelephoneExt': null,
            'coverageAreaSetting': 'all',
            'warehouseId': null,
            'locationId': '10054',
            'activated': true,
            'originId': 'Origin-Bandung',
            'externalPickupPointCode': '',
            'cncActivated': false,
            'archived': false,
            'defaultAddress': false,
            'hasBusinessHours': true,
            'businessHourOption': null
        }],
        variantList: [{
          itemSku: 'ABC-123',
          pickupPoints: [{
            normalPrice: {
              value: ''
            },
            sellingPrice: {
              value: ''
            },
            discount: 400,
            pickupPointId: 'pickup-123'
          }],
          upcCode: {
            value: '12345',
            isValid: true,
            isReused: false
          },
          generatedItemName: 'test'
        }],
        isB2cActivated: true
      }
    })
    const businessPartner = {
      company: {
        merchantType: 'CC',
        cncActivated: true
      },
      multiDefaultAddressFlag: true,
      faasActivated: false
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    useCommonStores.mutateBusinessPartner(businessPartner)
    productListingStore().mutateSyncStockAndProductPermission(true)
    component.vm.validator = [
      {
        newlyAddedItem: true,
        pickupPoints: [{
          newlyAdded: false,
          stock: {
            value: 999,
            isValid: true
          },
          display: true,
          buyable: true
        }]
      }
    ]
    expect(component.vm.isStockDisabled({fbbActivated: true, webSyncStock: true, newlyAdded: false}, 0)).toBeTruthy()
  })

  it('isNeedRevision with props isNeedCorrection as true', () => {
    component = shallowMount(PriceStockBasicInfo, {
      propsData: {
        isNeedCorrection: true,
        vendorNeedCorrectionMap: {
          '1234-1920-12346': {
            merchantModifiedFields: []
          }
        },
        defaultShippingConfig: {
          fbb: {
            value: true
          }
        },
        fbbPickupPointDetailsByPPCodes: [],
        pickupPointDetailsByPPCodes: [
          {
            'id': '62bc3d0bbd546a8a1651a0e9',
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': 0,
            'code': 'PP-3097532',
            'name': 'Banjarnegara',
            'businessPartnerCode': 'TOQ-15779',
            'address': 'Jl. Cikutra 2 No.26, Andir, Kec. Baleendah, Kabupaten Bandung, Jawa Barat 40375, Indonesia',
            'countryCode': 'ID',
            'cityName': 'Kab. Bandung',
            'provinceCode': 'ID-9',
            'provinceName': 'Jawa Barat',
            'cityCode': null,
            'districtCode': 'ID-9-1-3',
            'districtName': 'Baleendah',
            'subDistrictCode': 'ID-9-1-3-1',
            'subDistrictName': 'Andir',
            'zipCode': '40375',
            'telephone': '08232344',
            'fax': null,
            'additionalInfo': null,
            'contactPersonName': 'abc',
            'contactEmail': 'qatestingmail@mailinator.com',
            'contactTelephone': '124235325223',
            'contactTelephoneExt': null,
            'coverageAreaSetting': 'all',
            'warehouseId': null,
            'locationId': '10054',
            'activated': true,
            'originId': 'Origin-Bandung',
            'externalPickupPointCode': '',
            'cncActivated': false,
            'archived': false,
            'defaultAddress': false,
            'hasBusinessHours': true,
            'businessHourOption': null
        }],
        isB2cActivated: true
      }
    })
    expect(component.vm.isRevised('1234-1920-12346')).toBeFalsy()
    expect(component.vm.isNeedRevision('1234-1920-12346')).toBeTruthy()
  })

  it('isNeedRevision with props isNeedCorrection as true', () => {
    component = shallowMount(PriceStockBasicInfo, {
      propsData: {
        isNeedCorrection: true,
        vendorNeedCorrectionMap: {
          '1234-1920-12346': {
            merchantModifiedFields: []
          }
        },
        defaultShippingConfig: {
          fbb: {
            value: true
          }
        },
        fbbPickupPointDetailsByPPCodes: [],
        pickupPointDetailsByPPCodes: [
          {
            'id': '62bc3d0bbd546a8a1651a0e9',
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': 0,
            'code': 'PP-3097532',
            'name': 'Banjarnegara',
            'businessPartnerCode': 'TOQ-15779',
            'address': 'Jl. Cikutra 2 No.26, Andir, Kec. Baleendah, Kabupaten Bandung, Jawa Barat 40375, Indonesia',
            'countryCode': 'ID',
            'cityName': 'Kab. Bandung',
            'provinceCode': 'ID-9',
            'provinceName': 'Jawa Barat',
            'cityCode': null,
            'districtCode': 'ID-9-1-3',
            'districtName': 'Baleendah',
            'subDistrictCode': 'ID-9-1-3-1',
            'subDistrictName': 'Andir',
            'zipCode': '40375',
            'telephone': '08232344',
            'fax': null,
            'additionalInfo': null,
            'contactPersonName': 'abc',
            'contactEmail': 'qatestingmail@mailinator.com',
            'contactTelephone': '124235325223',
            'contactTelephoneExt': null,
            'coverageAreaSetting': 'all',
            'warehouseId': null,
            'locationId': '10054',
            'activated': true,
            'originId': 'Origin-Bandung',
            'externalPickupPointCode': '',
            'cncActivated': false,
            'archived': false,
            'defaultAddress': false,
            'hasBusinessHours': true,
            'businessHourOption': null
        }],
        isB2cActivated: true
      }
    })
    navigator.__defineGetter__('userAgent', function () {
      return ['MTA Android']
    })
    expect(component.vm.isRevised('1234-1920-12346')).toBeFalsy()
    expect(component.vm.isNeedRevision('1234-1920-12346')).toBeTruthy()
  })

  it('getPromoType', () => {
    commonActions.getDeviceType = vi.fn().mockReturnValue('Web')
    raProductConstants.itemPickuppointObj = {
      'ABC-12345_PK-12345': {
        itemCampaignActivated: false,
        merchantPromoDiscountActivated: false,
        promoBundling: false,
        activePromoBundlings: null,
        itemName: '',
        promoTypes: [],
        itemSku: 'ABC-12345'
      }
    }
    expect(component.vm.isPromoActive('ABC-12345', {pickupPointId: 'PK-12345'})).toBeFalsy()
  })

  it('isPromoActive', () => {
    raProductConstants.itemPickuppointObj = {
      'ABC-12345_PK-12345': {
        itemCampaignActivated: false,
        merchantPromoDiscountActivated: true,
        promoBundling: true,
        activePromoBundlings: [{}],
        itemName: '',
        promoTypes: [],
        itemSku: 'ABC-12345'
      }
    }
    expect(component.vm.isPromoActive('ABC-12345', {pickupPointId: 'PK-12345'})).toBeTruthy()
  })

  it('isPromoActive', () => {
    raProductConstants.itemPickuppointObj = {
      'ABC-12345_PK-12345': {
        itemCampaignActivated: true,
        merchantPromoDiscountActivated: false,
        promoBundling: true,
        activePromoBundlings: [{}],
        itemName: '',
        promoTypes: [],
        itemSku: 'ABC-12345'
      }
    }
    expect(component.vm.isPromoActive('ABC-12345', {pickupPointId: 'PK-12345'})).toBeTruthy()
  })

  it('isPromoActive', () => {
    raProductConstants.itemPickuppointObj = {
      'ABC-12345_PK-12345': {
        itemCampaignActivated: false,
        itemCampaignMapped: true,
        merchantPromoDiscount: true,
        merchantPromoDiscountActivated: false,
        promoBundling: false,
        activePromoBundlings: [],
        itemName: '',
        promoTypes: [],
        itemSku: 'ABC-12345'
      }
    }
    expect(component.vm.isPromoActive('ABC-12345', {pickupPointId: 'PK-12345'})).toBeTruthy()
  })

  it('isPromoActive', () => {
    raProductConstants.itemPickuppointObj = {
      'ABC-12345_PK-12345': {
        itemCampaignActivated: false,
        itemCampaignMapped: true,
        merchantPromoDiscount: false,
        merchantPromoDiscountActivated: false,
        promoBundling: false,
        activePromoBundlings: [],
        itemName: '',
        promoTypes: [],
        itemSku: 'ABC-12345'
      }
    }
    expect(component.vm.isPromoActive('ABC-12345', {pickupPointId: 'PK-12345'})).toBeTruthy()
  })

  it('isPromoActive', () => {
    raProductConstants.itemPickuppointObj = {
      'ABC-12345_PK-12345': {
        itemCampaignActivated: true,
        itemCampaignMapped: true,
        merchantPromoDiscount: false,
        merchantPromoDiscountActivated: true,
        promoBundling: true,
        activePromoBundlings: null,
        itemName: '',
        promoTypes: [],
        itemSku: 'ABC-12345'
      }
    }
    expect(component.vm.isPromoActive('ABC-12345', {pickupPointId: 'PK-12345'})).toBeTruthy()
  })

  it('togglePromoPopup', () => {
    component.vm.isPromoPoupOpen = false
    component.vm.togglePromoPopup({
      itemSku: '123-BAC',
      itemName: 'asdf',
      promoTypes: ['CAMPAIGN'],
      pickupPoints: [{pickupPointId: 'PP-1234'}]
    }, 0)
    expect(component.vm.isPromoPoupOpen).toBeTruthy()
  })

  it('togglePromoPopup', () => {
    component.vm.isPromoPoupOpen = true
    component.vm.togglePromoPopup({
      itemSku: '123-BAC',
      itemName: 'asdf',
      promoTypes: ['PROMO'],
      pickupPoints: [{pickupPointId: 'PP-1234'}]
    }, 0)
    expect(component.vm.isPromoPoupOpen).toBeFalsy()
  })

  it('getFormattedPrice', () => {
    expect(component.vm.getFormattedPrice(100)).toBe('100')
  })

  it('getPromoTypeForPriceDisableMessage', () => {
    raProductConstants.itemPickuppointObj = {
      'ABC-12345_PK-12345': {
        itemCampaignActivated: true,
        itemCampaignMapped: true,
        merchantPromoDiscount: false,
        merchantPromoDiscountActivated: true,
        promoBundling: true,
        activePromoBundlings: null,
        itemName: '',
        promoTypes: [],
        itemSku: 'ABC-12345'
      }
    }
    expect(component.vm.getPromoTypeForPriceDisableMessage('ABC-12345', {pickupPointId: 'PK-12345'})).toBeFalsy()
  })

  it('getPromoTypeForPriceDisableMessage', () => {
    raProductConstants.itemPickuppointObj = {
      'ABC-12345_PK-12345': {
        itemCampaignActivated: true,
        itemCampaignMapped: true,
        merchantPromoDiscount: true,
        merchantPromoDiscountActivated: true,
        promoBundling: true,
        activePromoBundlings: null,
        itemName: '',
        promoTypes: [],
        itemSku: 'ABC-12345'
      }
    }
    expect(component.vm.getPromoTypeForPriceDisableMessage('ABC-12345', {pickupPointId: 'PK-12345'})).toBeFalsy()
  })
  it('showTooltip', () => {
    component.vm.showTooltip()
    expect(component.emitted('show-tooltip')).toBeTruthy()
  })
  it('isPriceEditNotAllowed with price edit disable true and not allowed', () => {
    expect(component.vm.isPriceEditNotAllowed({priceEditDisabled: true, priceUpdateCriteria: ['NOT_ALLOWED']})).toBeTruthy()
  })
  it('isPriceEditNotAllowed with price edit disable true', () => {
    expect(component.vm.isPriceEditNotAllowed({priceEditDisabled: true, priceUpdateCriteria: []})).toBeTruthy()
  })
  it('isPriceEditNotAllowedn with price edit disable false and in range price edit', () => {
    expect(component.vm.isPriceEditNotAllowed({priceEditDisabled: false, priceUpdateCriteria: ['INRANGE']})).toBeFalsy()
  })
  it('showPriceCalculationMsg', () => {
    const variant = {
      itemCampaignMapped: false,
      itemCampaignActivated: true,
      merchantPromoDiscount: false,
      merchantPromoDiscountActivated: false
    }
    expect(component.vm.showPriceCalculationMsg(variant)).toBe(true)
  })
  it('isWarehouseMerchant true', () => {
    component.vm.getBusinessPartner.company.inventoryFulfillment = 'BL'
    expect(component.vm.isWarehouseMerchant).toBe(true)
  })
  it('isWarehouseMerchant false', () => {
    component.vm.getBusinessPartner.company.inventoryFulfillment = 'BP'
    expect(component.vm.isWarehouseMerchant).toBe(false)
  })
  it('toggleEditPickupPoint', () => {
    component.vm.isMultiPickupPointPopupOpen = false
    component.vm.toggleEditPickupPoint(0)
    expect(component.vm.isMultiPickupPointPopupOpen).toBeTruthy()
  })

  it('toggleEditPickupPoint', () => {
    component.vm.isMultiPickupPointPopupOpen = true
    component.vm.toggleEditPickupPoint(0)
    expect(component.vm.isMultiPickupPointPopupOpen).toBeFalsy()
  })
  it('toggleEditPickupPoint 1', () => {
    component.vm.isMultiPickupPointPopupOpen = false
    const response = {
      body: {
        content: []
      }
    }
    productDetailStore().mutatePickupPointMapping(response.body)
    component.vm._props.pageName = 'edit'
    component.vm.toggleEditPickupPoint(0)
    expect(component.vm.getProductInfo()).toBeUndefined()
  })
  it('saveSelectedMutliPp 1', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        }
      }]
    }]
    component.vm.saveSelectedMutliPp([{code: 'PP-12345'}, {code: 'PP-2345'}, {pickupPointId: '12345'}, {pickupPointId: 'PP-2345'}])
    expect(component.vm.isMultiPickupPopupOpen).toBeFalsy()
  })
  it('saveSelectedMutliPp 2', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        }
      }]
    }]
    component.vm.saveSelectedMutliPp([{code: 'PP-12345', pickupPointId: '12345'}])
    expect(component.vm.isMultiPickupPopupOpen).toBeFalsy()
  })
  it('saveSelectedMutliPp 3', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        }
      }]
    }]
    component.vm.saveSelectedMutliPp([{pickupPointId: '12345'}])
    expect(component.vm.isMultiPickupPopupOpen).toBeFalsy()
  })
  it('validPickupPoints', () => {
    component.vm.validPickupPoints(true)
    expect(component.emitted('valid-pickup-points')).toBeTruthy()
  })
  it('validPickupPoints', () => {
    component.vm.validPickupPoints(false)
    validationObj.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-1234',
        pickupPointName: 'Pickup 1',
        sellingPrice: {
          value: ''
        }
      }]
    }, {
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-12345',
        pickupPointName: 'Pickup 1',
        sellingPrice: {
          value: ''
        }
      }]
    }]
    expect(validationObj.pickupPointsValidationState.isValid).toBeTruthy()
  })
  it('checkAccessiblityBasedOnPageName', () => {
    commonActions.checkAccessiblityBasedOnPageName = vi.fn().mockReturnValue(true)
    expect(component.vm.checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA')).toBeFalsy()
  })
  it('isRanchMarketEnabled true', () => {
    let userDetail = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    useCommonStore().userDetails = userDetail
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = {ranchMarketEnabled: true}
    useCommonStore().mutateBusinessPartner({
      distributionSeller: true
    })
    expect(component.vm.isRanchMarketEnabled).toBe(true)
  })
  it('isRanchMarketEnabled false', () => {
    let userDetail = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    useCommonStore().userDetails = userDetail
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = {ranchMarketEnabled: false}
    expect(component.vm.isRanchMarketEnabled).toBe(false)
  })
  it('sanitizeSellerSku', () => {
    component.vm.validator = [{
      sellerSku: {
        value: '  sdfhkd skdjfhk asdhfsdkfg 🙉',
        isValid: true,
        existingItemSku: null,
        error: ''
      }
    }]
    component.vm.sanitizeSellerSku(0, 0)
    expect(component.vm.validator[0].sellerSku.value).toEqual('  sdfhkd skdjfhk asdhfsdkfg ')
  })

  it('checkSellerSkuExists calls store in flow1 page when ranch market enabled', () => {
    // Arrange
    component.vm._props.pageName = 'flow1'
    commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(true)
    useCommonStore().mutateBusinessPartner({ businessPartnerCode: 'TOQ-99999', company: {} })
    const flowSpy = vi.spyOn(flow1Store(), 'checkSellerSkuExists').mockImplementation(() => {})
    component.vm.validator = [{ sellerSku: { value: 'SKU-ABC', isValid: true, existingItemSku: null, error: '' } }]

    // Act
    component.vm.checkSellerSkuExists(0)

    // Assert
    expect(flowSpy).toHaveBeenCalledWith(expect.objectContaining({
      requestBody: {
        omniChannelSkus: ['SKU-ABC'],
        sellerCode: 'TOQ-99999'
      },
      successCB: component.vm.callOnCheckSellerSkuExistsSuccess,
      index: 0,
      vm: component.vm
    }))
  })

  it('checkSellerSkuExists calls store in create page when ranch market enabled', () => {
    // Arrange
    component.vm._props.pageName = 'create'
    commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(true)
    useCommonStore().mutateBusinessPartner({ businessPartnerCode: 'TOQ-88888', company: {} })
    const flowSpy = vi.spyOn(flow1Store(), 'checkSellerSkuExists').mockImplementation(() => {})
    component.vm.validator = [{ sellerSku: { value: 'SKU-CREATE', isValid: true, existingItemSku: null, error: '' } }]

    // Act
    component.vm.checkSellerSkuExists(0)

    // Assert
    expect(flowSpy).toHaveBeenCalledWith(expect.objectContaining({
      requestBody: {
        omniChannelSkus: ['SKU-CREATE'],
        sellerCode: 'TOQ-88888'
      },
      successCB: component.vm.callOnCheckSellerSkuExistsSuccess,
      index: 0,
      vm: component.vm
    }))
  })
  it('checkSellerSkuExists calls store in create page when ranch market enabled without value', () => {
    // Arrange
    component.vm._props.pageName = 'create'
    commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(true)
    useCommonStore().mutateBusinessPartner({ businessPartnerCode: 'TOQ-88888', company: {} })
    const flowSpy = vi.spyOn(flow1Store(), 'checkSellerSkuExists').mockImplementation(() => {})
    component.vm.validator = [{ sellerSku: { value: '', isValid: true, existingItemSku: null, error: '' } }]

    // Act
    component.vm.checkSellerSkuExists(0)
    expect(component.vm.validator[0].sellerSku.isValid).toBe(false)
    expect(component.vm.validator[0].sellerSku.error).toBe('error-messages.must-be-filled')
    expect(flowSpy).not.toHaveBeenCalled()
  })

  it('checkSellerSkuExists does nothing in edit mode when item is not newly added and ranch market enabled', () => {
    component.vm._props.pageName = 'edit'
    commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(true)
    const flowSpy = vi.spyOn(flow1Store(), 'checkSellerSkuExists').mockImplementation(() => {})
    component.vm.validator = [{ sellerSku: { value: 'SKU-ABC' }, newlyAddedItem: false }]
    component.vm.checkSellerSkuExists(0)
    expect(flowSpy).not.toHaveBeenCalled()
  })

  it('checkSellerSkuExists calls store in edit mode when item is newly added and ranch market enabled', () => {
    // Arrange
    component.vm._props.pageName = 'edit'
    commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(true)
    useCommonStore().mutateBusinessPartner({ businessPartnerCode: 'TOQ-99999', company: {} })
    const flowSpy = vi.spyOn(flow1Store(), 'checkSellerSkuExists').mockImplementation(() => {})
    component.vm.validator = [{ sellerSku: { value: 'SKU-NEW-ITEM', isValid: true, existingItemSku: null, error: '' }, newlyAddedItem: true }]

    // Act
    component.vm.checkSellerSkuExists(0)

    // Assert
    expect(flowSpy).toHaveBeenCalledWith(expect.objectContaining({
      requestBody: {
        omniChannelSkus: ['SKU-NEW-ITEM'],
        sellerCode: 'TOQ-99999'
      },
      successCB: component.vm.callOnCheckSellerSkuExistsSuccess,
      index: 0,
      vm: component.vm
    }))
  })

  it('checkSellerSkuExists does nothing when ranch market disabled in create mode', () => {
    component.vm._props.pageName = 'create'
    commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(false)
    const flowSpy = vi.spyOn(flow1Store(), 'checkSellerSkuExists').mockImplementation(() => {})
    component.vm.validator = [{ sellerSku: { value: 'SKU-ABC' } }]
    component.vm.checkSellerSkuExists(0)
    expect(flowSpy).not.toHaveBeenCalled()
  })

  it('checkSellerSkuExists does nothing when ranch market disabled in edit mode with newly added item', () => {
    component.vm._props.pageName = 'edit'
    commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(false)
    const flowSpy = vi.spyOn(flow1Store(), 'checkSellerSkuExists').mockImplementation(() => {})
    component.vm.validator = [{ sellerSku: { value: 'SKU-NEW-ITEM' }, newlyAddedItem: true }]
    component.vm.checkSellerSkuExists(0)
    expect(flowSpy).not.toHaveBeenCalled()
  })

  it('checkSellerSkuExists marks invalid when duplicate within product and skips API in create mode with ranch market enabled', () => {
    // Arrange
    component.vm._props.pageName = 'create'
    commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(true)
    const flowSpy = vi.spyOn(flow1Store(), 'checkSellerSkuExists').mockImplementation(() => {})
    component.vm.validator = [
      { sellerSku: { value: 'DUP-SKU', isValid: true, existingItemSku: 'OLD', error: 'old' } },
      { sellerSku: { value: 'DUP-SKU', isValid: true, existingItemSku: 'OLD', error: 'old' } }
    ]

    // Act
    component.vm.checkSellerSkuExists(1)

    // Assert
    expect(component.vm.validator[1].sellerSku.isValid).toBe(false)
    expect(component.vm.validator[1].sellerSku.existingItemSku).toBeNull()
    expect(component.vm.validator[1].sellerSku.error).toBe('ranch_market.seller_sku_error_within_product')
    expect(flowSpy).not.toHaveBeenCalled()
  })

  it('checkSellerSkuExists marks invalid when duplicate within product and skips API in edit mode with newly added item and ranch market enabled', () => {
    // Arrange
    component.vm._props.pageName = 'edit'
    commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(true)
    const flowSpy = vi.spyOn(flow1Store(), 'checkSellerSkuExists').mockImplementation(() => {})
    component.vm.validator = [
      { sellerSku: { value: 'DUP-SKU', isValid: true, existingItemSku: 'OLD', error: 'old' }, newlyAddedItem: true },
      { sellerSku: { value: 'DUP-SKU', isValid: true, existingItemSku: 'OLD', error: 'old' }, newlyAddedItem: true }
    ]

    // Act
    component.vm.checkSellerSkuExists(1)

    // Assert
    expect(component.vm.validator[1].sellerSku.isValid).toBe(false)
    expect(component.vm.validator[1].sellerSku.existingItemSku).toBeNull()
    expect(component.vm.validator[1].sellerSku.error).toBe('ranch_market.seller_sku_error_within_product')
    expect(flowSpy).not.toHaveBeenCalled()
  })

  it('callOnCheckSellerSkuExistsSuccess sets invalid state when sku exists', () => {
    // Ensure the free variable in implementation resolves to 0
    globalThis.startVariantIndex = 0
    component.vm.validator = [{ sellerSku: { value: 'SKU-EXIST', isValid: true, existingItemSku: null, error: '' } }]
    const response = { length: 1, 'SKU-EXIST': { itemSku: 'ITEM-1' } }
    component.vm.callOnCheckSellerSkuExistsSuccess(response, 0)
    expect(component.vm.validator[0].sellerSku.isValid).toBe(false)
    expect(component.vm.validator[0].sellerSku.existingItemSku).toBe('ITEM-1')
    expect(component.vm.validator[0].sellerSku.error).toBe('ranch_market.seller_sku_error')
  })

  it('callOnCheckSellerSkuExistsSuccess sets valid state when sku not exists', () => {
    globalThis.startVariantIndex = 0
    component.vm.validator = [{ sellerSku: { value: 'SKU-NEW', isValid: false, existingItemSku: 'ITEM-OLD', error: 'x' } }]
    const response = {}
    component.vm.callOnCheckSellerSkuExistsSuccess(response, 0)
    expect(component.vm.validator[0].sellerSku.isValid).toBe(true)
    expect(component.vm.validator[0].sellerSku.existingItemSku).toBeNull()
    expect(component.vm.validator[0].sellerSku.error).toBe('')
  })

  it('callOnCheckSellerSkuExistsSuccess keeps invalid when sku entry is already exists', () => {
    globalThis.startVariantIndex = 0
    component.vm.validator = [{ sellerSku: { value: 'SKU-EXIST-EMPTY', isValid: false, existingItemSku: 'ITEM-OLD', error: 'x' } }]
    const response = { 'SKU-EXIST-EMPTY': {
      itemSku: 'ITEM-1'
    } }
    component.vm.callOnCheckSellerSkuExistsSuccess(response, 0)
    expect(component.vm.validator[0].sellerSku.isValid).toBe(false)
    expect(component.vm.validator[0].sellerSku.existingItemSku).toEqual('ITEM-1')
    expect(component.vm.validator[0].sellerSku.error).toBe('ranch_market.seller_sku_error')
  })
  it('getScheduleInfo', () => {
    component.vm._props.freeSampleValue = false
    component.vm.defaultShippingConfig = {
      regular: {
        value: true
      }
    }
    expect(component.vm.getScheduleInfo({startDateTime: 3798620520000, endDateTime: 3798966120000}, {startDateTime: 3798620520000, endDateTime: 3798966120000})).toMatch(/Online untuk dikirim pada 16 May 2090, 17:52|Online untuk dikirim pada 16 May 2090, 19:22/)
  })
  it('getScheduleInfo discoverableSchedule', () => {
    component.vm._props.freeSampleValue = false
    component.vm.defaultShippingConfig = {
      regular: {
        value: true
      }
    }
    expect(component.vm.getScheduleInfo({startDateTime: '', endDateTime: ''}, {startDateTime: 3798620520000, endDateTime: 3798966120000})).toMatch(/Tampil untuk dikirim pada 16 May 2090, 17:52|Tampil untuk dikirim pada 16 May 2090, 19:22/)
  })
  it('getScheduleInfo else', () => {
    component.vm._props.freeSampleValue = true
    component.vm.defaultShippingConfig = {
      regular: {
        value: true
      }
    }
    expect(component.vm.getScheduleInfo({startDateTime: 3798620520000, endDateTime: 3798966120000}, {startDateTime: 3798620520000, endDateTime: 3798966120000})).toBeUndefined()
  })
  it('isL5Disabled', () => {
    expect(component.vm.isL5Disabled()).toBeFalsy()
  })

  it('syncStatusToggles', () => {
     component.vm.validator = [
      {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          display: true,
          buyable: true,
          cncDisplay: true,
          cncBuyable: true
        }]
      }
    ]
    const data = {
      DEFAULT: { display: false, buyable: false},
      CNC: { display: false, buyable: false}
    }
    const spy = vi.spyOn(component.vm, 'updateProductStatusFlags')
    component.vm.syncStatusToggles(data, 0, 0)
    expect(spy).toHaveBeenCalledWith({ display: false, buyable: false}, 0, 0, 'display', 'buyable',
      {
        CNC: { buyable: false, display: false },
        DEFAULT: { buyable: false, display: false }
      }
    )
    expect(spy).toHaveBeenCalledWith({ display: false, buyable: false}, 0, 0, 'cncDisplay', 'cncBuyable',
      {
        CNC: { buyable: false, display: false },
        DEFAULT: { buyable: false, display: false }
      }
    )
  })

  it('syncStatusToggles', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {enableSchedulesAtL5: true}
    component.vm.validator = [
      {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          display: true,
          buyable: true,
          cncDisplay: false,
          cncBuyable: false,
          buyableSchedule: {
            startDateTime: '12:00'
          }
        }]
      }
    ]
    const data = {
      DEFAULT: { display: false, buyable: false},
      CNC: {display: true, buyable: true}
    }
    expect(component.vm.syncStatusToggles(data, 0, 0)).toBeUndefined()
  })
  
  it('syncStatusToggles - no changes detected', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {enableSchedulesAtL5: true}
    component.vm.validator = [
      {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          display: true,
          buyable: true,
          cncDisplay: true,
          cncBuyable: true,
          buyableSchedule: null,
          discoverableSchedule: null
        }]
      }
    ]
    const data = {
      DEFAULT: { display: true, buyable: true},
      CNC: {display: true, buyable: true}
    }
    const spy = vi.spyOn(component.vm, 'updateProductItems')
    component.vm.syncStatusToggles(data, 0, 0)
    expect(spy).not.toHaveBeenCalled()
  })
  
  it('setDropdownStatusName', () => {
    component.vm.validator = [{pickupPoints: [{dropdownStatusName: 'product-detail.offline'}]}]
    expect(component.vm.setDropdownStatusName('product-detail.offline', 0, 0)).toBeUndefined()
  })


  it('isAnyChannelBuyableOrTeaser', () => {
    const data = {
      display: true,
      buyable: true,
      cncDisplay: false,
      cncBuyable: false
    }
    commonActions.isAnyChannelBuyableOrTeaser = vi.fn().mockReturnValue(true)
    expect(component.vm.isAnyChannelBuyableOrTeaser(data)).toBeTruthy()
  })

  it('getConfigData', () => {
    const data = {
      display: true,
      buyable: true,
      cncDisplay: false,
      cncBuyable: false
    }
    expect(component.vm.getConfigData(data)).toEqual({
      display: true,
      buyable: true,
      cncDisplay: false,
      cncBuyable: false,
      DEFAULT: {
        'channelId': 'DEFAULT',
        'display': true,
        'buyable': true
      },
      CNC: {
        'channelId': 'CNC',
        'display': false,
        'buyable': false
      }
    })
  })

  it('getNewInitialStock - calculates new initial stock correctly with positive difference', () => {
    const validatorPP = {
      preOrderQuota: {
        initial: 100,
        pending: 20,
        oldPending: 15
      }
    }
    expect(component.vm.getNewInitialStock(validatorPP)).toEqual(105)
  })

  it('getTableClass - returns correct class for pure external user with preorder quota', () => {
    const useCommonStores = useCommonStore()
    commonActions.isAmphiUser = vi.fn().mockReturnValue(false)
    commonActions.showPreOrderInfo = vi.fn().mockReturnValue(true)
    useCommonStores.mutateShowPreorderQuota(true)
    initComponent()
    const result = component.vm.getTableClass('table')
    expect(result).toEqual('table_pure_external_with_preorder')
  })

  it('getTableClass - returns correct class for pure external user without preorder quota', () => {
    const useCommonStores = useCommonStore()
    commonActions.isAmphiUser = vi.fn().mockReturnValue(false)
    commonActions.showPreOrderInfo = vi.fn().mockReturnValue(false)
    useCommonStores.mutateShowPreorderQuota(false)    
    initComponent()
    const result = component.vm.getTableClass('container')
    expect(result).toEqual('container_pure_external_without_preorder')
  })

  it('getTableClass - returns correct class for amphi user with preorder quota when isMultiMode is true', () => {
    const useCommonStores = useCommonStore()
    commonActions.isAmphiUser = vi.fn().mockReturnValue(true)
    commonActions.showPreOrderInfo = vi.fn().mockReturnValue(true)
    useCommonStores.mutateShowPreorderQuota(true)    
    initComponent()
    const result = component.vm.getTableClass('section')
    expect(result).toEqual('section_amphi_with_preorder')
  })

  it('getTableClass - returns correct class for amphi user when isMode STORE is false', () => {
    const useCommonStores = useCommonStore()
    commonActions.isAmphiUser = vi.fn().mockReturnValue(true)
    commonActions.showPreOrderInfo = vi.fn().mockReturnValue(false)
    useCommonStores.mutateShowPreorderQuota(false)    
    initComponent()
    const result = component.vm.getTableClass('wrapper')
    expect(result).toEqual('wrapper_amphi_without_preorder')
  })

  it('getTableClass - returns correct class for amphi user without preorder quota', () => { 
    const useCommonStores = useCommonStore()
    commonActions.isAmphiUser = vi.fn().mockReturnValue(true)
    commonActions.showPreOrderInfo = vi.fn().mockReturnValue(false)
    useCommonStores.mutateShowPreorderQuota(false)
    initComponent()
    const result = component.vm.getTableClass('form')
    expect(result).toEqual('form_amphi_without_preorder')
  })

  it('getTableClass - handles empty prefix correctly',() => {
    const useCommonStores = useCommonStore()
    commonActions.isAmphiUser = vi.fn().mockReturnValue(false)
    commonActions.showPreOrderInfo = vi.fn().mockReturnValue(true)
    useCommonStores.mutateShowPreorderQuota(true)    
    initComponent()
    const result = component.vm.getTableClass('')
    expect(result).toEqual('_pure_external_with_preorder')
  })

  it('showPreOrderColumn watcher calls setDefaultStockValue with "stock" when becomes true', async () => {
    component.vm.variantListData = [
      {
        pickupPoints: [
          {
            stock: { value: 10, oldValue: 20 },
            preOrderQuota: { pending: 5, oldPending: 8 }
          }
        ]
      }
    ]
    component.vm.validator = [
      {
        pickupPoints: [
          {
            stock: { value: 10, oldValue: 20 },
            preOrderQuota: { pending: 5, oldPending: 8 }
          }
        ]
      }
    ]
    component.vm.startVariantIndex = 0
    component.vm.previousPageRemainingPP = 0

    const spy = vi.spyOn(component.vm, 'setDefaultStockValue')
    component.vm.$options.watch.showPreOrderColumn.call(component.vm, true) 
    expect(spy).toHaveBeenCalledWith('stock')
  })

  it('showPreOrderColumn watcher calls setDefaultStockValue with "preOrderQuota" when becomes false', async () => {
    component.vm.variantListData = [
      {
        pickupPoints: [
          {
            stock: { value: 10, oldValue: 20 },
            preOrderQuota: { pending: 5, oldPending: 8 }
          }
        ]
      }
    ]
    component.vm.validator = [
      {
        pickupPoints: [
          {
            stock: { value: 10, oldValue: 20 },
            preOrderQuota: { pending: 5, oldPending: 8 }
          }
        ]
      }
    ]
    component.vm.startVariantIndex = 0
    component.vm.previousPageRemainingPP = 0

    const spy = vi.spyOn(component.vm, 'setDefaultStockValue')
    component.vm.$options.watch.showPreOrderColumn.call(component.vm, false)
    expect(spy).toHaveBeenCalledWith('preOrderQuota')
  })

  it('setDefaultStockValue sets stock values correctly for single pickup point in edit mode', () => {
    component.vm.variantListData = [
      {
        pickupPoints: [
          {
            stock: { value: 10, oldValue: 20 },
            preOrderQuota: { pending: 5, oldPending: 8 }
          }
        ]
      },
      {
        pickupPoints: [
          {
            stock: { value: 30, oldValue: 40 },
            preOrderQuota: { pending: 12, oldPending: 18 }
          }
        ]
      }
    ]
    component.vm.validator = [
      {
        pickupPoints: [
          {
            stock: { value: 10, oldValue: 20 },
            preOrderQuota: { pending: 5, oldPending: 8 }
          }
        ]
      },
      {
        pickupPoints: [
          {
            stock: { value: 30, oldValue: 40 },
            preOrderQuota: { pending: 12, oldPending: 18 }
          }
        ]
      }
    ]
    component.vm.startVariantIndex = 0
    component.vm.previousPageRemainingPP = 0
    component.vm.pageName = 'edit'
    component.vm.isMultiPickupPoint = false
    
    component.vm.setDefaultStockValue('stock')
    
    // Check that stock values are set from oldValue
    expect(component.vm.validator[0].pickupPoints[0].stock.value).toBe(20)
    expect(component.vm.validator[1].pickupPoints[0].stock.value).toBe(40)
  })

  it('setDefaultStockValue sets preOrderQuota values correctly for single pickup point in edit mode', () => {
    component.vm.variantListData = [
      {
        pickupPoints: [
          {
            stock: { value: 10, oldValue: 20 },
            preOrderQuota: { pending: 5, oldPending: 8 }
          }
        ]
      },
      {
        pickupPoints: [
          {
            stock: { value: 30, oldValue: 40 },
            preOrderQuota: { pending: 12, oldPending: 18 }
          }
        ]
      }
    ]
    component.vm.validator = [
      {
        pickupPoints: [
          {
            stock: { value: 10, oldValue: 20 },
            preOrderQuota: { pending: 5, oldPending: 8 }
          }
        ]
      },
      {
        pickupPoints: [
          {
            stock: { value: 30, oldValue: 40 },
            preOrderQuota: { pending: 12, oldPending: 18 }
          }
        ]
      }
    ]
    component.vm.startVariantIndex = 0
    component.vm.previousPageRemainingPP = 0
    component.vm.pageName = 'edit'
    component.vm.isMultiPickupPoint = false
    
    component.vm.setDefaultStockValue('preOrderQuota')
    
    // Check that preOrderQuota values are set from oldPending
    expect(component.vm.validator[0].pickupPoints[0].preOrderQuota.pending).toBe(8)
    expect(component.vm.validator[1].pickupPoints[0].preOrderQuota.pending).toBe(18)
  })

  it('setDefaultStockValue sets stock values correctly for multi pickup point in edit mode', () => {
    component.vm.variantListData = [
      {
        pickupPoints: [
          {
            stock: { value: 10, oldValue: 20 },
            preOrderQuota: { pending: 5, oldPending: 8 }
          },
          {
            stock: { value: 15, oldValue: 25 },
            preOrderQuota: { pending: 7, oldPending: 10 }
          }
        ]
      },
      {
        pickupPoints: [
          {
            stock: { value: 30, oldValue: 40 },
            preOrderQuota: { pending: 12, oldPending: 18 }
          }
        ]
      }
    ]
    component.vm.validator = [
      {
        pickupPoints: [
          {
            stock: { value: 10, oldValue: 20 },
            preOrderQuota: { pending: 5, oldPending: 8 }
          },
          {
            stock: { value: 15, oldValue: 25 },
            preOrderQuota: { pending: 7, oldPending: 10 }
          }
        ]
      },
      {
        pickupPoints: [
          {
            stock: { value: 30, oldValue: 40 },
            preOrderQuota: { pending: 12, oldPending: 18 }
          }
        ]
      }
    ]
    component.vm.startVariantIndex = 0
    component.vm.previousPageRemainingPP = 0
    component.vm.pageName = 'edit'
    component.vm.isMultiPickupPoint = true
    
    component.vm.setDefaultStockValue('stock')
    
    // Check that all pickup points get stock values from oldValue
    expect(component.vm.validator[0].pickupPoints[0].stock.value).toBe(20)
    expect(component.vm.validator[0].pickupPoints[1].stock.value).toBe(25)
    expect(component.vm.validator[1].pickupPoints[0].stock.value).toBe(40)
  })

  it('setDefaultStockValue sets preOrderQuota values correctly for multi pickup point in edit mode', () => {
    component.vm.variantListData = [
      {
        pickupPoints: [
          {
            stock: { value: 10, oldValue: 20 },
            preOrderQuota: { pending: 5, oldPending: 8 }
          },
          {
            stock: { value: 15, oldValue: 25 },
            preOrderQuota: { pending: 7, oldPending: 10 }
          }
        ]
      },
      {
        pickupPoints: [
          {
            stock: { value: 30, oldValue: 40 },
            preOrderQuota: { pending: 12, oldPending: 18 }
          }
        ]
      }
    ]
    component.vm.validator = [
      {
        pickupPoints: [
          {
            stock: { value: 10, oldValue: 20 },
            preOrderQuota: { pending: 5, oldPending: 8 }
          },
          {
            stock: { value: 15, oldValue: 25 },
            preOrderQuota: { pending: 7, oldPending: 10 }
          }
        ]
      },
      {
        pickupPoints: [
          {
            stock: { value: 30, oldValue: 40 },
            preOrderQuota: { pending: 12, oldPending: 18 }
          }
        ]
      }
    ]
    component.vm.startVariantIndex = 0
    component.vm.previousPageRemainingPP = 0
    component.vm.pageName = 'edit'
    component.vm.isMultiPickupPoint = true
    
    component.vm.setDefaultStockValue('preOrderQuota')
    
    // Check that all pickup points get preOrderQuota values from oldPending
    expect(component.vm.validator[0].pickupPoints[0].preOrderQuota.pending).toBe(8)
    expect(component.vm.validator[0].pickupPoints[1].preOrderQuota.pending).toBe(10)
    expect(component.vm.validator[1].pickupPoints[0].preOrderQuota.pending).toBe(18)
  })

  it('setDefaultStockValue sets default 0 values for single pickup point in non-edit mode', () => {
    component.vm.variantListData = [
      {
        pickupPoints: [
          {
            stock: { value: 10, oldValue: 20 },
            preOrderQuota: { pending: 5, oldPending: 8 }
          }
        ]
      },
      {
        pickupPoints: [
          {
            stock: { value: 30, oldValue: 40 },
            preOrderQuota: { pending: 12, oldPending: 18 }
          }
        ]
      }
    ]
    component.vm.validator = [
      {
        pickupPoints: [
          {
            stock: { value: 10, oldValue: 20 },
            preOrderQuota: { pending: 5, oldPending: 8 }
          }
        ]
      },
      {
        pickupPoints: [
          {
            stock: { value: 30, oldValue: 40 },
            preOrderQuota: { pending: 12, oldPending: 18 }
          }
        ]
      }
    ]
    component.vm.startVariantIndex = 0
    component.vm.previousPageRemainingPP = 0
    component.vm.pageName = 'create'
    component.vm.isMultiPickupPoint = false
    
    component.vm.setDefaultStockValue('stock')
    
    // Check that stock values are set to 0 (default)
    expect(component.vm.validator[0].pickupPoints[0].stock.value).toBe(0)
    expect(component.vm.validator[1].pickupPoints[0].stock.value).toBe(0)
  })

  it('setDefaultStockValue sets default 0 values for multi pickup point in non-edit mode', () => {
    component.vm.variantListData = [
      {
        pickupPoints: [
          {
            stock: { value: 10, oldValue: 20 },
            preOrderQuota: { pending: 5, oldPending: 8 }
          },
          {
            stock: { value: 15, oldValue: 25 },
            preOrderQuota: { pending: 7, oldPending: 10 }
          }
        ]
      },
      {
        pickupPoints: [
          {
            stock: { value: 30, oldValue: 40 },
            preOrderQuota: { pending: 12, oldPending: 18 }
          }
        ]
      }
    ]
    component.vm.validator = [
      {
        pickupPoints: [
          {
            stock: { value: 10, oldValue: 20 },
            preOrderQuota: { pending: 5, oldPending: 8 }
          },
          {
            stock: { value: 15, oldValue: 25 },
            preOrderQuota: { pending: 7, oldPending: 10 }
          }
        ]
      },
      {
        pickupPoints: [
          {
            stock: { value: 30, oldValue: 40 },
            preOrderQuota: { pending: 12, oldPending: 18 }
          }
        ]
      }
    ]
    component.vm.startVariantIndex = 0
    component.vm.previousPageRemainingPP = 0
    component.vm.pageName = 'create'
    component.vm.isMultiPickupPoint = true
    
    component.vm.setDefaultStockValue('preOrderQuota')
    
    // Check that preOrderQuota values are set to 0 (default)
    expect(component.vm.validator[0].pickupPoints[0].preOrderQuota.pending).toBe(0)
    expect(component.vm.validator[0].pickupPoints[1].preOrderQuota.pending).toBe(0)
    expect(component.vm.validator[1].pickupPoints[0].preOrderQuota.pending).toBe(0)
  })

  it('setDefaultStockValue handles previousPageRemainingPP correctly for first variant in multi pickup point', () => {
    component.vm.variantListData = [
      {
        pickupPoints: [
          {
            stock: { value: 10, oldValue: 20 },
            preOrderQuota: { pending: 5, oldPending: 8 }
          },
          {
            stock: { value: 15, oldValue: 25 },
            preOrderQuota: { pending: 7, oldPending: 10 }
          }
        ]
      }
    ]
    component.vm.validator = [
      {
        pickupPoints: [
          {
            stock: { value: 10, oldValue: 20 },
            preOrderQuota: { pending: 5, oldPending: 8 }
          },
          {
            stock: { value: 15, oldValue: 25 },
            preOrderQuota: { pending: 7, oldPending: 10 }
          }
        ]
      }
    ]
    component.vm.startVariantIndex = 0
    component.vm.previousPageRemainingPP = 2
    component.vm.pageName = 'edit'
    component.vm.isMultiPickupPoint = true
    
    // Add more pickup points to validator to accommodate previousPageRemainingPP
    component.vm.validator[0].pickupPoints.push(
      { stock: { value: 50, oldValue: 60 }, preOrderQuota: { pending: 20, oldPending: 25 } },
      { stock: { value: 70, oldValue: 80 }, preOrderQuota: { pending: 30, oldPending: 35 } }
    )
    
    component.vm.setDefaultStockValue('stock')
    
    // For first variant (index 0), pickup point indices should be adjusted by previousPageRemainingPP
    // pickupPointIndex 0 -> index 2, pickupPointIndex 1 -> index 3
    expect(component.vm.validator[0].pickupPoints[2].stock.value).toBe(60) // oldValue from original index 0
    expect(component.vm.validator[0].pickupPoints[3].stock.value).toBe(80) // oldValue from original index 1
  })

  it('setDefaultStockValue uses default parameter value when no type specified', () => {
    component.vm.variantListData = [
      {
        pickupPoints: [
          {
            stock: { value: 10, oldValue: 20 },
            preOrderQuota: { pending: 5, oldPending: 8 }
          }
        ]
      },
      {
        pickupPoints: [
          {
            stock: { value: 30, oldValue: 40 },
            preOrderQuota: { pending: 12, oldPending: 18 }
          }
        ]
      }
    ]
    component.vm.validator = [
      {
        pickupPoints: [
          {
            stock: { value: 10, oldValue: 20 },
            preOrderQuota: { pending: 5, oldPending: 8 }
          }
        ]
      },
      {
        pickupPoints: [
          {
            stock: { value: 30, oldValue: 40 },
            preOrderQuota: { pending: 12, oldPending: 18 }
          }
        ]
      }
    ]
    component.vm.startVariantIndex = 0
    component.vm.previousPageRemainingPP = 0
    component.vm.pageName = 'edit'
    component.vm.isMultiPickupPoint = false
    
    component.vm.setDefaultStockValue() // No parameter, should default to 'stock'
    
    // Check that stock values are set (default behavior)
    expect(component.vm.validator[0].pickupPoints[0].stock.value).toBe(20)
    expect(component.vm.validator[1].pickupPoints[0].stock.value).toBe(40)
  })

  // Test cases for isStockDisabled method - new isFbbOrNot logic
  it('isStockDisabled returns true when isFbbOrNot conditions are met - non-edit page', () => {
    const businessPartner = {
      faasActivated: false,
      company: {
        merchantType: 'CC',
        cncActivated: true
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().featureSwitchData = { multiPickupPointEnabled: true }
    
    component.vm.pageName = 'create'
    component.vm.startVariantIndex = 0
    component.vm.validator = [
      {
        newlyAddedItem: false,
        pickupPoints: [{ stock: { value: 10 } }]
      }
    ]
    
    const rowData = { fbbActivated: true, webSyncStock: false }
    
    // Should return true because: !faasActivated && isFbbSeller && fbbActivated && (pageName !== 'edit')
    expect(component.vm.isStockDisabled(rowData, 0)).toBeTruthy()
  })

  it('isStockDisabled returns true when isFbbOrNot conditions are met - edit page with newly added item', () => {
    const businessPartner = {
      faasActivated: false,
      company: {
        merchantType: 'CC',
        cncActivated: true
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().featureSwitchData = { multiPickupPointEnabled: true }
    
    component.vm.pageName = 'edit'
    component.vm.startVariantIndex = 0
    component.vm.validator = [
      {
        newlyAddedItem: true,
        pickupPoints: [{ stock: { value: 10 } }]
      }
    ]
    
    const rowData = { fbbActivated: true, webSyncStock: false, newlyAdded: false }
    
    // Should return true because: !faasActivated && isFbbSeller && fbbActivated && (newlyAddedItem && pageName === 'edit')
    expect(component.vm.isStockDisabled(rowData, 0)).toBeTruthy()
  })

  it('isStockDisabled returns true when isFbbOrNot conditions are met - edit page with rowData.newlyAdded', () => {
    const businessPartner = {
      faasActivated: false,
      company: {
        merchantType: 'CC',
        cncActivated: true
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().featureSwitchData = { multiPickupPointEnabled: true }
    
    component.vm.pageName = 'edit'
    component.vm.startVariantIndex = 0
    component.vm.validator = [
      {
        newlyAddedItem: false,
        pickupPoints: [{ stock: { value: 10 } }]
      }
    ]
    
    const rowData = { fbbActivated: true, webSyncStock: false, newlyAdded: true }
    
    // Should return true because: !faasActivated && isFbbSeller && fbbActivated && (newlyAdded && pageName === 'edit')
    expect(component.vm.isStockDisabled(rowData, 0)).toBeTruthy()
  })

  it('isStockDisabled returns false when faasActivated is true', () => {
    const businessPartner = {
      faasActivated: true,
      company: {
        merchantType: 'CC',
        cncActivated: true
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().featureSwitchData = { multiPickupPointEnabled: true }
    
    component.vm.pageName = 'create'
    component.vm.startVariantIndex = 0
    component.vm.validator = [
      {
        newlyAddedItem: false,
        pickupPoints: [{ stock: { value: 10 } }]
      }
    ]
    
    const rowData = { fbbActivated: true, webSyncStock: false }
    
    // Should return false because faasActivated is true, so isFbbOrNot condition fails
    commonActions.showPreOrderInfo = vi.fn().mockReturnValue(false)
    expect(component.vm.isStockDisabled(rowData, 0)).toBeFalsy()
  })

  it('isStockDisabled returns false when not FBB seller', () => {
    const businessPartner = {
      faasActivated: false,
      company: {
        merchantType: 'OTHER',
        cncActivated: false
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().featureSwitchData = { multiPickupPointEnabled: false }
    
    component.vm.pageName = 'create'
    component.vm.startVariantIndex = 0
    component.vm.validator = [
      {
        newlyAddedItem: false,
        pickupPoints: [{ stock: { value: 10 } }]
      }
    ]
    
    const rowData = { fbbActivated: true, webSyncStock: false }
    
    // Should return false because isFbbSeller is false, so isFbbOrNot condition fails
    commonActions.showPreOrderInfo = vi.fn().mockReturnValue(false)
    expect(component.vm.isStockDisabled(rowData, 0)).toBeFalsy()
  })

  it('isStockDisabled returns false when rowData.fbbActivated is false', () => {
    const businessPartner = {
      faasActivated: false,
      company: {
        merchantType: 'CC',
        cncActivated: true
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().featureSwitchData = { multiPickupPointEnabled: true }
    
    component.vm.pageName = 'create'
    component.vm.startVariantIndex = 0
    component.vm.validator = [
      {
        newlyAddedItem: false,
        pickupPoints: [{ stock: { value: 10 } }]
      }
    ]
    
    const rowData = { fbbActivated: false, webSyncStock: false }
    
    // Should return false because rowData.fbbActivated is false, so isFbbOrNot condition fails
    commonActions.showPreOrderInfo = vi.fn().mockReturnValue(false)
    expect(component.vm.isStockDisabled(rowData, 0)).toBeFalsy()
  })

  it('isStockDisabled returns false when in edit mode with no newly added items', () => {
    const businessPartner = {
      faasActivated: false,
      company: {
        merchantType: 'CC',
        cncActivated: true
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().featureSwitchData = { multiPickupPointEnabled: true }
    
    component.vm.pageName = 'edit'
    component.vm.startVariantIndex = 0
    component.vm.validator = [
      {
        newlyAddedItem: false,
        pickupPoints: [{ stock: { value: 10 } }]
      }
    ]
    
    const rowData = { fbbActivated: true, webSyncStock: false, newlyAdded: false }
    
    // Should return false because in edit mode but no newly added items, so isFbbOrNot condition fails
    commonActions.showPreOrderInfo = vi.fn().mockReturnValue(false)
    expect(component.vm.isStockDisabled(rowData, 0)).toBeFalsy()
  })

  it('isStockDisabled returns true when webSyncStock is true regardless of isFbbOrNot', () => {
    const businessPartner = {
      faasActivated: true,
      company: {
        merchantType: 'OTHER',
        cncActivated: false
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    
    component.vm.pageName = 'edit'
    component.vm.startVariantIndex = 0
    component.vm.validator = [
      {
        newlyAddedItem: false,
        pickupPoints: [{ stock: { value: 10 } }]
      }
    ]
    
    const rowData = { fbbActivated: false, webSyncStock: true, newlyAdded: false }
    
    // Should return true because webSyncStock is true, regardless of isFbbOrNot being false
    commonActions.showPreOrderInfo = vi.fn().mockReturnValue(false)
    expect(component.vm.isStockDisabled(rowData, 0)).toBeTruthy()
  })

  it('isStockDisabled returns true when preOrder conditions are met regardless of isFbbOrNot', () => {
    const businessPartner = {
      faasActivated: true,
      company: {
        merchantType: 'OTHER',
        cncActivated: false
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    
    component.vm.pageName = 'edit'
    component.vm.startVariantIndex = 0
    component.vm.preOrderData = { isPreOrder: true }
    component.vm.validator = [
      {
        newlyAddedItem: false,
        pickupPoints: [{ stock: { value: 10 } }]
      }
    ]
    
    const rowData = { fbbActivated: false, webSyncStock: false, newlyAdded: false }
    
    // Should return true because preOrder conditions are met, regardless of isFbbOrNot being false
    commonActions.showPreOrderInfo = vi.fn().mockReturnValue(true)
    expect(component.vm.isStockDisabled(rowData, 0)).toBeTruthy()
  })

  it('isStockDisabled handles startVariantIndex offset correctly in isFbbOrNot logic', () => {
    const businessPartner = {
      faasActivated: false,
      company: {
        merchantType: 'CC',
        cncActivated: true
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().featureSwitchData = { multiPickupPointEnabled: true }
    component.vm._props.preOrderData = {
      isPreOrder: true
    }
    component.vm.pageName = 'edit'
    component.vm.startVariantIndex = 2
    component.vm.validator = [
      { newlyAddedItem: false, pickupPoints: [{ stock: { value: 10 } }] },
      { newlyAddedItem: false, pickupPoints: [{ stock: { value: 20 } }] },
      { newlyAddedItem: true, pickupPoints: [{ stock: { value: 30 } }] } // index 2
    ]
    
    const rowData = { fbbActivated: true, webSyncStock: false, newlyAdded: false }
    
    // Should return true because validator[0 + 2].newlyAddedItem is true
    expect(component.vm.isStockDisabled(rowData, 0)).toBeTruthy()
  })
  it('isDistributionL5 pageName flow1', () => {
    commonActions.isAmphiUser = vi.fn().mockReturnValue(false)
    component.vm.validator = [
      { newlyAddedItem: false, pickupPoints: [{ distribution: true, stock: { value: 10 } }] },
      { newlyAddedItem: false, pickupPoints: [{ stock: { value: 20 } }] },
      { newlyAddedItem: true, pickupPoints: [{ stock: { value: 30 } }] } // index 2
    ]
    component.vm._props.pageName = 'flow1'
    expect(component.vm.isDistributionL5(0, 0, 0)).toBe(false)
  })
  it('isDistributionL5 pageName edit distribution false', () => {
    commonActions.isAmphiUser = vi.fn().mockReturnValue(false)
    component.vm.validator = [
      { newlyAddedItem: false, pickupPoints: [{ distribution: false, stock: { value: 10 } }] },
      { newlyAddedItem: false, pickupPoints: [{ stock: { value: 20 } }] },
      { newlyAddedItem: true, pickupPoints: [{ stock: { value: 30 } }] } // index 2
    ]
    component.vm._props.pageName = 'flow1'
    expect(component.vm.isDistributionL5(0, 0, 0)).toBe(false)
  })
  it('isDistributionL5 pageName edit isAmphiUser true', () => {
    commonActions.isAmphiUser = vi.fn().mockReturnValue(true)
    component.vm.validator = [
      { newlyAddedItem: false, pickupPoints: [{ distribution: true, stock: { value: 10 } }] },
      { newlyAddedItem: false, pickupPoints: [{ stock: { value: 20 } }] },
      { newlyAddedItem: true, pickupPoints: [{ stock: { value: 30 } }] } // index 2
    ]
    component.vm._props.pageName = 'edit'
    expect(component.vm.isDistributionL5(0, 0, 0)).toBe(false)
  })
  it('isDistributionL5 pageName edit', () => {
    commonActions.isAmphiUser = vi.fn().mockReturnValue(false)
    commonActions.isDistributionL5 = vi.fn().mockReturnValue(true)
    component.vm.validator = [
      { newlyAddedItem: false, pickupPoints: [{ distribution: true, stock: { value: 10 } }] },
      { newlyAddedItem: false, pickupPoints: [{ stock: { value: 20 } }] },
      { newlyAddedItem: true, pickupPoints: [{ stock: { value: 30 } }] } // index 2
    ]
    component.vm._props.pageName = 'edit'
    expect(component.vm.isDistributionL5(0, 0, 0)).toBe(true)
  })

  it('isNeedRevision with props isNeedCorrection as true', () => {
    component = shallowMount(PriceStockBasicInfo, {
      propsData: {
        variantList: [{
          pickupPoints: [{
            stock: { value: 10, oldValue: 20 },
            preOrderQuota: { pending: 5, oldPending: 8 }
          }]
        }],
        isNeedCorrection: true,
        startVariantIndex: 0,
        previousPageRemainingPP: 0,
        vendorNeedCorrectionMap: {
          '1234-1920-12346': {
            merchantModifiedFields: []
          }
        },
        defaultShippingConfig: {
          fbb: {
            value: true
          }
        },
        fbbPickupPointDetailsByPPCodes: [],
        pickupPointDetailsByPPCodes: [
          {
            'id': '62bc3d0bbd546a8a1651a0e9',
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': 0,
            'code': 'PP-3097532',
            'name': 'Banjarnegara',
            'businessPartnerCode': 'TOQ-15779',
            'address': 'Jl. Cikutra 2 No.26, Andir, Kec. Baleendah, Kabupaten Bandung, Jawa Barat 40375, Indonesia',
            'countryCode': 'ID',
            'cityName': 'Kab. Bandung',
            'provinceCode': 'ID-9',
            'provinceName': 'Jawa Barat',
            'cityCode': null,
            'districtCode': 'ID-9-1-3',
            'districtName': 'Baleendah',
            'subDistrictCode': 'ID-9-1-3-1',
            'subDistrictName': 'Andir',
            'zipCode': '40375',
            'telephone': '08232344',
            'fax': null,
            'additionalInfo': null,
            'contactPersonName': 'abc',
            'contactEmail': 'qatestingmail@mailinator.com',
            'contactTelephone': '124235325223',
            'contactTelephoneExt': null,
            'coverageAreaSetting': 'all',
            'warehouseId': null,
            'locationId': '10054',
            'activated': true,
            'originId': 'Origin-Bandung',
            'externalPickupPointCode': '',
            'cncActivated': false,
            'archived': false,
            'defaultAddress': false,
            'hasBusinessHours': true,
            'businessHourOption': null
        }]
      }
    })
    commonActions.getDeviceType = vi.fn().mockReturnValue('Mweb')
    expect(component.vm.isRevised('1234-1920-12346')).toBeFalsy()
    expect(component.vm.isNeedRevision('1234-1920-12346')).toBeTruthy()
  })
  it('isPenaltySellerIncreasingStock with increase stock for pdp for pagename edit', () => {
    productDetailStore().mutateProductItemPickupPoint({content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'sdsd', availableStockLevel1: 10, availableStockLevel2: 10, webSyncStock: false}], metadata: {totalItems: 1}})
    component.vm.validator = [{
      gdnProductItemSku: 'TOQ-15100-10000-112000',
      pickupPoints: [{
        stock: { value: 11, oldValue: 20 },
        webSyncStock: false,
        preOrderQuota: { pending: 5, oldPending: 8 },
        warehouseStock: 10,
        pickupPointId: 'PP-3042146'
      }]
    }]
    commonActions.isSellerHavingPenaltyPhase2 = vi.fn().mockReturnValue(true)
    component.vm._props.pageName = 'edit'
    commonActions.isPenaltySellerIncreasingStock = vi.fn().mockReturnValue(true)
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.validatePenaltySellerIncreasingStock(0, 0)).toBe(true)
  })

  it('isPenaltySellerIncreasingStock with increase stock for pdp for pagename edit', () => {
    productDetailStore().mutateProductItemPickupPoint({content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'sdsd', availableStockLevel1: 10, availableStockLevel2: 10, webSyncStock: false}], metadata: {totalItems: 1}})
    component.vm.validator = [{
      gdnProductItemSku: 'TOQ-15100-10000-112000',
      pickupPoints: [{
        stock: { value: 11, oldValue: 20 },
        webSyncStock: false,
        preOrderQuota: { pending: 5, oldPending: 8 },
        warehouseStock: 10,
        pickupPointId: 'PP-3042146'
      }]
    }]
    component.vm._props.pageName = 'edit'
    commonActions.isPenaltySellerIncreasingStock = vi.fn().mockReturnValue(false)
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.validatePenaltySellerIncreasingStock(0, 0)).toBe(false)
  })
  it('isPenaltySellerIncreasingStock with increase stock for pdp for pagename create', () => {
    productDetailStore().mutateProductItemPickupPoint({content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'sdsd', availableStockLevel1: 10, availableStockLevel2: 10, webSyncStock: false}], metadata: {totalItems: 1}})
    component.vm.validator = [{
      gdnProductItemSku: 'TOQ-15100-10000-112000',
      pickupPoints: [{
        stock: { value: 11, oldValue: 20 },
        webSyncStock: false,
        preOrderQuota: { pending: 5, oldPending: 8 },
        warehouseStock: 10,
        pickupPointId: 'PP-3042146'
      }]
    }]
    component.vm._props.pageName = 'create'
    commonActions.isPenaltySellerIncreasingStock = vi.fn().mockReturnValue(true)
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.validatePenaltySellerIncreasingStock(0, 0)).toBe(false)
  })
  it('validatePenaltySellerIncreasingStock with increase stock for pdp with empty l4 data', () => {
    productDetailStore().mutateProductItemPickupPoint({})
    component.vm.validator = [{
      gdnProductItemSku: 'TOQ-15100-10000-112000',
      pickupPoints: [{
        stock: { value: 11, oldValue: 20 },
        webSyncStock: false,
        preOrderQuota: { pending: 5, oldPending: 8 },
        warehouseStock: 10,
        pickupPointId: 'PP-3042146'
      }]
    }]
    commonActions.isPenaltySellerIncreasingStock = vi.fn().mockReturnValue(true)
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.validatePenaltySellerIncreasingStock(0, 0)).toBe(true)
  })
  it('resetStock with webSyncStock true', () => {
    productDetailStore().mutateProductItemPickupPoint({content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'sdsd', availableStockLevel1: 10, availableStockLevel2: 11, webSyncStock: true}], metadata: {totalItems: 1}})
    component.vm.validator = [{
      gdnProductItemSku: 'TOQ-15100-10000-112000',
      pickupPoints: [{
        stock: { value: 11, oldValue: 20 },
        webSyncStock: true,
        preOrderQuota: { pending: 5, oldPending: 8 },
        warehouseStock: 11,
        pickupPointId: 'PP-3042146'
      }]
    }]
    // ensure component can resolve L5 data by itemSku and pickupPointId
    component.vm._props.variantList = [{
      gdnProductItemSku: 'TOQ-15100-10000-112000',
      pickupPoints: [{ pickupPointId: 'PP-3042146' }]
    }]
    component.vm.resetStock(0, 0)
    expect(component.vm.validator[0]['pickupPoints'][0].warehouseStock).toBe(10)
    expect(component.vm.validator[0]['pickupPoints'][0].stock.value).toBe(11)
    expect(component.vm.validator[0]['pickupPoints'][0].stock.isValid).toBe(true)
    expect(component.vm.validator[0]['pickupPoints'][0].webSyncStock).toBe(true)
  })
  it('resetStock with webSyncStock true for new pp without l5 present in l4', () => {
    productDetailStore().mutateProductItemPickupPoint({content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'sdsd', availableStockLevel1: 10, availableStockLevel2: 11, webSyncStock: true}], metadata: {totalItems: 1}})
    component.vm.validator = [{
      gdnProductItemSku: 'TOQ-15100-10000-112000',
      pickupPoints: [{
        stock: { value: 11, oldValue: 20 },
        webSyncStock: true,
        preOrderQuota: { pending: 5, oldPending: 8 },
        warehouseStock: 11,
        pickupPointId: 'PP-3042146'
      },{
        stock: { value: 11, oldValue: 20 },
        webSyncStock: true,
        preOrderQuota: { pending: 5, oldPending: 8 },
        warehouseStock: 11,
        pickupPointId: 'PP-3042147'
      }]
    }]
    // ensure component can resolve L5 data by itemSku and pickupPointId
    component.vm._props.variantList = [{
      gdnProductItemSku: 'TOQ-15100-10000-112000',
      pickupPoints: [{ pickupPointId: 'PP-3042146' }, { pickupPointId: 'PP-3042147' }]
    }]
    component.vm.resetStock(0, 1)
    expect(component.vm.validator[0]['pickupPoints'][0].warehouseStock).toBe(11)
  })
  it('resetStock with webSyncStock false', () => {
    productDetailStore().mutateProductItemPickupPoint({content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: true, pickupPointCode: 'PP-3042146', pickupPointName: 'sdsd', availableStockLevel1: 10, availableStockLevel2: 11, webSyncStock: false}], metadata: {totalItems: 1}})
    component.vm.validator = [{
      gdnProductItemSku: 'TOQ-15100-10000-112000',
      pickupPoints: [{
        stock: { value: 12, oldValue: 20 },
        webSyncStock: false,
        preOrderQuota: { pending: 5, oldPending: 8 },
        warehouseStock: 10,
        pickupPointId: 'PP-3042146'
      }]
    }]
    // ensure component can resolve L5 data by itemSku and pickupPointId
    component.vm._props.variantList = [{
      gdnProductItemSku: 'TOQ-15100-10000-112000',
      pickupPoints: [{ pickupPointId: 'PP-3042146' }]
    }]
    component.vm.resetStock(0, 0)
    expect(component.vm.validator[0]['pickupPoints'][0].warehouseStock).toBe(10)
    expect(component.vm.validator[0]['pickupPoints'][0].stock.value).toBe(11)
    expect(component.vm.validator[0]['pickupPoints'][0].stock.isValid).toBe(true)
    expect(component.vm.validator[0]['pickupPoints'][0].webSyncStock).toBe(false)
  })
})