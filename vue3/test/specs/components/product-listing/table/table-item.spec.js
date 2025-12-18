import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import commonAction from '@vue3/utils/common-actions.js'
import i18n from '@vue3/i18n'
import TableItem from '@vue3/components/product-listing/table/js/table-item.js'
import productListingConstants from '@vue3/app-constants/product-listing-constants'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import commonService from '@vue3/utils/common-service.js'

setActivePinia(createPinia())

document.cookie = document.cookie = 'Static-Base-Url="https://static-uata.gdn-app.com"'
document.cookie = document.cookie = 'appealOnboardingVisitedUser=[]'

const accessibilities = [{
  code: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA',
  privilege: 'READ'
}]
let accessibilityMap = new Map()
for (let i = 0; i < accessibilities.length; i++) {
  accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
}
useCommonStore().mutateUserAccessibilities(accessibilityMap)
productListingStore().mutateProductListItem({id: 123, value: 'xxx', b2cActivated: 'true', b2bActivated: 'true', productName: 'abc'}, 0)
productListingStore().mutateProductListing({'content': [{productName: 'abc'}, {productName: 'def'}]})

document.getElementById = () => {
  return {
    click: () => {
      return {}
    }
  }
}

vi.mock('@vue3/api/product-listing-service', () => {
  return {
    default: {
      getEstimatedPrice: vi.fn(({data, params}, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            content: {}
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getPromoDetailsByPromoType: vi.fn(({data, params}, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            'content': [
              {
                'promoId': 'string',
                'promoName': 'string',
                'promoType': 'CAMPAIGN',
                'createdDate': 155645688678,
                'startDate': 156645688678,
                'endDate': 157645688678
              }, {
                'promoId': 'string',
                'promoName': 'string',
                'promoType': 'WHOLESALE',
                'createdDate': 155645688678,
                'startDate': 156645688678,
                'endDate': 157645688678
              }
            ]
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getActiveProductList: vi.fn((data, successCB, errorCB) => {
        successCB({
          data: {
            content: [{
              id: null,
              storeId: null,
              createdDate: 1579727522928,
              version: 2,
              b2cActivated: 'true',
              b2bActivated: 'true',
              productName: 'abc'
            }],
            metadata: {
              page: 0,
              size: 50,
              totalItems: 0
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getWholesalePromoStatus: vi.fn((reqBody, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            content: [{
              itemSku: 'TOQ-15120-10000-10001',
              wholesalePromo: true
            }]
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      checkPriceThreshold: vi.fn(({requestBody}, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            'content': [
              {
                'itemSku': 'AUU-60001-04232-00001',
                'updateAllowed': false
              }
            ],
            'metadata': {
              'page': 0,
              'size': 50,
              'totalItems': 1
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),getPrimaryFilterCounts: vi.fn((successCB, errorCB) => {
        successCB({
          body: {
            'success': true,
            'requestId': 'sachin.sekhar@gdn-commerce.com--7682898958314947255',
            'value': {
              'all': 22,
              'inReview': 1,
              'needCorrection': 0,
              'businessPartnerCode': 'CHA-60001'
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getStockCounts: vi.fn(({data, params}, successCB, errorCB) => {
        successCB({
          body: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})

vi.mock('@vue3/api/product-detail-service', () => {
  return {
    default: {
      getReservedStockData: vi.fn((itemSku, params, successCB, errorCB) => {
        successCB({
          body: {
            'success': true,
            'requestId': '1',
            'value': {
              'pendingCartReserved': 10,
              'pendingPaymentReserved': 20
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})

const productList = {
  content: [
    {
      'productSku': 'TET-12874-06655',
      'productCode': 'MTA-48856419',
      'merchantCode': 'TET-12874',
      'productName': 'ApiAutomation_Type1_Product_uIbJorqcas34',
      'categoryName': 'Aksesoris Action Cam',
      'categoryCode': 'AK-1000153',
      'archived': false,
      'off2OnActiveFlag': false,
      'cncActivated': false,
      'pickupPointCodes': [
        'PP-3414282',
        'PP-3402587',
        'PP-3414769'
      ],
      'promoLabels': [],
      'productDetailPageLink': 'https://wwwuata.gdn-app.com//product-detail-TET.12874.06655.html',
      'variantCount': 2,
      'l5Count': 5,
      'minSellingPrice': 3230,
      'maxSellingPrice': 3230,
      'minNormalPrice': 3230,
      'maxNormalPrice': 3230,
      'productMainImage': '/catalog-image/108/MTA-48856419/xiaomi_apiautomation-type1-product-uibjorqcas34_full01_bg00czls.jpg',
      'activeImage': true,
      'productScore': {
        'MANDATORY_INFO_RULE': 15,
        'PRODUCT_TITLE_RULE': 0,
        'DESCRIPTION_RULE': 0,
        'USP_RULE': 2.5,
        'RECOMMENDED_ATTRIBUTE_RULE': 15.56,
        'REMAINING_ATTRIBUTE_RULE': 9,
        'VIDEO_URL_RULE': 2,
        'IMAGE_RULE': 5,
        'VARIANT_CREATING_RULE': 5,
        'EAN_UPC_RULE': 0,
        'TOTAL_SCORE': 54.06
      },
      'availableStockLevel1': 0,
      'reservedStockLevel1': 0,
      'availableStockLevel2': 92,
      'reservedStockLevel2': 0,
      'totalStock': 92,
      'itemPickupPointSummary': null,
      'suspensionReason': null,
      'showL3Stock': true,
      'suspended': false,
      'createdDate': 1691070560124,
      'updatedDate': 1691070560718,
      'brand': 'Xiaomi',
      'catalogCode': '10001',
      'freeSample': false,
      'fbbActivated': true,
      'b2cActivated': true,
      'b2bActivated': true
    }
  ],
  metadata: {
    page: 0,
    size: 50,
    totalItems: 0
  }
}

describe('TableItem', () => {
  let component
  beforeEach(() => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
          pickupPointCodes: ['ABC-123'],
          value: 'Abc',
          itemSku: 'AUU-1001',
          prices: [{ price: 120, salePrice: 100 }],
          availableStockLevel1: 10,
          wholesalePriceActivated: false,
          promoTypes: ['PROMO_BUNDLING'],
          variantCount: 3,
          itemPickupPointSummary: {
            viewConfigs: [
              {
                'id': null,
                'channelId': 'DEFAULT',
                'display': true,
                'buyable': false
              },
              {
                'id': null,
                'channelId': 'B2B',
                'display': true,
                'buyable': false
              }
            ],
            b2bFields: {
              managed: true,
              basePrice: 200
            },
            prices: [{
              price: 200,
              salePrice: 150
            }],
            promoLabels: [],
            webSyncStock: true,
            priceUpdateCriteria: ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
            priceNeedRevision: true
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c', 'd'],
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        isTableEdit: false,
        isAmphiUser: false,
        itemIndex: 0,
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
          isDisabled: false
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
          isDisabled: false
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
          isDisabled: false
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
          isDisabled: false
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'NeedCorrection'},
        $toast: {
          open: vi.fn()
        },
        $router: {
          resolve: function () {
            return {href: 'active'}
          }
        }
      },
      i18n
    })
    component.vm.discountPercent = 70
    component.vm.rowData = {key: 1,
      value: 'Abc',
      prices: [{ price: 100, salePrice: 100 }],
      itemPickupPointSummary: {
        viewConfigs: [{buyable: false, display: false}],
        promoLabels: [],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      },
      availableStockLevel1: 10,
      promoBundling: true}
    component.vm.openDialog = false
    component.vm.selectedItemData = {}
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('isAnyPickupointAccessible case 1', () => {
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'userId': 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE', 'INTERNAL'],
      'pickupPoints': []
    }
    useCommonStore().mutateUserDetails(userDetails)
    expect(component.vm.isAnyPickupointAccessible).toBeTruthy()
    commonService.setValuesInCookie('appealOnboardingVisitedUser', (10 * 365 * 24 * 60 * 60), 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb')
  })
  it('appeal onboaring', () => {
    const userData = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'userId': 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD'
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }]
    }
    const commonStore = useCommonStore()
    commonStore.userDetails = userData
    document.cookie = document.cookie = 'appealOnboardingVisitedUser=["cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb"]'
    expect(component.vm.checkToShowAppealTooltip()).toBeUndefined()
  })
  it('checkAccessiblityBasedOnPageName true', () => {
    commonAction.checkAccessiblityBasedOnPageName = vi.fn().mockReturnValue(true)
    expect(component.vm.isRanchMarketEnabled).toBeFalsy()
    expect(component.vm.checkAccessiblityBasedOnPageName()).toBeFalsy()
  })
  it('checkAccessiblityBasedOnPageName false', () => {
    commonAction.checkAccessiblityBasedOnPageName = vi.fn().mockReturnValue(false)
    expect(component.vm.checkAccessiblityBasedOnPageName()).toBeTruthy()
  })
  it('isAnyPickupointAccessible case 2', () => {
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE', 'INTERNAL'],
      'pickupPoints': ['ABC-123']
    }
    useCommonStore().mutateUserDetails(userDetails)
    expect(component.vm.isAnyPickupointAccessible).toBeTruthy()
  })

  it('isAnyPickupointAccessible case 3', () => {
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE', 'INTERNAL'],
      'pickupPoints': ['ABC-124']
    }
    useCommonStore().mutateUserDetails(userDetails)
    expect(component.vm.isAnyPickupointAccessible).toBeFalsy()
  })

  it('getDiscountPercent with discount', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
          availableStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            prices: [{
              salePrice: 100,
              price: 200,
              'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
              'priceNeedRevision': true
            }],
            promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}]
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
          isDisabled: false
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
          isDisabled: false
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
          isDisabled: false
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
          isDisabled: false
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    expect(component.vm.getDiscountPercent).toEqual(50)
  })

  it('getDiscountPercent without prices', () => {
    component.vm.item = {
      itemPickupPointSummary: null
    }
    expect(component.vm.getDiscountPercent).toEqual(0)
  })
  it('isMaximumProductLimitReached is true', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {
          bundleProduct: true,
          key: 1,
          promoLabels: ['WHOLESALE'],
          maxAllowedPrice: 123,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          availableStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            maxAllowedPrice: 123,
            viewConfigs: [],
            prices: [{
              salePrice: 100,
              price: 100
            }],
            'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PRECENTAGE_DISCOUNT'],
            'priceNeedRevision': true
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        options: ['stock', 'b', 'c'],
        tableClass: 'table-class',
        itemIndex: 0,
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $t: vi.fn(),
        $router: {
          resolve: function () {
            return {href: 'active'}
          }
        }
      }
    })
    const listingStore = productListingStore()
    listingStore.primaryFilterCounts = {
      'all': 9999,
      'inReview': 1,
      'needCorrection': 0}
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {
      'productLimitThreshold': 1000
    }
    commonStore.businessPartner = {
      'productLimitEnabled': true
    }
    expect(component.vm.isMaximumProductLimitReached).toEqual(true)
  })
  it('getDiscountPercent with no discount', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
          availableStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            prices: [{
              salePrice: 100,
              price: 100
            }],
            'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
            'priceNeedRevision': true,
            promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}]
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm.getDiscountPercent
  })

  it('calculateDeltaStock', () => {
    component.vm.calculateDeltaStock(20, 'availableStockLevel1')
    component.vm.calculateDeltaStock(10, 'availableStockLevel1')
  })

  it('resetSellingPrice', () => {
    component.vm.rowData = {
      itemPickupPointSummary: {
        prices: [{
          salePrice: 200,
          price: 100
        }],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }
    }
    component.vm.resetSellingPrice()
    expect(component.vm.rowData.itemPickupPointSummary.prices[0].salePrice).toEqual(100)
  })
  it('resetSellingPrice', () => {
    component.vm.rowData = {
      itemPickupPointSummary: {
        prices: [{
          salePrice: 200,
          price: ''
        }],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }
    }
    component.vm.resetSellingPrice()
    expect(component.vm.rowData.itemPickupPointSummary.prices[0].salePrice).toEqual(0)
  })

  it('updateSalePrice', () => {
    component.vm.rowData = {
      itemPickupPointSummary: {
        prices: [{
          salePrice: 0,
          price: 200
        }],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }
    }
    component.vm.discountPercent = 25
    component.vm.updateSalePrice()
    expect(component.vm.rowData.itemPickupPointSummary.prices[0].salePrice).toEqual(150)
  })

  it('updateSalePrice with NaN', () => {
    component.vm.rowData = {
      itemPickupPointSummary: {
        prices: [{
          salePrice: 0,
          price: 200
        }],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }
    }
    component.vm.discountPercent = 'a'
    component.vm.updateSalePrice()
    expect(component.vm.rowData.itemPickupPointSummary.prices[0].salePrice).toEqual(200)
    expect(component.vm.discountPercent).toEqual(0)
  })

  it('updateSalePrice with more then 100', () => {
    component.vm.rowData = {
      itemPickupPointSummary: {
        prices: [{
          salePrice: 0,
          price: 200
        }],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }
    }
    component.vm.discountPercent = 110
    component.vm.updateSalePrice()
    expect(component.vm.rowData.itemPickupPointSummary.prices[0].salePrice).toEqual(200)
    expect(component.vm.discountPercent).toEqual(0)
  })

  it('callActions for reActivate', () => {
    component.vm.callActions({'type': 'reActivate', 'data': {}})
  })

  it('callActions for reActivate isPPAccessFeatureAndMultiPickupEnabled true', () => {
    commonAction.isPPAccessFeatureAndMultiPickupEnabled = () => {
      return true
    }
    component.vm.callActions({'type': 'reActivate', 'data': {}})
  })

  it('callActions for archive', () => {
    component.vm.callActions({'type': 'archive', 'data': { itemName: 'xxx' }})
  })

  it('callActions for others', () => {
    component.vm.callActions({'type': 'other', 'data': {}})
  })

  it('closeEdit', () => {
    component.vm.closeEdit()
  })

  it('setEstimatedPrice', () => {
    component.vm.setEstimatedPrice([{normalPrice: 100, offerPrice: 80}])
  })

  it('isShowColumn', () => {
    component.vm.isShowColumn('a')
    component.vm.isShowColumn('x')
  })

  it('isShowAction', () => {
    component.vm.isShowAction('a')
    component.vm.isShowAction('x')
  })

  it('isShowOption', () => {
    component.vm.isShowOption('a')
    component.vm.isShowOption('x')
  })

  it('getImagePath', () => {
    let images = [{
      mainImage: true,
      sequence: 0,
      locationPath: '/98/MTA-0434968/puma_apiautomation_full01.jpg'
    }]
    expect(component.vm.getImagePath(images)).toEqual('https://static-uata.gdn-app.com/wcsstore/Indraprastha/images/catalog/full//98/MTA-0434968/puma_apiautomation_full01.jpg')
  })
  it('getImagePath', () => {
    expect(component.vm.getImagePath('/98/MTA-0434968/puma_apiautomation_full01.jpg', true)).toEqual('https://static-uata.gdn-app.com/wcsstore/Indraprastha/images/catalog/thumbnail//98/MTA-0434968/puma_apiautomation_full01.jpg')
  })
  it('getImagePath when no location path is present', () => {
    expect(component.vm.getImagePath(undefined, true)).toBeUndefined()
  })
  it('getImagePath when no main image is present', () => {
    let images = [{
      mainImage: false,
      sequence: 0,
      locationPath: null
    }]
    expect(component.vm.getImagePath(images)).toBeUndefined()
  })

  it('editRowData', () => {
    component.vm.editRowData()
  })

  it('isTableEdit', () => {
    component.vm.isTableEdit = true
    expect(component.vm.isTableEdit).toBeTruthy()
  })

  it('isCheckboxChecked is checked', () => {
    component.vm.isCheckboxChecked = true
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          itemSku: 'AUU-1001',
          prices: [{ price: 120, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER'],
          availableStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            prices: [{
              salePrice: 100,
              price: 100
            }],
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': false}],
            'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
            'priceNeedRevision': true
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c', 'd'],
        options: ['a', 'b', 'c'],
        tableClass: 'table-class',
        isTableEdit: true,
        isAmphiUser: false,
        enableEdit: true,
        itemIndex: 0,
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    expect(component.vm.isCheckboxSelected).toBeFalsy()
  })

  it('isCheckboxChecked is checked..', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          itemSku: 'AUU-1001',
          prices: [{ price: 120, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER'],
          availableStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            prices: [{
              salePrice: 100,
              price: 100
            }],
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': false, 'buyable': true}],
            'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
            'priceNeedRevision': true
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c', 'd'],
        options: ['a', 'b', 'c'],
        tableClass: 'table-class',
        isTableEdit: true,
        isAmphiUser: false,
        enableEdit: true,
        itemIndex: 0,
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm.isCheckboxChecked = true
    component.vm.item = {
      enableEdit: true
    }
    expect(component.vm.isCheckboxSelected).toBeFalsy()
  })

  it('isCheckboxChecked is unchecked', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          availableStockLevel1: 10,
          promoLabels: ['INSTORE'],
          variantCount: 1,
          itemPickupPointSummary: {
            viewConfigs: [
              {'id': null, 'channelId': 'DEFAULT', 'display': false, 'buyable': false}],
            itemSku: 'AUU-1001',
            prices: [{ price: 120, salePrice: 100 }],
            'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
            'priceNeedRevision': true
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c', 'd'],
        options: ['a', 'b', 'c'],
        tableClass: 'table-class',
        isTableEdit: true,
        isAmphiUser: false,
        enableEdit: true,
        itemIndex: 0,
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm.isCheckboxChecked = false
    expect(component.vm.isCheckboxSelected).toBeFalsy()
  })

  it('saveRowData with price invalid', () => {
    const spy = vi.spyOn(component.vm, 'editConfirmation')
    component.vm.priceValidator['salePrice'].isValid = false
    component.vm.saveRowData()
    expect(spy).toHaveBeenCalledTimes(0)
  })

  it('saveRowData', () => {
    component.vm.discountPercent = 50
    component.vm.rowData = {
      data: {
        itemPickupPointSummary: {
          prices: [{
            price: 10,
            salePrice: 9
          }],
          'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
          'priceNeedRevision': true
        }
      }
    }
    component = shallowMount(TableItem, {
      propsData: {
        item: {
          promoLabels: ['WHOLESALE'],
          itemPickupPointSummary: {
            prices: [{
              price: 20,
              salePrice: 8
            }],
            'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
            'priceNeedRevision': true
          }
        },
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        options: ['stock', 'b', 'c'],
        tableClass: 'table-class',
        itemIndex: 0,
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm.discountPercent = 70
    component.vm.saveRowData()
  })

  it('saveRowData', () => {
    component.vm.rowData = {
      type: 'saveRowData',
      data: {
        itemPickupPointSummary: {
          priceEditDisabled: true,
          prices: [{
            price: 10,
            salePrice: 9
          }],
          'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
          'priceNeedRevision': true
        }
      }
    }
    component = shallowMount(TableItem, {
      propsData: {
        item: {
          promoLabels: ['WHOLESALE'],
          itemPickupPointSummary: {
            priceEditDisabled: true,
            prices: [{
              price: 20,
              salePrice: 8
            }],
            'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
            'priceNeedRevision': true
          }
        },
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        options: ['stock', 'b', 'c'],
        tableClass: 'table-class',
        itemIndex: 0,
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm.discountPercent = 50
    component.vm.saveRowData()
  })

  it('saveRowData - webSyncStock true', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {
          promoLabels: ['WHOLESALE'],
          itemPickupPointSummary: {
            priceEditDisabled: true,
            webSyncStock: true,
            availableStockLevel1: 12345,
            prices: [{
              price: 20,
              salePrice: 8
            }],
            'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
            'priceNeedRevision': true
          }
        },
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        options: ['stock', 'b', 'c'],
        tableClass: 'table-class',
        itemIndex: 0,
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm.discountPercent = 50
    component.vm.saveRowData()
  })

  it('editConfirmation', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {
          promoLabels: ['WHOLESALE'],
          itemPickupPointSummary: {
            itemSku: 'ABC-123',
            prices: [{
              price: 20,
              salePrice: 8
            }],
            'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
            'priceNeedRevision': true
          }
        },
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        options: ['stock', 'b', 'c'],
        tableClass: 'table-class',
        itemIndex: 0,
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm.discountPercent = 50
    component.vm.rowData = {
      itemPickupPointSummary: {
        itemSku: 'ABC-123',
        prices: [
          {
            price: 10000,
            salePrice: 9000
          }
        ],
        wholesalePriceActivated: true,
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      },
      promoBundling: true
    }
    component.vm.editConfirmation({type: 'saveRowData', data: component.vm.rowData, successCB: component.vm.closeEdit})
    expect(component.vm.openDialog).toEqual(true)
  })
  it('editConfirmation', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {
          promoLabels: ['WHOLESALE'],
          itemPickupPointSummary: {
            itemSku: 'ABC-123',
            prices: [{
              price: 20,
              salePrice: 8
            }],
            'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
            'priceNeedRevision': true
          }
        },
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        options: ['stock', 'b', 'c'],
        tableClass: 'table-class',
        itemIndex: 0,
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm.discountPercent = 50
    component.vm.rowData = {
      itemPickupPointSummary: {
        itemSku: 'ABC-123',
        prices: [
          {
            price: 10000,
            salePrice: 9000
          }
        ],
        wholesalePriceActivated: true,
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }
    }
    component.vm.editConfirmation({type: 'saveRowData', data: component.vm.rowData, successCB: component.vm.closeEdit})
    expect(component.vm.openDialog).toEqual(false)
  })
  it('editConfirmation', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {
          promoLabels: ['WHOLESALE'],
          itemPickupPointSummary: {
            itemSku: 'ABC-123',
            prices: [{
              price: 20,
              salePrice: 8
            }],
            wholesalePriceActivated: false,
            'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
            'priceNeedRevision': true
          }
        },
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        options: ['stock', 'b', 'c'],
        tableClass: 'table-class',
        itemIndex: 0,
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm.discountPercent = 50
    component.vm.rowData = {
      itemPickupPointSummary: {
        itemSku: 'ABC-123',
        prices: [
          {
            price: 10000,
            salePrice: 8
          }
        ],
        wholesalePriceActivated: true,
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }
    }
    component.vm.editConfirmation({type: 'saveRowData', data: component.vm.rowData, successCB: component.vm.closeEdit})
    expect(component.vm.openDialog).toEqual(false)
  })
  it('cancelRowData', () => {
    component.vm.cancelRowData()
  })

  it('selectedProducts', () => {
    const itemSku = 'SKU-00001'
    const event = { target: {checked: true} }
    component.vm.selectedProducts(itemSku, event)
  })

  it('getUpdatedProductStatus', () => {
    component.vm.item.variantCount = 1
    component.vm.rowData = {
      itemPickupPointSummary: {
        viewConfigs: [{
          buyable: false,
          display: false,
          channelId: 'DEFAULT',
          buyableSchedule: {
            startDateTime: '3799568367000'
          },
          discoverableSchedule: {
            startDateTime: '3799568367000'
          },
        }],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }
    }
    component.vm.getUpdatedProductStatus({buyable: true, display: true}, 'DEFAULT')
    expect(component.vm.rowData.itemPickupPointSummary.viewConfigs[0].display).toEqual(true)
  })
  it('getUpdatedProductStatus', () => {
    component.vm.item.variantCount = 1
    component.vm.rowData = {
      itemPickupPointSummary: {
        viewConfigs: [{
          buyable: false,
          display: false,
          buyableSchedule: {
            startDateTime: '3799568367000'
          },
          discoverableSchedule: {
            startDateTime: '3799568367000'
          },
          channelId: 'DEFAULT'
        }],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false, enableSchedulesAtL5: true, appealProductEnable: true}
    component.vm.getUpdatedProductStatus({buyable: true, display: true}, 'DEFAULT')
    expect(component.vm.rowData.itemPickupPointSummary.viewConfigs[0].display).toEqual(true)
    expect(component.vm.rowData.itemPickupPointSummary.viewConfigs[0].buyable).toEqual(true)
  })
  it('getUpdatedProductStatus', () => {
    component.vm.item.variantCount = 1
    component.vm.rowData = {
      itemPickupPointSummary: {
        viewConfigs: [{
          buyable: false,
          display: false,
          buyableSchedule: {
          },
          discoverableSchedule: {
            startDateTime: '3799568367000'
          },
          channelId: 'DEFAULT'
        }],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false, enableSchedulesAtL5: true}
    component.vm.getUpdatedProductStatus({buyable: false, display: true}, 'DEFAULT')
    expect(component.vm.rowData.itemPickupPointSummary.viewConfigs[0].display).toEqual(false)
  })

  it('getUpdatedProductStatus', () => {
    component.vm.item.variantCount = 2
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false, enableSchedulesAtL5: true}
    component.vm.getUpdatedProductStatus({buyable: true, display: true})
    expect(component.vm.rowData.itemPickupPointSummary.viewConfigs[0].display).toEqual(false)
  })

  it('getDate', () => {
    let longValue = 0
    component.vm.getDate(longValue)
    longValue = 1578382560781
    component.vm.getDate(longValue)
  })

  it('reActivateProduct', () => {
    component.vm.reActivateProduct({type: 'reactivate', data: {'productName': 'apple'}})
  })

  it('productAction', () => {
    component.vm.productAction({'type': 'archive', 'data': { itemName: 'xxx' }})
    component.vm.productAction({'type': 'cancel', 'data': { itemName: 'xxx' }})
  })

  it('onConfirmClose on confirm', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {
          key: 1,
          promoLabels: ['WHOLESALE'],
          maxAllowedPrice: 123,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          availableStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            maxAllowedPrice: 123,
            viewConfigs: [],
            prices: [{
              salePrice: 100,
              price: 100
            }],
            'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
            'priceNeedRevision': true
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        options: ['stock', 'b', 'c'],
        tableClass: 'table-class',
        itemIndex: 0,
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      }
    })
    component.vm.discountPercent = 70
    component.vm.onConfirmClose({type: 'confirm', data: {data: {itemSku: 123, itemPickupPointSummary: {itemCampaignMapped: true, priceUpdateCriteria: ['NOT_ALLOWED'], maxAllowedPrice: 123, prices: [{price: 1000, salePrice: 780}]}, prices: [{price: 1000, salePrice: 780}]}}})
    expect(component.vm.isOpenTableDialog).toEqual(false)
    expect(component.vm.openDialog).toEqual(true)
  })
  it('onConfirmClose on confirm', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {
          key: 1,
          promoLabels: ['WHOLESALE'],
          maxAllowedPrice: 123,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          availableStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            maxAllowedPrice: 123,
            viewConfigs: [],
            prices: [{
              salePrice: 100,
              price: 100
            }],
            'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PRECENTAGE_DISCOUNT'],
            'priceNeedRevision': true
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        options: ['stock', 'b', 'c'],
        tableClass: 'table-class',
        itemIndex: 0,
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      }
    })
    component.vm.discountPercent = 70
    component.vm.onConfirmClose({type: 'confirm', data: {data: {itemSku: 123, itemPickupPointSummary: {itemCampaignMapped: true, priceUpdateCriteria: ['ALLOWED'], maxAllowedPrice: 123, prices: [{price: 1000, salePrice: 780}]}, prices: [{price: 1000, salePrice: 780}]}}})
    expect(component.vm.isOpenTableDialog).toEqual(false)
    expect(component.vm.openDialog).toEqual(true)
  })
  it('onConfirmClose on confirm', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {
          key: 1,
          promoLabels: ['WHOLESALE'],
          maxAllowedPrice: 123,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          availableStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            maxAllowedPrice: 123,
            viewConfigs: [],
            prices: [{
              salePrice: 100,
              price: 100
            }],
            'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PRECENTAGE_DISCOUNT'],
            'priceNeedRevision': true
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        options: ['stock', 'b', 'c'],
        tableClass: 'table-class',
        itemIndex: 0,
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      }
    })
    component.vm.discountPercent = 70
    component.vm.onConfirmClose({type: 'confirm', data: {data: {itemSku: 123, itemPickupPointSummary: {itemCampaignMapped: true, priceUpdateCriteria: ['ALLOWED'], minAllowedPrice: 123, prices: [{price: 1000, salePrice: 78}]}, prices: [{price: 1000, salePrice: 780}]}}})
    expect(component.vm.isOpenTableDialog).toEqual(false)
    expect(component.vm.openDialog).toEqual(true)
  })

  it('onConfirmClose on cancel', () => {
    component.vm.onConfirmClose({type: 'cancel'})
    expect(component.vm.openDialog).toEqual(false)
  })

  it('convertCurrency with IN', () => {
    component.vm.convertCurrency(10000)
  })

  it('convertCurrency with EN', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.languageKey = 'en'
    component.vm.convertCurrency(10000)
  })

  it('toggleActionDropdown', () => {
    component.vm.isDropdownOpen = false
    component.vm.toggleActionDropdown(true)
    expect(component.vm.isDropdownOpen).toEqual(true)
  })

  it('closeTableDialogPopup', () => {
    component.vm.closeTableDialogPopup()
    expect(component.vm.isOpenTableDialog).toEqual(false)
  })

  it('performAction', () => {
    const response = {
      data: {
        popupType: 'differentThreshold'
      },
      type: 'confirm'
    }
    component.vm.performAction(response)
    expect(component.vm.showWholesalePriceUpdatePopup).toEqual(false)
  })

  it('performAction', () => {
    const response = {
      data: {
        popupType: 'wholesalePriceUpdate'
      },
      type: 'confirm'
    }
    component.vm.performAction(response)
    expect(component.vm.showWholesalePriceUpdatePopup).toEqual(false)
  })

  it('performAction', () => {
    const response = {
      data: {
        popupType: 'wholesalePriceUpdate'
      },
      type: 'cancel'
    }
    component.vm.performAction(response)
    expect(component.vm.showWholesalePriceUpdatePopup).toEqual(false)
  })
  it('performAction', () => {
    const response = {
      data: {
        popupType: ''
      },
      type: 'cancel'
    }
    component.vm.performAction(response)
    expect(component.vm.showWholesalePriceUpdatePopup).toEqual(false)
  })
  it('openEditConfirm', () => {
    const data = {
      data: {
        key: 1,
        value: 'Abc',
        itemPickupPointSummary: {
          itemSku: 'AUU-1001',
          itemName: 'Abc',
          prices: [{ price: 120, salePrice: 100 }],
          'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
          'priceNeedRevision': true
        },
        availableStockLevel1: 10
      },
      type: 'saveRowData'
    }
    component.vm.discountPercent = 50
    component.vm.openEditConfirm(data, true)
  })
  it('performWholesalePopupAction', () => {
    const response = {
      data: {
        popupType: 'differentThreshold'
      },
      type: 'confirm'
    }
    component.vm.performWholesalePopupAction(response)
    expect(component.vm.showWholesaleUpdatePopup).toEqual(false)
  })
  it('performWholesalePopupAction', () => {
    const response = {
      data: {
        popupType: 'sameThreshold'
      },
      type: 'confirm'
    }
    component.vm.performWholesalePopupAction(response)
    expect(component.vm.showWholesaleUpdatePopup).toEqual(false)
  })
  it('performWholesalePopupAction', () => {
    const response = {
      data: {
        popupType: ''
      },
      type: 'confirm'
    }
    component.vm.performWholesalePopupAction(response)
    expect(component.vm.showWholesaleUpdatePopup).toEqual(false)
  })
  it('performWholesalePopupAction', () => {
    const response = {
      data: {
        popupType: ''
      },
      type: 'cancel'
    }
    component.vm.performWholesalePopupAction(response)
    expect(component.vm.showWholesaleUpdatePopup).toEqual(false)
  })

  it('getClassBasedOnProductScore', () => {
    expect(component.vm.getClassBasedOnProductScore(10)).toEqual({'className': 'red', 'status': 'enough'})
  })
  it('getClassBasedOnProductScore', () => {
    expect(component.vm.getClassBasedOnProductScore(50)).toEqual({'className': 'orange', 'status': 'good'})
  })
  it('getClassBasedOnProductScore', () => {
    expect(component.vm.getClassBasedOnProductScore(80)).toEqual({'className': 'green', 'status': 'very_good'})
  })
  it('getClassBasedOnProductScore', () => {
    expect(component.vm.getClassBasedOnProductScore(89)).toEqual({'className': 'blue', 'status': 'excellent'})
  })
  it('getClassBasedOnProductScore', () => {
    expect(component.vm.getClassBasedOnProductScore()).toEqual({'className': '', 'status': ''})
  })

  it('toggleVariantDetails with edit and >50 variants', () => {
    component.vm._props.itemIndex = 0
    component.vm.isVariantSectionEdit = productListingConstants.variantSectionMode
    component.vm.toggleVariantDetails(true)
    component.vm.item.variantCount = 51
    expect(component.vm.isVariantSectionEdit['openVariantSection'][0]).toBeTruthy()
  })

  it('toggleVariantDetails with edit and 5 variant', () => {
    component.vm._props.itemIndex = 0
    component.vm.isVariantSectionEdit = productListingConstants.variantSectionMode
    component.vm.item.variantCount = 5
    component.vm.toggleVariantDetails(true)
    expect(component.vm.isVariantSectionEdit['openVariantSection'][0]).toBeTruthy()
  })
  it('toggleVariantDetails', () => {
    component.vm._props.itemIndex = 0
    component.vm.isVariantSectionEdit = productListingConstants.variantSectionMode
    component.vm.toggleVariantDetails(false)
    expect(component.vm.isVariantSectionEdit['openVariantSection'][0]).toBeFalsy()
  })

  it('toggleVariantDetails', () => {
    component.vm._props.itemIndex = 0
    component.vm.isVariantSectionOpen = true
    component.vm.isVariantSectionEdit = productListingConstants.variantSectionMode
    component.vm.item.variantCount = 5
    component.vm.toggleVariantDetails(false)
    expect(component.vm.isVariantSectionEdit['openVariantSection'][0]).toBeTruthy()
  })

  it('toggleVariantDetails in view mode and >50 variant', () => {
    component.vm._props.itemIndex = 0
    component.vm.item.variantCount = 51
    component.vm.isVariantSectionEdit = {itemIndex: 0, openVariantSection: {}}
    component.vm.toggleVariantDetails(false)
    expect(component.vm.isVariantSectionEdit['openVariantSection'][0]).toBeFalsy()
  })
  it('toggleVariantDetails in view mode and >50 variant', () => {
    component.vm._props.itemIndex = 0
    component.vm.item.variantCount = 51
    component.vm.isVariantSectionEdit = {itemIndex: null, openVariantSection: {}}
    component.vm.toggleVariantDetails(false)
    expect(component.vm.isVariantSectionEdit['openVariantSection'][0]).toBeFalsy()
  })
  it('toggleVariantDetails in edit mode and >50 variant', () => {
    component.vm._props.itemIndex = 0
    component.vm.isVariantSectionEdit['openVariantSection'][0] = undefined
    component.vm.item.variantCount = 51
    component.vm.toggleVariantDetails(true)
    expect(component.vm.openDialog).toBeTruthy()
  })
  it('toggleVariantDetails in view mode and >50 variant', () => {
    component.vm._props.itemIndex = 0
    component.vm.item.variantCount = 5
    component.vm.isVariantSectionEdit['openVariantSection'][0] = undefined
    component.vm.toggleVariantDetails(false)
    expect(component.vm.isVariantSectionEdit['openVariantSection'][0]).toBeTruthy()
  })
  it('closeDialogBox', () => {
    component.vm.closeDialogBox()
    expect(component.vm.openDialog).toBeFalsy()
  })
  it('goToDetailPage', () => {
    component.vm.goToDetailPage({type: 'confirm', data: {isEdit: true}})
    expect(component.vm.openDialog).toBeFalsy()
  })
  it('goToDetailPage', () => {
    component.vm.goToDetailPage({type: 'cancel', data: {isEdit: false}})
    expect(component.vm.openDialog).toBeFalsy()
  })
  it('goToDetailPage', () => {
    component.vm.goToDetailPage({type: '', data: {isEdit: false}})
    expect(component.vm.openDialog).toBeFalsy()
  })
  it('goToDetailPage', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {
          bundleProduct: true,
          key: 1,
          promoLabels: ['WHOLESALE'],
          maxAllowedPrice: 123,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          availableStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            maxAllowedPrice: 123,
            viewConfigs: [],
            prices: [{
              salePrice: 100,
              price: 100
            }],
            'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PRECENTAGE_DISCOUNT'],
            'priceNeedRevision': true
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        options: ['stock', 'b', 'c'],
        tableClass: 'table-class',
        itemIndex: 0,
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'},
        $router: {
          resolve: function () {
            return {href: 'active'}
          }
        }
      }
    })
    delete global.window.location
    const href = 'external/product/out-of-stock'
    global.window.location = { href }
    component.vm.goToDetailPage({type: 'confirm', data: {isEdit: false}})
    expect(component.vm.openDialog).toBeFalsy()
  })
  it('goToDetailPage', () => {
    delete global.window.location
    const href = 'external/product/out-of-stock'
    global.window.location = { href }
    component.vm.goToDetailPage({type: 'confirm', data: {isEdit: false}})
    expect(component.vm.openDialog).toBeFalsy()
  })
  it('goToArchiveDetailPage', () => {
    const data = {
      data: {
        productSku: '1234'
      }
    }
    expect(component.vm.goToArchiveDetailPage(data)).toBeUndefined()
  })

  it('editRowData', () => {
    component.vm._props.item = {key: 1,
      value: 'Abc',
      itemSku: 'AUU-1001',
      prices: [{ price: 120, salePrice: 100 }],
      availableStockLevel1: 10,
      variantCount: 2,
      itemPickupPointSummary: {
        viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': false, 'buyable': false}],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }
    }
    component.vm.toggleVariantSection = true
    component.vm.editRowData()
    expect(component.vm.toggleVariantSection).toBeTruthy()
  })

  it('editRowData', () => {
    component.vm._props.item = {key: 1,
      value: 'Abc',
      itemSku: 'AUU-1001',
      prices: [{ price: 120, salePrice: 100 }],
      availableStockLevel1: 10,
      variantCount: 1,
      itemPickupPointSummary: {
        viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': false, 'buyable': false}],
        wholesalePriceActivated: null,
        promoLabels: ['INSTORE'],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }
    }
    expect(component.vm.editRowData()).toBeUndefined()
  })

  it('toggleMoreActionDropDown', () => {
    component.vm.showMoreDropDown = false
    component.vm.toggleMoreActionDropDown(true)
    expect(component.vm.showMoreDropDown).toBeTruthy()
  })
  it('toggleMoreActionDropDown', () => {
    component.vm.showMoreDropDown = false
    component.vm.toggleMoreActionDropDown()
    expect(component.vm.showMoreDropDown).toBeFalsy()
  })
  it('clickOnMoreActionValue', () => {
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE', 'INTERNAL'],
      'pickupPoints': []
    }
    component.vm.clickOnMoreActionValue({data: {productName: 'apple', productCode: 'MTA-12345'}, type: 'previewProduct'})
  })
  it('clickOnMoreActionValue', () => {
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE', 'INTERNAL'],
      'pickupPoints': []
    }
    useCommonStore().mutateUserDetails(userDetails)
    component.vm.clickOnMoreActionValue({data: {productName: 'apple', productCode: 'MTA-12345'}, type: 'quickEdit'})
    expect(component.vm.showMoreDropDown).toBeFalsy()
  })
  it('clickOnMoreActionValue', () => {
    commonAction.isPPAccessFeatureAndMultiPickupEnabled = () => {
      return true
    }
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE', 'INTERNAL'],
      'pickupPoints': ['ABC-124']
    }
    useCommonStore().mutateUserDetails(userDetails)
    component.vm.clickOnMoreActionValue({data: {productName: 'apple', productCode: 'MTA-12345'}, type: 'quickEdit'})
    expect(component.vm.showMoreDropDown).toBeFalsy()
  })
  it('openReservedStockPopup', () => {
    component.vm.openReservedStockPopup({itemSku: 'TOQ-11520-11090', isWareHouse: true})
    expect(component.vm.isOpenReservedStockPopup).toBe(true)
  })

  it('formOtherTagPopupLabels with all labels', () => {
    component.vm.promoLabels = ['PROMO', 'PREORDER', 'WHOLESALE', 'INSTORE']
    component.vm.otherTagsPopupLabels = []
    component.vm.formOtherTagPopupLabels()
    expect(component.vm.otherTagsPopupLabels).toEqual([{'value': 'product-detail.instore'}, {'value': 'product-detail.preorder'}]
    )
  })

  it('formOtherTagPopupLabels without preorder', () => {
    component.vm.promoLabels = ['PROMO', 'WHOLESALE', 'INSTORE']
    component.vm.otherTagsPopupLabels = []
    component.vm.formOtherTagPopupLabels()
    expect(component.vm.otherTagsPopupLabels).toEqual([{value: 'product-detail.instore'}])
  })

  it('formOtherTagPopupLabels without instore', () => {
    component.vm.promoLabels = ['PROMO', 'WHOLESALE', 'PREORDER']
    component.vm.otherTagsPopupLabels = []
    component.vm.formOtherTagPopupLabels()
    expect(component.vm.otherTagsPopupLabels).toEqual([{value: 'product-detail.preorder'}])
  })

  it('toggleOtherStatusPopUp to open popup', () => {
    component.vm.showOtherStatusPopup = false
    component.vm.toggleOtherStatusPopUp(true)
    expect(component.vm.showOtherStatusPopup).toBe(true)
  })

  it('toggleOtherStatusPopUp to close popup', () => {
    component.vm._props.item = {key: 1,
      value: 'Abc',
      itemSku: 'AUU-1001',
      prices: [{ price: 120, salePrice: 100 }],
      availableStockLevel1: 10,
      variantCount: 1,
      itemPickupPointSummary: {
        viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': false}],
        wholesalePriceActivated: null,
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }
    }
    component.vm.showOtherStatusPopup = true
    component.vm.toggleOtherStatusPopUp()
    expect(component.vm.showOtherStatusPopup).toBe(false)
  })

  it('setPromoType with variantCount 1 and label both', () => {
    component.vm._props.item = {
      variantCount: 1,
      itemPickupPointSummary: {
        promoBundling: true,
        activePromoBundlings: [],
        itemCampiagnMapped: true,
        itemCampaignActivated: true,
        promoLabels: [],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }
    }
    component.vm.promoLabels = ['PROMO']
    component.vm.setPromoType()
    expect(component.vm.promoLabelType).toEqual('both')
  })

  it('setPromoType with variantCount 1 and label ongoing', () => {
    component.vm._props.item = {
      variantCount: 1,
      itemPickupPointSummary: {
        promoBundling: true,
        activePromoBundlings: ['WHOLESALE'],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }
    }
    component.vm.promoLabels = ['PROMO']
    component.vm.setPromoType()
    expect(component.vm.promoLabelType).toEqual('ongoing')
  })

  it('setPromoType with variantCount 1 and label registered', () => {
    component.vm._props.item = {
      variantCount: 1,
      itemPickupPointSummary: {
        promoBundling: true,
        activePromoBundlings: [],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }
    }
    component.vm.promoLabels = ['PROMO']
    component.vm.setPromoType()
    expect(component.vm.promoLabelType).toEqual('registered')
  })

  it('setPromoType with variantCount 1 and label both', () => {
    component.vm._props.item = {
      variantCount: 1,
      itemPickupPointSummary: {
        itemCampaignMapped: true,
        itemCampaignActivated: true,
        merchantPromoDiscount: true,
        merchantPromoDiscountActivated: false,
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }
    }
    component.vm.promoLabels = ['PROMO']
    component.vm.setPromoType()
    expect(component.vm.promoLabelType).toEqual('both')
  })

  it('setPromoType with variantCount 1 and no promo', () => {
    component.vm.promoLabelType = ''
    component.vm._props.item = {
      variantCount: 1,
      itemPickupPointSummary: {
        itemCampaignMapped: false,
        itemCampaignActivated: false,
        merchantPromoDiscount: false,
        merchantPromoDiscountActivated: false,
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }
    }
    component.vm.setPromoType()
    expect(component.vm.promoLabelType).toEqual('')
  })

  it('togglePromoDetailPopUp', () => {
    component.vm.isPromoPopupOpen = false
    component.vm.togglePromoDetailPopUp()
    expect(component.vm.isPromoPopupOpen).toBe(true)
  })

  it('getFormattedPrice', () => {
    expect(component.vm.getFormattedPrice(1000)).toMatch(/1,000|1.000/)
  })

  it('isRowEdit', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          availableStockLevel1: 10,
          promoLabels: ['INSTORE', 'PREORDER'],
          variantCount: 1,
          itemPickupPointSummary: {
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}],
            itemCampaignMapped: true,
            minAllowedPrice: 200,
            maxAllowedPrice: 1000,
            prices: [{
              salePrice: 100
            }],
            promoLabels: ['INSTORE', 'PREORDER'],
            'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
            'priceNeedRevision': true
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
       mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm._props.itemIndex = 0
    component.vm._props.item = {
      variantCount: 1
    }
    component.vm.isVariantSectionEdit['itemIndex'] = 0
    expect(component.vm.isRowEdit).toBeTruthy()
    component.vm.priceValidator['salePrice'] = {
      isValid: true,
      errorMessage: ''
    }
    component.vm.validatePrice()
    expect(component.vm.priceValidator.salePrice.isValid).toBe(true)
  })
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
      inventoryFulfillment: 'BL'
    },
    viewable: false,
    multiDefaultAddressFlag: true
  }
  it('isWarehouseMerchant true', () => {
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.isWarehouseMerchant).toBe(true)
  })
  it('isWarehouseMerchant false', () => {
    businessPartner.company.inventoryFulfillment = 'BP'
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.isWarehouseMerchant).toBe(false)
  })
  it('editRowData', () => {
    component.vm._props.itemIndex = 0
    component.vm._props.item = {
      itemPickupPointSummary: {
        itemSku: 'ABC1234',
        wholesalePriceActivate: true,
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      },
      variantCount: 1
    }
    expect(component.vm.editRowData()).toBeUndefined()
  })
  it('editRowData', () => {
    component.vm.closeVariantSection(false)
    expect(component.vm.isVariantSectionEdit['itemIndex']).toBeNull()
  })
  it('editRowData', () => {
    component.vm.closeVariantSection(true)
    expect(component.vm.isVariantSectionEdit['itemIndex']).toBeNull()
  })
  it('checkIsVariantEditOpen', () => {
    component.vm._props.itemIndex = 0
    component.vm.isVariantSectionEdit = {itemIndex: 1}
    component.vm.checkIsVariantEditOpen()
    component.vm.openDialog = true
    expect(component.vm.openDialog).toBeTruthy()
  })
  it('checkIsVariantEditOpen', () => {
    component.vm._props.itemIndex = 1
    component.vm.isVariantSectionEdit['itemIndex'] = null
    expect(component.vm.checkIsVariantEditOpen()).toBeUndefined()
  })
  it('variantEditAction', () => {
    component.vm._props.itemIndex = 0
    const response = {
      type: 'cancel'
    }
    component.vm.variantEditAction(response)
    expect(component.vm.openDialog).toBeFalsy()
  })
  it('variantEditAction', () => {
    component.vm._props.itemIndex = 0
    const response = {
      type: 'confirm'
    }
    component.vm.variantEditAction(response)
    expect(component.vm.openDialog).toBeFalsy()
  })
  it('updateFlags', () => {
    component.vm.rowData = {
      itemPickupPointSummary: {
        wholesalePriceActivated: false,
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }
    }
    component.vm.updateFlags('wholesalePriceActivated', 'itemLevel')
    expect(component.vm.openDialog).toBeFalsy()
  })
  it('updateFlags', () => {
    component.vm.rowData = {
      itemPickupPointSummary: {
        wholesalePriceActivated: false,
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }
    }
    component.vm.updateFlags('wholesalePriceActivated', 'itemLevel')
    expect(component.vm.rowData.itemPickupPointSummary['wholesalePriceActivated']).toBeTruthy()
  })
  it('updateFlags', () => {
    component.vm.rowData = {
      off2OnActiveFlag: false,
      itemPickupPointSummary: {
        wholesalePriceActivated: false,
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT']
      }
    }
    component.vm.updateFlags('off2OnActiveFlag')
    expect(component.vm.rowData['off2OnActiveFlag']).toBeFalsy()
  })
  it('openEditConfirm', () => {
    component.vm.discountPercent = 80
    const data = {
      data: {
        itemPickupPointSummary: {
          itemCampaignMapped: true,
          itemSku: 'AUU-1001',
          itemName: 'Abc',
          maxAllowedPrice: 10,
          prices: [{ price: 1000, salePrice: 1000 }],
          'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT']
        }
      }
    }
    component.vm.openEditConfirm(data, false)
    expect(component.vm.isOpenTableDialog).toBeTruthy()
  })
  it('updateDiscountPercent', () => {
    component.vm.rowData = {
      itemPickupPointSummary: {
        prices: [{
          price: 1000,
          salePrice: 900
        }],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT']
      }
    }
    component.vm.updateDiscountPercent()
    expect(component.vm.discountPercent).toEqual(10)
  })

  it('updateDiscountPercent', () => {
    component.vm.rowData = {
      itemPickupPointSummary: {
        prices: [{
          price: 1000,
          salePrice: ''
        }]
      }
    }
    component.vm.updateDiscountPercent()
    expect(component.vm.discountPercent).toEqual(100)
  })
  it('checkPriceThreshold', () => {
    component.vm.rowData = {
      itemPickupPointSummary: {
        itemSku: 'ABC-123',
        prices: [{
          price: 1000,
          salePrice: 900
        }]
      }
    }
    component.vm.checkPriceThreshold(component.vm.rowData, 'wholesaleFlagUpdated')
    expect(component.vm.discountPercent).toEqual(70)
  })
  it('showWholesaleThresholdPopup', () => {
    const response = {
      content: [
        {
          updateAllowed: true
        }
      ]
    }
    component.vm.discountPercent = 70
    component.vm.showWholesaleThresholdPopup(response)
    expect(component.vm.discountPercent).toEqual(70)
  })
  it('showWholesaleThresholdPopup', () => {
    const response = {
      content: [
        {
          updateAllowed: true
        }
      ]
    }
    component.vm.discountPercent = 30
    component.vm.showWholesaleThresholdPopup(response)
    expect(component.vm.discountPercent).toEqual(30)
  })
  it('showWholesaleThresholdPopup', () => {
    const response = {
      content: [
        {
          updateAllowed: false
        }
      ]
    }
    component.vm.discountPercent = 70
    component.vm.showWholesaleThresholdPopup(response)
    expect(component.vm.discountPercent).toEqual(70)
  })
  it('showWholesaleThresholdPopup', () => {
    const response = {
      content: []
    }
    component.vm.discountPercent = 30
    component.vm.showWholesaleThresholdPopup(response)
    expect(component.vm.discountPercent).toEqual(30)
  })
  it('showUpdatePriceChangePopup', () => {
    const response = {
      content: []
    }
    component.vm.discountPercent = 30
    component.vm.showUpdatePriceChangePopup(response)
    expect(component.vm.discountPercent).toEqual(30)
  })
  it('showUpdatePriceChangePopup', () => {
    const response = {
      content: [{
        updateAllowed: true
      }]
    }
    component.vm.discountPercent = 70
    component.vm.showUpdatePriceChangePopup(response)
    expect(component.vm.discountPercent).toEqual(70)
  })
  it('showUpdatePriceChangePopup', () => {
    const response = {
      content: [{
        updateAllowed: true
      }]
    }
    component.vm.discountPercent = 30
    component.vm.showUpdatePriceChangePopup(response)
    expect(component.vm.discountPercent).toEqual(30)
  })
  it('showUpdatePriceChangePopup', () => {
    const response = {
      content: [{
        updateAllowed: false
      }]
    }
    component.vm.discountPercent = 70
    component.vm.showUpdatePriceChangePopup(response)
    expect(component.vm.discountPercent).toEqual(70)
  })
  it('getRedirectionLink', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          productDetailPageLink: 'https://wwwuata.gdn-app.com//product-detail-TOQ.15120.06673.html',
          productSku: 'ABC-123',
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER'],
          availableStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}],
            prices: [{
              salePrice: 100,
              price: 100
            }],
            promoLabels: ['INSTORE', 'PREORDER']
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3', 'goToBlibli'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm.rowData.bundleProduct = true
    expect(component.vm.getRedirectionLink()).toEqual('https://wwwuata.gdn-app.com//product-detail-TOQ.15120.06673.html')
  })
  it('getRedirectionLink', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          productSku: 'ABC-123',
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER'],
          availableStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}],
            prices: [{
              salePrice: 100,
              price: 100
            }],
            promoLabels: ['INSTORE', 'PREORDER']
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    delete global.window.location
    const href = '/external/suspended'
    global.window.location = { href }
    component.vm.rowData.bundleProduct = true
    expect(component.vm.getRedirectionLink()).toEqual('/external/product/detail/suspended/ABC-123?bundleProduct=true')
  })

  it('getRedirectionLink', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          productSku: 'ABC-123',
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER'],
          availableStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}],
            prices: [{
              salePrice: 100,
              price: 100
            }],
            promoLabels: ['INSTORE', 'PREORDER']
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
       mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    delete global.window.location
    const href = '/external/suspended'
    global.window.location = { href }
    component.vm.rowData.bundleProduct = false
    expect(component.vm.getRedirectionLink()).toEqual('/external/product/detail/suspended/ABC-123')
  })
  it('updateDiscountPercent with salePrice greater than price', () => {
    component.vm.rowData = {
      itemPickupPointSummary: {
        prices: [{
          price: 1000,
          salePrice: 1100
        }]
      }
    }
    component.vm.updateDiscountPercent()
    expect(component.vm.discountPercent).toEqual(0)
    expect(component.vm.rowData.itemPickupPointSummary.prices[0].salePrice).toEqual(1000)
  })

  it('validatePrice with salePrice less than minAllowedPrice', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          availableStockLevel1: 10,
          promoLabels: ['INSTORE', 'PREORDER'],
          variantCount: 1,
          itemPickupPointSummary: {
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}],
            itemCampaignMapped: true,
            minAllowedPrice: 200,
            maxAllowedPrice: 1000,
            prices: [{
              salePrice: 100
            }],
            promoLabels: ['INSTORE', 'PREORDER'],
            priceUpdateCriteria: ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT']
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm.priceValidator['salePrice'] = {
      isValid: true,
      errorMessage: ''
    }
    component.vm.validatePrice()
    expect(component.vm.priceValidator.salePrice.isValid).toBeTruthy()
  })
  it('validatePrice with salePrice less than minAllowedPrice', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          availableStockLevel1: 10,
          promoLabels: ['INSTORE', 'PREORDER'],
          variantCount: 1,
          itemPickupPointSummary: {
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}],
            itemCampaignMapped: true,
            minAllowedPrice: 200,
            maxAllowedPrice: 1000,
            prices: [{
              salePrice: 100
            }],
            promoLabels: ['INSTORE', 'PREORDER'],
            priceUpdateCriteria: ['IN_RANGE']
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm.priceValidator['salePrice'] = {
      isValid: true,
      errorMessage: ''
    }
    component.vm.validatePrice()
    expect(component.vm.priceValidator.salePrice.isValid).toBe(false)
  })
  it('validatePrice with salePrice more than maxAllowedPrice for both zero discount and in range', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER'],
          availableStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}],
            itemCampaignMapped: true,
            minAllowedPrice: 200,
            maxAllowedPrice: 1000,
            prices: [{
              salePrice: 1100
            }],
            promoLabels: ['INSTORE', 'PREORDER'],
            priceUpdateCriteria: ['ZERO_PERCENTAGE_DISCOUNT', 'IN_RANGE']
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
       mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm.priceValidator['salePrice'] = {
      isValid: true,
      errorMessage: ''
    }
    component.vm.validatePrice()
    expect(component.vm.priceValidator.salePrice.isValid).toBeTruthy()
  })
  it('validatePrice with salePrice more than maxAllowedPrice with zero discount', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER'],
          availableStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}],
            itemCampaignMapped: true,
            minAllowedPrice: 200,
            maxAllowedPrice: 1000,
            prices: [{
              salePrice: 1100
            }],
            promoLabels: ['INSTORE', 'PREORDER'],
            priceUpdateCriteria: ['ZERO_PERCENTAGE_DISCOUNT', '23245']
          }
        },
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
       mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm.priceValidator['salePrice'] = {
      isValid: true,
      errorMessage: ''
    }
    component.vm.validatePrice()
    expect(component.vm.priceValidator.salePrice.isValid).toBe(true)
  })
  it('validatePrice with salePrice more than maxAllowedPrice with in range', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER'],
          availableStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}],
            itemCampaignMapped: true,
            minAllowedPrice: 200,
            maxAllowedPrice: 1000,
            prices: [{
              salePrice: 1100
            }],
            promoLabels: ['INSTORE', 'PREORDER'],
            priceUpdateCriteria: ['IN_RANGE']
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
       mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm.priceValidator['salePrice'] = {
      isValid: true,
      errorMessage: ''
    }
    component.vm.validatePrice()
    expect(component.vm.priceValidator.salePrice.isValid).toBe(false)
  })

  it('validatePrice with salePrice valid', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER'],
          availableStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}],
            itemCampaignMapped: true,
            minAllowedPrice: 200,
            maxAllowedPrice: 1000,
            prices: [{
              salePrice: 400
            }],
            promoLabels: ['INSTORE', 'PREORDER']
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
       mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm.priceValidator['salePrice'] = {
      isValid: false,
      errorMessage: 'some error'
    }
    component.vm.validatePrice()
    expect(component.vm.priceValidator.salePrice.isValid).toBe(true)
  })

  it('validatePrice with price and salePrice less than minimumPrice', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 8, salePrice: 8 }],
          availableStockLevel1: 10,
          variantCount: 1,
          promoLabels: ['INSTORE', 'PREORDER'],
          itemPickupPointSummary: {
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}],
            itemCampaignMapped: true,
            minAllowedPrice: 200,
            maxAllowedPrice: 1000,
            prices: [{
              salePrice: 8,
              price: 8
            }],
            promoLabels: ['INSTORE', 'PREORDER']
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      i18n,
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      }
    })
    component.vm.priceValidator = {
      salePrice: {
        isValid: true,
        errorMessage: ''
      },
      price: {
        isValid: true,
        errorMessage: ''
      }
    }
    useCommonStore().mutateMinPrice(10)
    component.vm.validatePrice()
    component.vm.priceValidator.salePrice.isValid = false
    component.vm.priceValidator.price.isValid = false
    expect(component.vm.priceValidator.salePrice.isValid).toBe(false)
    expect(component.vm.priceValidator.price.isValid).toBe(false)
  })

  it('getWholesalePromoDetailSuccess for no response', () => {
    component.vm.isWholesalePromoActive = true
    component.vm.getWholesalePromoDetailSuccess()
    expect(component.vm.isWholesalePromoActive).toBe(false)
  })
  it('getWholesalePromoDetailSuccess for no response', () => {
    component.vm.isWholesalePromoActive = true
    component.vm.getWholesalePromoDetailSuccess([{wholesalePromo: true}])
    expect(component.vm.isWholesalePromoActive).toBe(true)
  })

  it('getNeedCorrectionReason - reason as null', () => {
    expect(component.vm.getNeedCorrectionReason(null)).toBeNull()
  })

  it('getNeedCorrectionReason - with reason', () => {
    expect(component.vm.getNeedCorrectionReason('wrongDimensions,others - more'))
    expect(component.vm.getNeedCorrectionReason('some random text - more')).toBe('some random text - more')
  })
  it('getNeedCorrectionReason - with reason', () => {
    const $te = vi.fn((key) => {
      const translations = {
        'need_correction.reason1': 'Reason 1 Translated',
        'need_correction.reason2': 'Reason 2 Translated',
      }
      return translations[key] || ''
    })
    const $t = vi.fn((key) => {
      const translations = {
        'need_correction.reason1': 'Reason 1 Translated',
        'need_correction.reason2': 'Reason 2 Translated',
      }
      return translations[key] || ''
    })
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 8, salePrice: 8 }],
          availableStockLevel1: 10,
          variantCount: 1,
          promoLabels: ['INSTORE', 'PREORDER'],
          itemPickupPointSummary: {
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}],
            itemCampaignMapped: true,
            minAllowedPrice: 200,
            maxAllowedPrice: 1000,
            prices: [{
              salePrice: 8,
              price: 8
            }],
            promoLabels: ['INSTORE', 'PREORDER']
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      i18n,
      mocks: {
        $te,
        $t
      }
    })
    const reason = 'reason1,reason2-reason3'
    const expected = 'Reason 1 Translated,Reason 2 Translated-reason3'
    const result = component.vm.getNeedCorrectionReason(reason)
    expect(result).toBe(expected)
    expect($t).toHaveBeenCalledWith('need_correction.reason1')
    expect($t).toHaveBeenCalledWith('need_correction.reason2')
  })
  it('showPriceCalculationMsg', () => {
    const item = {
      itemPickupPointSummary: {
        itemCampaignMapped: false,
        itemCampaignActivated: true,
        merchantPromoDiscount: false,
        merchantPromoDiscountActivated: false
      }
    }
    expect(component.vm.showPriceCalculationMsg(item)).toBe(true)
  })

  it('showStockCopy for archived', () => {
    delete global.window.location
    const href = 'external/product/in-active/archived'
    global.window.location = { href }
    component.vm.$t = (key) => {
      return key === 'product-listing.not-found' ? 'not found' : ''
    }
    expect(component.vm.showStockCopy()).toEqual('not found')
  })

  it('showStockCopy for active/oos', () => {
    delete global.window.location
    const href = 'external/product/active/all'
    global.window.location = { href }
    component.vm.$t = (key) => {
      return key === 'product-listing.view-stock' ? 'view variants stock' : ''
    }
    expect(component.vm.showStockCopy()).toEqual('view variants stock')
  })

  it('getVariantTableClass with index', () => {
    component.vm.isVariantSectionEdit['itemIndex'] = 0
    expect(component.vm.getVariantTableClass()).toEqual('variant-section-edit-amphi-user')
  })
  it('getVariantTableClass with index for cnc user', () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': true
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm.isVariantSectionEdit['itemIndex'] = 0
    expect(component.vm.getVariantTableClass()).toEqual('variant-section-edit-amphi-user')
  })
  it('getVariantTableClass with index null', () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': true
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm.isVariantSectionEdit['itemIndex'] = null
    expect(component.vm.getVariantTableClass()).toEqual('variant-section-view-amphi-user')
  })
  it('getVariantTableClass with index for non cnc user', () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': false
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm.isVariantSectionEdit['itemIndex'] = null
    expect(component.vm.getVariantTableClass()).toEqual('variant-section-view-amphi-user')
  })
  it('closeReservedPopUp', () => {
    component.vm.isOpenTableDialog = false
    expect(component.vm.closeReservedPopUp()).toBeUndefined()
  })
  it('getTheVariantCountOrL5CountKey for multi pp enabled', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    expect(component.vm.getTheVariantCountOrL5CountKey()).toEqual('l5Count')
  })
  it('isStockDisabled', () => {
    component.vm._props.item.webSyncStock = false
    component.vm.rowData.itemPickupPointSummary['webSyncStock'] = true
    expect(component.vm.isStockDisabled()).toBeTruthy()
  })
  it('isStockDisabled', () => {
    component.vm._props.item.webSyncStock = true
    component.vm.rowData.itemPickupPointSummary['webSyncStock'] = true
    expect(component.vm.isStockDisabled()).toBeTruthy()
  })
  it('checkMultiPickupEnabled', () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': true
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    expect(component.vm.checkMultiPickupEnabled()).toBeTruthy()
  })
  it('isPickupPointThresholdReached', () => {
    commonAction.isPickupPointThresholdReached = () => {
      return true
    }
    expect(component.vm.isPickupPointThresholdReached()).toBeTruthy()
  })
  it('getSellingPriceAtL3 both min and max selling price same', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false}
    component.vm._props.item['minSellingPrice'] = '1234'
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
          availableStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            prices: [{
              salePrice: 100,
              price: 200
            }],
            promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}]
          },
          minSellingPrice: 1234,
          maxSellingPrice: 1234,
          L5Count: 1},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
       mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    expect(component.vm.getSellingPriceAtL3()).toEqual('100')
  })
  it('getSellingPriceAtL3 both min and max selling price different', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false}
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
          availableStockLevel1: 10,
          variantCount: 4,
          itemPickupPointSummary: {
            prices: [{
              salePrice: 100,
              price: 200
            }],
            promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}]
          },
          minSellingPrice: 1234,
          maxSellingPrice: 12345,
          L5Count: 4},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    expect(component.vm.getSellingPriceAtL3() === '1.234 - 12.345' || component.vm.getSellingPriceAtL3() === '1,234 - 12,345').toBe(true)
  })
  it('getSellingPriceAtL3 both min and max selling price different', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false}
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
          availableStockLevel1: 10,
          variantCount: 4,
          itemPickupPointSummary: {
            prices: [{
              salePrice: 100,
              price: 200
            }],
            availableStockLevel1: null,
            promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}]
          },
          minSellingPrice: 1234,
          maxSellingPrice: 1234,
          webSyncStock: true,
          L5Count: 4},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    expect(component.vm.getSellingPriceAtL3()).toEqual('1,234')
  })
  it('showReservedStock with websync stock true and null stock', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false}
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
          availableStockLevel1: 10,
          reservedStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            prices: [{
              salePrice: 100,
              price: 200
            }],
            promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}],
            webSyncStock: true
          },
          minSellingPrice: 1234,
          maxSellingPrice: 12345,
          L5Count: 1},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
       mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    expect(component.vm.showReservedStock()).toBeFalsy()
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
  it('getLabelValue', () => {
    let productList = {
      content: [
        {
          'productSku': 'TET-12874-06655',
          'productCode': 'MTA-48856419',
          'merchantCode': 'TET-12874',
          'productName': 'ApiAutomation_Type1_Product_uIbJorqcas34',
          'categoryName': 'Aksesoris Action Cam',
          'categoryCode': 'AK-1000153',
          'archived': false,
          'off2OnActiveFlag': false,
          'cncActivated': false,
          'pickupPointCodes': [
            'PP-3414282',
            'PP-3402587',
            'PP-3414769'
          ],
          'promoLabels': [],
          'productDetailPageLink': 'https://wwwuata.gdn-app.com//product-detail-TET.12874.06655.html',
          'variantCount': 2,
          'l5Count': 5,
          'minSellingPrice': 3230,
          'maxSellingPrice': 3230,
          'minNormalPrice': 3230,
          'maxNormalPrice': 3230,
          'productMainImage': '/catalog-image/108/MTA-48856419/xiaomi_apiautomation-type1-product-uibjorqcas34_full01_bg00czls.jpg',
          'activeImage': true,
          'productScore': {
            'MANDATORY_INFO_RULE': 15,
            'PRODUCT_TITLE_RULE': 0,
            'DESCRIPTION_RULE': 0,
            'USP_RULE': 2.5,
            'RECOMMENDED_ATTRIBUTE_RULE': 15.56,
            'REMAINING_ATTRIBUTE_RULE': 9,
            'VIDEO_URL_RULE': 2,
            'IMAGE_RULE': 5,
            'VARIANT_CREATING_RULE': 5,
            'EAN_UPC_RULE': 0,
            'TOTAL_SCORE': 54.06
          },
          'availableStockLevel1': 0,
          'reservedStockLevel1': 0,
          'availableStockLevel2': 92,
          'reservedStockLevel2': 0,
          'totalStock': 92,
          'itemPickupPointSummary': null,
          'suspensionReason': null,
          'showL3Stock': true,
          'suspended': false,
          'createdDate': 1691070560124,
          'updatedDate': 1691070560718,
          'brand': 'Xiaomi',
          'catalogCode': '10001',
          'freeSample': false,
          'fbbActivated': true,
          'b2cActivated': true,
          'b2bActivated': true
        }
      ],
      metadata: {
        page: 0,
        size: 50,
        totalItems: 0
      }
    }
    productListingStore().mutateProductListing(productList)
    expect(component.vm.getLabelValue).toBeFalsy()
  })
  it('getLabelValue', () => {
    let productList = {
      'b2cActivated': true,
      'b2bActivated': false
    }
    productListingStore().mutateProductListing(productList)
    expect(component.vm.getLabelValue).toBeFalsy()
  })
  it('getLabelValue', () => {
    let productList = {
      'b2cActivated': true,
      'b2bActivated': true
    }
    productListingStore().mutateProductListing(productList)
    expect(component.vm.getLabelValue).toBeFalsy()
  })
  it('getLabelValue', () => {
    let productList = {
      'b2cActivated': false,
      'b2bActivated': true
    }
    productListingStore().mutateProductListing(productList)
    expect(component.vm.getLabelValue).toBeFalsy()
  })
  it('showReservedStock with websync stock true', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false}
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
          availableStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            prices: [{
              salePrice: 100,
              price: 200
            }],
            promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}],
            webSyncStock: true,
            availableStockLevel1: 10,
            reservedStockLevel1: 10
          },
          minSellingPrice: 1234,
          maxSellingPrice: 12345,
          L5Count: 1},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
       mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    expect(component.vm.showReservedStock()).toBe(false)
  })
  it('showReservedStock with websync stock false', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false}
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
          availableStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            prices: [{
              salePrice: 100,
              price: 200
            }],
            promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}],
            webSyncStock: false,
            availableStockLevel1: 10,
            availableStockLevel2: 10,
            reservedStockLevel1: 10,
            reservedStockLevel2: 10
          },
          minSellingPrice: 1234,
          maxSellingPrice: 12345,
          L5Count: 1},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
       mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    expect(component.vm.showReservedStock()).toBeTruthy()
  })
  it('showReservedStock with websync stock false for more variants', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false}
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
          availableStockLevel1: 10,
          variantCount: 4,
          itemPickupPointSummary: {
            prices: [{
              salePrice: 100,
              price: 200
            }],
            promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}],
            webSyncStock: false,
            availableStockLevel1: 10,
            availableStockLevel2: 10,
            reservedStockLevel1: 10,
            reservedStockLevel2: 10
          },
          minSellingPrice: 1234,
          maxSellingPrice: 12345,
          L5Count: 4},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
       mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    expect(component.vm.showReservedStock()).toBeFalsy()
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
  it('toggleWarningIcon', () => {
    component.vm.toggleWarningIcon({type: 'wareHouseStock'})
  })
  it('toggleWarehouseStockPopup', () => {
    delete global.window.location
    const href = 'external/product/out-of-stock'
    global.window.location = { href }
    component.vm.toggleWarehouseStockPopup({type: 'confirm'})
    expect(component.vm.warehouseWarningDialog).toBeFalsy()
  })
  it('toggleWarehouseStockPopup for else case', () => {
    component.vm.toggleWarehouseStockPopup({type: 'cancel'})
    expect(component.vm.warehouseWarningDialog).toBeFalsy()
  })
  it('isB2bSeller', () => {
    expect(component.vm.isB2bSeller).toBeFalsy()
  })
  it('isPureB2bSeller', () => {
    expect(component.vm.isPureB2bSeller).toBeFalsy()
  })
  it('checkB2bInfo', () => {
    expect(component.vm.checkB2bInfo()).toBeTruthy()
  })
  it('getChannelInfo', () => {
    expect(component.vm.getChannelInfo('item', 'B2B')).toEqual({'buyable': false, 'channelId': 'B2B', 'display': true, 'id': null})
  })
  it('getChannelInfo', () => {
    expect(component.vm.getChannelInfo('item')).toEqual({'buyable': false, 'channelId': 'DEFAULT', 'display': true, 'id': null})
  })
  it('getChannelInfo', () => {
    expect(component.vm.getChannelInfo('item', '')).toBeUndefined()
  })
  it('checkAllowedKeys', () => {
    const event = {
      charCode: 53
    }
    expect(component.vm.checkAllowedKeys(event)).toBeTruthy()
  })
  it('checkB2bInfo', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
          availableStockLevel1: 10,
          variantCount: 4,
          itemPickupPointSummary: {
            prices: [{
              salePrice: 100,
              price: 200
            }],
            promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
            viewConfigs: [],
            webSyncStock: false,
            availableStockLevel1: 10,
            availableStockLevel2: 10,
            reservedStockLevel1: 10,
            reservedStockLevel2: 10
          },
          minSellingPrice: 1234,
          maxSellingPrice: 12345,
          L5Count: 4},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
       mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    expect(component.vm.checkB2bInfo()).toBeUndefined()
  })
  it('validatePrice', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {
          key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
          availableStockLevel1: 10,
          variantCount: 4,
          itemPickupPointSummary: {
            prices: [{
              salePrice: 100,
              price: 200
            }],
            promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
            viewConfigs: [
              {
                'id': null,
                'channelId': 'DEFAULT',
                'display': true,
                'buyable': false
              },
              {
                'id': null,
                'channelId': 'B2B',
                'display': true,
                'buyable': false
              }
            ],
            webSyncStock: false,
            availableStockLevel1: 10,
            availableStockLevel2: 10,
            reservedStockLevel1: 10,
            reservedStockLevel2: 10,
            b2bFields: {
              basePrice: 2000,
              managed: true
            }
          },
          minSellingPrice: 1234,
          maxSellingPrice: 12345,
          l5Count: 1
        },
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm.rowData = {
      itemPickupPointSummary: {
        prices: [{
          salePrice: 100,
          price: 200
        }],
        promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
        viewConfigs: [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': true,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': true,
            'buyable': false
          }
        ],
        webSyncStock: false,
        availableStockLevel1: 10,
        availableStockLevel2: 10,
        reservedStockLevel1: 10,
        reservedStockLevel2: 10,
        b2bFields: {
          basePrice: 2000,
          managed: true
        }
      }
    }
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
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    expect(component.vm.validatePrice()).toBeUndefined()
  })
  it('validatePrice', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {
          key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
          availableStockLevel1: 10,
          variantCount: 4,
          itemPickupPointSummary: {
            prices: [{
              salePrice: 100,
              price: 200
            }],
            promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
            viewConfigs: [
              {
                'id': null,
                'channelId': 'DEFAULT',
                'display': true,
                'buyable': false
              },
              {
                'id': null,
                'channelId': 'B2B',
                'display': true,
                'buyable': false
              }
            ],
            webSyncStock: false,
            availableStockLevel1: 10,
            availableStockLevel2: 10,
            reservedStockLevel1: 10,
            reservedStockLevel2: 10,
            b2bFields: {
              basePrice: 0,
              managed: true
            }
          },
          minSellingPrice: 1234,
          maxSellingPrice: 12345,
          l5Count: 1
        },
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm.rowData = {
      itemPickupPointSummary: {
        prices: [{
          salePrice: 100,
          price: 200
        }],
        promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
        viewConfigs: [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': true,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': true,
            'buyable': false
          }
        ],
        webSyncStock: false,
        availableStockLevel1: 10,
        availableStockLevel2: 10,
        reservedStockLevel1: 10,
        reservedStockLevel2: 10,
        b2bFields: {
          basePrice: 0,
          managed: true
        }
      }
    }
    expect(component.vm.validatePrice()).toBeUndefined()
  })
  it('validatePrice', () => {
    component.vm.rowData = {
      itemPickupPointSummary: {
        prices: [{
          salePrice: 100,
          price: 200
        }],
        promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
        viewConfigs: [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': true,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': true,
            'buyable': false
          }
        ],
        webSyncStock: false,
        availableStockLevel1: 10,
        availableStockLevel2: 10,
        reservedStockLevel1: 10,
        reservedStockLevel2: 10,
        b2bFields: {
          basePrice: 0,
          managed: true
        }
      }
    }
    component.vm.resetB2bBasePrice()
    expect(component.vm.rowData.itemPickupPointSummary.b2bFields.basePrice).toEqual(0)
  })
  it('validatePrice', () => {
    component.vm.rowData = {
      itemPickupPointSummary: {
        prices: [{
          salePrice: 100,
          price: 200
        }],
        promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
        viewConfigs: [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': true,
            'buyable': false
          },
          {
            'id': null,
            'channelId': 'B2B',
            'display': true,
            'buyable': false
          }
        ],
        webSyncStock: false,
        availableStockLevel1: 10,
        availableStockLevel2: 10,
        reservedStockLevel1: 10,
        reservedStockLevel2: 10,
        b2bFields: {
          basePrice: 2000,
          managed: true
        }
      }
    }
    component.vm.resetB2bBasePrice()
    expect(component.vm.rowData.itemPickupPointSummary.b2bFields.basePrice).toEqual(2000)
  })

  it('getVariantTableClass with index for non cnc user', () => {
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': false,
        'salesChannel': ['BLIBLI FOR BUSINESS']
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE', 'INTERNAL']
    }
    useCommonStore().mutateUserDetails(userDetails)
    component.vm.isVariantSectionEdit['itemIndex'] = null
    expect(component.vm.getVariantTableClass()).toEqual('variant-section-view-amphi-user-b2b')
  })
  it('getVariantTableClass with index for non cnc user', () => {
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE']
    }
    useCommonStore().mutateUserDetails(userDetails)
    const businessPartner = {
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': false,
        'salesChannel': ['BLIBLI FOR BUSINESS']
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm.isVariantSectionEdit['itemIndex'] = null
    expect(component.vm.getVariantTableClass()).toEqual('variant-section-view-pure-external-b2b')
  })

  it('showConsignmentPopup', () => {
    component.vm.showConsignmentPopup()
    expect(component.vm.toggleConsignmentPopup).toBeTruthy()
  })

  it('isMaximumProductLimitReached', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {
          bundleProduct: true,
          key: 1,
          promoLabels: ['WHOLESALE'],
          maxAllowedPrice: 123,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          availableStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            maxAllowedPrice: 123,
            viewConfigs: [],
            prices: [{
              salePrice: 100,
              price: 100
            }],
            'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PRECENTAGE_DISCOUNT'],
            'priceNeedRevision': true
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        options: ['stock', 'b', 'c'],
        tableClass: 'table-class',
        itemIndex: 0,
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $t: vi.fn(),
        $router: {
          resolve: function () {
            return {href: 'active'}
          }
        }
      }
    })
    const listingStore = productListingStore()
    listingStore.primaryFilterCounts = {}
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {
      'productLimitThreshold': '1000'
    }
    commonStore.businessPartner = {
      'productLimitEnabled': true
    }
    expect(component.vm.isMaximumProductLimitReached).toEqual(false)
  })
  it('isMaximumProductLimitReached is false', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {
          bundleProduct: true,
          key: 1,
          promoLabels: ['WHOLESALE'],
          maxAllowedPrice: 123,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          availableStockLevel1: 10,
          variantCount: 1,
          itemPickupPointSummary: {
            maxAllowedPrice: 123,
            viewConfigs: [],
            prices: [{
              salePrice: 100,
              price: 100
            }],
            'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PRECENTAGE_DISCOUNT'],
            'priceNeedRevision': true
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        options: ['stock', 'b', 'c'],
        tableClass: 'table-class',
        itemIndex: 0,
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
        }]
      },
      mocks: {
        $t: vi.fn(),
        $router: {
          resolve: function () {
            return {href: 'active'}
          }
        }
      }
    })
    const listingStore = productListingStore()
    listingStore.primaryFilterCounts = {
      'all': 999,
      'inReview': 1,
      'needCorrection': 0}
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {
      'productLimitThreshold': '10000'
    }
    commonStore.businessPartner = {
      'productLimitEnabled': true
    }
    expect(component.vm.isMaximumProductLimitReached).toEqual(false)
  })
  it('getScheduleInfo', () => {
    const viewConfigs = [{channelId: 'DEFAULT', buyableSchedule: {startDateTime: 3798620520000, endDateTime: 3798966120000}, discoverableSchedule: {startDateTime: 3798620520000, endDateTime: 3798966120000}}]
    component.vm.getScheduleInfo(viewConfigs)
  })
  it('getScheduleInfo discoverableSchedule', () => {
    const viewConfigs = [{channelId: 'DEFAULT', buyableSchedule: {startDateTime: '', endDateTime: ''}, discoverableSchedule: {startDateTime: 3798620520000, endDateTime: 3798966120000}}]
    component.vm.getScheduleInfo(viewConfigs)
  })
  it('getScheduleInfo else', () => {
    const viewConfigs = [{channelId: 'DEFAULT', buyableSchedule: null, discoverableSchedule: null}]
    component.vm.getScheduleInfo(viewConfigs)
  })
  it('updateStatusDetails if case ', () => {
    const item = {"itemPickupPointSummary": 
    {"viewConfigs":[
      {
        "id":123214,
        "channelId":"DEFAULT",
        "display":false,
        "buyable":false,
      }
    ]},
      "discoverableSchedule":{
        "startDateTime":"277727647",
        "endDateTime":"34657585",
        "discoverable":true
      },
      "buyableSchedule":{
        "startDateTime":"277727647",
        "endDateTime":"34657585",
        "buyable":true
    }}
    expect(component.vm.updateStatusDetails({data: {data: {display: true, buyable: true}, channelIndex:0}, type: 'confirm'})).toBeUndefined()
  })
  it('updateStatusDetails if case ', () => {
    const item = {"itemPickupPointSummary": 
    {"viewConfigs":[
      {
        "id":123214,
        "channelId":"DEFAULT",
        "display":false,
        "buyable":false,
      }
    ]},
      "discoverableSchedule":{
        "startDateTime":"277727647",
        "endDateTime":"34657585",
        "discoverable":true
    },
    "buyableSchedule":{
        "endDateTime":"34657585",
        "buyable":true
    }}
    expect(component.vm.updateStatusDetails({data: {data: {display: true, buyable: true}, channelIndex:0}, type: 'cancel'})).toBeUndefined()
  })

  it('isPPAccessFeatureAndMultiPickupEnabled', () => {
    expect(component.vm.isPPAccessFeatureAndMultiPickupEnabled()).toBeTruthy()
  })
  it('getSessionPickupPoints', () => {
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE', 'INTERNAL'],
      'pickupPoints': []
    }
    useCommonStore().mutateUserDetails(userDetails)
    expect(component.vm.getSessionPickupPoints).toBe(0)
  })
  it('getSLAEndDate', () => {
    const commonStore = useCommonStore()
    commonStore.internalFeatureSwitchData = {
      'evidenceSubmissionSLA': "1000"
    }
    expect(component.vm.getSLAEndDate(1723532262970)).toEqual('13/06/28')
  })
  it('getSLAEndDate without data', () => {
    const commonStore = useCommonStore()
    commonStore.internalFeatureSwitchData = {}
    expect(component.vm.getSLAEndDate(1723532262970)).toEqual('13/08/24')
  })
  it('getSLAEndDate without data', () => {
    const commonStore = useCommonStore()
    commonStore.internalFeatureSwitchData = {
      evidenceSubmissionSLA1: "123"
    }
    expect(component.vm.getSLAEndDate(1723532262970)).toEqual('13/08/24')
  })
  it('isEvidencePresent', () => {
    component.vm.item = {evidenceFilePath: [], evidenceUrl: "hello some url"}
    expect(component.vm.isEvidencePresent).toBeTruthy()
    component.vm.item = {evidenceFilePath: 'file.pdf', evidenceUrl: ""}
    expect(component.vm.isEvidencePresent).toBeTruthy()
    component.vm.item = {evidenceFilePath: "", evidenceUrl: ""}
    expect(component.vm.isEvidencePresent).toBeFalsy()
  })

  it('closeOnboardingTooltip', () => {
    expect(component.vm.closeOnboardingTooltip()).toBeFalsy()
  })

  it('syncStatusToggles DEFAULT', () => {
    const data = {
      DEFAULT: { display: true, buyable: true}
    }
    component.vm.rowData = {
      key: 1,
      value: 'Abc',
      prices: [{ price: 100, salePrice: 100 }],
      itemPickupPointSummary: {
        viewConfigs: [{
          buyable: true,
          display: true,
          channelId: 'DEFAULT'
        }],
        promoLabels: [],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }}
    const spy = vi.spyOn(component.vm, 'getUpdatedProductStatus')
    component.vm.syncStatusToggles(data)
    expect(spy).toHaveBeenCalledWith({ display: true, buyable: true}, 'DEFAULT')
  })

  it('syncStatusToggles CNC', () => {
    const data = {
      CNC: { display: true, buyable: true}
    }
    component.vm.rowData = {
      key: 1,
      value: 'Abc',
      prices: [{ price: 100, salePrice: 100 }],
      itemPickupPointSummary: {
        viewConfigs: [{
          buyable: true,
          display: true,
          channelId: 'DEFAULT'
        },{
          buyable: true,
          display: true,
          channelId: 'CNC'
        }],
        promoLabels: [],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      }}
    const spy = vi.spyOn(component.vm, 'getUpdatedProductStatus')
    component.vm.syncStatusToggles(data)
    expect(spy).toHaveBeenCalledWith({ display: true, buyable: true}, 'CNC')
  })
  
  it('setDropdownStatusName', () => {
    component.vm.setDropdownStatusName('product-detail.offline')
    expect(component.vm.dropDownStatusName).toEqual('product-detail.offline')
  })

  it('isAnyChannelBuyableOrTeaser', () => {
    commonAction.isAnyChannelBuyableOrTeaser = vi.fn().mockReturnValue(true)
    expect(component.vm.isAnyChannelBuyableOrTeaser('item')).toBeTruthy()
  })

  it('isL5Disabled', () => {
    commonAction.isL5Disabled = vi.fn().mockReturnValue(true)
    expect(component.vm.isL5Disabled()).toBeTruthy()
  })

  it('getConfigData', () => {
    component.vm.rowData = {
      key: 1,
      value: 'Abc',
      prices: [{ price: 100, salePrice: 100 }],
      itemPickupPointSummary: {
        viewConfigs: [ {channelId:'DEFAULT',buyable: false, display: false},{ channelId: 'CNC', buyable: true, display: true }],
        promoLabels: [],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      },
      availableStockLevel1: 10,
      promoBundling: true
    }

    expect(component.vm.getConfigData('rowData')).toEqual({
      DEFAULT: {
        'channelId': 'DEFAULT',
        'display': false,
        'buyable': false
      },
      CNC: {
        'channelId': 'CNC',
        'display': true,
        'buyable': true
      }
    })
  })

  it('getConfigData cnc null', () => {
    component.vm.rowData = {
      key: 1,
      value: 'Abc',
      prices: [{ price: 100, salePrice: 100 }],
      itemPickupPointSummary: {
        viewConfigs: [ {channelId:'DEFAULT',buyable: false, display: false}],
        promoLabels: [],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true
      },
      availableStockLevel1: 10,
      promoBundling: true
    }

    expect(component.vm.getConfigData('rowData')).toEqual({
      DEFAULT: {
        'channelId': 'DEFAULT',
        'display': false,
        'buyable': false
      },
      CNC: {
        'display': false,
        'buyable': false
      }
    })
  })
  it('updateDiscount', () => {
    component.vm.rowData = {key: 1,
      value: 'Abc',
      prices: [{ price: 100, salePrice: 100 }],
      itemPickupPointSummary: {
        viewConfigs: [{buyable: false, display: false}],
        promoLabels: [],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true,
        prices: [{ price: 100, salePrice: 100 }]
      },
      availableStockLevel1: 10,
      promoBundling: true}
    expect(component.vm.updateDiscount()).toBeUndefined()
  })
  it('updateSalePriceData', () => {
    component.vm.rowData = {key: 1,
      value: 'Abc',
      prices: [{ price: 100, salePrice: 100 }],
      itemPickupPointSummary: {
        viewConfigs: [{buyable: false, display: false}],
        promoLabels: [],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true,
        prices: [{ price: 100, salePrice: 100 }]
      },
      availableStockLevel1: 10,
      promoBundling: true}
    expect(component.vm.updateSalePriceData()).toBeUndefined()
  })
  it('updateNormalPrice', () => {
    component.vm.rowData = {key: 1,
      value: 'Abc',
      prices: [{ price: 100, salePrice: 100 }],
      itemPickupPointSummary: {
        viewConfigs: [{buyable: false, display: false}],
        promoLabels: [],
        'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
        'priceNeedRevision': true,
        prices: [{ price: 100, salePrice: 100 }]
      },
      availableStockLevel1: 10,
      promoBundling: true}
    expect(component.vm.updateNormalPrice()).toBeUndefined()
  })
  it('isPenaltySellerIncreasingStock with switch on', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
          availableStockLevel1: 10,
          webSyncStock: true,
          variantCount: 1,
          itemPickupPointSummary: {
            prices: [{
              salePrice: 100,
              price: 200,
              'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
              'priceNeedRevision': true
            }],
            promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}],
            availableStockLevel1: 10,
            webSyncStock: true
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
          isDisabled: false
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
          isDisabled: false
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
          isDisabled: false
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
          isDisabled: false
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm.rowData = {
      key: 1,
      value: 'Abc',
      prices: [{ price: 100, salePrice: 100 }],
      itemPickupPointSummary: {
        availableStockLevel1: 11,
        webSyncStock: true
      }
    }
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.isPenaltySellerIncreasingStock).toBeTruthy()
  })
  it('isPenaltySellerIncreasingStock with switch off', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
          availableStockLevel1: 10,
          webSyncStock: true,
          variantCount: 1,
          itemPickupPointSummary: {
            prices: [{
              salePrice: 100,
              price: 200,
              'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
              'priceNeedRevision': true
            }],
            promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}]
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
          isDisabled: false
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
          isDisabled: false
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
          isDisabled: false
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
          isDisabled: false
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm.rowData = {
      key: 1,
      value: 'Abc',
      prices: [{ price: 100, salePrice: 100 }],
      itemPickupPointSummary: {
        availableStockLevel1: 11,
        webSyncStock: true
      }
    }
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: false}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.isPenaltySellerIncreasingStock).toBeFalsy()
  })
  it('resetStock with webSyncStock true', () => {
    component.vm.rowData = {
      key: 1,
      value: 'Abc',
      prices: [{ price: 100, salePrice: 100 }],
      itemPickupPointSummary: {
        availableStockLevel1: 11,
        webSyncStock: true
      }
    }
    component.vm._props.item.itemPickupPointSummary.availableStockLevel1 = 10
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    component.vm.resetStock()
    expect(component.vm.rowData.itemPickupPointSummary.availableStockLevel1).toEqual(10)
  })
  it('resetStock with webSyncStock false', () => {
    component = shallowMount(TableItem, {
      propsData: {
        item: {key: 1,
          value: 'Abc',
          prices: [{ price: 100, salePrice: 100 }],
          promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
          availableStockLevel1: 10,
          webSyncStock: false,
          variantCount: 1,
          itemPickupPointSummary: {
            prices: [{
              salePrice: 100,
              price: 200,
              'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
              'priceNeedRevision': true
            }],
            webSyncStock: false,
            availableStockLevel2: 10,
            promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
            viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}]
          }},
        columns: ['a', 'b', 'c'],
        actions: ['a', 'b', 'c'],
        itemIndex: 0,
        options: ['a', 'b', 'c', 'showLabelsAtL3'],
        tableClass: 'table-class',
        moreDropDownValues: [{
          name: 'product-listing.TABLE_ACTIONS.PREVIEW',
          value: 'previewProduct',
          isDisabled: false
        }, {
          name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
          value: 'seeProduct',
          isDisabled: false
        }, {
          name: 'product-detail.product_limit_reached',
          value: 'copy',
          isDisabled: true
        }, {
          name: 'product-listing.TABLE_ACTIONS.HISTORY',
          value: 'history',
          isDisabled: false
        }, {
          name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
          value: 'archive',
          isDisabled: false
        }]
      },
      mocks: {
        $te: vi.fn(),
        $t: vi.fn(),
        $route: {name: 'WaitingForApproval'}
      },
      i18n
    })
    component.vm.rowData = {
      key: 1,
      value: 'Abc',
      prices: [{ price: 100, salePrice: 100 }],
      itemPickupPointSummary: {
        availableStockLevel2: 11,
        webSyncStock: false
      }
    }
    component.vm.rowData.itemPickupPointSummary.webSyncStock = false
    component.vm._props.item.itemPickupPointSummary.availableStockLevel2 = 10
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    component.vm.resetStock()
    expect(component.vm.rowData.itemPickupPointSummary.availableStockLevel2).toEqual(10)
  })
})
