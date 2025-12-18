
import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import PriceStockDiscountAndWholesale from '@vue3/components/RA-Product/js/price-stock-discount-and-wholesale.js'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import validationObj from '@vue3/app-constants/validation-object'
import addNewProdMock from '@vue3/api-mock/add-new-product-mock'
import commonActions from '@vue3/utils/common-actions'
import raProductConstants from '@vue3/app-constants/ra-product-constants'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'

setActivePinia(createPinia())

const prodScoreRules = global.matchApiMockPath('/backend/product-external/api/products/product-score-rules', addNewProdMock).value
useCommonStore().mutateProductScoringRules( prodScoreRules)
productScoringRules.productScoringConsideredRules = JSON.parse(JSON.stringify(productScoringRules.globalProductScoringObj))
productScoringRules.totalProductScore = 100
validationObj['productItems'] = [{generatedItemName: 'test',
  pickupPoints: [{
    pickupPointId: 'PP-1234',
    pickupPointName: 'Pickup 1',
    sellingPrice: {
      value: ''
    },
    normalPrice: {
      value: ''
    }
  }]}]

document.cookie = 'Static-Base-Url="https://static-uata.gdn-app.com"'

describe('variantSection', () => {
  let component
  beforeEach(() => {
    component = shallowMount(PriceStockDiscountAndWholesale, {
      i18n,
      propsData: {
        variantList: [{
          pickupPoints: [{
            normalPrice: {
              value: ''
            },
            sellingPrice: {
              value: ''
            },
            discount: 400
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
        previousPageRemainingPP: 0
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('isMultiPickupPoint is false - validator length is 1', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        }
      }]
    }]
    expect(component.vm.isMultiPickupPoint).toBeFalsy()
  })

  it('isMultiPickupPoint is true - validator length is 1', () => {
    component = shallowMount(PriceStockDiscountAndWholesale, {
      i18n,
      propsData: {
        pageName: 'edit',
        variantList: [{
          pickupPoints: [{
            normalPrice: {
              value: ''
            },
            sellingPrice: {
              value: ''
            },
            discount: 400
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
        previousPageRemainingPP: 0
      }
    })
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
  it('getPromoType', () => {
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
  it('showPriceDisableMessage', () => {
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
    expect(component.vm.showPriceDisableMessage('ABC-12345', {pickupPointId: 'PK-12345'})).toBeFalsy()
  })

  it('showPriceDisableMessage', () => {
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
    expect(component.vm.showPriceDisableMessage('ABC-12345', {pickupPointId: 'PK-12345'})).toBeFalsy()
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

  it('disableStatus: freeSample as true', () => {
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        }
      }],
      display: true,
      buyable: true
    }]
    component.vm.freeSampleValue = true
    expect(component.vm.disableStatus).toBeTruthy()
  })

  it('disableStatus: freeSample as false', () => {
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        }
      }],
      display: true,
      buyable: true
    }]
    component.vm.freeSampleValue = false
    expect(component.vm.disableStatus).toBeFalsy()
  })

  it('action changeToNormalPrice', () => {
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        }
      }]
    }]
    expect(component.vm.changeToNormalPrice(0, 0, 'normalPrice')).toBeUndefined()
  })

  it('action changeToNormalPrice', () => {
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': '2,500'
        }
      }]
    }]
    expect(component.vm.changeToNormalPrice(0, 0, 'normalPrice')).toBeUndefined()
  })

  it('action convertToLangPrice', () => {
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        }
      }]
    }]
    expect(component.vm.convertToLangPrice(0, 0, 'normalPrice')).toBeUndefined()
  })

  it('action convertToLangPrice with value 0', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: '0'
        }
      }]
    }]
    expect(component.vm.convertToLangPrice(0, 0, 'normalPrice')).toBeUndefined()
  })

  it('action convertToLangPrice with value 0 and locale as en', () => {
    i18n.locale = 'en'
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: '0'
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
          error: false
        },
        itemCampaignMapped: true,
        priceEditDisabled: false,
        priceUpdateCriteria: ['IN_RANGE']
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
        }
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
        }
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
          value: '10000',
          error: ''
        },
        itemCampaignMapped: true,
        priceEditDisabled: false,
        priceUpdateCriteria: [],
        campaignMinPrice: 100,
        campaignMaxPrice: 1000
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
        priceUpdateCriteria: [],
        campaignMinPrice: 100,
        campaignMaxPrice: 1000
      }]
    }]
    component.vm.checkPriceValidation(0, 0)
  })

  it('action normalPriceAndSellingPriceUpdation', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        }
      }]
    }]
    expect(component.vm.normalPriceAndSellingPriceUpdation(0, 0)).toBeUndefined()
  })

  it('action normalPriceAndSellingPriceUpdation', () => {
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': '1000'
        },
        'sellingPrice': {
          'value': ''
        }
      }]
    }]
    expect(component.vm.normalPriceAndSellingPriceUpdation(0, 0)).toBeUndefined()
  })

  it('action pastePriceToIndividualVariants', () => {
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'discount': 10
      }],
      'upcCode': ''
    }]
    expect(component.vm.pastePriceToIndividualVariants(0, 0)).toBeUndefined()
  })

  it('action calculateDiscountedPrice', () => {
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        discount: '0',
        'sellingPrice': {
          'value': ''
        }
      }]
    }]
    expect(component.vm.calculateDiscountedPrice(0, 0)).toBeUndefined()
  })

  it('action calculateDiscountedPrice', () => {
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'discount': '400'
      }]
    }]
    expect(component.vm.calculateDiscountedPrice(0, 0)).toBeUndefined()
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
        'discount': 10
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
        'discount': 90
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
        'discount': -5
      }]
    }]
    validationObj['productItems'] = []
    expect(component.vm.modifyDiscountedValueBySellingPrice(0, 0)).toBeUndefined()
  })

  it('checkAccessiblityBasedOnPageName true', () => {
    commonActions.checkAccessiblityBasedOnPageName = vi.fn().mockReturnValue(true)
    expect(component.vm.checkAccessiblityBasedOnPageName()).toBeFalsy()
  })
  it('checkAccessiblityBasedOnPageName false', () => {
    commonActions.checkAccessiblityBasedOnPageName = vi.fn().mockReturnValue(false)
    expect(component.vm.checkAccessiblityBasedOnPageName()).toBeTruthy()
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

  it('copyPrice emit', () => {
    component.vm.copyPrice()
    expect(component.emitted('copy-price')).toBeTruthy()
  })

  it('copyToAll emit', () => {
    component.vm.copyToAll()
    expect(component.emitted('copy-to-all')).toBeTruthy()
  })

  it('toggleConfigPopup', () => {
    component.vm.toggleConfigPopup()
    expect(component.vm.isWholesaleConfigPopup).toBeTruthy()
  })

  it('toggleConfigPopup', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['MTA Android']
    })
    component.vm.toggleConfigPopup()
    expect(component.vm.isWholesaleConfigPopup).toBeTruthy()
  })

  it('toggleConfigPopup for mweb', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['MTAAndroid']
    })
    component.vm.getDeviceType = 'Mobileweb'
    component.vm.isWholesaleConfigPopupmobile = false
    expect(component.vm.toggleConfigPopup()).toBeUndefined()
  })
  it('toggleConfigPopup for mweb', () => {
    commonActions.getDeviceType = vi.fn().mockReturnValue('Mweb')
    component.vm.isWholesaleConfigPopupmobile = false
    expect(component.vm.toggleConfigPopup()).toBeUndefined()
  })

  it('checkWholesaleDiscountWarning', () => {
    component.vm.variantListData = [{
      showWholesaleDiscountError: {
        closed: false,
        show: false
      },
      pickupPoints: [
        {
          showWholesaleDiscountError: {
            closed: false,
            show: false
          }
        }
      ]
    }]
    component.vm.checkWholesaleDiscountWarning({discountWarning: {show: true, closed: false}, variantIndex: 0, pickupPointIndex: 0})
    expect(component.vm.variantListData[0].pickupPoints[0].showWholesaleDiscountError.show).toBe(true)
  })
  it('checkWholesaleDiscountWarning', () => {
    component.vm.variantListData = [{
      showWholesaleDiscountError: {
        closed: false,
        show: false
      },
      pickupPoints: [
        {
          showWholesaleDiscountError: {
            closed: true,
            show: false
          }
        }
      ]
    }]
    component.vm.checkWholesaleDiscountWarning({discountWarning: {show: true, closed: false}, variantIndex: 0, pickupPointIndex: 0})
    expect(component.vm.variantListData[0].pickupPoints[0].showWholesaleDiscountError.show).toBe(true)
  })
  it('closeDiscountTicker', () => {
    component.vm.variantListData = [{
      pickupPoints: [
        {
          showWholesaleDiscountError: {
            closed: false,
            show: false
          }
        }
      ]
    }]
    component.vm.closeDiscountTicker(0, 0)
    expect(component.vm.variantListData[0].pickupPoints[0].showWholesaleDiscountError.closed).toBeTruthy()
  })

  it('updateProductItems without index', () => {
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'discount': -5
      }]
    }]
    expect(component.vm.updateProductItems(0)).toBeUndefined()
  })

  it('getValidatorPickupPointIndex', () => {
    expect(component.vm.getValidatorPickupPointIndex(1, 0)).toEqual(0)
  })

  it('getFormattedPrice', () => {
    expect(component.vm.getFormattedPrice(100)).toBe('100')
  })

  it('toggleWholesaleSection', () => {
    component.vm.isWholesaleSectionOpen = false
    component.vm.toggleWholesaleSection()
    expect(component.vm.isWholesaleSectionOpen).toBeTruthy()
  })

  it('toggleWholesaleSection', () => {
    component.vm.isWholesaleSectionOpen = true
    component.vm.toggleWholesaleSection()
    expect(component.vm.isWholesaleSectionOpen).toBeFalsy()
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
        }]
      }
    ]
    expect(component.vm.updateProductItems(0, 0)).toBeUndefined()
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
  it('isPriceEditNotAllowed with price edit disable true and not allowed', () => {
    expect(component.vm.isPriceEditNotAllowed({priceEditDisabled: true, priceUpdateCriteria: ['NOT_ALLOWED']})).toBeTruthy()
  })
  it('isPriceEditNotAllowed with price edit disable true', () => {
    expect(component.vm.isPriceEditNotAllowed({priceEditDisabled: true, priceUpdateCriteria: []})).toBeTruthy()
  })
  it('isPriceEditNotAllowedn with price edit disable false and in range price edit', () => {
    expect(component.vm.isPriceEditNotAllowed({priceEditDisabled: false, priceUpdateCriteria: ['INRANGE']})).toBeFalsy()
  })
  it('isAllNewlyAddedItems', () => {
    expect(component.vm.isAllNewlyAddedItems).toBeFalsy()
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
  it('isL5Disabled', () => {
    expect(component.vm.isL5Disabled()).toBeFalsy()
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
  it('page name edit', () => {
    beforeEach(() => {
      component = shallowMount(PriceStockDiscountAndWholesale, {
        i18n,
        propsData: {
          pageName: 'edit',
          variantList: [{
            pickupPoints: [{
              normalPrice: {
                value: ''
              },
              sellingPrice: {
                value: ''
              },
              discount: 400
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
          previousPageRemainingPP: 0
        }
      })
      expect(component.vm.pageName).toBe('edit')
    })
  })
})
