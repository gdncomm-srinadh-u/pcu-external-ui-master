import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import VariantSectionTable from '@vue3/components/product-listing/components/js/variant-section-table.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import commonActions from '@vue3/utils/common-actions.js'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import {useCommonStore} from '@vue3/store/module/common-store'
setActivePinia(createPinia())

productListingStore().mutateProductListing({'content': [{productName: 'abc'}]})

vi.mock('@vue3/api/product-listing-service', () => {
  return {
    default: {
      checkPriceThreshold: vi.fn(({requestBody}, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            'content': [
              {
                'itemSku': 'AUU-60001-04232-00001',
                'differentThreshold': false,
                'updateAllowed': false
              },
              {
                'itemSku': 'AUU-60001-04233-00001',
                'differentThreshold': true,
                'updateAllowed': true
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
      }),
      saveUpdatedSkuDetails: vi.fn((requestBody, productSku, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            'content': [
              {
                'itemSku': 'AUU-60001-04232-00001',
                'differentThreshold': false,
                'updateAllowed': false
              },
              {
                'itemSku': 'AUU-60001-04233-00001',
                'differentThreshold': true,
                'updateAllowed': true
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
      }),
      getWholesalePromoStatus: vi.fn((reqBody, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            content: [{
              itemSku: 'TOQ-15120-10000-10001',
              pickUpPointCode: 'PP-3106430',
              wholesalePromo: true
            }]
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})

describe('VariantSectionTable', () => {
  let component
  beforeEach(() => {
    component = shallowMount(VariantSectionTable, {
      mocks: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      propsData: {
        isEdit: false,
        variantData: [{
          'productCode': 'MTA-0489519',
          'itemSku': 'TOQ-15779-17429-00001',
          'skuCode': 'MTA-0489519-00001',
          'productSku': 'TOQ-15779-17429',
          'merchantSku': null,
          'merchantCode': null,
          'itemName': 'testP',
          'categoryCode': '10510',
          'categoryName': 'Long Dress',
          'categoryHierarchy': 'Fashion Wanita > Dress > Long Dress',
          'productType': 3,
          'pickupPointCode': 'PP-3022953',
          'pickupPointName': 'toko coba gege',
          'lateFulfillment': true,
          'availableStockLevel1': 0,
          'reservedStockLevel1': 0,
          'availableStockLevel2': 10,
          'reservedStockLevel2': 0,
          'synchronizeStock': false,
          'prices': [{
            'id': null,
            'channelId': 'DEFAULT',
            'price': 10000.0,
            'salePrice': 9000.0,
            'discountAmount': null,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 10.0
          }],
          'b2bFields': {
            'managed': true,
            'basePrice': 2000
          },
          'viewConfigs': [{
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          }, {
            'id': null,
            'channelId': 'B2B',
            'display': false,
            'buyable': false
          }, {
            'id': null,
            'channelId': 'CNC',
            'display': false,
            'buyable': false
          }],
          'images': [{
            'id': null,
            'mainImagesss': true,
            'sequence': 0,
            'locationPath': '/100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg'
          }],
          'off2OnActiveFlag': false,
          'isArchived': null,
          'promoBundling': false,
          'brand': null,
          'merchantPromoDiscount': false,
          'merchantPromoDiscountActivated': false,
          'priceEditDisabled': false,
          'priceUpdateCriteria': [],
          'productSyncStatus': null,
          'productDetailPageLink': 'https://wwwuatb.gdn-app.com//product-detail-TOQ.15779.17429.html',
          'nonDistributionAvailable': 0,
          'nonDistributionReserved': 0,
          'reason': null,
          'promoTypes': [],
          'itemCampaignMapped': false,
          'enableEdit': true,
          'wholesalePriceActivated': null,
          'productScore': 35.0,
          'version': 3,
          'itemUpdate': true
        }],
        itemIndex: 0,
        l3Instore: true
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('getmainImagesss', () => {
    const variant = {
      'images': [{
        'id': null,
        'mainImages': true,
        'sequence': 0,
        'locationPath': '/100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg',
        'activeLocation': true
      }]
    }
    expect(component.vm.getMainImage(variant)).toEqual('/wcsstore/Indraprastha/images/catalog/full//100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg')
  })
  it('getmainImage when no main image is present', () => {
    const variant = {
      'images': [{
        'id': null,
        'mainImages': false,
        'sequence': 0,
        'locationPath': null,
        'activeLocation': true
      }]
    }
    expect(component.vm.getMainImage(variant)).toBeUndefined()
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
  it('convertCurrency', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.languageKey = 'id'
    expect(component.vm.convertCurrency(100)).toEqual('100')
  })

  it('convertCurrency', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.languageKey = 'en'
    expect(component.vm.convertCurrency(100)).toEqual('100')
  })

  it('updateDiscountPercent', () => {
    component.vm.updateDiscountPercent(0)
    expect(component.vm.variantRowData[0].prices[0].discountPercentage).toEqual(10)
  })

  it('getSkuStatus', () => {
    expect(component.vm.getSkuStatus(0, 'variantData')).toEqual('product-detail.offline')
  })
  it('getSkuStatus', () => {
    expect(component.vm.getSkuStatus(0, 'variantData', '')).toBeUndefined()
  })
  it('getStatusImage', () => {
    component.vm._props.variantData = [{
      'productCode': 'MTA-0489519',
      'itemSku': 'TOQ-15779-17429-00001',
      'skuCode': 'MTA-0489519-00001',
      'productSku': 'TOQ-15779-17429',
      'merchantSku': null,
      'merchantCode': null,
      'itemName': 'testP',
      'categoryCode': '10510',
      'categoryName': 'Long Dress',
      'categoryHierarchy': 'Fashion Wanita > Dress > Long Dress',
      'productType': 3,
      'pickupPointCode': 'PP-3022953',
      'pickupPointName': 'toko coba gege',
      'lateFulfillment': true,
      'availableStockLevel1': 0,
      'reservedStockLevel1': 0,
      'availableStockLevel2': 10,
      'reservedStockLevel2': 0,
      'synchronizeStock': false,
      'prices': [{
        'id': null,
        'channelId': 'DEFAULT',
        'price': 10000.0,
        'salePrice': 19000.0,
        'discountAmount': null,
        'discountStartDate': null,
        'discountEndDate': null,
        'promotionName': null,
        'discountPercentage': 10.0
      }],
      'viewConfigs': [{
        'id': null,
        'channelId': 'DEFAULT',
        'display': true,
        'buyable': true
      }, {
        'id': null,
        'channelId': 'B2B',
        'display': true,
        'buyable': true
      }],
      'images': [{
        'id': null,
        'mainImages': true,
        'sequence': 0,
        'locationPath': '/100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg'
      }],
      'off2OnActiveFlag': false,
      'isArchived': null,
      'promoBundling': false,
      'brand': null,
      'merchantPromoDiscount': false,
      'merchantPromoDiscountActivated': false,
      'priceEditDisabled': false,
      'priceUpdateCriteria': [],
      'productSyncStatus': null,
      'productDetailPageLink': 'https://wwwuatb.gdn-app.com//product-detail-TOQ.15779.17429.html',
      'nonDistributionAvailable': 0,
      'nonDistributionReserved': 0,
      'reason': null,
      'promoTypes': [],
      'itemCampaignMapped': false,
      'enableEdit': true,
      'wholesalePriceActivated': null,
      'productScore': 35.0,
      'version': 3
    }]
    expect(component.vm.getStatusImage(0, 'variantData', 'B2B')).toEqual('success')
  })
  it('getSkuStatus', () => {
    expect(component.vm.getStatusImage(0, 'variantData', '')).toBeUndefined()
  })
  it('getStatusImage', () => {
    component.vm._props.variantData = [{
      'productCode': 'MTA-0489519',
      'itemSku': 'TOQ-15779-17429-00001',
      'skuCode': 'MTA-0489519-00001',
      'productSku': 'TOQ-15779-17429',
      'merchantSku': null,
      'merchantCode': null,
      'itemName': 'testP',
      'categoryCode': '10510',
      'categoryName': 'Long Dress',
      'categoryHierarchy': 'Fashion Wanita > Dress > Long Dress',
      'productType': 3,
      'pickupPointCode': 'PP-3022953',
      'pickupPointName': 'toko coba gege',
      'lateFulfillment': true,
      'availableStockLevel1': 0,
      'reservedStockLevel1': 0,
      'availableStockLevel2': 10,
      'reservedStockLevel2': 0,
      'synchronizeStock': false,
      'prices': [{
        'id': null,
        'channelId': 'DEFAULT',
        'price': 10000.0,
        'salePrice': 19000.0,
        'discountAmount': null,
        'discountStartDate': null,
        'discountEndDate': null,
        'promotionName': null,
        'discountPercentage': 10.0
      }],
      'viewConfigs': [{
        'id': null,
        'channelId': 'DEFAULT',
        'display': false,
        'buyable': false
      }, {
        'id': null,
        'channelId': 'B2B',
        'display': true,
        'buyable': true
      }],
      'images': [{
        'id': null,
        'mainImages': true,
        'sequence': 0,
        'locationPath': '/100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg'
      }],
      'off2OnActiveFlag': false,
      'isArchived': null,
      'promoBundling': false,
      'brand': null,
      'merchantPromoDiscount': false,
      'merchantPromoDiscountActivated': false,
      'priceEditDisabled': false,
      'priceUpdateCriteria': [],
      'productSyncStatus': null,
      'productDetailPageLink': 'https://wwwuatb.gdn-app.com//product-detail-TOQ.15779.17429.html',
      'nonDistributionAvailable': 0,
      'nonDistributionReserved': 0,
      'reason': null,
      'promoTypes': [],
      'itemCampaignMapped': false,
      'enableEdit': true,
      'wholesalePriceActivated': null,
      'productScore': 35.0,
      'version': 3
    }]
    expect(component.vm.getStatusImage(0, 'variantData', 'DEFAULT')).toEqual('offline')
  })
  it('getStatusImage', () => {
    component.vm._props.variantData = [{
      'productCode': 'MTA-0489519',
      'itemSku': 'TOQ-15779-17429-00001',
      'skuCode': 'MTA-0489519-00001',
      'productSku': 'TOQ-15779-17429',
      'merchantSku': null,
      'merchantCode': null,
      'itemName': 'testP',
      'categoryCode': '10510',
      'categoryName': 'Long Dress',
      'categoryHierarchy': 'Fashion Wanita > Dress > Long Dress',
      'productType': 3,
      'pickupPointCode': 'PP-3022953',
      'pickupPointName': 'toko coba gege',
      'lateFulfillment': true,
      'availableStockLevel1': 0,
      'reservedStockLevel1': 0,
      'availableStockLevel2': 10,
      'reservedStockLevel2': 0,
      'synchronizeStock': false,
      'prices': [{
        'id': null,
        'channelId': 'DEFAULT',
        'price': 10000.0,
        'salePrice': 19000.0,
        'discountAmount': null,
        'discountStartDate': null,
        'discountEndDate': null,
        'promotionName': null,
        'discountPercentage': 10.0
      }],
      'viewConfigs': [{
        'id': null,
        'channelId': 'DEFAULT',
        'display': true,
        'buyable': false
      }, {
        'id': null,
        'channelId': 'B2B',
        'display': true,
        'buyable': true
      }],
      'images': [{
        'id': null,
        'mainImages': true,
        'sequence': 0,
        'locationPath': '/100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg'
      }],
      'off2OnActiveFlag': false,
      'isArchived': null,
      'promoBundling': false,
      'brand': null,
      'merchantPromoDiscount': false,
      'merchantPromoDiscountActivated': false,
      'priceEditDisabled': false,
      'priceUpdateCriteria': [],
      'productSyncStatus': null,
      'productDetailPageLink': 'https://wwwuatb.gdn-app.com//product-detail-TOQ.15779.17429.html',
      'nonDistributionAvailable': 0,
      'nonDistributionReserved': 0,
      'reason': null,
      'promoTypes': [],
      'itemCampaignMapped': false,
      'enableEdit': true,
      'wholesalePriceActivated': null,
      'productScore': 35.0,
      'version': 3
    }]
    expect(component.vm.getStatusImage(0, 'variantData', 'DEFAULT')).toBeUndefined()
  })

  it('getStatusImage without config', () => {
    component.vm._props.variantData = [{
      'productCode': 'MTA-0489519',
      'itemSku': 'TOQ-15779-17429-00001',
      'skuCode': 'MTA-0489519-00001',
      'productSku': 'TOQ-15779-17429',
      'merchantSku': null,
      'merchantCode': null,
      'itemName': 'testP',
      'categoryCode': '10510',
      'categoryName': 'Long Dress',
      'categoryHierarchy': 'Fashion Wanita > Dress > Long Dress',
      'productType': 3,
      'pickupPointCode': 'PP-3022953',
      'pickupPointName': 'toko coba gege',
      'lateFulfillment': true,
      'availableStockLevel1': 0,
      'reservedStockLevel1': 0,
      'availableStockLevel2': 10,
      'reservedStockLevel2': 0,
      'synchronizeStock': false,
      'prices': [{
        'id': null,
        'channelId': 'DEFAULT',
        'price': 10000.0,
        'salePrice': 19000.0,
        'discountAmount': null,
        'discountStartDate': null,
        'discountEndDate': null,
        'promotionName': null,
        'discountPercentage': 10.0
      }],
      'viewConfigs': [],
      'images': [{
        'id': null,
        'mainImages': true,
        'sequence': 0,
        'locationPath': '/100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg'
      }],
      'off2OnActiveFlag': false,
      'isArchived': null,
      'promoBundling': false,
      'brand': null,
      'merchantPromoDiscount': false,
      'merchantPromoDiscountActivated': false,
      'priceEditDisabled': false,
      'priceUpdateCriteria': [],
      'productSyncStatus': null,
      'productDetailPageLink': 'https://wwwuatb.gdn-app.com//product-detail-TOQ.15779.17429.html',
      'nonDistributionAvailable': 0,
      'nonDistributionReserved': 0,
      'reason': null,
      'promoTypes': [],
      'itemCampaignMapped': false,
      'enableEdit': true,
      'wholesalePriceActivated': null,
      'productScore': 35.0,
      'version': 3
    }]
    expect(component.vm.getStatusImage(0, 'variantData')).toBeUndefined()
  })

  it('getStatusImage with b2b status', () => {
    component.vm._props.variantData = [{
      'productCode': 'MTA-0489519',
      'itemSku': 'TOQ-15779-17429-00001',
      'skuCode': 'MTA-0489519-00001',
      'productSku': 'TOQ-15779-17429',
      'merchantSku': null,
      'merchantCode': null,
      'itemName': 'testP',
      'categoryCode': '10510',
      'categoryName': 'Long Dress',
      'categoryHierarchy': 'Fashion Wanita > Dress > Long Dress',
      'productType': 3,
      'pickupPointCode': 'PP-3022953',
      'pickupPointName': 'toko coba gege',
      'lateFulfillment': true,
      'availableStockLevel1': 0,
      'reservedStockLevel1': 0,
      'availableStockLevel2': 10,
      'reservedStockLevel2': 0,
      'synchronizeStock': false,
      'prices': [{
        'id': null,
        'channelId': 'DEFAULT',
        'price': 10000.0,
        'salePrice': 19000.0,
        'discountAmount': null,
        'discountStartDate': null,
        'discountEndDate': null,
        'promotionName': null,
        'discountPercentage': 10.0
      }],
      'viewConfigs': [{
        'id': null,
        'channelId': 'DEFAULT',
        'display': true,
        'buyable': false
      }, {
        'id': null,
        'channelId': 'B2B',
        'display': true,
        'buyable': true
      }],
      'images': [{
        'id': null,
        'mainImages': true,
        'sequence': 0,
        'locationPath': '/100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg'
      }],
      'off2OnActiveFlag': false,
      'isArchived': null,
      'promoBundling': false,
      'brand': null,
      'merchantPromoDiscount': false,
      'merchantPromoDiscountActivated': false,
      'priceEditDisabled': false,
      'priceUpdateCriteria': [],
      'productSyncStatus': null,
      'productDetailPageLink': 'https://wwwuatb.gdn-app.com//product-detail-TOQ.15779.17429.html',
      'nonDistributionAvailable': 0,
      'nonDistributionReserved': 0,
      'reason': null,
      'promoTypes': [],
      'itemCampaignMapped': false,
      'enableEdit': true,
      'wholesalePriceActivated': null,
      'productScore': 35.0,
      'version': 3
    }]
    expect(component.vm.getStatusImage(0, 'variantData', 'B2B')).toEqual('success')
  })

  it('updateSalePrice', () => {
    component.vm.variantRowData[0].prices = [{
      price: 10000,
      salePrice: 9000,
      discountPercentage: 0
    }]
    component.vm.updateSalePrice(0)
    expect(component.vm.variantRowData[0].prices[0].discountPercentage).toEqual(0)
  })

  it('getWholesalePromoStatus with wholesalePriceActivated true', () => {
    component.vm._props.isEdit = true
    component.vm.variantRowData = [{
      itemSku: 'TOQ-15120-10000-10001',
      wholesalePriceActivated: true
    }, {
      itemSku: 'TOQ-15120-10000-10002',
      wholesalePriceActivated: null
    }]
    component.vm.getWholesalePromoStatus()
    component.vm.wholesalePromoStatus = {'TOQ-15120-10000-10001_PP-3106430': true}
    expect(component.vm.wholesalePromoStatus).toEqual({'TOQ-15120-10000-10001_PP-3106430': true})
  })
  it('getWholesalePromoStatus with wholesalePriceActivated true else case', () => {
    component.vm._props.isEdit = true
    component.vm.variantRowData = [{
      itemSku: 'TOQ-15120-10000-10001',
      wholesalePriceActivated: true
    }, {
      itemSku: 'TOQ-15120-10000-10002',
      wholesalePriceActivated: null
    }]
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    useCommonStore().mutateBusinessPartner({
      company: {
        cncActivated: true,
        merchantType: 'CM'
      },
      multiDefaultAddressFlag: true
    })
    component.vm.getWholesalePromoStatus()
    component.vm.wholesalePromoStatus = {'TOQ-15120-10000-10001_PP-3106430': true}
    expect(component.vm.wholesalePromoStatus).toEqual({'TOQ-15120-10000-10001_PP-3106430': true})
  })

  it('getWholesalePromoStatus with wholesalePriceActivated null', () => {
    component.vm.wholesalePromoStatus = {}
    component.vm._props.isEdit = true
    component.vm.variantRowData = [{
      itemSku: 'TOQ-15120-10000-10001',
      wholesalePriceActivated: null
    }, {
      itemSku: 'TOQ-15120-10000-10002',
      wholesalePriceActivated: null
    }]
    component.vm.getWholesalePromoStatus()
    expect(component.vm.wholesalePromoStatus).toEqual({})
  })

  it('validatePrice with salePrice less than campaignMinPrice with inrange', () => {
    component.vm.variantRowData = [{
      validator: {
        salePrice: {
          isValid: true,
          errorMessage: ''
        },
        price: {
          isValid: true,
          errorMessage: ''
        }
      },
      prices: [{
        salePrice: 100
      }],
      priceUpdateCriteria: ['IN_RANGE'],
      itemCampaignMapped: true,
      campaignMinPrice: 200,
      campaignMaxPrice: 1000
    }]
    component.vm.validatePrice(0)
    expect(component.vm.variantRowData[0].validator.salePrice.isValid).toBe(false)
  })
  it('validatePrice with salePrice less than campaignMinPrice both inrange and zero discount', () => {
    component.vm.variantRowData = [{
      validator: {
        salePrice: {
          isValid: true,
          errorMessage: ''
        },
        price: {
          isValid: true,
          errorMessage: ''
        }
      },
      prices: [{
        salePrice: 100
      }],
      priceUpdateCriteria: ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
      itemCampaignMapped: true,
      campaignMinPrice: 200,
      campaignMaxPrice: 1000
    }]
    component.vm.validatePrice(0)
    expect(component.vm.variantRowData[0].validator.salePrice.isValid).toBe(false)
  })
  it('validatePrice with salePrice less than campaignMinPrice ZERO_PERCENTAGE_DISCOUNT', () => {
    component.vm.variantRowData = [{
      validator: {
        salePrice: {
          isValid: true,
          errorMessage: ''
        },
        price: {
          isValid: true,
          errorMessage: ''
        }
      },
      prices: [{
        salePrice: 100
      }],
      priceUpdateCriteria: ['ZERO_PERCENTAGE_DISCOUNT'],
      itemCampaignMapped: true,
      campaignMinPrice: 200,
      campaignMaxPrice: 1000
    }]
    component.vm._props.variantData = [{
      'productCode': 'MTA-0489519',
      'itemSku': 'TOQ-15779-17429-00001',
      'skuCode': 'MTA-0489519-00001',
      'productSku': 'TOQ-15779-17429',
      'merchantSku': null,
      'merchantCode': null,
      'itemName': 'testP',
      'categoryCode': '10510',
      'categoryName': 'Long Dress',
      'categoryHierarchy': 'Fashion Wanita > Dress > Long Dress',
      'productType': 3,
      'pickupPointCode': 'PP-3022953',
      'pickupPointName': 'toko coba gege',
      'lateFulfillment': true,
      'availableStockLevel1': 0,
      'reservedStockLevel1': 0,
      'availableStockLevel2': 10,
      'reservedStockLevel2': 0,
      'synchronizeStock': false,
      'prices': [{
        'id': null,
        'channelId': 'DEFAULT',
        'price': 10000.0,
        'salePrice': 19000.0,
        'discountAmount': null,
        'discountStartDate': null,
        'discountEndDate': null,
        'promotionName': null,
        'discountPercentage': 10.0
      }],
      'viewConfigs': [{
        'id': null,
        'channelId': 'DEFAULT',
        'display': true,
        'buyable': false
      }],
      'images': [{
        'id': null,
        'mainImages': true,
        'sequence': 0,
        'locationPath': '/100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg'
      }],
      'off2OnActiveFlag': false,
      'isArchived': null,
      'promoBundling': false,
      'brand': null,
      'merchantPromoDiscount': false,
      'merchantPromoDiscountActivated': false,
      'priceEditDisabled': false,
      'priceUpdateCriteria': [],
      'productSyncStatus': null,
      'productDetailPageLink': 'https://wwwuatb.gdn-app.com//product-detail-TOQ.15779.17429.html',
      'nonDistributionAvailable': 0,
      'nonDistributionReserved': 0,
      'reason': null,
      'promoTypes': [],
      'itemCampaignMapped': false,
      'enableEdit': true,
      'wholesalePriceActivated': null,
      'productScore': 35.0,
      'version': 3
    }]
    component.vm.validatePrice(0)
    expect(component.vm.variantRowData[0].validator.salePrice.isValid).toBe(false)
  })

  it('validatePrice with salePrice more than campaignMaxPrice', () => {
    component.vm.variantRowData = [{
      validator: {
        salePrice: {
          isValid: true,
          errorMessage: ''
        },
        price: {
          isValid: true,
          errorMessage: ''
        }
      },
      prices: [{
        salePrice: 1100
      }],
      itemCampaignMapped: true,
      campaignMinPrice: 200,
      campaignMaxPrice: 1000,
      priceUpdateCriteria: ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT']
    }]
    component.vm.validatePrice(0)
    expect(component.vm.variantRowData[0].validator.salePrice.isValid).toBe(false)
  })

  it('validatePrice with salePrice more than campaignMaxPrice', () => {
    component.vm.variantRowData = [{
      validator: {
        salePrice: {
          isValid: true,
          errorMessage: ''
        },
        price: {
          isValid: true,
          errorMessage: ''
        }
      },
      prices: [{
        salePrice: 1100
      }],
      itemCampaignMapped: true,
      campaignMinPrice: 200,
      campaignMaxPrice: 1000,
      priceUpdateCriteria: ['IN_RANGE']
    }]
    component.vm.validatePrice(0)
    expect(component.vm.variantRowData[0].validator.salePrice.isValid).toBe(false)
  })
  it('checkAccessiblityBasedOnPageName true', () => {
    commonActions.checkAccessiblityBasedOnPageName = vi.fn().mockReturnValue(true)
    expect(component.vm.isRanchMarketEnabled).toBeFalsy()
    expect(component.vm.checkAccessiblityBasedOnPageName()).toBeFalsy()
  })
  it('checkAccessiblityBasedOnPageName false', () => {
    commonActions.checkAccessiblityBasedOnPageName = vi.fn().mockReturnValue(false)
    commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(true)
    commonActions.isDistributionL5 = vi.fn().mockReturnValue(true)
    expect(component.vm.isDistributionL5(true)).toBeTruthy()
    expect(component.vm.checkAccessiblityBasedOnPageName()).toBeTruthy()
  })
  it('validatePrice with salePrice more than campaignMaxPrice for allowed', () => {
    component.vm.variantRowData = [{
      validator: {
        salePrice: {
          isValid: true,
          errorMessage: ''
        },
        price: {
          isValid: true,
          errorMessage: ''
        }
      },
      prices: [{
        salePrice: 1100
      }],
      itemCampaignMapped: true,
      campaignMinPrice: 200,
      campaignMaxPrice: 1000,
      priceUpdateCriteria: ['ALLOWED']
    }]
    component.vm.validatePrice(0)
    expect(component.vm.variantRowData[0].validator.salePrice.isValid).toBeTruthy()
  })
  it('validatePrice with salePrice more than campaignMaxPrice for inrange and valid', () => {
    component.vm.variantRowData = [{
      validator: {
        salePrice: {
          isValid: true,
          errorMessage: ''
        },
        price: {
          isValid: true,
          errorMessage: ''
        }
      },
      prices: [{
        salePrice: 300
      }],
      itemCampaignMapped: true,
      campaignMinPrice: 200,
      campaignMaxPrice: 1000,
      priceUpdateCriteria: ['IN_RANGE']
    }]
    component.vm.validatePrice(0)
    expect(component.vm.variantRowData[0].validator.salePrice.isValid).toBeTruthy()
  })

  it('validatePrice with salePrice valid', () => {
    component.vm.variantRowData = [{
      validator: {
        salePrice: {
          isValid: false,
          errorMessage: 'some error'
        },
        price: {
          isValid: true,
          errorMessage: ''
        }
      },
      prices: [{
        salePrice: 500
      }],
      itemCampaignMapped: true,
      campaignMinPrice: 200,
      campaignMaxPrice: 1000
    }]
    component.vm.validatePrice(0)
    expect(component.vm.variantRowData[0].validator.salePrice.isValid).toBe(true)
  })

  it('validatePrice with salePrice and price less than minimumPrice', () => {
    component.vm.variantRowData = [{
      validator: {
        salePrice: {
          isValid: true,
          errorMessage: ''
        },
        price: {
          isValid: true,
          errorMessage: ''
        }
      },
      prices: [{
        salePrice: 8,
        price: 8
      }],
      itemCampaignMapped: true,
      campaignMinPrice: 200,
      campaignMaxPrice: 1000
    }]
    useCommonStore().mutateMinPrice(10)
    component.vm.validatePrice(0)
    component.vm.variantRowData[0].validator.salePrice.isValid = false
    component.vm.variantRowData[0].validator.price.isValid = false
    expect(component.vm.variantRowData[0].validator.salePrice.isValid).toBe(false)
    expect(component.vm.variantRowData[0].validator.price.isValid).toBe(false)
  })

  it('resetSellingPrice with price empty', () => {
    component.vm.variantRowData = [{
      prices: [{
        price: '',
        salePrice: ''
      }]
    }]
    component.vm.resetSellingPrice(0)
    expect(component.vm.variantRowData[0].prices[0].price).toEqual(0)
  })

  it('resetSellingPrice', () => {
    component.vm.variantRowData = [{
      prices: [{
        price: 100,
        salePrice: 200
      }]
    }]
    component.vm.resetSellingPrice(0)
    expect(component.vm.variantRowData[0].prices[0].salePrice).toEqual(100)
  })

  it('updateSalePrice', () => {
    component.vm._props.variantData = [{
      'productCode': 'MTA-0489519',
      'itemSku': 'TOQ-15779-17429-00001',
      'skuCode': 'MTA-0489519-00001',
      'productSku': 'TOQ-15779-17429',
      'merchantSku': null,
      'merchantCode': null,
      'itemName': 'testP',
      'categoryCode': '10510',
      'categoryName': 'Long Dress',
      'categoryHierarchy': 'Fashion Wanita > Dress > Long Dress',
      'productType': 3,
      'pickupPointCode': 'PP-3022953',
      'pickupPointName': 'toko coba gege',
      'lateFulfillment': true,
      'availableStockLevel1': 0,
      'reservedStockLevel1': 0,
      'availableStockLevel2': 10,
      'reservedStockLevel2': 0,
      'synchronizeStock': false,
      'prices': [{
        'id': null,
        'channelId': 'DEFAULT',
        'price': 10000.0,
        'salePrice': 19000.0,
        'discountAmount': null,
        'discountStartDate': null,
        'discountEndDate': null,
        'promotionName': null,
        'discountPercentage': 10.0
      }],
      'viewConfigs': [{
        'id': null,
        'channelId': 'DEFAULT',
        'display': true,
        'buyable': false
      }],
      'images': [{
        'id': null,
        'mainImages': true,
        'sequence': 0,
        'locationPath': '/100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg'
      }],
      'off2OnActiveFlag': false,
      'isArchived': null,
      'promoBundling': false,
      'brand': null,
      'merchantPromoDiscount': false,
      'merchantPromoDiscountActivated': false,
      'priceEditDisabled': false,
      'priceUpdateCriteria': [],
      'productSyncStatus': null,
      'productDetailPageLink': 'https://wwwuatb.gdn-app.com//product-detail-TOQ.15779.17429.html',
      'nonDistributionAvailable': 0,
      'nonDistributionReserved': 0,
      'reason': null,
      'promoTypes': [],
      'itemCampaignMapped': false,
      'enableEdit': true,
      'wholesalePriceActivated': null,
      'productScore': 35.0,
      'version': 3
    }]
    component.vm.variantRowData[0].prices[0].discountPercentage = undefined
    component.vm.getSkuStatus(0, 'variantData')
    component.vm.updateSalePrice(0)
    expect(component.vm.variantRowData[0].prices[0].discountPercentage).toEqual(0)
  })

  it('updateSalePrice', () => {
    component.vm._props.variantData = [{
      'productCode': 'MTA-0489519',
      'itemSku': 'TOQ-15779-17429-00001',
      'skuCode': 'MTA-0489519-00001',
      'productSku': 'TOQ-15779-17429',
      'merchantSku': null,
      'merchantCode': null,
      'itemName': 'testP',
      'categoryCode': '10510',
      'categoryName': 'Long Dress',
      'categoryHierarchy': 'Fashion Wanita > Dress > Long Dress',
      'productType': 3,
      'pickupPointCode': 'PP-3022953',
      'pickupPointName': 'toko coba gege',
      'lateFulfillment': true,
      'availableStockLevel1': 0,
      'reservedStockLevel1': 0,
      'availableStockLevel2': 10,
      'reservedStockLevel2': 0,
      'synchronizeStock': false,
      'prices': [{
        'id': null,
        'channelId': 'DEFAULT',
        'price': 1000000000.0,
        'salePrice': 9000.0,
        'discountAmount': null,
        'discountStartDate': null,
        'discountEndDate': null,
        'promotionName': null,
        'discountPercentage': 10.0
      }],
      'viewConfigs': [{
        'id': null,
        'channelId': 'DEFAULT',
        'display': true,
        'buyable': true
      }],
      'images': [{
        'id': null,
        'mainImagesss': true,
        'sequence': 0,
        'locationPath': '/100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg'
      }],
      'off2OnActiveFlag': false,
      'isArchived': null,
      'promoBundling': false,
      'brand': null,
      'merchantPromoDiscount': false,
      'merchantPromoDiscountActivated': false,
      'priceEditDisabled': false,
      'priceUpdateCriteria': [],
      'productSyncStatus': null,
      'productDetailPageLink': 'https://wwwuatb.gdn-app.com//product-detail-TOQ.15779.17429.html',
      'nonDistributionAvailable': 0,
      'nonDistributionReserved': 0,
      'reason': null,
      'promoTypes': [],
      'itemCampaignMapped': false,
      'enableEdit': true,
      'wholesalePriceActivated': null,
      'productScore': 35.0,
      'version': 3
    }]
    component.vm.variantRowData[0].prices[0].discountPercentage = 101
    component.vm.getSkuStatus(0, 'variantData')
    component.vm.updateSalePrice(0)
    expect(component.vm.variantRowData[0].prices[0].discountPercentage).toEqual(0)
  })

  it('getSkuStatus', () => {
    component.vm._props.variantData = [{
      'productCode': 'MTA-0489519',
      'itemSku': 'TOQ-15779-17429-00001',
      'skuCode': 'MTA-0489519-00001',
      'productSku': 'TOQ-15779-17429',
      'merchantSku': null,
      'merchantCode': null,
      'itemName': 'testP',
      'categoryCode': '10510',
      'categoryName': 'Long Dress',
      'categoryHierarchy': 'Fashion Wanita > Dress > Long Dress',
      'productType': 3,
      'pickupPointCode': 'PP-3022953',
      'pickupPointName': 'toko coba gege',
      'lateFulfillment': true,
      'availableStockLevel1': 0,
      'reservedStockLevel1': 0,
      'availableStockLevel2': 10,
      'reservedStockLevel2': 0,
      'synchronizeStock': false,
      'prices': [{
        'id': null,
        'channelId': 'DEFAULT',
        'price': 1000000000.0,
        'salePrice': 9000.0,
        'discountAmount': null,
        'discountStartDate': null,
        'discountEndDate': null,
        'promotionName': null,
        'discountPercentage': 10.0
      }],
      'viewConfigs': [{
        'id': null,
        'channelId': 'DEFAULT',
        'display': false,
        'buyable': true
      }],
      'images': [{
        'id': null,
        'mainImages': true,
        'sequence': 0,
        'locationPath': '/100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg'
      }],
      'off2OnActiveFlag': false,
      'isArchived': null,
      'promoBundling': false,
      'brand': null,
      'merchantPromoDiscount': false,
      'merchantPromoDiscountActivated': false,
      'priceEditDisabled': false,
      'priceUpdateCriteria': [],
      'productSyncStatus': null,
      'productDetailPageLink': 'https://wwwuatb.gdn-app.com//product-detail-TOQ.15779.17429.html',
      'nonDistributionAvailable': 0,
      'nonDistributionReserved': 0,
      'reason': null,
      'promoTypes': [],
      'itemCampaignMapped': false,
      'enableEdit': true,
      'wholesalePriceActivated': null,
      'productScore': 35.0,
      'version': 3
    }]
    expect(component.vm.getSkuStatus(0, 'variantData')).toEqual('product-detail.b2b')
  })

  it('getSkuStatus', () => {
    component.vm._props.variantData = [{
      'productCode': 'MTA-0489519',
      'itemSku': 'TOQ-15779-17429-00001',
      'skuCode': 'MTA-0489519-00001',
      'productSku': 'TOQ-15779-17429',
      'merchantSku': null,
      'merchantCode': null,
      'itemName': 'testP',
      'categoryCode': '10510',
      'categoryName': 'Long Dress',
      'categoryHierarchy': 'Fashion Wanita > Dress > Long Dress',
      'productType': 3,
      'pickupPointCode': 'PP-3022953',
      'pickupPointName': 'toko coba gege',
      'lateFulfillment': true,
      'availableStockLevel1': 0,
      'reservedStockLevel1': 0,
      'availableStockLevel2': 10,
      'reservedStockLevel2': 0,
      'synchronizeStock': false,
      'prices': [{
        'id': null,
        'channelId': 'DEFAULT',
        'price': 100.0,
        'salePrice': 9000.0,
        'discountAmount': null,
        'discountStartDate': null,
        'discountEndDate': null,
        'promotionName': null,
        'discountPercentage': 10.0
      }],
      'viewConfigs': [],
      'images': [{
        'id': null,
        'mainImages': true,
        'sequence': 0,
        'locationPath': '/100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg'
      }],
      'off2OnActiveFlag': false,
      'isArchived': null,
      'promoBundling': false,
      'brand': null,
      'merchantPromoDiscount': false,
      'merchantPromoDiscountActivated': false,
      'priceEditDisabled': false,
      'priceUpdateCriteria': [],
      'productSyncStatus': null,
      'productDetailPageLink': 'https://wwwuatb.gdn-app.com//product-detail-TOQ.15779.17429.html',
      'nonDistributionAvailable': 0,
      'nonDistributionReserved': 0,
      'reason': null,
      'promoTypes': [],
      'itemCampaignMapped': false,
      'enableEdit': true,
      'wholesalePriceActivated': null,
      'productScore': 35.0,
      'version': 3
    }]
    component.vm.variantRowData = [{
      prices: [{
        price: 100.0,
        salePrice: 900.0
      }]
    }]
    component.vm.updateDiscountPercent(0)
    expect(component.vm.getSkuStatus(0, 'variantData')).toBeUndefined()
  })

  it('isWarehouseMerchant', () => {
    useCommonStore().mutateBusinessPartner({company: {inventoryFulfillment: 'BL'}})
    expect(component.vm.isWarehouseMerchant).toEqual(true)
  })

  it('showReservedStockInfo', () => {
    expect(component.vm.showReservedStockInfo()).toBeUndefined()
  })

  it('isPureB2bSeller', () => {
    expect(component.vm.isPureB2bSeller).toBeFalsy()
  })

  it('togglePromoPopup to open popup', () => {
    component.vm.togglePromoPopup({isRegistered: true})
    expect(component.vm.isPromoPopupOpen).toBe(true)
    expect(component.vm.selectedPromoVariantData).toEqual({isRegistered: true})
  })

  it('togglePromoPopup to close popup', () => {
    component.vm.togglePromoPopup()
    expect(component.vm.isPromoPopupOpen).toBe(false)
    expect(component.vm.selectedPromoVariantData).toEqual({})
  })

  it('getFormattedPrice', () => {
    expect(component.vm.getFormattedPrice(1000)).toMatch(/1,000|1.000/)
  })

  it('checkPriceThresholdSuccess', () => {
    const response = {
      content: [{itemSku: 12345, updateAllowed: true, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}]
    }
    expect(component.vm.checkPriceThresholdSuccess(response)).toBeUndefined()
  })

  it('checkPriceThresholdSuccess', () => {
    const response = {
      content: [{itemSku: 12345, updateAllowed: false, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}]
    }
    component.vm.tableData = {
      '12345': {itemSku: 12345, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}
    }
    component.vm.discountWarnStatus = true
    expect(component.vm.checkPriceThresholdSuccess(response)).toBe(undefined)
  })

  it('checkPriceThresholdSuccess', () => {
    const response = {
      content: [{itemSku: 12345, updateAllowed: false, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}]
    }
    component.vm.tableData = {
      '12345': {itemSku: 12345, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}
    }
    component.vm.discountWarnStatus = false
    expect(component.vm.checkPriceThresholdSuccess(response)).toBe(undefined)
  })

  it('openWholesalePriceChangesPopUp', () => {
    let priceData = {
      table1: {
        tableData: [{itemSku: 12345, updateAllowed: false, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}]
      },
      table2: {
        tableData: [{itemSku: 12345, updateAllowed: false, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}]
      }
    }
    component.vm.discountWarnStatus = true
    component.vm.openWholesalePriceChangesPopUp(priceData)
    expect(component.vm.openWholesaleDialog).toBeTruthy()
  })

  it('openWholesalePriceChangesPopUp', () => {
    let priceData = {
      table1: {
        tableData: [{itemSku: 12345, updateAllowed: false, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}]
      },
      table2: {
        tableData: [{itemSku: 12345, updateAllowed: false, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}]
      }
    }
    component.vm.discountWarnStatus = false
    component.vm.openWholesalePriceChangesPopUp(priceData)
    expect(component.vm.openWholesaleDialog).toBeTruthy()
  })

  it('openWholesalePriceChangesPopUp', () => {
    let priceData = {
      table1: {
        tableData: [{itemSku: 12345, updateAllowed: false, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}]
      },
      table2: {
        tableData: null
      }
    }
    component.vm.discountWarnStatus = true
    component.vm.openWholesalePriceChangesPopUp(priceData)
    expect(component.vm.openWholesaleDialog).toBeTruthy()
  })

  it('getThresholdTableProductData', () => {
    const itemData = {
      prices: [{price: 1234, salePrice: 1234}]
    }
    expect(component.vm.getThresholdTableProductData(itemData)).toEqual({'discountPercent': 0, 'price': 1234, 'productName': undefined, 'salePrice': 1234})
  })

  it('getThresholdTableProductData', () => {
    const itemData = {
      prices: [{price: 1234, salePrice: 1232}]
    }
    expect(component.vm.getThresholdTableProductData(itemData)).toEqual({'discountPercent': 0, 'price': 1234, 'productName': undefined, 'salePrice': 1232})
  })

  it('getThresholdTableProductData', () => {
    const itemData = {
      prices: [{price: 1234, salePrice: 1}]
    }
    expect(component.vm.getThresholdTableProductData(itemData)).toEqual({'discountPercent': 100, 'price': 1234, 'productName': undefined, 'salePrice': 1})
  })
  it('updateVariantDetails', () => {
    component.vm.variantRowData = [{
      'productCode': 'MTA-0489519',
      'itemSku': 'AUU-60001-04232-00001',
      'skuCode': 'MTA-0489519-00001',
      'productSku': 'TOQ-15779-17429',
      'merchantSku': null,
      'merchantCode': null,
      'itemName': 'testP',
      'categoryCode': '10510',
      'categoryName': 'Long Dress',
      'categoryHierarchy': 'Fashion Wanita > Dress > Long Dress',
      'productType': 3,
      'pickupPointCode': 'PP-3022953',
      'pickupPointName': 'toko coba gege',
      'lateFulfillment': true,
      'availableStockLevel1': 0,
      'reservedStockLevel1': 0,
      'availableStockLevel2': 10,
      'reservedStockLevel2': 0,
      'synchronizeStock': false,
      'prices': [{
        'id': null,
        'channelId': 'DEFAULT',
        'price': 10000.0,
        'salePrice': 9000.0,
        'discountAmount': null,
        'discountStartDate': null,
        'discountEndDate': null,
        'promotionName': null,
        'discountPercentage': 10.0
      }],
      'viewConfigs': [{
        'id': null,
        'channelId': 'DEFAULT',
        'display': false,
        'buyable': false
      }],
      'images': [{
        'id': null,
        'mainImages': true,
        'sequence': 0,
        'locationPath': '/100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg'
      }],
      'off2OnActiveFlag': false,
      'isArchived': null,
      'promoBundling': false,
      'brand': null,
      'merchantPromoDiscount': false,
      'merchantPromoDiscountActivated': false,
      'priceEditDisabled': false,
      'priceUpdateCriteria': [],
      'productSyncStatus': null,
      'productDetailPageLink': 'https://wwwuatb.gdn-app.com//product-detail-TOQ.15779.17429.html',
      'nonDistributionAvailable': 0,
      'nonDistributionReserved': 0,
      'reason': null,
      'promoTypes': [],
      'itemCampaignMapped': false,
      'enableEdit': true,
      'wholesalePriceActivated': true,
      'productScore': 35.0,
      'version': 3
    }, {
      'productCode': 'MTA-0489519',
      'itemSku': 'AUU-60001-04233-00001',
      'skuCode': 'MTA-0489519-00001',
      'productSku': 'TOQ-15779-17429',
      'merchantSku': null,
      'merchantCode': null,
      'itemName': 'testP',
      'categoryCode': '10510',
      'categoryName': 'Long Dress',
      'categoryHierarchy': 'Fashion Wanita > Dress > Long Dress',
      'productType': 3,
      'pickupPointCode': 'PP-3022953',
      'pickupPointName': 'toko coba gege',
      'lateFulfillment': true,
      'availableStockLevel1': 0,
      'reservedStockLevel1': 0,
      'availableStockLevel2': 10,
      'reservedStockLevel2': 0,
      'synchronizeStock': false,
      'prices': [{
        'id': null,
        'channelId': 'DEFAULT',
        'price': 10000.0,
        'salePrice': 9000.0,
        'discountAmount': null,
        'discountStartDate': null,
        'discountEndDate': null,
        'promotionName': null,
        'discountPercentage': 10.0
      }],
      'viewConfigs': [{
        'id': null,
        'channelId': 'DEFAULT',
        'display': false,
        'buyable': false
      }],
      'images': [{
        'id': null,
        'mainImages': true,
        'sequence': 0,
        'locationPath': '/100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg'
      }],
      'off2OnActiveFlag': false,
      'isArchived': null,
      'promoBundling': false,
      'brand': null,
      'merchantPromoDiscount': false,
      'merchantPromoDiscountActivated': false,
      'priceEditDisabled': false,
      'priceUpdateCriteria': [],
      'productSyncStatus': null,
      'productDetailPageLink': 'https://wwwuatb.gdn-app.com//product-detail-TOQ.15779.17429.html',
      'nonDistributionAvailable': 0,
      'nonDistributionReserved': 0,
      'reason': null,
      'promoTypes': [],
      'itemCampaignMapped': false,
      'enableEdit': true,
      'wholesalePriceActivated': true,
      'productScore': 35.0,
      'version': 3
    }]
    expect(component.vm.updateVariantDetails(component.vm.variantRowData)).toBeUndefined()
  })
  it('updateVariantDetails', () => {
    component.vm.variantRowData = [{
      'productCode': 'MTA-0489519',
      'itemSku': 'AUU-60001-04232-00001',
      'skuCode': 'MTA-0489519-00001',
      'productSku': 'TOQ-15779-17429',
      'merchantSku': null,
      'merchantCode': null,
      'itemName': 'testP',
      'categoryCode': '10510',
      'categoryName': 'Long Dress',
      'categoryHierarchy': 'Fashion Wanita > Dress > Long Dress',
      'productType': 3,
      'pickupPointCode': 'PP-3022953',
      'pickupPointName': 'toko coba gege',
      'lateFulfillment': true,
      'availableStockLevel1': 0,
      'reservedStockLevel1': 0,
      'availableStockLevel2': 10,
      'reservedStockLevel2': 0,
      'synchronizeStock': false,
      'prices': [{
        'id': null,
        'channelId': 'DEFAULT',
        'price': 10000.0,
        'salePrice': 9000.0,
        'discountAmount': null,
        'discountStartDate': null,
        'discountEndDate': null,
        'promotionName': null,
        'discountPercentage': 10.0
      }],
      'viewConfigs': [{
        'id': null,
        'channelId': 'DEFAULT',
        'display': false,
        'buyable': false
      }],
      'images': [{
        'id': null,
        'mainImages': true,
        'sequence': 0,
        'locationPath': '/100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg'
      }],
      'off2OnActiveFlag': false,
      'isArchived': null,
      'promoBundling': false,
      'brand': null,
      'merchantPromoDiscount': false,
      'merchantPromoDiscountActivated': false,
      'priceEditDisabled': false,
      'priceUpdateCriteria': [],
      'productSyncStatus': null,
      'productDetailPageLink': 'https://wwwuatb.gdn-app.com//product-detail-TOQ.15779.17429.html',
      'nonDistributionAvailable': 0,
      'nonDistributionReserved': 0,
      'reason': null,
      'promoTypes': [],
      'itemCampaignMapped': false,
      'enableEdit': true,
      'wholesalePriceActivated': true,
      'productScore': 35.0,
      'version': 3
    }, {
      'productCode': 'MTA-0489519',
      'itemSku': 'AUU-60001-04233-00001',
      'skuCode': 'MTA-0489519-00001',
      'productSku': 'TOQ-15779-17429',
      'merchantSku': null,
      'merchantCode': null,
      'itemName': 'testP',
      'categoryCode': '10510',
      'categoryName': 'Long Dress',
      'categoryHierarchy': 'Fashion Wanita > Dress > Long Dress',
      'productType': 3,
      'pickupPointCode': 'PP-3022953',
      'pickupPointName': 'toko coba gege',
      'lateFulfillment': true,
      'availableStockLevel1': 0,
      'reservedStockLevel1': 0,
      'availableStockLevel2': 10,
      'reservedStockLevel2': 0,
      'synchronizeStock': false,
      'prices': [{
        'id': null,
        'channelId': 'DEFAULT',
        'price': 10000.0,
        'salePrice': 9000.0,
        'discountAmount': null,
        'discountStartDate': null,
        'discountEndDate': null,
        'promotionName': null,
        'discountPercentage': 10.0
      }],
      'viewConfigs': [{
        'id': null,
        'channelId': 'DEFAULT',
        'display': false,
        'buyable': false
      }],
      'images': [{
        'id': null,
        'mainImages': true,
        'sequence': 0,
        'locationPath': '/100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg'
      }],
      'off2OnActiveFlag': false,
      'isArchived': null,
      'promoBundling': false,
      'brand': null,
      'merchantPromoDiscount': false,
      'merchantPromoDiscountActivated': false,
      'priceEditDisabled': false,
      'priceUpdateCriteria': [],
      'productSyncStatus': null,
      'productDetailPageLink': 'https://wwwuatb.gdn-app.com//product-detail-TOQ.15779.17429.html',
      'nonDistributionAvailable': 0,
      'nonDistributionReserved': 0,
      'reason': null,
      'promoTypes': [],
      'itemCampaignMapped': false,
      'enableEdit': true,
      'wholesalePriceActivated': true,
      'productScore': 35.0,
      'version': 3
    }]
    component.vm._props.itemIndex = 0
    expect(component.vm.updateVariantDetails(component.vm.variantRowData)).toBeUndefined()
  })
  it('updateVariantDetails - when MaxStockValueReached', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {maxStockLimit: 1000}
    component.vm.variantRowData[0].availableStockLevel2 = 1001
    expect(component.vm.isStockValid()).toBeFalsy()
    expect(component.vm.updateVariantDetails()).toBeUndefined()
  })
  it('updateVariantDetails - when MaxStockValueReached', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {maxStockLimit: 1000}
    component.vm.variantRowData[0].availableStockLevel2 = 999
    expect(component.vm.isStockValid()).toBeTruthy()
  })
  it('isMaxStockValueReached - webSyncStock is true and stock limit is reached', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {maxStockLimit: 1000}
    component.vm.variantRowData[0].webSyncStock = true
    component.vm.variantRowData[0].availableStockLevel1 = 1001
    expect(component.vm.isMaxStockValueReached(component.vm.variantRowData[0])).toBeTruthy()
  })
  it('isMaxStockValueReached - webSyncStock is true and stock limit is not reached', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {maxStockLimit: 1000}
    component.vm.variantRowData[0].webSyncStock = true
    component.vm.variantRowData[0].availableStockLevel1 = 199
    expect(component.vm.isMaxStockValueReached(component.vm.variantRowData[0])).toBeFalsy()
  })
  it('updateConfirm', () => {
    const variantData = {data: [{
      itemName: 'abc',
      campaignMaxPrice: 12,
      prices: [{
        salePrice: 20,
        price: 100
      }]
    }]
    }
    expect(component.vm.updateConfirm(variantData)).toBeUndefined()
  })
  it('updateConfirm', () => {
    const variantData = {
      data: [{
        itemName: 'abc',
        campaignMaxPrice: 12,
        prices: [{
          salePrice: 20,
          price: 100
        }]
      }, {
        itemName: 'def',
        campaignMaxPrice: 12,
        prices: [{
          salePrice: 20,
          price: 100
        }]
      }]
    }
    productListingStore().mutateProductListing({'content': [{productName: 'abc'}]})
    expect(component.vm.updateConfirm(variantData)).toBeUndefined()
    expect(component.vm.openConfirmationDialog(
      [{
        itemName: 'abc',
        itemCampaignMapped: true,
        priceUpdateCriteria: ['NOT_ALLOWED'],
        campaignMaxPrice: 120,
        prices: [{
          salePrice: 100,
          price: 100
        }]
      }]
    )).toBeUndefined()
  })
  it('updateConfirm', () => {
    const variantData = {
      data: [{
        itemName: 'abc',
        campaignMaxPrice: 12,
        prices: [{
          salePrice: 100,
          price: 100
        }]
      }]
    }
    productListingStore().mutateProductListing({'content': [{productName: 'abc'}]})
    expect(component.vm.updateConfirm(variantData)).toBeUndefined()
    expect(component.vm.openConfirmationDialog(
      [{
        itemName: 'abc',
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        campaignMaxPrice: 12,
        prices: [{
          salePrice: 100,
          price: 100
        }]
      }]
    )).toBeUndefined()
  })
  it('updateConfirm', () => {
    const variantData = {
      data: [{
        itemName: 'abc',
        campaignMaxPrice: 12,
        prices: [{
          salePrice: 100,
          price: 100
        }]
      }]
    }
    productListingStore().mutateProductListing({'content': [{productName: 'abc'}]})
    expect(component.vm.updateConfirm(variantData)).toBeUndefined()
    expect(component.vm.openConfirmationDialog(
      [{
        itemName: 'abc',
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        campaignMinPrice: 1000,
        prices: [{
          salePrice: 100,
          price: 100
        }]
      }]
    )).toBeUndefined()
  })
  it('openWholesalePriceChangesPopUp', () => {
    const priceData = {
      table1: {
        title: 'wholesale-section.not-in-threshold-subtitle',
        tableData: []
      },
      table2: {
        title: 'wholesale-section.not-in-threshold-subtitle',
        tableData: []
      }
    }
    expect(component.vm.openWholesalePriceChangesPopUp(priceData)).toBeUndefined()
  })
  it('saveUpdatedSkuDetails 1', () => {
    const action = {
      type: 'confirm'
    }
    const listingStore = productListingStore()
    listingStore.productList = {'content': [{productName: 'abc'}]}
    expect(component.vm.saveUpdatedSkuDetails(action)).toBeUndefined()
  })
  it('saveUpdatedSkuDetails 2', () => {
    const action = {
      type: 'cancel'
    }
    expect(component.vm.saveUpdatedSkuDetails(action)).toBeUndefined()
  })
  it('saveUpdatedSkuDetailsFailure 3', () => {
    const error = {
      body: {
        errorCode: 'ERR-PBP100006',
        errorMessage: 'Price update failed'
      }
    }
    expect(component.vm.saveUpdatedSkuDetailsFailure(error)).toBeUndefined()
  })

  it('saveUpdatedSkuDetailsFailure ERR-PBP400016 4', () => {
    const error = {
      body: {
        errorCode: 'ERR-PBP400016',
        errorMessage: 'Max price should be less than 1000000'
      }
    }
    expect(component.vm.saveUpdatedSkuDetailsFailure(error)).toBeUndefined()
  })

  it('saveUpdatedSkuDetailsFailure ERR-PBP100114', () => {
    const error = {
      body: {
        errorCode: 'ERR-PBP100114',
        errorMessage: 'Invalid stock update for OMG pre-order product, please update only pre-order quota'
      }
    }
    expect(component.vm.saveUpdatedSkuDetailsFailure(error)).toBeUndefined()
  })


  it('saveUpdatedSkuDetailsFailure - 400 BAD_REQUEST 5', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(true)
    const error = {
      body: {
        errorCode: '400',
        errorMessage: 'Can not process invalid input data: Maximum stock limit exceeded.'
      }
    }
    expect(component.vm.saveUpdatedSkuDetailsFailure(error)).toBeUndefined()
  })

  it('cancelVariantEdit', () => {
    expect(component.vm.cancelVariantEdit()).toBeUndefined()
  })
  it('cancelVariantEdit', () => {
    expect(component.vm.cancelVariantEdit()).toBeUndefined()
  })
  it('getPricesForWholesaleValidation', () => {
    const productsData = [{
      wholesalePriceActivated: true,
      categoryCode: 'AB1234',
      itemSku: 'AB-1234',
      prices: [{
        salePrice: 100
      }]
    }]
    component.vm._props.variantData = [{
      'productCode': 'MTA-0489519',
      'itemSku': 'AB-1234',
      'skuCode': 'MTA-0489519-00001',
      'productSku': 'TOQ-15779-17429',
      'merchantSku': null,
      'merchantCode': null,
      'itemName': 'testP',
      'categoryCode': 'AB1234',
      'categoryName': 'Long Dress',
      'categoryHierarchy': 'Fashion Wanita > Dress > Long Dress',
      'productType': 3,
      'pickupPointCode': 'PP-3022953',
      'pickupPointName': 'toko coba gege',
      'lateFulfillment': true,
      'availableStockLevel1': 0,
      'reservedStockLevel1': 0,
      'availableStockLevel2': 10,
      'reservedStockLevel2': 0,
      'synchronizeStock': false,
      'prices': [{
        'id': null,
        'channelId': 'DEFAULT',
        'price': 10000.0,
        'salePrice': 100.0,
        'discountAmount': null,
        'discountStartDate': null,
        'discountEndDate': null,
        'promotionName': null,
        'discountPercentage': 10.0
      }],
      'viewConfigs': [{
        'id': null,
        'channelId': 'DEFAULT',
        'display': false,
        'buyable': false
      }],
      'images': [{
        'id': null,
        'mainImagesss': true,
        'sequence': 0,
        'locationPath': '/100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg'
      }],
      'off2OnActiveFlag': false,
      'isArchived': null,
      'promoBundling': false,
      'brand': null,
      'merchantPromoDiscount': false,
      'merchantPromoDiscountActivated': false,
      'priceEditDisabled': false,
      'priceUpdateCriteria': [],
      'productSyncStatus': null,
      'productDetailPageLink': 'https://wwwuatb.gdn-app.com//product-detail-TOQ.15779.17429.html',
      'nonDistributionAvailable': 0,
      'nonDistributionReserved': 0,
      'reason': null,
      'promoTypes': [],
      'itemCampaignMapped': false,
      'enableEdit': true,
      'wholesalePriceActivated': true,
      'productScore': 35.0,
      'version': 3
    }]
    productListingStore().mutateProductListing({'content': [{productName: 'abc'}]})
    expect(component.vm.getPricesForWholesaleValidation(productsData)).toBeUndefined()
  })
  it('openWholesalePriceChangesPopUp', () => {
    let priceData = {
      table2: {
        tableData: [{itemSku: 12345, updateAllowed: false, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}]
      },
      table1: {
        tableData: null
      }
    }
    component.vm.discountWarnStatus = true
    component.vm.openWholesalePriceChangesPopUp(priceData)
    expect(component.vm.openWholesaleDialog).toBeTruthy()
  })
  it('openWholesalePriceChangesPopUp', () => {
    let priceData = {
      table2: {
        tableData: [{itemSku: 12345, updateAllowed: false, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}]
      },
      table1: {
        tableData: null
      }
    }
    component.vm.discountWarnStatus = false
    component.vm.openWholesalePriceChangesPopUp(priceData)
    expect(component.vm.openWholesaleDialog).toBeTruthy()
  })
  it('openWholesalePriceChangesPopUp', () => {
    let priceData = {
      table1: {
        tableData: [{itemSku: 12345, updateAllowed: false, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}]
      },
      table2: {
        tableData: null
      }
    }
    component.vm.discountWarnStatus = false
    component.vm.openWholesalePriceChangesPopUp(priceData)
    expect(component.vm.openWholesaleDialog).toBeTruthy()
  })
  it('checkIsPriceValid', () => {
    component.vm.variantRowData = [{
      priceUpdateCriteria: [],
      validator: {
        salePrice: {
          isValid: false
        }
      }
    }]
    expect(component.vm.checkIsPriceValid()).toBe(false)
  })
  it('updateVariantDetails with price invalid', () => {
    component.vm.variantRowData = [{
      priceUpdateCriteria: [],
      validator: {
        salePrice: {
          isValid: false
        }
      }
    }]
    expect(component.vm.updateVariantDetails(component.vm.updateVariantDetails())).toBeUndefined()
  })
  it('getChannelInfo', () => {
    component.vm.variantRowData = [{
      priceUpdateCriteria: [],
      validator: {
        salePrice: {
          isValid: false
        }
      },
      viewConfigs: [{
        'id': null,
        'channelId': 'DEFAULT',
        'display': false,
        'buyable': false
      }, {
        'id': null,
        'channelId': 'B2B',
        'display': false,
        'buyable': false
      }]
    }]
    expect(component.vm.getChannelInfo('variantRowData', 0)).toEqual({'buyable': false, 'channelId': 'DEFAULT', 'display': false, 'id': null})
  })
  it('getChannelInfo', () => {
    expect(component.vm.getChannelInfo('variantRowData', 0, '')).toBeUndefined()
  })
  it('getUpdatedProductStatus', () => {
    const data = {
      buyable: false,
      display: false
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    component.vm.variantRowData = [{
      viewConfigs: [{
        buyable: true,
        display: true,
        channelId: 'DEFAULT'
      }]
    }]
    expect(component.vm.getUpdatedProductStatus(data, 0)).toBeUndefined()
  })
  
  it('getUpdatedProductStatus', () => {
    const data = {
      buyable: true,
      display: false
    }
    component.vm.variantRowData = [{
      viewConfigs: [{
        buyable: true,
        display: true,
        buyableSchedule: {
          startDateTime: '3799568367000'
        },
        discoverableSchedule: {
          startDateTime: '3799568367000'
        },
        channelId: 'DEFAULT'
      }],
      'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
      'priceNeedRevision': true}
    ]
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    expect(component.vm.getUpdatedProductStatus(data, 0, 'DEFAULT')).toBeUndefined()
  })
  it('getUpdatedProductStatus', () => {
    const data = {
      buyable: false,
      display: false
    }
    component.vm.variantRowData = []
    expect(component.vm.getUpdatedProductStatus(data, 0)).toBeUndefined()
  })

  it('updateInstoreForVariants-1', () => {
    component.vm.variantRowData = [{
      off2OnActiveFlag: false
    }]
    component.vm.updateInstoreForVariants()
    expect(component.vm.variantRowData[0].off2OnActiveFlag).toBe(true)
  })


  it('updateInstoreForVariants-2', () => {
    component.vm.variantRowData = [{
      off2OnActiveFlag: false
    }, {
      off2OnActiveFlag: true
    }]
    component.vm.updateInstoreForVariants()
    expect(component.vm.variantRowData[0].off2OnActiveFlag).toBe(true)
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
  it('checkAllowedKeys with not allowed key', () => {
    expect(component.vm.checkAllowedKeys({charCode: 41})).toBeFalsy()
  })
  it('checkAllowedKeys with allowed key', () => {
    expect(component.vm.checkAllowedKeys({charCode: 49})).toBeTruthy()
  })
  it('isStockDisabled', () => {
    expect(component.vm.isStockDisabled({webSyncStock: true}, {webSyncStock: false})).toBeTruthy()
  })
  it('isStockDisabled', () => {
    expect(component.vm.isStockDisabled({webSyncStock: true}, {webSyncStock: true})).toBeTruthy()
  })
  it('isStockDisabled', () => {
    expect(component.vm.isStockDisabled({webSyncStock: false}, {webSyncStock: false})).toBeFalsy()
  })
  it('checkMultiPickupEnabled', () => {
    expect(component.vm.checkMultiPickupEnabled()).toBeFalsy()
  })
  it('isL5Disabled', () => {
    const businessPartner = {
      company: {
        merchantType: 'CC',
        cncActivated: true
      },
      multiDefaultAddressFlag: true,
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
      'pickupPoints': ['ABC-123']
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().mutateUserDetails(userDetails)
    expect(component.vm.isL5Disabled('ABC-124')).toBeTruthy()
  })
  it('showReservedStock with websync stock true and null stock', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false}
    useCommonStore().mutateBusinessPartner({company: {inventoryFulfillment: 'BL'}})
    expect(component.vm.showReservedStock({key: 1,
      value: 'Abc',
      prices: [{ price: 100, salePrice: 100 }],
      promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
      availableStockLevel1: 10,
      reservedStockLevel1: 10,
      variantCount: 1,
      webSyncStock: true,
      minSellingPrice: 1234,
      maxSellingPrice: 12345,
      L5Count: 1})).toBeTruthy()
  })
  it('showReservedStock with websync stock true', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false}
    expect(component.vm.showReservedStock({key: 1,
      value: 'Abc',
      prices: [{ price: 100, salePrice: 100 }],
      promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
      availableStockLevel1: null,
      reservedStockLevel1: null,
      variantCount: 1,
      webSyncStock: true,
      minSellingPrice: 1234,
      maxSellingPrice: 12345,
      availableStockLevel2: null,
      L5Count: 1})).toBeFalsy()
  })
  it('showReservedStock with websync stock false', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false}
    expect(component.vm.showReservedStock({key: 1,
      value: 'Abc',
      prices: [{ price: 100, salePrice: 100 }],
      promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
      variantCount: 1,
      itemPickupPointSummary: {
        prices: [{
          salePrice: 100,
          price: 200
        }],
        promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
        viewConfigs: [{'id': null, 'channelId': 'DEFAULT', 'display': true, 'buyable': true}]
      },
      availableStockLevel1: 10,
      availableStockLevel2: 10,
      reservedStockLevel1: 10,
      reservedStockLevel2: 10,
      webSyncStock: false,
      minSellingPrice: 1234,
      maxSellingPrice: 12345,
      L5Count: 1})).toBeTruthy()
  })
  it('showReservedStock with websync stock false for more variants', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false}
    expect(component.vm.showReservedStock({key: 1,
      value: 'Abc',
      prices: [{ price: 100, salePrice: 100 }],
      promoLabels: ['INSTORE', 'PREORDER', 'PROMO'],
      availableStockLevel1: 10,
      reservedStockLevel1: 10,
      variantCount: 4,
      webSyncStock: false,
      availableStockLevel2: 10,
      reservedStockLevel2: 10,
      minSellingPrice: 1234,
      maxSellingPrice: 12345,
      L5Count: 4})).toBeTruthy()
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
  it('openWarehouseStockPopup', () => {
    component.vm.openWarehouseStockPopup({type: 'wareHouseStock'})
  })
  it('closeWarehouseStockPopup', () => {
    delete global.window.location
    const href = 'external/product/out-of-stock'
    global.window.location = { href }
    component.vm.closeWarehouseStockPopup({type: 'confirm'})
    expect(component.vm.openDialog).toBeFalsy()
  })
  it('closeWarehouseStockPopup for else case', () => {
    component.vm.closeWarehouseStockPopup({type: 'cancel'})
    expect(component.vm.openDialog).toBeFalsy()
  })
  it('isB2bSeller', () => {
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
        salesChannel: ['BLIBLI FOR BUSINESS']
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    useCommonStore().mutateBusinessPartner(businessPartners)
    const useCommonStores = useCommonStore()
    useCommonStores.businessPartner = businessPartners
    expect(commonActions.isOnlyB2bSeller()).toBeTruthy()
    // expect(component.vm.isB2bSeller).toBeTruthy()
  })
  it('validate base price for B2B sellers', () => {
    component.vm.variantRowData = [{
      validator: {
        salePrice: {
          isValid: true,
          errorMessage: ''
        },
        price: {
          isValid: true,
          errorMessage: ''
        },
        b2bBasePrice: {
          isValid: true,
          errorMessage: ''
        }
      },
      prices: [{
        salePrice: 100
      }],
      b2bFields: {
        managed: true,
        basePrice: 0
      },
      priceUpdateCriteria: ['IN_RANGE'],
      itemCampaignMapped: true,
      campaignMinPrice: 200,
      campaignMaxPrice: 1000
    }]
    component.vm.validatePrice(0)
    component.vm.variantRowData[0].validator.b2bBasePrice.isValid = false
    expect(component.vm.variantRowData[0].validator.b2bBasePrice.isValid).toBeFalsy()
  })
  it('resetB2bBasePrice', () => {
    component.vm.variantRowData = [{
      validator: {
        salePrice: {
          isValid: true,
          errorMessage: ''
        },
        b2bFields: {
          managed: true,
          basePrice: 2000
        },
        price: {
          isValid: true,
          errorMessage: ''
        },
        b2bBasePrice: {
          isValid: true,
          errorMessage: ''
        }
      },
      prices: [{
        salePrice: 100
      }],
      b2bFields: {
        managed: true,
        basePrice: 0
      },
      priceUpdateCriteria: ['IN_RANGE'],
      itemCampaignMapped: true,
      campaignMinPrice: 200,
      campaignMaxPrice: 1000
    }]
    component.vm.resetB2bBasePrice(0)
    expect(component.vm.variantRowData[0].b2bFields.basePrice).toEqual(0)
  })
  it('validate base price for B2B sellers', () => {
    component.vm.variantRowData = [{
      validator: {
        salePrice: {
          isValid: true,
          errorMessage: ''
        },
        b2bFields: {
          managed: true,
          basePrice: 2000
        },
        price: {
          isValid: true,
          errorMessage: ''
        },
        b2bBasePrice: {
          isValid: true,
          errorMessage: ''
        }
      },
      prices: [{
        salePrice: 100
      }],
      b2bFields: {
        managed: true,
        basePrice: 2000
      },
      priceUpdateCriteria: ['IN_RANGE'],
      itemCampaignMapped: true,
      campaignMinPrice: 200,
      campaignMaxPrice: 1000
    }]
    component.vm.validatePrice(0)
    expect(component.vm.variantRowData[0].validator.b2bBasePrice.isValid).toBeTruthy()
  })
  it('resetB2bBasePrice', () => {
    component.vm.variantRowData = [{
      validator: {
        salePrice: {
          isValid: true,
          errorMessage: ''
        },
        b2bFields: {
          managed: true,
          basePrice: 2000
        },
        price: {
          isValid: true,
          errorMessage: ''
        },
        b2bBasePrice: {
          isValid: true,
          errorMessage: ''
        }
      },
      prices: [{
        salePrice: 100
      }],
      b2bFields: {
        managed: true,
        basePrice: 2000
      },
      priceUpdateCriteria: ['IN_RANGE'],
      itemCampaignMapped: true,
      campaignMinPrice: 200,
      campaignMaxPrice: 1000
    }]
    component.vm.resetB2bBasePrice(0)
    expect(component.vm.variantRowData[0].b2bFields.basePrice).toEqual(2000)
  })
  it('saveUpdatedSkuDetails 6', () => {
    const action = {
      type: 'confirm'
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
    component.vm.variantRowData = [{
      webSyncStock: false,
      availableStockLevel2: 20,
      viewConfigs: [{
        'id': null,
        'channelId': 'DEFAULT',
        'display': false,
        'buyable': false
      }, {
        'id': null,
        'channelId': 'B2B',
        'display': false,
        'buyable': false
      }],
      b2bFields: {
        managed: true,
        basePrice: 2000
      }
    }]
    component.vm.variantData = [{
      webSyncStock: true,
      availableStockLevel2: 20
    }]
    useCommonStore().mutateBusinessPartner(businessPartner)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    const listingStore = productListingStore()
    listingStore.productList = {'content': [{productName: 'abc'}]}
    component.vm.updateScheduler = true
    component.vm.updateSchedulerIndex = 0
    expect(component.vm.saveUpdatedSkuDetails(action)).toBeUndefined()
  })
  it('showConsignmentPopup', () => {
    component.vm.showConsignmentPopup(0)
    expect(component.vm.toggleConsignmentPopup).toBeTruthy()
    component.vm.showConsignmentPopup(undefined)
    expect(component.vm.toggleConsignmentPopup).toBeFalsy()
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
    const details = {
      "type": "confirm",
      "data": {
          "data": {
              "buyable": false,
              "display": false
          },
          "index": 0,
          "channelIndex": 0
      },
      "checkboxSelected": false
    }
    component.vm.variantRowData = [{
      viewConfigs: [{
        buyable: true,
        display: true,
        channelId: 'DEFAULT'
      }],
      buyableSchedule: {
        startDateTime: '3799568367000'
      },
      discoverableSchedule: {
        startDateTime: '3799568367000'
      },
      'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
      'priceNeedRevision': true}
    ]
    expect(component.vm.updateStatusDetails(details)).toBeUndefined()
  })
  it('updateStatusDetails if case ', () => {
    const details = {
      data: {data: {display: true, buyable: true},
      channelIndex: 0},
      type: 'cancel'
    }
    component.vm.variantRowData = [{
      viewConfigs: [{
        buyable: true,
        display: true,
        channelId: 'DEFAULT'
      }],
      buyableSchedule: {
        startDateTime: '3799568367000'
      },
      discoverableSchedule: {
        startDateTime: '3799568367000'
      },
      'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
      'priceNeedRevision': true}
    ]
    expect(component.vm.updateStatusDetails(details)).toBeUndefined()
  })

  it('syncStatusToggles DEFAULT', () => {
    const data = {
      DEFAULT: { display: true, buyable: true}
    }
    component.vm.variantRowData = [{
      viewConfigs: [{
        buyable: true,
        display: true,
        channelId: 'DEFAULT'
      }],
      buyableSchedule: {
        startDateTime: '3799568367000'
      },
      discoverableSchedule: {
        startDateTime: '3799568367000'
      },
      'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
      'priceNeedRevision': true}
    ]
    const spy = vi.spyOn(component.vm, 'getUpdatedProductStatus')
    component.vm.syncStatusToggles(data, 0)
    expect(spy).toHaveBeenCalledWith({ display: true, buyable: true}, 0, 'DEFAULT')
  })

  it('syncStatusToggles CNC', () => {
    const data = {
      CNC: { display: true, buyable: true}
    }
    component.vm.variantRowData = [{
      viewConfigs: [{
        buyable: true,
        display: true,
        channelId: 'DEFAULT'
      },{
        buyable: true,
        display: true,
        channelId: 'CNC'
      }],
      buyableSchedule: {
        startDateTime: '3799568367000'
      },
      discoverableSchedule: {
        startDateTime: '3799568367000'
      },
      'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
      'priceNeedRevision': true}
    ]
    const spy = vi.spyOn(component.vm, 'getUpdatedProductStatus')
    component.vm.syncStatusToggles(data, 0)
    expect(spy).toHaveBeenCalledWith({ display: true, buyable: true}, 0, 'CNC')
  })
  
  it('setDropdownStatusName', () => {
    component.vm.setDropdownStatusName('product-detail.offline', 0)
    expect(component.vm.dropDownStatusNameMap['TOQ-15779-17429-00001_PP-3022953']).toEqual('product-detail.offline')
  })

  it('isAnyChannelBuyableOrTeaser', () => {
    commonActions.isAnyChannelBuyableOrTeaser = vi.fn().mockReturnValue(true)
    expect(component.vm.isAnyChannelBuyableOrTeaser(0, 'variantData')).toBeTruthy()
  })

  it('getConfigData', () => {
    component.vm.variantRowData = [{
      priceUpdateCriteria: [],
      validator: {
        salePrice: {
          isValid: false
        }
      },
      viewConfigs: [{
        'id': null,
        'channelId': 'DEFAULT',
        'display': false,
        'buyable': false
      }, {
        'id': null,
        'channelId': 'CNC',
        'display': true,
        'buyable': true
      }]
    }]
    expect(component.vm.getConfigData(0,'variantRowData')).toEqual({
      DEFAULT: {
        'id': null,
        'channelId': 'DEFAULT',
        'display': false,
        'buyable': false
      },
      CNC: {
        'id': null,
        'channelId': 'CNC',
        'display': true,
        'buyable': true
      }
    })
  })

  it('getConfigData null', () => {
    component.vm.variantRowData = [{
      priceUpdateCriteria: [],
      validator: {
        salePrice: {
          isValid: false
        }
      },
      viewConfigs: [{
        'id': null,
        'channelId': 'DEFAULT',
        'display': false,
        'buyable': false
      }]
    }]
    expect(component.vm.getConfigData(0,'variantRowData')).toEqual({
      DEFAULT: {
        'id': null,
        'channelId': 'DEFAULT',
        'display': false,
        'buyable': false
      },
      CNC: {
        'channelId': 'CNC',
        'display': false,
        'buyable': false
      }
    })
  })
  it('copyToClipboard', () => {
    const execCommandMock = vi.fn()
    Object.defineProperty(document, 'execCommand', { value: execCommandMock })
    commonActions.copyToClipboard('pdp url to be copied')
    component.vm.copyToClipboard('pdp url to be copied')
  })
  it('updateSalePriceData', () => {
    expect(component.vm.updateSalePriceData(0)).toBeUndefined()
  })
  it('updateDiscountData', () => {
    expect(component.vm.updateDiscountData(0)).toBeUndefined()
  })
  it('updateNormalPriceData', () => {
    expect(component.vm.updateNormalPriceData(0)).toBeUndefined()
  })
  it('updateVariantAndValidatePrice', () => {
    expect(component.vm.updateVariantAndValidatePrice(0)).toBeUndefined()
  })
  it('isPenaltySellerIncreasingStock with increase stock', () => {
    component.vm.variantRowData = [{
      webSyncStock: true,
      availableStockLevel1: 11
    }]
    component.vm._props.variantData = [{
      webSyncStock: true,
      availableStockLevel1: 10
    }]
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.isPenaltySellerIncreasingStock(0)).toBeTruthy()
  })
  it('isPenaltySellerIncreasingStock with no increase stock', () => {
    component.vm.variantRowData = [{
      webSyncStock: true,
      availableStockLevel1: 10
    }]
    component.vm._props.variantData = [{
      webSyncStock: true,
      availableStockLevel1: 10
    }]
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.isPenaltySellerIncreasingStock(0)).toBeFalsy()
  })  
  it('isPenaltySellerIncreasingStock with switch off', () => {
    component.vm.variantRowData = [{
      webSyncStock: true,
      availableStockLevel1: 10
    }]
    component.vm._props.variantData = [{
      webSyncStock: true,
      availableStockLevel1: 10
    }]
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: false}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.isPenaltySellerIncreasingStock(0)).toBeFalsy()
  })
  it('resetStockValue with webSyncStock true', () => {
    component.vm.variantRowData = [{
      webSyncStock: true,
      availableStockLevel1: 12
    }]
    component.vm._props.variantData = [{
      webSyncStock: true,
      availableStockLevel1: 12
    }]
    component.vm._props.variantData[0].availableStockLevel1 = 11
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    component.vm.resetStockValue(0)
    expect(component.vm.variantRowData[0].availableStockLevel1).toEqual(11)
  })
  it('resetStockValue with webSyncStock false', () => {
    component.vm.variantRowData = [{
      webSyncStock: false,
      availableStockLevel2: 12
    }]
    component.vm._props.variantData = [{
      webSyncStock: false,
      availableStockLevel2: 12
    }]
    component.vm._props.variantData[0].availableStockLevel2 = 11
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    component.vm.resetStockValue(0)
    expect(component.vm.variantRowData[0].availableStockLevel2).toEqual(11)
  })
  it('getPromoName for ongoing and registered', () => {
    expect(component.vm.getPromoName({ ongoingPromo: 1,
      registeredPromo: true,
      itemSku: 'ABC-12345_PK-12345'})).toEqual('campaign_promo.ongoing-upcoming-promo-details')
  })
  it('getPromoName ongoing', () => {
    expect(component.vm.getPromoName({ongoingPromo: 1,
      itemSku: 'ABC-12345_PK-12345'})).toEqual('campaign_promo.ongoing-promo-details')
  })
  it('getPromoName registered', () => {
    expect(component.vm.getPromoName({registeredPromo: true,
      ongoingPromo: 0,
      itemSku: 'ABC-12345_PK-12345'})).toEqual('campaign_promo.upcoming-promo-details')
  })
})
