import { vitest, expect } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import { createTestingPinia } from '@pinia/testing'
import AllActiveProduct from '@vue3/pages/product-listing/active-product-listing/js/all-active-product.js'
import ProductListingMock from '@vue3/api-mock/product-listing-mock.js'
import productListingUtils from '@vue3/utils/product-listing-utils'
import CommonService from '@vue3/utils/common-service'
import commonAction from '@vue3/utils/common-actions.js'
import { setActivePinia, createPinia } from 'pinia'

global.window.dataLayer = []

window.URL.createObjectURL = function () {}
const activeProductList = ProductListingMock['POST /backend/product-external/api/products-v2/filterProductSkus']
if (!window.crypto) {
  window.crypto = {};
}
// Mock getRandomValues using vi.spyOn or define it if it doesn't exist
if (!window.crypto.getRandomValues) {
  window.crypto.getRandomValues = vi.fn((arr) => {
    arr[0] = Math.floor(Math.random() * 16); // Provide a mock random value
  });
} else {
  vi.spyOn(window.crypto, 'getRandomValues').mockImplementation((arr) => {
    arr[0] = Math.floor(Math.random() * 16); // Provide a mock random value
  });
}
vi.mock('@vue3/api/product-listing-service', () => {
  return {
    default: {
      getActiveProductList: vi.fn((data, successCB, errorCB) => {
        successCB({
          data: {
            content: [{
              id: null,
              storeId: null,
              createdDate: 1579727522928,
              version: 2,
              availableStock: 0,
              itemPickupPointSummary: {
                availableStockLevel1: 0,
                availableStockLevel2: 0,
                webSyncStock: false
              }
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
      getActiveNameSuggestion: vi.fn((data, successCB, errorCB) => {
        successCB({
          body: {
            content: [{
              id: 123,
              value: 'abc'
            }]
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      archiveProducts: vi.fn(({data, params}, successCB, errorCB) => {
        successCB({
          data: {
            content: [{
              id: null,
              storeId: null,
              createdDate: 1579727522928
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
      updateProductTableData: vi.fn(({data}, successCB, errorCB) => {
        successCB({
          body: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      updateProductItem: vi.fn(({data, params}, successCB, errorCB) => {
        successCB({
          body: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      downloadSelectedProductsByProdSku: vi.fn(({data, params}, successCB, errorCB) => {
        successCB({
          body: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      downloadAllProducts: vi.fn(({data, params}, successCB, errorCB) => {
        successCB({
          body: {
            success: true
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
      }),
      getBulkPromoUpdate: vi.fn(({bulkProcessCode}, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            content: [{
              'itemSku': 'TOQ-15120-00148-00002',
              'itemName': 'iphone 7s black'
            }]
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getWholeSaleConfigForBulkUpload: vi.fn(({bulkProcessCode}, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            value: [{
              wholeSaleTurnOffCount: 5,
              wholeSaleUpdatedCount: 4,
              wholeSaleFailedCount: 5
            }]
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getProductVariantDetails: vi.fn((productSku, params, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            'content': [{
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
              'viewConfigs': [{
                'id': null,
                'channelId': 'DEFAULT',
                'display': false,
                'buyable': false
              }],
              'images': [{
                'id': null,
                'mainImage': true,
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
              'productSyncStatus': null,
              'productDetailPageLink': 'https://wwwuatb.gdn-app.com//product-detail-TOQ.15779.17429.html',
              'nonDistributionAvailable': 0,
              'nonDistributionReserved': 0,
              'reason': null,
              'promoTypes': [
    
              ],
              'itemCampaignMapped': false,
              'enableEdit': true,
              'wholesalePriceActivated': null,
              'productScore': 35.0,
              'version': 3
            }, {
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
              'viewConfigs': [{
                'id': null,
                'channelId': 'DEFAULT',
                'display': false,
                'buyable': false
              }],
              'images': [{
                'id': null,
                'mainImage': true,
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
              'productSyncStatus': null,
              'productDetailPageLink': 'https://wwwuatb.gdn-app.com//product-detail-TOQ.15779.17429.html',
              'nonDistributionAvailable': 0,
              'nonDistributionReserved': 0,
              'reason': null,
              'promoTypes': [
    
              ],
              'itemCampaignMapped': false,
              'enableEdit': true,
              'wholesalePriceActivated': null,
              'productScore': 35.0,
              'version': 3
            }],
            'metadata': {
              'page': 0,
              'size': 50,
              'totalItems': 2
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      saveUpdatedSkuDetails: vi.fn((requestBody, productSku, successCB, errorCB, callback) => {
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
      })
    }
  }
})

vi.mock('@vue3/api/product-detail-service', () => {
  return {
    default: {
      getProductItemPickupPoint: vi.fn((params, body, successCB, errorCB) => {
        successCB({body: {
          'success': true,
          'requestId': '1653383852467',
          'content': [
            {
              'productCode': 'MTA-0879013',
              'itemSku': 'TOS-16005-02595-00001',
              'skuCode': 'MTA-0879013-00001',
              'productSku': 'TOS-16005-02595',
              'merchantSku': '',
              'merchantCode': 'TOS-16005',
              'itemName': 'GNC prod 1',
              'productType': 2,
              'lateFulfillment': true,
              'categoryCode': 'KA-1000133',
              'categoryId': '740f43b6-da08-4833-9e05-baf1a5f2226b',
              'categoryName': 'Kaos Kaki Wudhu',
              'categoryHierarchy': 'Fashion Muslim > Aksesoris Muslim > Kaos Kaki Wudhu',
              'images': [
                {
                  'mainImage': true,
                  'sequence': 0,
                  'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full01.jpg',
                  'markForDelete': false,
                  'reviewType': null,
                  'activeLocation': false,
                  'commonImage': true
                },
                {
                  'mainImage': false,
                  'sequence': 1,
                  'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full02.jpg',
                  'markForDelete': false,
                  'reviewType': null,
                  'activeLocation': false,
                  'commonImage': false
                }
              ],
              'isArchived': false,
              'cogs': null,
              'cogsErrorCode': null,
              'productScore': 58.0,
              'upcCode': '',
              'itemNumber': null,
              'freeSample': false,
              'suspended': false,
              'rejected': false,
              'availableStockLevel1': 0,
              'reservedStockLevel1': 0,
              'availableStockLevel2': 10,
              'reservedStockLevel2': 0,
              'minimumStockLevel2': 0,
              'synchronizeStock': false,
              'prices': [
                {
                  'id': null,
                  'channelId': 'DEFAULT',
                  'price': 800.0,
                  'salePrice': 800.0,
                  'discountAmount': null,
                  'discountStartDate': null,
                  'discountEndDate': null,
                  'promotionName': null,
                  'discountPercentage': 0.0
                }
              ],
              'viewConfigs': [
                {
                  'id': null,
                  'channelId': 'DEFAULT',
                  'display': true,
                  'buyable': true
                }
              ],
              'off2OnActiveFlag': false,
              'promoBundling': true,
              'merchantPromoDiscount': false,
              'merchantPromoDiscountActivated': false,
              'priceEditDisabled': false,
              'priceEditDisabledReason': '',
              'itemCampaignMapped': false,
              'itemCampaignActivated': false,
              'campaignMaxPrice': 0.0,
              'campaignMinPrice': 0.0,
              'campaignCurrentPrice': null,
              'productSyncStatus': null,
              'nonDistributionAvailable': 0,
              'nonDistributionReserved': 0,
              'promoTypes': [
                'PROMO_BUNDLING'
              ],
              'enableEdit': true,
              'wholesalePriceActivated': null,
              'version': 0,
              'activePromoBundlings': [
    
              ],
              'productItemWholesalePrices': [
    
              ],
              'wholesalePromoActivated': false,
              'wholesalePriceConfigEnabled': false,
              'flashSaleActive': false,
              'cncActive': true,
              'pickUpPointCode': 'PE-12344',
              'pickUpPointName': 'name',
              buyableSchedule: {
                "startDateTime": 3799568367000,
                "endDateTime": 3799741167000
              },
              discoverableSchedule: {
                "startDateTime": undefined,
                "endDateTime": 3799741167000
              }
            },
            {
              'productCode': 'MTA-0879013',
              'itemSku': 'TOS-16005-02595-00001',
              'skuCode': 'MTA-0879013-00001',
              'productSku': 'TOS-16005-02595',
              'merchantSku': '',
              'merchantCode': 'TOS-16005',
              'itemName': 'GNC prod 1',
              'productType': 2,
              'lateFulfillment': true,
              'categoryCode': 'KA-1000133',
              'categoryId': '740f43b6-da08-4833-9e05-baf1a5f2226b',
              'categoryName': 'Kaos Kaki Wudhu',
              'categoryHierarchy': 'Fashion Muslim > Aksesoris Muslim > Kaos Kaki Wudhu',
              'images': [
                {
                  'mainImage': true,
                  'sequence': 0,
                  'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full01.jpg',
                  'markForDelete': false,
                  'reviewType': null,
                  'activeLocation': false,
                  'commonImage': true
                },
                {
                  'mainImage': false,
                  'sequence': 1,
                  'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full02.jpg',
                  'markForDelete': false,
                  'reviewType': null,
                  'activeLocation': false,
                  'commonImage': false
                }
              ],
              'isArchived': false,
              'cogs': null,
              'cogsErrorCode': null,
              'productScore': 58.0,
              'upcCode': '',
              'itemNumber': null,
              'freeSample': false,
              'suspended': false,
              'rejected': false,
              'availableStockLevel1': 0,
              'reservedStockLevel1': 0,
              'availableStockLevel2': 10,
              'reservedStockLevel2': 0,
              'minimumStockLevel2': 0,
              'synchronizeStock': false,
              'prices': [
                {
                  'id': null,
                  'channelId': 'DEFAULT',
                  'price': 800.0,
                  'salePrice': 800.0,
                  'discountAmount': null,
                  'discountStartDate': null,
                  'discountEndDate': null,
                  'promotionName': null,
                  'discountPercentage': 0.0
                }
              ],
              'viewConfigs': [
                {
                  'id': null,
                  'channelId': 'DEFAULT',
                  'display': true,
                  'buyable': true
                }
              ],
              'off2OnActiveFlag': false,
              'promoBundling': true,
              'merchantPromoDiscount': false,
              'merchantPromoDiscountActivated': false,
              'priceEditDisabled': false,
              'priceEditDisabledReason': '',
              'itemCampaignMapped': false,
              'itemCampaignActivated': false,
              'campaignMaxPrice': 0.0,
              'campaignMinPrice': 0.0,
              'campaignCurrentPrice': null,
              'productSyncStatus': null,
              'nonDistributionAvailable': 0,
              'nonDistributionReserved': 0,
              'promoTypes': [
                'PROMO_BUNDLING'
              ],
              'enableEdit': true,
              'wholesalePriceActivated': null,
              'version': 0,
              'activePromoBundlings': [
    
              ],
              'productItemWholesalePrices': [
    
              ],
              'wholesalePromoActivated': false,
              'wholesalePriceConfigEnabled': false,
              'flashSaleActive': false,
              'cncActive': true,
              'pickUpPointCode': 'PE-12345',
              'pickUpPointName': 'name1',
              buyableSchedule: {
                "startDateTime": 3799568367000,
                "endDateTime": undefined
              },
              discoverableSchedule: {
                "startDateTime": 3799568367000,
                "endDateTime": 3799741167000
              }
            }
          ],
          'metadata': {
            'page': 0,
            'size': 50,
            'totalItems': 2
          }
        }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }
      )
    }
  }
})

vi.mock('@vue3/api/external-service.js', () => {
  return {
    default: {
      getPickupPointDetails: vi.fn((requestData, params, successCB, errorHandler, vm) => {
        successCB({
          body: {
            'success': true,
            'content': [{
              'code': 'PP-3096899',
              'name': '345345345',
              'defaultAddress': false,
              'archived': false
            },
            {
              'code': 'PP-3096896',
              'name': '345345345',
              'defaultAddress': true,
              'archived': false
            }],
            'metadata': {
              'pageSize': 20,
              'pageNumber': 0,
              'totalItems': 25
            }
          }
        })
        errorHandler({body: {errorMessage: 'some error'}})
      })
    }
  }
})

const productList = {
  content: [],
  metadata: {
    page: 0,
    size: 50,
    totalItems: 0
  }
}

describe('allActiveProductListing', () => {
  let component
  let commonService
  
  beforeAll(async () => {
    commonService = await import('@vue3/utils/common-service.js')
  })
  
  beforeEach(() => {
    setActivePinia(createPinia())
    component = shallowMount(AllActiveProduct, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      mocks: {
        $t: vi.fn(),
        $router: {
          resolve: function () {
            return {href: 'active'}
          }
        },
        $route: {
          name: 'inStockProduct',
          query: {
            buyable: false
          }
        },
        $toast: {
          open: vi.fn()
        }
      }
    })
    const accessibilities = [{
      code: 'STORE_PRODUCT_MANAGE-PRODUCT_LISTING-ALLOW-UPDATE',
      privilege: 'WRITE'
    }]
    let accessibilityMap = new Map()
    for (let i = 0; i < accessibilities.length; i++) {
      accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
    }
    const commonStore = useCommonStore()
    commonStore.accessibilities = accessibilityMap
    component.vm.$eventManager = {
      emit: vi.fn()
    }
    vitest.resetModules()
    vitest.clearAllMocks()
    commonAction.isPickupPointThresholdReached = () => {
      return false
    }
    afterEach(() => {
      component.destroy()
    })
    // useCommonStore().mutateSession({mode: {type: 'STORE'}, modes: ['STORE']})
  })
  it('numberOfPages', () => {
    const listingStore = productListingStore()
    listingStore.productList.content = productList.content
    component.vm.productHistory = {
      'content': [],
      'metadata': {
        'page': 0,
        'size': 10,
        'totalItems': 100
      }
    }
    expect(component.vm.numberOfPages).toEqual(0)
  })

  it('tableActions history', () => {
    let data = {
      type: 'history',
      data: {
        itemSku: '12345'
      }
    }
    component.vm.tableActions(data)
  })
  it('tableActions seeProduct', () => {
    const accessibilities = [{
      code: '',
      privilege: 'WRITE'
    }]
    let accessibilityMap = new Map()
    for (let i = 0; i < accessibilities.length; i++) {
      accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
    }
    const commonStore = useCommonStore()
    commonStore.mutateUserAccessibilities(accessibilityMap)
    let data = {
      type: 'seeProduct',
      data: {
        productSku: '12345'
      }
    }
    expect(component.vm.tableActions(data)).toBeUndefined()
  })

  it('tableActions', () => {
    let data = {
      type: 'saveRowData',
      index: 0,
      data: {
        productSku: 'ABC-123-0001',
        availableStockLevel2: 0,
        itemPickupPointSummary: {
          'itemSku': 'ABC-123',
          availableStockLevel1: 0,
          availableStockLevel2: 0,
          webSyncStock: false,
          'prices': [{
            'channelId': 'DEFAULT',
            'discountAmount': null,
            'discountEndDate': null,
            'discountPercentage': null,
            'discountStartDate': null,
            'id': null,
            'price': 200,
            'promotionName': null,
            'salePrice': 20
          }],
          b2bFields: {
            status: 'ONLINE',
            basePrice: 2000,
            managed: false
          },
          viewConfigs: [{
            buyable: false,
            display: false,
            channelId: 'DEFAULT'
          }, {
            buyable: false,
            display: false,
            channelId: 'B2B'
          }, {
            buyable: false,
            display: false,
            channelId: 'CNC'
          }],
          'wholesalePriceActivated': null,
          'off2OnActiveFlag': true,
          'syncronizeStock': false,
          'version': 1
        },
        cncActivated: true
      },
      successCB: vi.fn()
    }
    const productListStore = productListingStore()
    productListStore.productList.content = [{availableStock: 0,
      version: 1,
      itemPickupPointSummary: {availableStockLevel1: 0, availableStockLevel2: 0, webSyncStock: true}}]
    expect(component.vm.tableActions(data)).toBeUndefined()
  })

  it('tableActions', () => {
    let data = {
      type: 'saveRowData',
      index: 0,
      data: {
        productSku: 'ABC-123-0001',
        itemPickupPointSummary: {
          'itemSku': 'ABC-123',
          availableStockLevel1: 0,
          availableStockLevel2: 0,
          webSyncStock: false,
          'prices': [{
            'channelId': 'DEFAULT',
            'discountAmount': null,
            'discountEndDate': null,
            'discountPercentage': null,
            'discountStartDate': null,
            'id': null,
            'price': 200,
            'promotionName': null,
            'salePrice': 20
          }],
          b2bFields: {
            status: 'ONLINE',
            basePrice: 2000,
            managed: false
          },
          viewConfigs: [{
            buyable: false,
            display: false,
            channelId: 'DEFAULT'
          }, {
            buyable: false,
            display: false,
            channelId: 'B2B'
          }, {
            buyable: false,
            display: false,
            channelId: 'CNC'
          }],
          'wholesalePriceActivated': null,
          'off2OnActiveFlag': true,
          'syncronizeStock': false,
          'version': 1
        },
        cncActivated: true
      },
      successCB: vi.fn()
    }
    const listingStore = productListingStore()
    listingStore.productList.content = [{availableStock: 0,
      version: 1,
      itemPickupPointSummary: {availableStockLevel1: 0, availableStockLevel2: 0, webSyncStock: true}}]
    expect(component.vm.tableActions(data)).toBeUndefined()
  })

  it('tableActions with checkbox checked', () => {
    let data = {
      type: 'checkBoxAction',
      data: {
        item: {itemSku: '12345', enableEdit: true},
        value: true
      }
    }
    component.vm.selectedSku = []
    component.vm.tableActions(data)
    expect(component.vm.selectedSku.length).toBe(1)
  })

  it('tableActions with checkbox unchecked', () => {
    let data = {
      type: 'checkBoxAction',
      data: {
        item: {itemSku: '12345'},
        value: false
      }
    }
    component.vm.selectedSku = ['12345']
    component.vm.tableActions(data)
    expect(component.vm.selectedSku.length).toBe(0)
  })

  it('tableActions updateTableData', () => {
    const data = {
      type: 'updateTableData',
      data: {
        '12345': {
          version: 2
        }
      }
    }
    component.vm.tableActions(data)
  })

  it('tableActions updateTableData', () => {
    const data = {
      type: 'updateTableData',
      data: {
        '12345': {
          version: null
        }
      }
    }
    component.vm.tableActions(data)
  })

  it('tableActions archive', () => {
    const data = {
      type: 'archive',
      data: '12345'
    }
    component.vm.tableActions(data)
  })

  it('showArchiveConfirmationPopUp', () => {
    component.vm.showArchiveConfirmationPopUp({variantCount: 2, productSku: 'MTA-12345', productName: 'apple'})
    expect(component.vm.openDlsDialog).toEqual(true)
  })

  it('showArchiveConfirmationPopUp isPPAccessFeatureAndMultiPickupEnabled true', () => {
    commonAction.isPPAccessFeatureAndMultiPickupEnabled = () => {
      return true
    }
    component.vm.showArchiveConfirmationPopUp({variantCount: 2, productSku: 'MTA-12345', productName: 'apple'})
    expect(component.vm.openDlsDialog).toEqual(true)
  })

  it('showArchiveConfirmationPopUp for multi pp enabled', () => {
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {'unifiedBulkUploadSwitch': true, 'multiPickupPointEnabled': true}
    component.vm.showArchiveConfirmationPopUp({l5Count: 2, productSku: 'MTA-12345', productName: 'apple'})
    expect(component.vm.openDlsDialog).toEqual(true)
  })
  it('showArchiveConfirmationPopUp', () => {
    component.vm.showArchiveConfirmationPopUp({variantCount: 1, productSku: 'MTA-12345', productName: 'apple'})
    expect(component.vm.openDlsDialog).toEqual(true)
  })
  it('archiveProduct', () => {
    component.vm.archiveProduct({type: 'confirm', data: 'MTA-1234'})
    expect(component.vm.openDlsDialog).toEqual(false)
  })
  it('archiveProduct', () => {
    component.vm.archiveProduct({type: 'cancel', data: 'MTA-1234'})
    expect(component.vm.openDlsDialog).toEqual(false)
  })
  it('tableActions copy', () => {
    component = shallowMount(AllActiveProduct, {
      mocks: {
        $t: vi.fn(),
        $router: {
          resolve: function () {
            return {href: 'active'}
          }
        },
        $route: {
          name: 'all',
          query: {
            buyable: false
          }
        },
        $toast: {
          open: vi.fn()
        }
      }
    })
    let data = {
      type: 'copy',
      data: {
        itemSku: '12345'
      }
    }
    const userDetails = {
      mode: {
        code: 'TOQ-15120'
      },
      customFields: {}
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {sellerPenaltyEnabledPhase1: false}
    useCommonStores.businessPartner = {productConsequenceLimitation: false}
    useCommonStores.userDetails = userDetails
    component.vm.tableActions(data)
    expect(flow1Store().getIsDuplicateProduct).toEqual(false)
  })
  it('tableActions copy with seller penalty', () => {
    component = shallowMount(AllActiveProduct, {
      mocks: {
        $t: vi.fn(),
        $router: {
          resolve: function () {
            return {href: 'active'}
          }
        },
        $route: {
          name: 'all',
          query: {
            buyable: false
          }
        },
        $toast: {
          open: vi.fn()
        }
      }
    })
    let data = {
      type: 'copy',
      data: {
        itemSku: '12345'
      }
    }
    const userDetails = {
      mode: {
        code: 'TOQ-15120'
      },
      customFields: {}
    }
    const useCommonStores = useCommonStore()
    useCommonStores.userDetails = userDetails
    useCommonStores.featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    useCommonStores.businessPartner = {productConsequenceLimitation: true}
    component.vm.tableActions(data)
    expect(component.vm.showSellerPenaltyErrorPopup).toEqual(true)
  })
  it('tableActions copy for bundle product', () => {
    component = shallowMount(AllActiveProduct, {
      mocks: {
        $t: vi.fn(),
        $router: {
          resolve: function () {
            return {href: 'active'}
          }
        },
        $route: {
          name: 'all',
          query: {
            buyable: false
          }
        },
        $toast: {
          open: vi.fn()
        }
      }      
    })
    let data = {
      type: 'copy',
      data: {
        itemSku: '12345',
        bundleProduct: true
      }
    }
    const userDetails = {
      mode: {
        code: 'TOQ-15120'
      },
      customFields: {}
    }
    const useCommonStores = useCommonStore()
    useCommonStores.userDetails = userDetails
    component.vm.tableActions(data)
    expect(flow1Store().getIsDuplicateProduct).toEqual(false)
  })

  it('tableActions default case', () => {
    const data = {
      type: 'not existing type',
      data: '12345'
    }
    component.vm.tableActions(data)
  })

  it('tableActions getVariantDetails', () => {
    let data = {
      type: 'getVariantDetails',
      data: {
        item: {productSku: '12345', availableStockLevel2: 0}
      },
      index: 0
    }
    const listingStore = productListingStore()
    listingStore.productList.content = activeProductList.content
    listingStore.productList.metadata = activeProductList.metadata
    expect(component.vm.tableActions(data)).toBeUndefined()
  })

  it('tableActions getVariantDetails', () => {
    commonAction.isPickupPointThresholdReached = () => {
      return true
    }
    let data = {
      type: 'getVariantDetails',
      data: {
        item: {productSku: '12345', availableStockLevel2: 0}
      },
      index: 0
    }
    const listingStore = productListingStore()
    listingStore.productList.content = activeProductList.content
    listingStore.productList.metadata = activeProductList.metadata
    expect(component.vm.tableActions(data)).toBeUndefined()
  })

  it('tableActions getActiveList', () => {
    vi.useFakeTimers()
    let data = {
      type: 'getActiveList',
      data: {
        item: {productSku: '12345', availableStockLevel2: 0}
      },
      index: 0
    }
    const listingStore = productListingStore()
    listingStore.productList.content = activeProductList.content
    listingStore.productList.metadata = activeProductList.metadata
    expect(component.vm.tableActions(data)).toBeUndefined()
    vi.runAllTimers()
  })

  it('reset active list', () => {
    const listingStore = productListingStore()
    listingStore.productList.content = []
    listingStore.productList.metadata = productList.metadata
  })

  it('fetchActiveProducts', () => {
    component.vm.fetchActiveProducts()
  })

  it('fetchActiveProductsSuccess', () => {
    component.vm.fetchActiveProductsSuccess()
  })

  it('refreshProducts', () => {
    vi.useFakeTimers()
    component.vm.refreshProducts({show: true, type: 'success', text: 'you have succeessfully archived'})
    vi.runAllTimers()
  })

  it('filterActions', () => {
    let request = {
      type: 'searchText',
      data: 'some text'
    }
    component.vm.filterActions(request)
    // expect(component.vm.searchData['searchKey']).toBe(request.data)

    request = {
      type: 'selectedItem',
      data: 'some text'
    }
    component.vm.filterActions(request)
    // expect(component.vm.searchData['searchKey']).toBe(request.data)

    request = {
      type: 'resetFilter',
      data: ''
    }
    component.vm.filterActions(request)
    // expect(component.vm.searchData['searchKey']).toBe(request.data)

    request = {
      type: 'search',
      data: ''
    }
    component.vm.filterActions(request)

    request = {
      type: 'default',
      data: ''
    }
    component.vm.filterActions(request)
  })

  it('setSearchSuggestion with data', () => {
    const data = [{itemName: 'a', itemCode: 123}, {itemName: 'aa', itemCode: 1232}, {itemName: 'aaa', itemCode: 1233}]
    component.vm.setSearchSuggestion(data)
    expect(component.vm.searchData['suggestionData']).toBe(data)
  })

  it('archiveProducts bulk', () => {
    component.vm.archiveProducts(['AMU-1001'], true)
  })

  it('archiveProducts single', () => {
    component.vm.archiveProducts(['AMU-1001'], false)
  })

  it('openProductHistoryDialog', () => {
    component.vm.openProductHistoryDialog({productName: 'xxx', productSku: 'AMU-1001'})
    expect(component.vm.productData['productName']).toBe('xxx')
    expect(component.vm.productData['productSku']).toBe('AMU-1001')
    expect(component.vm.openProductHistory).toBeTruthy()
  })

  it('closeHistoryPopUp', () => {
    component.vm.closeHistoryPopUp()
    expect(component.vm.openProductHistory).toBeFalsy()
  })

  it('getPaginatedData', () => {
    component.vm.params = {}
    component.vm.getPaginatedData(1)
    expect(component.vm.params['page']).toBe(undefined)

    productList['metadata'] = {
      page: 0,
      size: 50,
      totalItems: 100
    }
    const listingStore = productListingStore()
    listingStore.productList.content = productList.content
    listingStore.productList.metadata = productList.metadata
    component.vm.getPaginatedData(2)
    expect(component.vm.params['page']).toBe(1)
  })

  it('pageActions downloadAll', () => {
    const commonStore = useCommonStore()
    commonStore.userDetails = {modes: ['STORE'], mode: {type: 'STORE'}}
    component.vm.pageActions('downloadAll')
  })

  it('pageActions downloadSelected', () => {
    const commonStore = useCommonStore()
    commonStore.userDetails = {modes: ['STORE'], mode: {type: 'STORE'}}
    component.vm.pageActions('downloadSelected')
  })

  it('pageActions deleteAll', () => {
    component.vm.pageActions('deleteAll')
  })

  it('pageActions deleteSelected', () => {
    component.vm.pageActions('deleteSelected')
  })

  it('pageActions other', () => {
    component.vm.pageActions('other')
  })

  it('update product list item', () => {
    const listingStore = productListingStore()
    listingStore.productList.content[0] = {id: 123, value: 'xxx', itemPickupPointSummary: {availableStockLevel1: 0, availableStockLevel2: 0, webSyncStock: true}}
    listingStore.productList.content = [...listingStore.productList.content]
  })

  it('checkRouteQueryParam with buyable is true', () => {
    vi.useFakeTimers()
    component.vm.$route = {query: ''}
    component.vm.$route.query = {isBuyable: 'true'}
    component.vm.checkRouteQueryParam()
    vi.runAllTimers()
    expect(component.vm.selectedStatus).toBe('buyable')
  })

  it('pageActions for deleteSelected length > 1', () => {
    component.vm.selectedSku = ['1234', '12345']
    component.vm.pageActions('deleteSelected')
  })

  it('pageActions for deleteSelected', () => {
    component.vm.selectedSku = ['1234']
    component.vm.pageActions('deleteSelected')
  })

  it('checkRouteQueryParam with buyable is false', () => {
    vi.useFakeTimers()
    component.vm.$route = {query: ''}
    component.vm.$route.query = {isBuyable: 'false'}
    component.vm.checkRouteQueryParam()
    vi.runAllTimers()
    expect(component.vm.selectedStatus).toBe('non-buyable')
  })

  it('checkRouteQueryParam with isDisplayable is true', () => {
    vi.useFakeTimers()
    component.vm.$route = {query: ''}
    component.vm.$route.query = {isDisplayable: 'true'}
    component.vm.checkRouteQueryParam()
    vi.runAllTimers()
    expect(component.vm.selectedStatus).toBe('displayable')
  })

  it('checkRouteQueryParam with isDisplayable is false', () => {
    vi.useFakeTimers()
    component.vm.$route = {query: ''}
    component.vm.$route.query = {isDisplayable: 'false'}
    component.vm.checkRouteQueryParam()
    vi.runAllTimers()
    expect(component.vm.selectedStatus).toBe('non-displayable')
  })

  it('checkRouteQueryParam with other', () => {
    vi.useFakeTimers()
    component.vm.$route = {query: ''}
    component.vm.checkRouteQueryParam()
    vi.runAllTimers()
    expect(component.vm.selectedStatus).toBe(null)
  })

  it('checkRouteQueryParam with add-bulk-product is true', () => {
    vi.useFakeTimers()
    component.vm.openBulkProductPopUp = false
    component.vm.$route = {query: ''}
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({'unifiedBulkUploadSwitch': false, 'enableWholesaleAndPromoFilters': false})
    component.vm.$route.query = {'add-bulk-product': 'true'}
    component.vm.checkRouteQueryParam()
    vi.runAllTimers()
    expect(component.vm.openBulkProductPopUp).toBe(false)
  })

  it('checkRouteQueryParam with bulk-process-code present', () => {
    vi.useFakeTimers()
    component.vm.$route.query = {}
    component = shallowMount(AllActiveProduct, {
      mocks: {
        $t: vi.fn(),
        $router: [],
        $route: {
          name: 'all',
          query: {
            'bulk-process-code': 'e860105f-ce3a-4aac-8b5b-95343b3cfbd1'
          }
        },
        $toast: {
          open: vi.fn()
        }
      }
    })
    component.vm.isOpenTableDialog = false
    component.vm.checkRouteQueryParam()
    vi.runAllTimers()
    expect(component.vm.isOpenBulkProcessFailurePopup).toBe(false)
  })

  it('closeProductCampaignPopup', () => {
    component = shallowMount(AllActiveProduct, {
      mocks: {
        $t: vi.fn(),
        $router: [],
        $route: {
          name: 'all',
          query: {
            buyable: false
          }
        },
        $toast: {
          open: vi.fn()
        }
      }
    })
    component.vm.$route = {query: ''}
    component.vm.$route.query = {'bulk-process-code': 'e860105f-ce3a-4aac-8b5b-95343b3cfbd1'}
    component.vm.closeProductCampaignPopup()
    expect(component.vm.isOpenTableDialog).toBe(false)
  })
  it('closeProductCampaignPopup', () => {
    component.vm.$route = {query: ''}
    component.vm.$route.query = {}
    component.vm.closeProductCampaignPopup()
    expect(component.vm.isOpenTableDialog).toBe(false)
  })

  it('closeFailedUploadProductPopUp', () => {
    component.vm.closeFailedUploadProductPopUp()
    expect(component.vm.openFailedUploadProductPopup).toEqual(false)
  })

  it('checkRouteQueryParam with bulk-process-code present', () => {
    vi.useFakeTimers()
    component = shallowMount(AllActiveProduct, {
      mocks: {
        $t: vi.fn(),
        $router: [],
        $route: {
          name: 'all',
          query: {
            'bulkCode': 'e860105f-ce3a-4aac-8b5b-95343b3cfbd1'
          }
        },
        $toast: {
          open: vi.fn()
        }
      }
    })
    component.vm.checkRouteQueryParam()
    vi.runAllTimers()
    expect(component.vm.$route.query.bulkCode).toBe('e860105f-ce3a-4aac-8b5b-95343b3cfbd1')
  })

  it('callWholesaleBulkUploadStatus', () => {
    component.vm.$route = {query: ''}
    component.vm.$route.query = {'bulkCode': 'e860105f-ce3a-4aac-8b5b-95343b3cfbd1'}
    component.vm.callWholesaleBulkUploadStatus(component.vm.$route.query.bulkCode)
    expect(component.vm.$route.query.bulkCode).toBe('e860105f-ce3a-4aac-8b5b-95343b3cfbd1')
  })

  it('callOnWholesaleBulkUploadStatusSuccess', () => {
    let response = {
      wholeSaleTurnOffCount: 4,
      wholeSaleUpdatedCount: 3
    }
    component.vm.callOnWholesaleBulkUploadStatusSuccess(response)
    expect(component.vm.openDialog).toBeTruthy()
  })

  it('callOnWholesaleBulkUploadStatusSuccess', () => {
    let response = {
      wholeSaleTurnOffCount: 4,
      wholeSaleUpdatedCount: 0
    }
    component.vm.callOnWholesaleBulkUploadStatusSuccess(response)
    expect(component.vm.openDialog).toBeTruthy()
  })

  it('callOnWholesaleBulkUploadStatusSuccess', () => {
    let response = {
      wholeSaleTurnOffCount: 0,
      wholeSaleUpdatedCount: 5
    }
    component.vm.callOnWholesaleBulkUploadStatusSuccess(response)
    expect(component.vm.openDialog).toBeTruthy()
  })
  it('downloadBulkFile', () => {
    component = shallowMount(AllActiveProduct, {
      mocks: {
        $t: vi.fn(),
        $router: [],
        $route: {
          name: 'active',
          query: {
            buyable: false
          }
        },
        $toast: {
          open: vi.fn()
        }
      }
    })
    const response = {
      data: {
        downloadFilePath: '/MTA'
      }
    }
    component.vm.$route = {query: ''}
    component.vm.$route.query = {'bulkCode': 'e860105f-ce3a-4aac-8b5b-95343b3cfbd1'}
    component.vm.downloadBulkFile(response)
    expect(component.vm.openDialog).toBeFalsy()
  })

  it('downloadBulkFile', () => {
    const response = {
      data: {
        downloadFilePath: '/MTA'
      },
      type: 'cancel'
    }
    component.vm.$route = {query: ''}
    component.vm.$route.query = {'bulCode': 'e860105f-ce3a-4aac-8b5b-95343b3cfbd1'}
    component.vm.downloadBulkFile(response)
    expect(component.vm.openDialog).toBeFalsy()
  })

  it('checkRouteQueryParam', () => {
    component = shallowMount(AllActiveProduct, {
      mocks: {
        $t: vi.fn(),
        $router: [],
        $route: {
          name: 'all',
          query: {
            buyable: false
          }
        },
        $toast: {
          open: vi.fn()
        }
      }
    })
    vi.useFakeTimers()
    component.vm.$route = {query: {}}
    component.vm.$route.query = {'add-bulk-product': 'true'}
    const businessPartnerData = {
      pickupPoints: [{
        'id': '3dac9e72-33e6-4776-b75d-49da8f4dfd4b',
        'name': 'Pick 1 jakartaTESTETSTE',
        'businessPartnerCode': null,
        'code': 'PP-3000171',
        'address1': 'Jakarta',
        'address2': 'Jakarta',
        'cityName': 'Indraprastha',
        'provinceName': 'Bali',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '',
        'additionalInfo': 'jakarta',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '',
        'coverageAreaSetting': 'all',
        'warehouseId': '',
        'locationId': '10001',
        'activated': true,
        'createdDate': 1452481754728,
        'createdBy': null,
        'updatedDate': 1490266689646,
        'updatedBy': 'client',
        'originId': 'Origin-Indraprastha',
        'provinceCode': 'ID-1',
        'cityCode': '',
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': 'ID',
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      },
      {
        'id': 'e6c8b63a-b5ec-48af-b363-d84e03cf3553',
        'name': 'Pickup 2',
        'businessPartnerCode': null,
        'code': 'PP-3000752',
        'address1': 'Jakarta',
        'address2': null,
        'cityName': 'Jakarta',
        'provinceName': 'DKI Jakarta',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '11',
        'additionalInfo': 'JAKARTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '11',
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10051',
        'activated': true,
        'createdDate': 1490266689691,
        'createdBy': 'client',
        'updatedDate': 1490266689691,
        'updatedBy': 'client',
        'originId': null,
        'provinceCode': null,
        'cityCode': null,
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': null,
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      }],
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'AL'
      }
    }
    let pickupPointList = {
      content: [{
        'code': 'PP-3042146',
        'name': 'PP-3042146',
        'defaultAddress': false
      }, {
        'code': 'PP-3042147',
        'name': 'PP-3042147',
        'defaultAddress': false
      }, {
        'code': 'PP-3042148',
        'name': 'PP-3042148',
        'defaultAddress': true
      }]
    }
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {'unifiedBulkUploadSwitch': false, 'enableWholesaleAndPromoFilters': false}
    commonStore.businessPartner.company = businessPartnerData.company
    commonStore.businessPartner.pickupPoints = businessPartnerData.pickupPoints
    // commonStore.mutateFeatureSwitchData({'unifiedBulkUploadSwitch': false, 'enableWholesaleAndPromoFilters': false})
    commonStore.allPickupPoints.content = pickupPointList.content
    component.vm.checkRouteQueryParam()
    vi.runAllTimers()
    // expect(component.vm.openBulkProductPopUp).toEqual(true)
  })
  it('openProductDetailPage', () => {
    let bundleProduct = true
    let query = { isEdit: true, bundleProduct }
    expect(component.vm.openProductDetailPage('MTA-1234', query)).toBeUndefined()
  })
  it('checkRouteQueryParam', () => {
    component = shallowMount(AllActiveProduct, {
      mocks: {
        $t: vi.fn(),
        $router: [],
        $route: {
          name: 'some random',
          query: {
            buyable: false
          }
        },
        $toast: {
          open: vi.fn()
        }
      }
    })
    vi.useFakeTimers()
    component.vm.$route = {query: ''}
    component.vm.$route.query = {'add-bulk-product': 'true'}
    const businessPartner = {
      pickupPoints: [{
        'id': '3dac9e72-33e6-4776-b75d-49da8f4dfd4b',
        'name': 'Pick 1 jakartaTESTETSTE',
        'businessPartnerCode': null,
        'code': 'PP-3000171',
        'address1': 'Jakarta',
        'address2': 'Jakarta',
        'cityName': 'Indraprastha',
        'provinceName': 'Bali',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '',
        'additionalInfo': 'jakarta',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '',
        'coverageAreaSetting': 'all',
        'warehouseId': '',
        'locationId': '10001',
        'activated': true,
        'createdDate': 1452481754728,
        'createdBy': null,
        'updatedDate': 1490266689646,
        'updatedBy': 'client',
        'originId': 'Origin-Indraprastha',
        'provinceCode': 'ID-1',
        'cityCode': '',
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': 'ID',
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      },
      {
        'id': 'e6c8b63a-b5ec-48af-b363-d84e03cf3553',
        'name': 'Pickup 2',
        'businessPartnerCode': null,
        'code': 'PP-3000752',
        'address1': 'Jakarta',
        'address2': null,
        'cityName': 'Jakarta',
        'provinceName': 'DKI Jakarta',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '11',
        'additionalInfo': 'JAKARTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '11',
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10051',
        'activated': true,
        'createdDate': 1490266689691,
        'createdBy': 'client',
        'updatedDate': 1490266689691,
        'updatedBy': 'client',
        'originId': null,
        'provinceCode': null,
        'cityCode': null,
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': null,
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      }],
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'AL'
      }
    }
    const commonStore = useCommonStore()
    commonStore.businessPartner.company = businessPartner.company
    commonStore.businessPartner.pickupPoints = businessPartner.pickupPoints
    commonStore.mutateFeatureSwitchData({'unifiedBulkUploadSwitch': true, 'enableWholesaleAndPromoFilters': true})
    component.vm.checkRouteQueryParam()
    vi.runAllTimers()
  })
  it('getTableClass', () => {
    const businessPartner = {
      pickupPoints: [{
        'id': '3dac9e72-33e6-4776-b75d-49da8f4dfd4b',
        'name': 'Pick 1 jakartaTESTETSTE',
        'businessPartnerCode': null,
        'code': 'PP-3000171',
        'address1': 'Jakarta',
        'address2': 'Jakarta',
        'cityName': 'Indraprastha',
        'provinceName': 'Bali',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '',
        'additionalInfo': 'jakarta',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '',
        'coverageAreaSetting': 'all',
        'warehouseId': '',
        'locationId': '10001',
        'activated': true,
        'createdDate': 1452481754728,
        'createdBy': null,
        'updatedDate': 1490266689646,
        'updatedBy': 'client',
        'originId': 'Origin-Indraprastha',
        'provinceCode': 'ID-1',
        'cityCode': '',
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': 'ID',
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      },
      {
        'id': 'e6c8b63a-b5ec-48af-b363-d84e03cf3553',
        'name': 'Pickup 2',
        'businessPartnerCode': null,
        'code': 'PP-3000752',
        'address1': 'Jakarta',
        'address2': null,
        'cityName': 'Jakarta',
        'provinceName': 'DKI Jakarta',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '11',
        'additionalInfo': 'JAKARTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '11',
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10051',
        'activated': true,
        'createdDate': 1490266689691,
        'createdBy': 'client',
        'updatedDate': 1490266689691,
        'updatedBy': 'client',
        'originId': null,
        'provinceCode': null,
        'cityCode': null,
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': null,
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      }],
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL'
      }
    }
    const commonStore = useCommonStore()
    commonStore.businessPartner.company = businessPartner.company
    commonStore.businessPartner.pickupPoints = businessPartner.pickupPoints
    commonStore.mutateFeatureSwitchData({'unifiedBulkUploadSwitch': true})
    commonStore.session = {modes: ['INTERNAL', 'STORE']}
    expect(component.vm.getTableClass('active-product', false)).toEqual('active-product-with-score-amphi-user')
  })
  it('getTableClass for edit and cnc user', () => {
    const businessPartner = {
      pickupPoints: [{
        'id': '3dac9e72-33e6-4776-b75d-49da8f4dfd4b',
        'name': 'Pick 1 jakartaTESTETSTE',
        'businessPartnerCode': null,
        'code': 'PP-3000171',
        'address1': 'Jakarta',
        'address2': 'Jakarta',
        'cityName': 'Indraprastha',
        'provinceName': 'Bali',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '',
        'additionalInfo': 'jakarta',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '',
        'coverageAreaSetting': 'all',
        'warehouseId': '',
        'locationId': '10001',
        'activated': true,
        'createdDate': 1452481754728,
        'createdBy': null,
        'updatedDate': 1490266689646,
        'updatedBy': 'client',
        'originId': 'Origin-Indraprastha',
        'provinceCode': 'ID-1',
        'cityCode': '',
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': 'ID',
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      },
      {
        'id': 'e6c8b63a-b5ec-48af-b363-d84e03cf3553',
        'name': 'Pickup 2',
        'businessPartnerCode': null,
        'code': 'PP-3000752',
        'address1': 'Jakarta',
        'address2': null,
        'cityName': 'Jakarta',
        'provinceName': 'DKI Jakarta',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '11',
        'additionalInfo': 'JAKARTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '11',
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10051',
        'activated': true,
        'createdDate': 1490266689691,
        'createdBy': 'client',
        'updatedDate': 1490266689691,
        'updatedBy': 'client',
        'originId': null,
        'provinceCode': null,
        'cityCode': null,
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': null,
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      }],
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': true
      }
    }
    const commonStore = useCommonStore()
    commonStore.businessPartner.company = businessPartner.company
    commonStore.businessPartner.pickupPoints = businessPartner.pickupPoints
    commonStore.mutateFeatureSwitchData({'unifiedBulkUploadSwitch': true})
    commonStore.session = {modes: ['INTERNAL', 'STORE']}
    expect(component.vm.getTableClass('active-product', true)).toEqual('active-product-with-score-amphi-user')
  })
  it('getTableClass for edit and cnc user and feature swith on', () => {
    const businessPartner = {
      pickupPoints: [{
        'id': '3dac9e72-33e6-4776-b75d-49da8f4dfd4b',
        'name': 'Pick 1 jakartaTESTETSTE',
        'businessPartnerCode': null,
        'code': 'PP-3000171',
        'address1': 'Jakarta',
        'address2': 'Jakarta',
        'cityName': 'Indraprastha',
        'provinceName': 'Bali',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '',
        'additionalInfo': 'jakarta',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '',
        'coverageAreaSetting': 'all',
        'warehouseId': '',
        'locationId': '10001',
        'activated': true,
        'createdDate': 1452481754728,
        'createdBy': null,
        'updatedDate': 1490266689646,
        'updatedBy': 'client',
        'originId': 'Origin-Indraprastha',
        'provinceCode': 'ID-1',
        'cityCode': '',
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': 'ID',
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      },
      {
        'id': 'e6c8b63a-b5ec-48af-b363-d84e03cf3553',
        'name': 'Pickup 2',
        'businessPartnerCode': null,
        'code': 'PP-3000752',
        'address1': 'Jakarta',
        'address2': null,
        'cityName': 'Jakarta',
        'provinceName': 'DKI Jakarta',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '11',
        'additionalInfo': 'JAKARTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '11',
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10051',
        'activated': true,
        'createdDate': 1490266689691,
        'createdBy': 'client',
        'updatedDate': 1490266689691,
        'updatedBy': 'client',
        'originId': null,
        'provinceCode': null,
        'cityCode': null,
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': null,
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      }],
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': true
      }
    }
    const commonStore = useCommonStore()
    commonStore.businessPartner.company = businessPartner.company
    commonStore.businessPartner.pickupPoints = businessPartner.pickupPoints
    commonStore.mutateFeatureSwitchData({'unifiedBulkUploadSwitch': true})
    expect(component.vm.getTableClass('active-product', true)).toEqual('active-product-with-score-amphi-user')
  })
  it('getTableClass for edit and cnc user with product score switch on', () => {
    const businessPartner = {
      pickupPoints: [{
        'id': '3dac9e72-33e6-4776-b75d-49da8f4dfd4b',
        'name': 'Pick 1 jakartaTESTETSTE',
        'businessPartnerCode': null,
        'code': 'PP-3000171',
        'address1': 'Jakarta',
        'address2': 'Jakarta',
        'cityName': 'Indraprastha',
        'provinceName': 'Bali',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '',
        'additionalInfo': 'jakarta',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '',
        'coverageAreaSetting': 'all',
        'warehouseId': '',
        'locationId': '10001',
        'activated': true,
        'createdDate': 1452481754728,
        'createdBy': null,
        'updatedDate': 1490266689646,
        'updatedBy': 'client',
        'originId': 'Origin-Indraprastha',
        'provinceCode': 'ID-1',
        'cityCode': '',
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': 'ID',
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      },
      {
        'id': 'e6c8b63a-b5ec-48af-b363-d84e03cf3553',
        'name': 'Pickup 2',
        'businessPartnerCode': null,
        'code': 'PP-3000752',
        'address1': 'Jakarta',
        'address2': null,
        'cityName': 'Jakarta',
        'provinceName': 'DKI Jakarta',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '11',
        'additionalInfo': 'JAKARTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '11',
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10051',
        'activated': true,
        'createdDate': 1490266689691,
        'createdBy': 'client',
        'updatedDate': 1490266689691,
        'updatedBy': 'client',
        'originId': null,
        'provinceCode': null,
        'cityCode': null,
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': null,
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      }],
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': true
      }
    }
    const commonStore = useCommonStore()
    commonStore.userDetails = {modes: ['STORE']}
    commonStore.businessPartner.company = businessPartner.company
    commonStore.businessPartner.pickupPoints = businessPartner.pickupPoints
    commonStore.featureSwitchData = {'unifiedBulkUploadSwitch': true, 'multiPickupPointEnabled': true}
    expect(component.vm.getTableClass('active-product', true)).toEqual('active-product-with-score-amphi-user')
  })
  it('getTableClass for edit and cnc user with product score switch on for external user', () => {
    const businessPartner = {
      pickupPoints: [{
        'id': '3dac9e72-33e6-4776-b75d-49da8f4dfd4b',
        'name': 'Pick 1 jakartaTESTETSTE',
        'businessPartnerCode': null,
        'code': 'PP-3000171',
        'address1': 'Jakarta',
        'address2': 'Jakarta',
        'cityName': 'Indraprastha',
        'provinceName': 'Bali',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '',
        'additionalInfo': 'jakarta',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '',
        'coverageAreaSetting': 'all',
        'warehouseId': '',
        'locationId': '10001',
        'activated': true,
        'createdDate': 1452481754728,
        'createdBy': null,
        'updatedDate': 1490266689646,
        'updatedBy': 'client',
        'originId': 'Origin-Indraprastha',
        'provinceCode': 'ID-1',
        'cityCode': '',
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': 'ID',
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      },
      {
        'id': 'e6c8b63a-b5ec-48af-b363-d84e03cf3553',
        'name': 'Pickup 2',
        'businessPartnerCode': null,
        'code': 'PP-3000752',
        'address1': 'Jakarta',
        'address2': null,
        'cityName': 'Jakarta',
        'provinceName': 'DKI Jakarta',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '11',
        'additionalInfo': 'JAKARTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '11',
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10051',
        'activated': true,
        'createdDate': 1490266689691,
        'createdBy': 'client',
        'updatedDate': 1490266689691,
        'updatedBy': 'client',
        'originId': null,
        'provinceCode': null,
        'cityCode': null,
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': null,
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      }],
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL',
        'cncActivated': true
      }
    }
    const commonStore = useCommonStore()
    commonStore.userDetails = {modes: ['STORE'], mode: {type: 'STORE'}}
    commonStore.businessPartner.company = businessPartner.company
    commonStore.businessPartner.pickupPoints = businessPartner.pickupPoints
    commonStore.featureSwitchData = {'unifiedBulkUploadSwitch': true}
    expect(component.vm.getTableClass('active-product', true)).toEqual('active-product-with-score-pure-external')
  })
  // afterEach(() => {
  //   component.destroy()
  // })
  it('sortByColumn', () => {
    component.vm.sortField = ''
    component.vm.requestBody.sortOrder = 'DESC'
    component.vm.sortByColumn('normalPrice')
    expect(component.vm.requestBody.sortField).toEqual('normalPrice')
  })
  it('sortByColumn', () => {
    component.vm.requestBody.sortField = 'normalPrice'
    component.vm.requestBody.sortOrder = 'ASC'
    component.vm.sortByColumn('normalPrice')
    expect(component.vm.requestBody.sortField).toEqual('normalPrice')
  })
  it('sortByColumn', () => {
    component.vm.requestBody.sortField = 'normalPrice'
    component.vm.sortReq['normalPrice'] = 'ASC'
    component.vm.sortByColumn('normalPrice')
    expect(component.vm.requestBody.sortField).toEqual('normalPrice')
  })
  it('getBoxShadowClassName for warehouse user and list is present', () => {
    const businessPartner = {
      pickupPoints: [{
        'id': '3dac9e72-33e6-4776-b75d-49da8f4dfd4b',
        'name': 'Pick 1 jakartaTESTETSTE',
        'businessPartnerCode': null,
        'code': 'PP-3000171',
        'address1': 'Jakarta',
        'address2': 'Jakarta',
        'cityName': 'Indraprastha',
        'provinceName': 'Bali',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '',
        'additionalInfo': 'jakarta',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '',
        'coverageAreaSetting': 'all',
        'warehouseId': '',
        'locationId': '10001',
        'activated': true,
        'createdDate': 1452481754728,
        'createdBy': null,
        'updatedDate': 1490266689646,
        'updatedBy': 'client',
        'originId': 'Origin-Indraprastha',
        'provinceCode': 'ID-1',
        'cityCode': '',
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': 'ID',
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      },
      {
        'id': 'e6c8b63a-b5ec-48af-b363-d84e03cf3553',
        'name': 'Pickup 2',
        'businessPartnerCode': null,
        'code': 'PP-3000752',
        'address1': 'Jakarta',
        'address2': null,
        'cityName': 'Jakarta',
        'provinceName': 'DKI Jakarta',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '11',
        'additionalInfo': 'JAKARTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '11',
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10051',
        'activated': true,
        'createdDate': 1490266689691,
        'createdBy': 'client',
        'updatedDate': 1490266689691,
        'updatedBy': 'client',
        'originId': null,
        'provinceCode': null,
        'cityCode': null,
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': null,
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      }],
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'BL'
      }
    }
    const commonStore = useCommonStore()
    commonStore.businessPartner.company = businessPartner.company
    commonStore.businessPartner.pickupPoints = businessPartner.pickupPoints
    const productListStore= productListingStore()
    productListStore.productList.content = [{productName: 'abc', availableStockLevel2: 0}]
    expect(component.vm.getBoxShadowClassName()).toEqual('columns9__box_shadow')
  })
  it('getBoxShadowClassName without warehouse stock and without length', () => {
    const productListStore= productListingStore()
    productListStore.productList.content = []
    const businessPartner = {
      pickupPoints: [{
        'id': '3dac9e72-33e6-4776-b75d-49da8f4dfd4b',
        'name': 'Pick 1 jakartaTESTETSTE',
        'businessPartnerCode': null,
        'code': 'PP-3000171',
        'address1': 'Jakarta',
        'address2': 'Jakarta',
        'cityName': 'Indraprastha',
        'provinceName': 'Bali',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '',
        'additionalInfo': 'jakarta',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '',
        'coverageAreaSetting': 'all',
        'warehouseId': '',
        'locationId': '10001',
        'activated': true,
        'createdDate': 1452481754728,
        'createdBy': null,
        'updatedDate': 1490266689646,
        'updatedBy': 'client',
        'originId': 'Origin-Indraprastha',
        'provinceCode': 'ID-1',
        'cityCode': '',
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': 'ID',
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      },
      {
        'id': 'e6c8b63a-b5ec-48af-b363-d84e03cf3553',
        'name': 'Pickup 2',
        'businessPartnerCode': null,
        'code': 'PP-3000752',
        'address1': 'Jakarta',
        'address2': null,
        'cityName': 'Jakarta',
        'provinceName': 'DKI Jakarta',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '11',
        'additionalInfo': 'JAKARTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '11',
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10051',
        'activated': true,
        'createdDate': 1490266689691,
        'createdBy': 'client',
        'updatedDate': 1490266689691,
        'updatedBy': 'client',
        'originId': null,
        'provinceCode': null,
        'cityCode': null,
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': null,
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      }],
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'SL'
      }
    }
    const commonStore = useCommonStore()
    commonStore.businessPartner.company = businessPartner.company
    commonStore.businessPartner.pickupPoints = businessPartner.pickupPoints
    expect(component.vm.getBoxShadowClassName()).toEqual('noresult__box_shadow')
  })
  it('getBoxShadowClassName without warehouse stock and with length', () => {
    const productListStore= productListingStore()
    productListStore.productList.content = [{productName: 'abc', availableStockLevel2: 0}]
    const businessPartner = {
      pickupPoints: [{
        'id': '3dac9e72-33e6-4776-b75d-49da8f4dfd4b',
        'name': 'Pick 1 jakartaTESTETSTE',
        'businessPartnerCode': null,
        'code': 'PP-3000171',
        'address1': 'Jakarta',
        'address2': 'Jakarta',
        'cityName': 'Indraprastha',
        'provinceName': 'Bali',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '',
        'additionalInfo': 'jakarta',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '',
        'coverageAreaSetting': 'all',
        'warehouseId': '',
        'locationId': '10001',
        'activated': true,
        'createdDate': 1452481754728,
        'createdBy': null,
        'updatedDate': 1490266689646,
        'updatedBy': 'client',
        'originId': 'Origin-Indraprastha',
        'provinceCode': 'ID-1',
        'cityCode': '',
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': 'ID',
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      },
      {
        'id': 'e6c8b63a-b5ec-48af-b363-d84e03cf3553',
        'name': 'Pickup 2',
        'businessPartnerCode': null,
        'code': 'PP-3000752',
        'address1': 'Jakarta',
        'address2': null,
        'cityName': 'Jakarta',
        'provinceName': 'DKI Jakarta',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '11',
        'additionalInfo': 'JAKARTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '11',
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10051',
        'activated': true,
        'createdDate': 1490266689691,
        'createdBy': 'client',
        'updatedDate': 1490266689691,
        'updatedBy': 'client',
        'originId': null,
        'provinceCode': null,
        'cityCode': null,
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': null,
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      }],
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': true,
        'inventoryFulfillment': 'SL'
      }
    }
    const commonStore = useCommonStore()
    commonStore.businessPartner.company = businessPartner.company
    commonStore.businessPartner.pickupPoints = businessPartner.pickupPoints
    expect(component.vm.getBoxShadowClassName()).toEqual('')
  })
  it('tableActions sortBy', () => {
    let data = {
      type: 'sortBy',
      data: {
        columnName: 'normalPrice'
      }
    }
    expect(component.vm.tableActions(data)).toBeUndefined()
  })
  it('getSkuStatus', () => {
    let data = {
      itemPickupPointSummary: {
        viewConfigs: [{
          buyable: false,
          display: false,
          channelId: 'DEFAULT'
        }]
      }
    }
    expect(productListingUtils.getSkuStatus(data)).toEqual('product-detail.offline')
  })
  it('getSkuStatus', () => {
    let data = {
      itemPickupPointSummary: {
        viewConfigs: [{
          buyable: true,
          display: false,
          channelId: 'DEFAULT'
        }]
      }
    }
    expect(productListingUtils.getSkuStatus(data)).toEqual('product-detail.b2b')
  })
  it('getSkuStatus', () => {
    let data = {
      itemPickupPointSummary: {
        viewConfigs: [{
          buyable: false,
          display: true,
          channelId: 'DEFAULT'
        }]
      }
    }
    expect(productListingUtils.getSkuStatus(data)).toEqual('product-detail.teaser')
  })
  it('getSkuStatus', () => {
    let data = {
      itemPickupPointSummary: {
        viewConfigs: [{
          buyable: true,
          display: true,
          channelId: 'DEFAULT'
        }]
      }
    }
    expect(productListingUtils.getSkuStatus(data)).toEqual('product-detail.online')
  })
  it('getSkuStatus', () => {
    let data = {}
    expect(productListingUtils.getSkuStatus(data)).toBeUndefined()
  })
  it('updateHeaderAndBoxShadowTop with true', () => {
    component.vm.updateHeaderAndBoxShadowTop(true)
    expect(component.vm.isUpdateElementsHeight).toEqual(1)
  })
  it('updateHeaderAndBoxShadowTop with false', () => {
    component.vm.updateHeaderAndBoxShadowTop(false)
    expect(component.vm.isUpdateElementsHeight).toEqual(0)
  })
  it('getBusinessPartnerSuccess', () => {
    component.vm.getBusinessPartnerSuccess()
    expect(component.vm.searchData.promoTypes).toEqual([{'code': 'PREORDER', 'name': 'product-listing.pre-order'}])
  })
  it('getBusinessPartnerSuccess', () => {
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({'unifiedBulkUploadSwitch': true, 'enableWholesaleAndPromoFilters': true})
    const businessPartner = {
      pickupPoints: [{
        'id': '3dac9e72-33e6-4776-b75d-49da8f4dfd4b',
        'name': 'Pick 1 jakartaTESTETSTE',
        'businessPartnerCode': null,
        'code': 'PP-3000171',
        'address1': 'Jakarta',
        'address2': 'Jakarta',
        'cityName': 'Indraprastha',
        'provinceName': 'Bali',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '',
        'additionalInfo': 'jakarta',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '',
        'coverageAreaSetting': 'all',
        'warehouseId': '',
        'locationId': '10001',
        'activated': true,
        'createdDate': 1452481754728,
        'createdBy': null,
        'updatedDate': 1490266689646,
        'updatedBy': 'client',
        'originId': 'Origin-Indraprastha',
        'provinceCode': 'ID-1',
        'cityCode': '',
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': 'ID',
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      },
      {
        'id': 'e6c8b63a-b5ec-48af-b363-d84e03cf3553',
        'name': 'Pickup 2',
        'businessPartnerCode': null,
        'code': 'PP-3000752',
        'address1': 'Jakarta',
        'address2': null,
        'cityName': 'Jakarta',
        'provinceName': 'DKI Jakarta',
        'districtName': null,
        'subDistrictName': null,
        'zipCode': '11410',
        'telephone': '081232491293',
        'fax': '11',
        'additionalInfo': 'JAKARTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        'contactPersonName': 'Hendri Antomy',
        'contactEmail': 'hendri.antomy@gdn-commerce.com',
        'contactTelephone': '081232491293',
        'contactTelephoneExt': '11',
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10051',
        'activated': true,
        'createdDate': 1490266689691,
        'createdBy': 'client',
        'updatedDate': 1490266689691,
        'updatedBy': 'client',
        'originId': null,
        'provinceCode': null,
        'cityCode': null,
        'districtCode': null,
        'subDistrictCode': null,
        'countryCode': null,
        'cncActivated': false,
        'externalPickupPointCode': null,
        'defaultAddress': false
      }],
      company: {
        'businessPartnerName': 'Toko QA CM 2 Edited updated',
        'offlineToOnlineFlag': false,
        'inventoryFulfillment': 'AL'
      }
    }
    commonStore.businessPartner = businessPartner.company
    commonStore.pickupPoints = businessPartner.pickupPoints
    component.vm.searchData.promoTypes = [{code: 'INSTORE', name: 'instore'}, {code: 'WHOLESALE', name: 'wholesale'}]
    component.vm.getBusinessPartnerSuccess()
    expect(component.vm.searchData.promoTypes).toEqual([])
  })
  it('saveUpdatedSkuDetailsFailure', () => {
    const error = {
      body: {
        errorCode: 'ERR-PBP100006',
        errorMessage: 'Price update failed'
      }
    }
    expect(component.vm.saveUpdatedSkuDetailsFailure(error)).toBeUndefined()
  })

  it('saveUpdatedSkuDetailsFailure ERR-PBP400016', () => {
    const error = {
      body: {
        errorCode: 'ERR-PBP400016',
        errorMessage: 'Max price should be less than 1000000'
      }
    }
    expect(component.vm.saveUpdatedSkuDetailsFailure(error)).toBeUndefined()
  })

  it('saveUpdatedSkuDetailsFailure - 400 BAD_REQUEST', () => {
    const error = {
      body: {
        errorCode: '400',
        errorMessage: 'Can not process invalid input data: Maximum stock limit exceeded.'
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

  it('saveUpdatedSkuDetailsFailure - 500 error', () => {
    const error = {
      body: {
        errorCode: '500',
        errorMessage: 'Can not process invalid input data: Maximum stock limit exceeded.'
      }
    }
    expect(component.vm.saveUpdatedSkuDetailsFailure(error)).toBeUndefined()
  })
  it('setDefaultRequestData', () => {
    component.vm.$route = {
      name: 'all'
    }
    commonAction.isPPAccessFeatureAndMultiPickupEnabled = () => {
      return true
    }
    commonAction.isPickupPointThresholdReached = () => {
      return true
    }
    component.vm.setDefaultRequestData()
    expect(component.vm.requestBody).toEqual({'archived': false, 'b2bActivated': null, 'b2cActivated': null, 'categoryCodes': [], 'inStock': null, 'keyword': '', 'merchantCode': undefined, 'pickupPointCodes': [], 'productSkus': [], 'promoTypes': [], 'sortField': '', 'sortOrder': 'DESC', 'suspended': null})
  })
  it('setDefaultRequestData else', () => {
    const commonStore = useCommonStore()
    commonStore.userDetails = {pickupPoints: ['PP-0001']}
    commonAction.isPPAccessFeatureAndMultiPickupEnabled = () => {
      return true
    }
    commonAction.isPickupPointThresholdReached = () => {
      return false
    }
    component.vm.setDefaultRequestData()
    expect(component.vm.requestBody).toEqual({'archived': false, 'b2bActivated': null, 'b2cActivated': null, 'categoryCodes': [], 'inStock': true, 'keyword': '', 'merchantCode': undefined, 'pickupPointCodes': ['PP-0001'], 'productSkus': [], 'promoTypes': [], 'sortField': '', 'sortOrder': 'DESC', 'suspended': null})
  })
  it('toggleTooltip for showOnboardingTooltip true', () => {
    component.vm.showOnboardingTooltip = true
    expect(component.vm.toggleTooltip()).toBeUndefined()
  })

  it('toggleTooltip for showOnboardingTooltip false', () => {
    component.vm.showOnboardingTooltip = false
    expect(component.vm.toggleTooltip()).toBeUndefined()
  })

  it('showCampaignRegisteredOnBoarding', () => {
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'userId': '123',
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
    const detailStore = productDetailStore()
    commonStore.userDetails = userDetails
    detailStore.productItemPickupPoint.content = [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', priceNeedRevision: true}]
    expect(component.vm.showCampaignRegisteredOnBoarding()).toBeUndefined()
  })
  it('showCampaignRegisteredOnBoarding cookie else', () => {
    document.cookie = document.cookie = 'scoringTutorialVisitedUser=["cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb"]'
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'userId': '123',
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
    const commonStore= useCommonStore()
    const detailStore = productDetailStore()
    commonStore.userDetails = userDetails
    detailStore.productItemPickupPoint.content = [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', priceNeedRevision: true}]
    expect(CommonService.checkUserIdInCookieExists('scoringTutorialVisitedUser', 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb')).toEqual({isUserExist: true, userArr: ['cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb']})
    expect(component.vm.showCampaignRegisteredOnBoarding()).toBeUndefined()
  })
  it('showCampaignRegisteredOnBoarding else case', () => {
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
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
    const commonStore= useCommonStore()
    const detailStore = productDetailStore()
    commonStore.userDetails = userDetails
    detailStore.productItemPickupPoint.content = [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', priceNeedRevision: true}]
    expect(component.vm.showCampaignRegisteredOnBoarding()).toBeUndefined()
  })

  it('emit eventManager to trigger SFS for edit', () => {
    component.vm._props.triggerSFS = true
    component.vm.$eventManager = {
      emit: vi.fn()
    }
    component.vm.$options.created.forEach(hook => {
      hook.call(component.vm)
    })
    expect(component.vm.triggerSFS).toBeTruthy()
  })

  it('emit eventManager to trigger SFS for create', () => {
    component.vm._props.triggerSFS = true
    component.vm._props.isFromCreate = true
    component.vm.$eventManager = {
      emit: vi.fn()
    }
    component.vm.$options.created.forEach(hook => {
      hook.call(component.vm)
    })
    expect(component.vm.triggerSFS).toBeTruthy()
  })

  it('tableActions', () => {
    let data = {
      type: 'saveRowData',
      index: 0,
      data: {
        productSku: 'ABC-123-0001',
        itemPickupPointSummary: {
          'itemSku': 'ABC-123',
          availableStockLevel1: 0,
          availableStockLevel2: 0,
          webSyncStock: false,
          'prices': [{
            'channelId': 'DEFAULT',
            'discountAmount': null,
            'discountEndDate': null,
            'discountPercentage': null,
            'discountStartDate': null,
            'id': null,
            'price': 200,
            'promotionName': null,
            'salePrice': 20
          }],
          b2bFields: {
            status: 'ONLINE',
            basePrice: 2000,
            managed: false
          },
          viewConfigs: [{
            buyable: false,
            display: false,
            channelId: 'DEFAULT'
          }, {
            buyable: false,
            display: false,
            channelId: 'B2B'
          }],
          'wholesalePriceActivated': null,
          'off2OnActiveFlag': true,
          'syncronizeStock': false,
          'version': 1
        },
        cncActivated: true
      },
      successCB: vi.fn()
    }
    const productListStore = productListingStore()
    productListStore.productList.content = [{availableStock: 0,
      version: 1,
      itemPickupPointSummary: {availableStockLevel1: 0, availableStockLevel2: 0, webSyncStock: true}}]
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
    const commonStore = useCommonStore()
    commonStore.businessPartner.company = businessPartner.company
    commonStore.mutateFeatureSwitchData({multiPickupPointEnabled: true})
    expect(component.vm.tableActions(data)).toBeUndefined()
  })
  it('tableActions', () => {
    let data = {
      type: 'saveRowData',
      index: 0,
      data: {
        productSku: 'ABC-123-0001',
        itemPickupPointSummary: {
          'itemSku': 'ABC-123',
          availableStockLevel1: 0,
          availableStockLevel2: 20,
          webSyncStock: false,
          'prices': [{
            'channelId': 'DEFAULT',
            'discountAmount': null,
            'discountEndDate': null,
            'discountPercentage': null,
            'discountStartDate': null,
            'id': null,
            'price': 200,
            'promotionName': null,
            'salePrice': 20
          }],
          b2bFields: {
            status: 'ONLINE',
            basePrice: 2000,
            managed: false
          },
          viewConfigs: [{
            buyable: false,
            display: false,
            channelId: ''
          }],
          'wholesalePriceActivated': null,
          'off2OnActiveFlag': true,
          'webSyncStock': false,
          'version': 1
        },
        cncActivated: true
      },
      successCB: vi.fn()
    }
    const productListStore = productListingStore()
    productListStore.productList.contet = [{availableStock: 0,
      version: 1,
      itemPickupPointSummary: {availableStockLevel1: 0, availableStockLevel2: 0, webSyncStock: true}}]
    component.vm.updateSchedule = true
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {enableSchedulesAtL5: true}
    expect(component.vm.tableActions(data)).toBeUndefined()
  })

  it('callOnProductItemPickupPointSuccess', () => {
    const productListStore = productListingStore()
    productListStore.productList.contet = [{availableStock: 0,
      version: 1,
      variants: [],
      itemPickupPointSummary: {availableStockLevel1: 0, availableStockLevel2: 0, webSyncStock: true}}]
    component.vm.callOnProductItemPickupPointSuccess(
      {'content': [
      {
        'productCode': 'MTA-0879013',
        'itemSku': 'TOS-16005-02595-00001',
        'skuCode': 'MTA-0879013-00001',
        'productSku': 'TOS-16005-02595',
        'merchantSku': '',
        'merchantCode': 'TOS-16005',
        'itemName': 'GNC prod 1',
        'productType': 2,
        'lateFulfillment': true,
        'categoryCode': 'KA-1000133',
        'categoryId': '740f43b6-da08-4833-9e05-baf1a5f2226b',
        'categoryName': 'Kaos Kaki Wudhu',
        'categoryHierarchy': 'Fashion Muslim > Aksesoris Muslim > Kaos Kaki Wudhu',
        'images': [
          {
            'mainImage': true,
            'sequence': 0,
            'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full01.jpg',
            'markForDelete': false,
            'reviewType': null,
            'activeLocation': false,
            'commonImage': true
          },
          {
            'mainImage': false,
            'sequence': 1,
            'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full02.jpg',
            'markForDelete': false,
            'reviewType': null,
            'activeLocation': false,
            'commonImage': false
          }
        ],
        'isArchived': false,
        'cogs': null,
        'cogsErrorCode': null,
        'productScore': 58.0,
        'upcCode': '',
        'itemNumber': null,
        'freeSample': false,
        'suspended': false,
        'rejected': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 10,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'synchronizeStock': false,
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 800.0,
            'salePrice': 800.0,
            'discountAmount': null,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': true,
            'buyable': true
          }
        ],
        'off2OnActiveFlag': false,
        'promoBundling': true,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'priceEditDisabledReason': '',
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'productSyncStatus': null,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'promoTypes': [
          'PROMO_BUNDLING'
        ],
        'enableEdit': true,
        'wholesalePriceActivated': null,
        'version': 0,
        'activePromoBundlings': [

        ],
        'productItemWholesalePrices': [

        ],
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': true,
        'pickUpPointCode': 'PE-12344',
        'pickUpPointName': 'name'
      },
      {
        'productCode': 'MTA-0879013',
        'itemSku': 'TOS-16005-02595-00001',
        'skuCode': 'MTA-0879013-00001',
        'productSku': 'TOS-16005-02595',
        'merchantSku': '',
        'merchantCode': 'TOS-16005',
        'itemName': 'GNC prod 1',
        'productType': 2,
        'lateFulfillment': true,
        'categoryCode': 'KA-1000133',
        'categoryId': '740f43b6-da08-4833-9e05-baf1a5f2226b',
        'categoryName': 'Kaos Kaki Wudhu',
        'categoryHierarchy': 'Fashion Muslim > Aksesoris Muslim > Kaos Kaki Wudhu',
        'images': [
          {
            'mainImage': true,
            'sequence': 0,
            'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full01.jpg',
            'markForDelete': false,
            'reviewType': null,
            'activeLocation': false,
            'commonImage': true
          },
          {
            'mainImage': false,
            'sequence': 1,
            'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full02.jpg',
            'markForDelete': false,
            'reviewType': null,
            'activeLocation': false,
            'commonImage': false
          }
        ],
        'isArchived': false,
        'cogs': null,
        'cogsErrorCode': null,
        'productScore': 58.0,
        'upcCode': '',
        'itemNumber': null,
        'freeSample': false,
        'suspended': false,
        'rejected': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 10,
        'reservedStockLevel2': 0,
        'minimumStockLevel2': 0,
        'synchronizeStock': false,
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 800.0,
            'salePrice': 800.0,
            'discountAmount': null,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0.0
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'display': true,
            'buyable': true
          }
        ],
        'off2OnActiveFlag': false,
        'promoBundling': true,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'priceEditDisabled': false,
        'priceEditDisabledReason': '',
        'itemCampaignMapped': false,
        'itemCampaignActivated': false,
        'campaignMaxPrice': 0.0,
        'campaignMinPrice': 0.0,
        'campaignCurrentPrice': null,
        'productSyncStatus': null,
        'nonDistributionAvailable': 0,
        'nonDistributionReserved': 0,
        'promoTypes': [
          'PROMO_BUNDLING'
        ],
        'enableEdit': true,
        'wholesalePriceActivated': null,
        'version': 0,
        'activePromoBundlings': [

        ],
        'productItemWholesalePrices': [

        ],
        'wholesalePromoActivated': false,
        'wholesalePriceConfigEnabled': false,
        'flashSaleActive': false,
        'cncActive': true,
        'pickUpPointCode': 'PE-12345',
        'pickUpPointName': 'name1'
      }
    ]}, 0)
  })
  it('callOnProductItemPickupPoint pp if', () => {
    commonAction.isPPAccessFeatureAndMultiPickupEnabled = () => {
      return true
    }
    expect(component.vm.callOnProductItemPickupPoint({data: {productCode: 'ABC', productSku: 'SKU'}})).toBeUndefined()
  })
  it('callOnProductItemPickupPoint pp else', () => {
    commonAction.isPPAccessFeatureAndMultiPickupEnabled = () => {
      return false
    }
    expect(component.vm.callOnProductItemPickupPoint({data: {productCode: 'ABC', productSku: 'SKU'}})).toBeUndefined()
  })
  it('saveUpdatedSkuDetailsSuccess', () => {
    component.vm.saveUpdatedSkuDetailsSuccess(vi.fn())
  })
  it('saveUpdatedSkuDetailsSuccess without function', () => {
    component.vm.saveUpdatedSkuDetailsSuccess()
  })
  it('callBulkPromoUpdateSuccess', () => {
    component.vm.callBulkPromoUpdateSuccess([{itemName: 'someItem', itemSku: 'TK-102'}])
  })
  it('archiveBulkProductSuccess', () => {
    component.vm.selectedSku = ['ABC-1234', 'ABC-1234']
    component.vm.archiveBulkProductSuccess()
  })
  it('archiveBulkProductSuccess without sku', () => {
    component.vm.selectedSku = []
    component.vm.archiveBulkProductSuccess()
  })
  it('archiveProductsFailure', () => {
    component.vm.archiveProductsFailure({body: {errorMessage: 'something went wring'}})
  })
  it('archiveProductSuccess', () => {
    component.vm.archiveProductSuccess()
  })
  it('setSearchSuggestion with data', () => {
    const data = [{itemName: 'a', itemCode: 123}, {itemName: 'aa', itemCode: 1232}, {itemName: 'aaa', itemCode: 1233}]
    component.vm.setSearchSuggestion(data)
    expect(component.vm.searchData['suggestionData']).toBe(data)
  })
  it('toggleSellerPenaltyErrorPopup', () => {
    component.vm.showSellerPenaltyErrorPopup = false
    component.vm.toggleSellerPenaltyErrorPopup()
    expect(component.vm.showSellerPenaltyErrorPopup).toBe(true)
  })
  it('showOtherMarketPlaceOnboardingPopup should open popup when user does not exist in cookie', () => {
    const checkCookieSpy = vi.spyOn(commonService.default, 'checkOtherMarketPlaceOnboardingExistsInCookie').mockReturnValue({
      isUserExist: false,
      userArr: []
    })
    const setCookieSpy = vi.spyOn(commonService.default, 'setValuesInCookie').mockImplementation(() => {})
    
    const pinia = createTestingPinia({ stubActions: false })
    setActivePinia(pinia)
    const commonStore = useCommonStore()
    commonStore.mutateUserDetails({ userId: 'test-user-123', categories: ['123'] })
    
    const testComponent = shallowMount(AllActiveProduct, {
      global: {
        plugins: [pinia]
      },
      mocks: {
        $t: vi.fn(),
        $router: {
          resolve: function () {
            return {href: 'active'}
          }
        },
        $route: {
          name: 'inStockProduct',
          query: {
            buyable: false
          }
        },
        $toast: {
          open: vi.fn()
        }
      }
    })
    
    expect(testComponent.vm.getUserDetails.userId).toBe('test-user-123')
    
    testComponent.vm.openOtherMarketplaceOnboardingPopup = false
    
    checkCookieSpy.mockClear()
    setCookieSpy.mockClear()
    
    testComponent.vm.showOtherMarketPlaceOnboardingPopup()
    
    expect(testComponent.vm.openOtherMarketplaceOnboardingPopup).toBe(true)
    expect(checkCookieSpy).toHaveBeenCalled()
    expect(setCookieSpy).toHaveBeenCalledWith(
      'otherMarketplaceOnboardingVisitedUser',
      10 * 365 * 24 * 60 * 60,
      [],
      'test-user-123'
    )
    
    checkCookieSpy.mockRestore()
    setCookieSpy.mockRestore()
    testComponent.destroy()
  })
  it('showOtherMarketPlaceOnboardingPopup should not open popup when user exists in cookie', () => {
    const checkCookieSpy = vi.spyOn(commonService.default, 'checkOtherMarketPlaceOnboardingExistsInCookie').mockReturnValue({
      isUserExist: true,
      userArr: ['test-user-123']
    })
    const setCookieSpy = vi.spyOn(commonService.default, 'setValuesInCookie').mockImplementation(() => {})
    
    const pinia = createTestingPinia({ stubActions: false })
    setActivePinia(pinia)
    const commonStore = useCommonStore()
    commonStore.mutateUserDetails({ userId: 'test-user-123', categories: ['123'] })
    
    const testComponent = shallowMount(AllActiveProduct, {
      global: {
        plugins: [pinia]
      },
      mocks: {
        $t: vi.fn(),
        $router: {
          resolve: function () {
            return {href: 'active'}
          }
        },
        $route: {
          name: 'inStockProduct',
          query: {
            buyable: false
          }
        },
        $toast: {
          open: vi.fn()
        }
      }
    })
    
    expect(testComponent.vm.getUserDetails.userId).toBe('test-user-123')
    
    checkCookieSpy.mockClear()
    setCookieSpy.mockClear()
    
    testComponent.vm.showOtherMarketPlaceOnboardingPopup()
    
    expect(testComponent.vm.openOtherMarketplaceOnboardingPopup).toBe(false)
    expect(checkCookieSpy).toHaveBeenCalled()
    expect(setCookieSpy).not.toHaveBeenCalled()
    
    checkCookieSpy.mockRestore()
    setCookieSpy.mockRestore()
    testComponent.destroy()
  })
  it('toggleOtherMarketplaceOnboardingPopup should toggle popup from false to true', () => {
    component.vm.openOtherMarketplaceOnboardingPopup = false
    
    component.vm.toggleOtherMarketplaceOnboardingPopup()
    
    expect(component.vm.openOtherMarketplaceOnboardingPopup).toBe(true)
  })
  it('toggleOtherMarketplaceOnboardingPopup should toggle popup from true to false', () => {
    component.vm.openOtherMarketplaceOnboardingPopup = true
    
    component.vm.toggleOtherMarketplaceOnboardingPopup()
    
    expect(component.vm.openOtherMarketplaceOnboardingPopup).toBe(false)
  })
  
  it('mounted should call showOtherMarketPlaceOnboardingPopup when isOtherMarketPlaceUploadEnabled is true', () => {
    const isOtherMarketPlaceUploadEnabledSpy = vi.spyOn(commonAction, 'isOtherMarketPlaceUploadEnabled').mockReturnValue(true)
    
    const showPopupSpy = vi.fn()
    
    const pinia = createTestingPinia({ stubActions: false })
    setActivePinia(pinia)
    
    const testComponent = shallowMount(AllActiveProduct, {
      global: {
        plugins: [pinia]
      },
      mocks: {
        $t: vi.fn(),
        $router: {
          resolve: function () {
            return {href: 'active'}
          }
        },
        $route: {
          name: 'inStockProduct',
          query: {}
        },
        $toast: {
          open: vi.fn()
        }
      }
    })
    
    testComponent.vm.showOtherMarketPlaceOnboardingPopup = showPopupSpy
    
    testComponent.vm.$options.mounted[0].call(testComponent.vm)
    
    expect(isOtherMarketPlaceUploadEnabledSpy).toHaveBeenCalled()
    expect(showPopupSpy).toHaveBeenCalled()
    
    isOtherMarketPlaceUploadEnabledSpy.mockRestore()
    testComponent.destroy()
  })
  
  it('mounted should not call showOtherMarketPlaceOnboardingPopup when isOtherMarketPlaceUploadEnabled is false', () => {
    const isOtherMarketPlaceUploadEnabledSpy = vi.spyOn(commonAction, 'isOtherMarketPlaceUploadEnabled').mockReturnValue(false)
    
    const showPopupSpy = vi.fn()
    
    const pinia = createTestingPinia({ stubActions: false })
    setActivePinia(pinia)
    
    const testComponent = shallowMount(AllActiveProduct, {
      global: {
        plugins: [pinia]
      },
      mocks: {
        $t: vi.fn(),
        $router: {
          resolve: function () {
            return {href: 'active'}
          }
        },
        $route: {
          name: 'inStockProduct',
          query: {}
        },
        $toast: {
          open: vi.fn()
        }
      }
    })
    
    testComponent.vm.showOtherMarketPlaceOnboardingPopup = showPopupSpy
    
    testComponent.vm.$options.mounted[0].call(testComponent.vm)
    
    expect(isOtherMarketPlaceUploadEnabledSpy).toHaveBeenCalled()
    expect(showPopupSpy).not.toHaveBeenCalled()
    
    isOtherMarketPlaceUploadEnabledSpy.mockRestore()
    testComponent.destroy()
  })
})
